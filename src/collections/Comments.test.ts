import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Comments } from './Comments'

/**
 * The anti-spam beforeChange hook on comments: the honeypot, the per-IP rate
 * limit, the forced `pending` status and the stripped honeypot field. The
 * submission route's tests mock `payload.create`, so none of this ran under
 * test before. No database: `req.payload.count` is a stub.
 */
const hook = Comments.hooks!.beforeChange![0]

type Args = Parameters<typeof hook>[0]

function call({
  data,
  operation = 'create',
  user = null,
  context = { clientIp: '203.0.113.7' },
  recent = 0,
}: {
  data: Record<string, unknown>
  operation?: 'create' | 'update'
  user?: object | null
  context?: Record<string, unknown> | null
  recent?: number
}) {
  const count = vi.fn(async () => ({ totalDocs: recent }))
  const req = { user, context, payload: { count } }
  const result = hook({ data, req, operation } as unknown as Args)
  return { result, count }
}

const submission = { authorName: 'A', authorEmail: 'a@example.com', content: 'Hello there', post: 1 }

const NOW = new Date('2026-12-17T12:00:00.000Z')
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(NOW)
})
afterEach(() => {
  vi.useRealTimers()
})

describe('comment anti-spam hook', () => {
  it('leaves updates alone', async () => {
    const data = { status: 'approved' }
    const { result, count } = call({ data, operation: 'update' })
    await expect(result).resolves.toBe(data)
    expect(count).not.toHaveBeenCalled()
  })

  it('lets a signed-in admin create a comment as written, status included', async () => {
    const data = { ...submission, status: 'approved', honeypot: 'filled' }
    const { result, count } = call({ data, user: { id: 1 } })
    await expect(result).resolves.toBe(data)
    expect(count).not.toHaveBeenCalled()
  })

  it('rejects an anonymous submission with the honeypot filled, before counting', async () => {
    const { result, count } = call({ data: { ...submission, honeypot: 'http://spam.example' } })
    await expect(result).rejects.toMatchObject({ message: 'bot_detected', status: 400 })
    expect(count).not.toHaveBeenCalled()
  })

  it('does not treat a whitespace-only honeypot as a bot', async () => {
    const { result } = call({ data: { ...submission, honeypot: '   ' } })
    await expect(result).resolves.toMatchObject({ status: 'pending' })
  })

  it('counts this IP over the last hour, with access control off', async () => {
    const { result, count } = call({ data: submission })
    await result
    expect(count).toHaveBeenCalledWith({
      collection: 'comments',
      where: {
        and: [
          { ip: { equals: '203.0.113.7' } },
          { createdAt: { greater_than: '2026-12-17T11:00:00.000Z' } },
        ],
      },
      overrideAccess: true,
    })
  })

  it('allows the fifth submission in an hour and rejects the sixth', async () => {
    await expect(call({ data: submission, recent: 4 }).result).resolves.toMatchObject({ status: 'pending' })
    await expect(call({ data: submission, recent: 5 }).result).rejects.toMatchObject({
      message: 'rate_limited',
      status: 429,
    })
  })

  it('stores the comment as pending with the IP, whatever status was sent, and drops the honeypot', async () => {
    const { result } = call({ data: { ...submission, status: 'approved', honeypot: '' } })
    const stored = (await result) as Record<string, unknown>
    expect(stored).toMatchObject({ ...submission, status: 'pending', ip: '203.0.113.7' })
    expect(stored.honeypot).toBeUndefined()
  })

  it('puts submissions without a client IP in one shared "unknown" bucket', async () => {
    // null stands in for no context at all (undefined would pick up the default).
    for (const context of [null, {}, { clientIp: '' }, { clientIp: 42 }]) {
      const { result, count } = call({ data: submission, context })
      await expect(result).resolves.toMatchObject({ ip: 'unknown' })
      expect(count.mock.calls[0]).toMatchObject([{ where: { and: [{ ip: { equals: 'unknown' } }, {}] } }])
    }
  })

  it('does not read the IP from the submitted data', async () => {
    const { result } = call({ data: { ...submission, ip: '198.51.100.1' } })
    await expect(result).resolves.toMatchObject({ ip: '203.0.113.7' })
  })
})
