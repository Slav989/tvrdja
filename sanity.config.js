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
          .fetch(`{
            "articles": count(*[_type == "article" && !(_id in path("drafts.**"))]),
            "categories": count(*[_type == "category" && !(_id in path("drafts.**"))]),
            "authors": count(*[_type == "author" && !(_id in path("drafts.**"))]),
            "books": count(*[_type == "book" && !(_id in path("drafts.**"))]),
            "journals": count(*[_type == "journal" && !(_id in path("drafts.**"))])
          }`)
          .pipe(
            map((counts) =>
              S.list()
                .title('Sadržaj')
                .items([
                  S.listItem()
                    .title(`Članci (${counts.articles})`)
                    .schemaType('article')
                    .child(
                      S.documentTypeList('article')
                        .title(`Članci (${counts.articles})`)
                        .defaultOrdering([
                          { field: 'publishedAt', direction: 'desc' },
                          { field: '_createdAt', direction: 'desc' }
                        ])
                    ),
                  S.listItem()
                    .title(`Kategorije (${counts.categories})`)
                    .schemaType('category')
                    .child(
                      S.documentTypeList('category')
                        .title(`Kategorije (${counts.categories})`)
                        .defaultOrdering([{ field: 'title', direction: 'asc' }])
                    ),
                  S.listItem()
                    .title(`Autori (${counts.authors})`)
                    .schemaType('author')
                    .child(
                      S.documentTypeList('author')
                        .title(`Autori (${counts.authors})`)
                        .defaultOrdering([{ field: 'name', direction: 'asc' }])
                    ),
                  S.listItem()
                    .title(`Books (${counts.books})`)
                    .schemaType('book')
                    .child(
                      S.documentTypeList('book')
                        .title(`Books (${counts.books})`)
                        .defaultOrdering([
                          { field: 'order', direction: 'asc' },
                          { field: 'publishedAt', direction: 'desc' }
                        ])
                    ),
                  S.listItem()
                    .title(`Journal Editions (${counts.journals})`)
                    .schemaType('journal')
                    .child(
                      S.documentTypeList('journal')
                        .title(`Journal Editions (${counts.journals})`)
                        .defaultOrdering([
                          { field: 'order', direction: 'asc' },
                          { field: 'publishedAt', direction: 'desc' }
                        ])
                    ),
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