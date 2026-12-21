import type { CollectionConfig } from 'payload'
import { FIELD_LIMITS } from '../lib/fieldLimits'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: {
    singular: { en: 'Project', zh: '项目' },
    plural: { en: 'Projects', zh: '项目' },
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'status', 'isPinned', 'slug'],
    listSearchableFields: ['name', 'slug'],
    group: { en: 'Portfolio', zh: '作品' },
  },
  hooks: {
    afterChange: [revalidateAfterChange()],
    afterDelete: [revalidateAfterDelete()],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: { en: 'Name', zh: '名称' },
      required: true,
      maxLength: FIELD_LIMITS.projectName,
      localized: true,
      admin: {
        description: { en: '🌐 Bilingual — switch language at the top to edit each locale.', zh: '🌐 多语言字段——顶部切换语言后单独填写各语言版本。' },
      },
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Logo', zh: '标志' },
    },
    {
      name: 'shortDescription',
      type: 'text',
      label: { en: 'Short Description', zh: '简短描述' },
      required: true,
      localized: true,
      admin: {
        description: { en: '🌐 Bilingual — switch language at the top to edit each locale.', zh: '🌐 多语言字段——顶部切换语言后单独填写各语言版本。' },
      },
    },
    {
      name: 'longDescription',
      type: 'richText',
      label: { en: 'Long Description', zh: '详细描述' },
      localized: true,
      admin: {
        description: { en: '🌐 Bilingual — switch language at the top to edit each locale.', zh: '🌐 多语言字段——顶部切换语言后单独填写各语言版本。' },
      },
    },
    {
      name: 'link',
      type: 'text',
      label: { en: 'Link', zh: '链接' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'status',
      type: 'select',
      label: { en: 'Status', zh: '状态' },
      defaultValue: 'active',
      options: [
        { label: { en: '🟢 Active', zh: '🟢 进行中' }, value: 'active' },
        { label: { en: '🔵 Completed', zh: '🔵 已完成' }, value: 'completed' },
        { label: { en: '🟠 On Hold', zh: '🟠 挂起' }, value: 'on-hold' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'isPinned',
      type: 'checkbox',
      label: { en: 'Pinned', zh: '置顶' },
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: { en: 'Pinned to homepage highlights.', zh: '置顶到首页高亮区域。' },
      },
    },
    // Order on /projects, in "other projects" and among same-year rows of the
    // archive (src/lib/projectOrder.ts). Kept apart from isPinned, which picks
    // the homepage highlights, so pinning a project does not move it here.
    {
      name: 'sortOrder',
      type: 'number',
      label: { en: 'Sort order', zh: '排序' },
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Lower comes first in the project list; equal values show the newest first. Default 0.',
          zh: '数字小的在项目列表里排前面，相同时新建的在前。默认 0。',
        },
      },
    },
    {
      name: 'slug',
      type: 'text',
      label: { en: 'Slug', zh: '路径标识' },
      unique: true,
      admin: {
        position: 'sidebar',
        description: { en: 'URL path identifier, e.g. "jackdeng-hub"', zh: 'URL 路径标识，如 "jackdeng-hub"' },
      },
      hooks: {
        beforeValidate: [
          // Normalise to [a-z0-9-] like Blogs/Categories/Tags do. A dot in a
          // slug would opt the URL out of the locale middleware (see proxy.ts),
          // so `/projects/next.js-hub` would 404 instead of redirecting to /en.
          ({ value }) =>
            typeof value === 'string'
              ? value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
              : value,
        ],
      },
    },
    // Both feed the project archive table (/projects/archive). Optional:
    // an empty one shows as a dash rather than a guess.
    {
      name: 'year',
      type: 'text',
      label: { en: 'Year', zh: '年份' },
      maxLength: FIELD_LIMITS.projectYear,
      admin: {
        position: 'sidebar',
        description: { en: 'When the work happened, e.g. 2024 or 2022–2023. Shown in the project archive.', zh: '项目做的时间，例如 2024 或 2022–2023，显示在项目归档表里。' },
      },
    },
    {
      name: 'madeAt',
      type: 'text',
      label: { en: 'Made at', zh: '在哪做的' },
      maxLength: FIELD_LIMITS.projectMadeAt,
      localized: true,
      admin: {
        position: 'sidebar',
        description: { en: '🌐 Bilingual. Employer, school, or Personal. Shown in the project archive.', zh: '🌐 多语言字段。公司、学校或「个人项目」，显示在项目归档表里。' },
      },
    },
    {
      name: 'techStack',
      type: 'array',
      label: { en: 'Tech Stack', zh: '技术栈' },
      fields: [
        {
          name: 'tech',
          type: 'text',
          label: { en: 'Technology', zh: '技术' },
          required: true,
          maxLength: FIELD_LIMITS.tech,
        },
      ],
    },
    {
      name: 'githubLink',
      type: 'text',
      label: { en: 'GitHub Link', zh: 'GitHub 链接' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Cover Image', zh: '封面图' },
    },
  ],
}
