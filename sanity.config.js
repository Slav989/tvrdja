import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { table } from '@sanity/table'
import { map } from 'rxjs/operators'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Tvrđa',

  projectId: 'kc18x336',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S, context) => {
        const client = context.getClient({ apiVersion: '2024-01-01' })

        return client.observable
          .fetch('count(*[_type == "article" && !(_id in path("drafts.**"))])')
          .pipe(
            map((articleCount) =>
              S.list()
                .title('Sadržaj')
                .items([
                  S.listItem()
                    .title(`Članci (${articleCount})`)
                    .schemaType('article')
                    .child(
                      S.documentTypeList('article')
                        .title(`Članci (${articleCount})`)
                        .defaultOrdering([
                          { field: 'publishedAt', direction: 'desc' },
                          { field: '_createdAt', direction: 'desc' }
                        ])
                    ),
                  ...S.documentTypeListItems().filter(
                    (listItem) => listItem.getId() !== 'article'
                  )
                ])
            )
          )
      }
    }),
    table()
  ],

  schema: {
    types: schemaTypes,
  },
})