import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'homepage',
  title: 'Trang chủ',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Tiêu đề Banner chính',
      type: 'string',
      initialValue: 'VELIXIR PARFUMS',
      description: 'Tiêu đề lớn hiển thị trên banner đầu trang',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Phụ đề Banner chính',
      type: 'string',
      initialValue: 'Redefining Luxury',
      description: 'Nhãn nhỏ hiển thị phía trên tiêu đề chính',
    }),
    defineField({
      name: 'heroVideo',
      title: 'Đường dẫn Video',
      type: 'string',
      description: 'Có thể sử dụng đường dẫn cục bộ như "/videos/hero.mp4" hoặc link video ngoài.',
      initialValue: '/videos/hero.mp4',
    }),
    defineField({
      name: 'heroPoster',
      title: 'Ảnh đại diện Video (Poster)',
      type: 'image',
      description: 'Ảnh tĩnh hiển thị trong lúc tải video hoặc khi video bị lỗi.',
    }),
    defineField({
      name: 'heroPrimaryCTA',
      title: 'Nút kêu gọi hành động chính',
      type: 'object',
      fields: [
        { name: 'text', type: 'string', title: 'Chữ trên nút', initialValue: 'DISCOVER THE COLLECTION' },
        { name: 'link', type: 'string', title: 'Đường dẫn liên kết', initialValue: '/fragrances' },
      ],
      description: 'Nút hành động nổi bật màu trắng viền đen/trong suốt',
    }),
    defineField({
      name: 'heroSecondaryCTA',
      title: 'Nút kêu gọi hành động phụ',
      type: 'object',
      fields: [
        { name: 'text', type: 'string', title: 'Chữ trên nút', initialValue: 'SHOP ON SHOPEE' },
        { name: 'link', type: 'string', title: 'Đường dẫn liên kết', initialValue: 'https://shopee.vn/' },
      ],
      description: 'Nút hành động màu vàng Champagne hướng tới sàn TMĐT',
    }),
    defineField({
      name: 'collectionBannerTitle',
      title: 'Tiêu đề Banner bộ sưu tập',
      type: 'string',
      initialValue: 'EVERY MYTH HAS ITS SCENT',
      description: 'Tiêu đề khu vực giới thiệu bộ sưu tập',
    }),
    defineField({
      name: 'collectionBannerSubtitle',
      title: 'Mô tả ngắn Bộ sưu tập',
      type: 'string',
      initialValue: 'Discover fragrances shaped by legends, crafted for modern icons.',
      description: 'Nội dung phụ giới thiệu dưới tiêu đề bộ sưu tập',
    }),
    defineField({
      name: 'collectionBannerImage',
      title: 'Hình ảnh nền Banner (Tùy chọn)',
      type: 'image',
      description: 'Ảnh nền cho khu vực giới thiệu chiến dịch/bộ sưu tập',
    }),
    defineField({
      name: 'aboutTitle',
      title: 'Tiêu đề khối nội dung thương hiệu',
      type: 'string',
      initialValue: 'INSPIRED BY LEGENDS, MADE FOR ICONS',
      description: 'Tiêu đề cho câu chuyện thương hiệu',
    }),
    defineField({
      name: 'aboutText',
      title: 'Nội dung kể chuyện thương hiệu',
      type: 'text',
      initialValue: 'Velixir transforms ancient myths into modern scent rituals. Each fragrance is created as a symbol — a presence, a memory, an aura. Designed to make your essence unforgettable.',
      description: 'Mô tả triết lý hương thơm hoặc câu chuyện thương hiệu',
    }),
    defineField({
      name: 'aboutImage',
      title: 'Hình ảnh thương hiệu',
      type: 'image',
      description: 'Hình ảnh minh họa đi kèm câu chuyện thương hiệu',
    }),
  ],
})
