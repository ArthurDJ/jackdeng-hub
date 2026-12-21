import { getLocale, getTranslations } from 'next-intl/server'
import { getPayload } from '@/lib/payload'
import { formatDate } from '@/lib/formatDate'
import { initials as initialsOf } from '@/lib/initials'
import { SITE_TIME_ZONE } from '@/lib/profile'

type Props = {
  postId: number
}

function Avatar({ name }: { name: string }) {
  const initials = initialsOf(name)

  // Deterministic hue from name string
  const hue = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360

  return (
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0 select-none"
      style={{ backgroundColor: `hsl(${hue} 50% 50%)` }}
      aria-hidden="true"
    >
      {initials}
    </div>
  )
}

export async function CommentList({ postId }: Props) {
  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: 'blog' })
  const payload = await getPayload()

  const { docs: comments } = await payload.find({
    collection: 'comments',
    where: {
      and: [
        { post: { equals: postId } },
        { status: { equals: 'approved' } },
      ],
    },
    sort: 'createdAt',
    // All of them: with a cap of 100 the heading counted every comment while
    // the newest ones past the cap were never shown.
    pagination: false,
    // Only what the list shows. At the default depth each comment brought its
    // whole post along (body, category, tags), up to 100 times per page, and
    // with overrideAccess the commenter's email and IP were read for nothing.
    depth: 0,
    select: { authorName: true, content: true, createdAt: true },
    overrideAccess: true,
  })
  const totalDocs = comments.length

  return (
    <section aria-labelledby="comments-heading">
      <h2
        id="comments-heading"
        className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-6"
      >
        {t('commentCount', { count: totalDocs })}
      </h2>

      {totalDocs === 0 ? (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {t('commentPlaceholder')}
        </p>
      ) : (
        <ol className="space-y-6">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="flex gap-3"
            >
              <Avatar name={comment.authorName} />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  {/* anywhere: a long name with no spaces wraps instead of
                      widening the page. */}
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 min-w-0 [overflow-wrap:anywhere]">
                    {comment.authorName}
                  </span>
                  <time
                    dateTime={comment.createdAt}
                    className="text-xs text-zinc-400 dark:text-zinc-500"
                  >
                    {formatDate(comment.createdAt, locale, SITE_TIME_ZONE)}
                  </time>
                </div>
                <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap break-words">
                  {comment.content}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
