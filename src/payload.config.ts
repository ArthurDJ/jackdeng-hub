import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor, BlocksFeature, CodeBlock, EXPERIMENTAL_TableFeature, UploadFeature } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { zh } from '@payloadcms/translations/languages/zh'
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'
import { Blogs } from './collections/Blogs'
import { Categories } from './collections/Categories'
import { Comments } from './collections/Comments'
import { Tags } from './collections/Tags'
import { Projects } from './collections/Projects'
import { Tools } from './collections/Tools'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { isLocalDatabaseUrl } from './lib/localDatabase'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Payload signs admin session tokens with this. The old fallback was a string
// published in this repository, so a deployment that lacked the variable would
// have accepted a session token anyone could sign. Refusing to start turns
// that into a failed build instead of a quiet hole.
const secret = process.env.PAYLOAD_SECRET
if (!secret) {
  throw new Error('PAYLOAD_SECRET is not set. Payload signs admin session tokens with it; see .env.example.')
}

// Origins whose requests may be authenticated by the admin session cookie.
// Payload 3.97 checks this in extractJWT (node_modules/payload/dist/auth/
// extractJWT.js): a cookie on a request whose Origin is not listed is
// ignored, and a request with no Origin needs Sec-Fetch-Site same-origin,
// same-site or none. An EMPTY list switches the check off and accepts the
// cookie from any origin, and until this list existed it was filled only by
// serverURL below — so a deployment without NEXT_PUBLIC_SERVER_URL had no
// CSRF origin check at all. Payload still appends serverURL to this list
// (dist/config/sanitize.js), which is how CI's build on http://localhost:3000
// and a local `next dev` with that URL in its env keep working; no localhost
// origin is hardcoded here.
const CSRF_ORIGINS = ['https://www.jackdeng.cc', 'https://jackdeng.cc']

export const config = buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  csrf: CSRF_ORIGINS,
  // `cors` is left at Payload's default, an empty list: headersWithCors
  // (dist/utilities/headersWithCors.js) then sends no
  // Access-Control-Allow-Origin, so no other origin can read API responses.
  // The site and the admin call the API from their own origin only, and the
  // apex domain redirects to www, so nothing needs cross-origin access.
  admin: {
    user: 'users',
    // Payload's built-in avatar, not Gravatar: that one sent a hash of the
    // editor's email to a third party and is not allowed by the admin's
    // content security policy (next.config.mjs).
    avatar: 'default',
    dateFormat: 'yyyy-MM-dd HH:mm',
    meta: {
      titleSuffix: ' — Jack Deng Admin',
      // /icon.svg is the Next metadata route (src/app/icon.svg). There is no
      // /favicon.svg in public/ — the old value 404'd, leaving admin tabs blank.
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/icon.svg' }],
    },
    components: {
      actions: ['@/components/AdminHeaderSettings#AdminHeaderSettings'],
      // Counts, quick actions and recent posts above the collection cards.
      beforeDashboard: ['@/components/AdminOverview#AdminOverview'],
      // Login is via Payload's native email/password. next-auth used to sit
      // alongside this and was never bridged into Payload's session, so it
      // could not grant admin access; the Google button was removed from this
      // page first, and next-auth itself was dropped once the VisaMonitor
      // panel — its last consumer — moved onto the Payload session too.
      graphics: {
        Logo: '@/components/AdminLogo#AdminLogo',
        Icon: '@/components/AdminLogo#AdminIcon',
      },
    },
  },
  // Admin UI 双语：英文 + 简体中文，默认中文
  // 覆盖 general.locale 翻译，将 "Locale / 语言环境" 改为 "语言 / Language"
  i18n: {
    supportedLanguages: { en, zh },
    fallbackLanguage: 'zh',
    translations: {
      zh: { general: { locale: '语言' } },
      en: { general: { locale: 'Language' } },
    },
  },
  // The admin sidebar and dashboard list groups in the order their first
  // collection appears here: 内容, 作品, 工具, then 系统. Only the admin reads
  // this order; table, column, index and enum names come from the slugs, so
  // reordering changes no schema (scripts/schema-drift.ts compares names).
  collections: [
    Blogs,
    Comments,
    Categories,
    Tags,
    Media,
    Projects,
    Tools,
    Users,
  ],
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: '中文',     code: 'zh' },
    ],
    defaultLocale: 'zh',
    fallback: true,
  },
  secret,
  // No email service. Admin login is Payload's email/password (see
  // admin.components above); this no-op adapter drops whatever Payload would
  // mail, a forgot-password message included.
  email: (() => ({
    name: 'noop',
    defaultFromName: 'Jack Deng',
    defaultFromAddress: 'no-reply@jackdeng.cc',
    sendEmail: async () => {},
  })) as any,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
    // Schema changes go through migrations only. Payload's default is to push
    // the collection schema straight into the database whenever it starts
    // outside production — and .env points at the production database,
    // so every `npm run dev` or tsx script was a live DDL run against prod.
    // That is how prod drifted from the migrations (enum columns the
    // migrations create as varchar, a dropped index, an extra NOT NULL).
    //
    // The one exception is CI's schema-drift check (scripts/schema-drift.ts),
    // which pushes the code's schema into a throwaway database to compare it
    // with what the migrations build. It has to ask for that explicitly, and
    // even then only a database on localhost qualifies — no setting of either
    // variable can make this push to a remote database again.
    push: process.env.PAYLOAD_SCHEMA_PUSH === '1' && isLocalDatabaseUrl(process.env.DATABASE_URI),
  }),
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      // The default upload feature, swapped for one whose media uploads carry
      // their own alt text and caption. Rich text is localized and Media.alt is
      // not, so an image used in both the en and zh body describes itself in
      // each language on the node (scripts/lib/markdown.ts resolveImages writes
      // these; LexicalRenderer reads them, falling back to Media.alt). Rich
      // text is one jsonb column, so these fields add nothing to the schema.
      ...defaultFeatures.filter((f) => f.key !== 'upload'),
      UploadFeature({
        collections: {
          media: {
            fields: [
              { name: 'alt', type: 'text', label: { en: 'Alt text', zh: '替代文本' } },
              { name: 'caption', type: 'text', label: { en: 'Caption', zh: '图注' } },
            ],
          },
        },
      }),
      BlocksFeature({ blocks: [CodeBlock()] }),
      // Posts written by scripts/publish-drafts.ts can contain tables; without
      // the feature /admin cannot open them, and a save there would drop them.
      EXPERIMENTAL_TableFeature(),
    ],
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
      collections: {
        // disablePayloadAccessControl: true — 直接返回 Blob CDN URL，不走 Payload 的
        // /api/media/file/xxx 代理。
        //
        // 注意：media 的 read 已收紧为「需登录」（见 collections/Media.ts），但那只
        // 挡住匿名枚举整个媒体库，挡不住单个文件 —— Blob 存储本身是公开的，URL 泄露
        // 即可直取。要让文件也私有，得去掉这一行并接受 CDN 性能损失。
        media: {
          disablePayloadAccessControl: true,
        },
      },
    }),
  ],
  // Nothing calls GraphQL: the site reads through the Local API and the admin
  // panel through REST. Left on, it was a second public query surface over
  // every collection, with introspection, that no page or test exercised.
  graphQL: {
    disable: true,
  },
})

export default config

