import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'policy',
  title: 'Chính sách',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tiêu đề chính sách',
      type: 'string',
      validation: (Rule) => Rule.required().error('Tiêu đề chính sách là bắt buộc'),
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
      description: 'Nhấn nút "Generate" để tự động tạo đường dẫn',
    }),
    defineField({
      name: 'content',
      title: 'Nội dung chi tiết chính sách',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Bình thường', value: 'normal' },
            { title: 'Tiêu đề H2', value: 'h2' },
            { title: 'Tiêu đề H3', value: 'h3' },
          ],
        },
      ],
      description: 'Nhập nội dung các điều khoản của chính sách',
    }),
    defineField({
      name: 'type',
      title: 'Loại chính sách',
      type: 'string',
      options: {
        list: [
          { title: 'Chính sách bảo mật', value: 'privacy' },
          { title: 'Chính sách giao hàng', value: 'shipping' },
          { title: 'Chính sách đổi trả', value: 'returns' },
          { title: 'Điều khoản chung', value: 'general' },
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required().error('Vui lòng chọn loại chính sách'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'type',
    },
  },
})
