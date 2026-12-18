import type { CollectionConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: { en: 'Media', zh: '媒体' },
    plural: { en: 'Media', zh: '媒体' },
  },
  admin: {
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'mimeType', 'filesize'],
    listSearchableFields: ['filename', 'alt'],
    group: { en: 'Content', zh: '内容' },
    description: {
      en: 'Uploads are auto-converted to WebP at 3 sizes (thumbnail 400×225, card 800×450, hero 1600×900). Typical upload: 5–15 s.',
      zh: '上传文件自动转 WebP 三种尺寸（缩略图 400×225，卡片 800×450，主图 1600×900）。常见耗时 5-15 秒。',
    },
  },
  access: {
    // Authenticated-only, so `GET /api/media` cannot be used to enumerate the
    // whole library anonymously. This does NOT make the files private: the
    // Vercel Blob store is public and its CDN URLs are handed out in
    // `coverImage.sizes.*.url`, so anyone holding a URL can still fetch that
    // one object. Making files themselves private would mean dropping
    // `disablePayloadAccessControl` in payload.config.ts and proxying every
    // image through Payload, at the cost of the CDN.
    //
    // Public pages are unaffected — they read media server-side through the
    // Local API, which defaults to `overrideAccess: true`.
    read: ({ req }) => Boolean(req.user),
  },
  hooks: {
    // 上传时若 alt 为空，自动使用文件名（去掉扩展名）作为默认 alt
    beforeChange: [
      ({ data }) => {
        if (!data.alt && data.filename) {
          data.alt = (data.filename as string).replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ')
        }
        return data
      },
    ],
    // Pages show a media document's alt text, its caption (the CC BY-SA
    // credit under a cover, #165) and its file, so editing or replacing one
    // in /admin expires the caches like every other collection does. An
    // upload nothing uses yet expires them too; that costs a rebuild of each
    // page on its next visit, and is simpler than finding the documents that
    // point at this one.
    afterChange: [revalidateAfterChange()],
    afterDelete: [revalidateAfterDelete()],
  },
  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
    // Auto-generate WebP variants at 3 responsive sizes
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 225,
        position: 'centre',
        formatOptions: { format: 'webp', options: { quality: 80 } },
      },
      {
        name: 'card',
        width: 800,
        height: 450,
        position: 'centre',
        formatOptions: { format: 'webp', options: { quality: 80 } },
      },
      {
        name: 'hero',
        width: 1600,
        height: 900,
        position: 'centre',
        formatOptions: { format: 'webp', options: { quality: 85 } },
      },
    ],
    mimeTypes: ['image/*'],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: { en: 'Alt Text', zh: '替代文本' },
      required: false,
      admin: {
        description: {
          en: 'Descriptive text for accessibility and SEO. Highly recommended but optional.',
          zh: '用于辅助功能和 SEO 的描述性文本。强烈建议但可选。',
        },
      },
    },
    {
      name: 'caption',
      type: 'text',
      label: { en: 'Caption', zh: '标题' },
    },
  ],
}
