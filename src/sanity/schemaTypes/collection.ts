import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'collection',
  title: 'Bộ sưu tập',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Tên bộ sưu tập', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'description', title: 'Mô tả', type: 'text', rows: 3 }),
  ],
})
