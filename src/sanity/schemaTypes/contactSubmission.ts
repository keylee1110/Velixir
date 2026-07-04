import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'contactSubmission',
  title: 'Phản hồi liên hệ',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      title: 'Họ và tên khách hàng',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'phone',
      title: 'Số điện thoại',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'email',
      title: 'Địa chỉ Email',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'purchaseChannel',
      title: 'Kênh mua hàng quan tâm',
      type: 'string',
      options: {
        list: [
          { title: 'Shopee', value: 'Shopee' },
          { title: 'TikTok Shop', value: 'TikTok Shop' },
          { title: 'Kênh khác', value: 'Other' },
        ],
      },
      readOnly: true,
    }),
    defineField({
      name: 'orderCode',
      title: 'Mã đơn hàng (Nếu có)',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'message',
      title: 'Nội dung tin nhắn',
      type: 'text',
      readOnly: true,
    }),
    defineField({
      name: 'status',
      title: 'Trạng thái xử lý',
      type: 'string',
      options: {
        list: [
          { title: 'Chưa xử lý', value: 'new' },
          { title: 'Đã liên hệ', value: 'contacted' },
          { title: 'Đã giải quyết', value: 'resolved' },
        ],
      },
      initialValue: 'new',
    }),
    defineField({
      name: 'createdAt',
      title: 'Thời gian gửi',
      type: 'datetime',
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'email',
      status: 'status',
    },
    prepare({ title, subtitle, status }) {
      const statusLabel = status === 'new' ? 'Chưa xử lý' : status === 'contacted' ? 'Đã liên hệ' : 'Đã giải quyết';
      return {
        title: title || 'Liên hệ ẩn danh',
        subtitle: `${subtitle || 'Không có Email'} - Trạng thái: ${statusLabel}`,
      }
    },
  },
})
