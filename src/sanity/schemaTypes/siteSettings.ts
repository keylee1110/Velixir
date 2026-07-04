import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Cài đặt chung website',
  type: 'document',
  fields: [
    defineField({
      name: 'brandName',
      title: 'Tên thương hiệu',
      type: 'string',
      initialValue: 'VELIXIR',
    }),
    defineField({
      name: 'announcementText',
      title: 'Nội dung thanh thông báo',
      type: 'string',
      initialValue: 'DISCOVER VELIXIR — MYTHS REBORN THROUGH SCENT',
      description: 'Hiển thị trên thanh thông báo chạy ở đầu trang',
    }),
    defineField({
      name: 'shopeeUrl',
      title: 'Đường dẫn Shopee',
      type: 'url',
      description: 'Liên kết cửa hàng Shopee của thương hiệu',
    }),
    defineField({
      name: 'tiktokUrl',
      title: 'Đường dẫn TikTok Shop',
      type: 'url',
      description: 'Liên kết cửa hàng TikTok Shop của thương hiệu',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Đường dẫn Instagram',
      type: 'url',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Đường dẫn Facebook',
      type: 'url',
    }),
    defineField({
      name: 'email',
      title: 'Email liên hệ',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Số điện thoại liên hệ',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Địa chỉ liên hệ',
      type: 'text',
    }),
    defineField({
      name: 'footerText',
      title: 'Nội dung bản quyền chân trang',
      type: 'string',
      initialValue: '© 2026 VELIXIR Parfums. All Rights Reserved.',
    }),
  ],
})
