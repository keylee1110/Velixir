import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'founderStory',
  title: 'Câu chuyện nhà sáng lập',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tiêu đề trang câu chuyện',
      type: 'string',
      initialValue: 'OUR STORY & INSPIRATION',
      description: 'Tiêu đề lớn ở trang câu chuyện thương hiệu',
    }),
    defineField({
      name: 'subtitle',
      title: 'Phụ đề trang câu chuyện',
      type: 'string',
      initialValue: 'Crafting the liquid legends of tomorrow',
      description: 'Nhãn nhỏ dưới tiêu đề chính',
    }),
    defineField({
      name: 'content',
      title: 'Nội dung câu chuyện chi tiết',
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
      description: 'Khu vực nhập văn bản và hình ảnh đan xen kể về hành trình thương hiệu',
    }),
    defineField({
      name: 'images',
      title: 'Bộ sưu tập ảnh câu chuyện',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description: 'Các hình ảnh tạp chí/hình ảnh nghệ thuật về thương hiệu',
    }),
    defineField({
      name: 'quote',
      title: 'Trích dẫn nổi bật từ Founder',
      type: 'string',
      description: 'Dòng trích dẫn đặc trưng hiển thị định dạng serif sang trọng.',
      initialValue: 'Myths are not stories that never happened, but stories that happen outline and again.',
    }),
  ],
})
