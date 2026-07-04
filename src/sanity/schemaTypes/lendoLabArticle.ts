import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'lendoLabArticle',
  title: 'Lendo-Lab (Bài viết)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tiêu đề bài viết',
      type: 'string',
      validation: (Rule) => Rule.required().error('Tiêu đề bài viết là bắt buộc'),
    }),
    defineField({
      name: 'slug',
      title: 'Đường dẫn URL',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('Đường dẫn URL là bắt buộc'),
      description: 'Nhấn nút "Generate" để tự động tạo đường dẫn bài viết',
    }),
    defineField({
      name: 'excerpt',
      title: 'Tóm tắt bài viết',
      type: 'text',
      rows: 3,
      description: 'Mô tả ngắn gọn nội dung bài viết hiển thị ở danh sách bài viết.',
    }),
    defineField({
      name: 'coverImage',
      title: 'Hình ảnh đại diện bài viết',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required().error('Hình ảnh đại diện là bắt buộc'),
    }),
    defineField({
      name: 'content',
      title: 'Nội dung chi tiết bài viết',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Bình thường', value: 'normal' },
            { title: 'Tiêu đề H2', value: 'h2' },
            { title: 'Tiêu đề H3', value: 'h3' },
            { title: 'Trích dẫn', value: 'blockquote' },
          ],
        },
        {
          type: 'image',
          options: { hotspot: true },
        },
      ],
      description: 'Soạn thảo nội dung bài viết chi tiết ở đây',
    }),
    defineField({
      name: 'relatedProducts',
      title: 'Sản phẩm liên quan',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }],
      description: 'Các sản phẩm/nước hoa được đề cập hoặc gợi ý từ bài viết này.',
    }),
    defineField({
      name: 'isPublished',
      title: 'Bật hiển thị bài viết',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Ngày xuất bản',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'coverImage',
    },
  },
})
