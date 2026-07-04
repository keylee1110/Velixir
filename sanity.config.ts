import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { projectId, dataset } from './src/sanity/env'
import { schemaTypes } from './src/sanity/schemaTypes'

export default defineConfig({
  name: 'velixir_studio',
  title: 'Velixir Parfums Dashboard',

  // Fallback to dummy strings for compilation if environment variables aren't loaded yet
  projectId: projectId || 'dummy-project-id',
  dataset: dataset || 'production',

  basePath: '/studio',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Quản lý nội dung')
          .items([
            // Singleton: Cài đặt chung
            S.listItem()
              .title('Cài đặt chung website')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
            // Singleton: Câu chuyện nhà sáng lập
            S.listItem()
              .title('Câu chuyện nhà sáng lập')
              .id('founderStory')
              .child(
                S.document()
                  .schemaType('founderStory')
                  .documentId('founderStory')
              ),
            S.divider(),
            // Regular collections
            S.documentTypeListItem('product').title('Sản phẩm'),
            S.documentTypeListItem('lendoLabArticle').title('Bài viết Lendo-Lab'),
            S.documentTypeListItem('policy').title('Chính sách'),
            S.divider(),
            // Contact submissions
            S.documentTypeListItem('contactSubmission').title('Phản hồi liên hệ'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
