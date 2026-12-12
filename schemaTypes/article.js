export default {
  name: 'article',
  title: 'Članak',
  type: 'document',
  orderings: [
    {
      title: 'Datum objave (najnovije prvo)',
      name: 'publishedAtDesc',
      by: [
        { field: 'publishedAt', direction: 'desc' },
        { field: '_createdAt', direction: 'desc' }
      ]
    },
    {
      title: 'Datum objave (najstarije prvo)',
      name: 'publishedAtAsc',
      by: [
        { field: 'publishedAt', direction: 'asc' },
        { field: '_createdAt', direction: 'asc' }
      ]
    },
    {
      title: 'Naslov (A–Z)',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }]
    }
  ],
  fields: [
    {
      name: 'title',
      title: 'Naslov',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'subtitle',
      title: 'Podnaslov / Nadnaslov',
      type: 'string'
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: input => input
          .toLowerCase()
          .trim()
          .replace(/[\.\,\:\;\!\?]/g, '')
          .replace(/\s+/g, '-')
          .slice(0, 96)
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'category',
      title: 'Kategorija',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: Rule => Rule.required()
    },
    {
      name: 'author',
      title: 'Autor',
      type: 'reference',
      to: [{ type: 'author' }]
    },
    {
      name: 'publishedAt',
      title: 'Datum objave',
      type: 'datetime'
    },
    {
      name: 'excerpt',
      title: 'Sažetak / Uvod',
      type: 'text',
      rows: 3
    },
    {
      name: 'mainImage',
      title: 'Naslovna slika',
      type: 'image',
      options: { hotspot: true },
      fields: [
        { name: 'caption', type: 'string', title: 'Opis slike' },
        { name: 'alt', type: 'string', title: 'Alt tekst' }
      ]
    },
    {
      name: 'body',
      title: 'Sadržaj teksta',
      type: 'array',
      of: [
        {
          type: 'block',
          marks: {
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link / Fusnota (#_ftn1)',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL ili sidro (npr. https://... ili #_ftn1)',
                    validation: Rule =>
                      Rule.uri({
                        allowRelative: true,
                        scheme: ['http', 'https', 'mailto', 'tel']
                      })
                  }
                ]
              }
            ]
          }
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'caption', type: 'string', title: 'Opis slike' },
            { name: 'alt', type: 'string', title: 'Alt tekst' },
            {
              name: 'width',
              title: 'Širina slike na desktopu (%)',
              type: 'number',
              description: 'Width on desktop screens (10 to 100)',
              initialValue: 100,
              validation: Rule => Rule.min(10).max(100)
            },
            {
              name: 'mobileWidth',
              title: 'Širina slike na mobitelu (%)',
              type: 'number',
              description: 'Width on mobile screens below 768px',
              initialValue: 100,
              validation: Rule => Rule.min(10).max(100)
            },
            {
              name: 'height',
              title: 'Visina slike (u pikselima - px)',
              type: 'number',
              description: 'Optional fixed height in px',
              validation: Rule => Rule.min(50).max(1500)
            },
            {
              name: 'align',
              title: 'Poravnanje / Pozicija',
              type: 'string',
              options: {
                list: [
                  { title: 'Centrirano', value: 'center' },
                  { title: 'Lijevo', value: 'left' },
                  { title: 'Desno', value: 'right' }
                ]
              },
              initialValue: 'center'
            }
          ]
        },
        {
          type: 'object',
          name: 'videoEmbed',
          title: 'Video / Embed',
          fields: [
            {
              name: 'url',
              title: 'Video URL (YouTube, Vimeo, Embed link)',
              type: 'url',
              validation: Rule => Rule.required()
            },
            {
              name: 'caption',
              title: 'Opis videa (Caption)',
              type: 'string'
            },
            {
              name: 'width',
              title: 'Širina videa (%)',
              type: 'number',
              initialValue: 100,
              validation: Rule => Rule.min(10).max(100)
            }
          ],
          preview: {
            select: {
              url: 'url',
              caption: 'caption'
            },
            prepare(selection) {
              const { url, caption } = selection;
              return {
                title: caption || 'Video / Embed',
                subtitle: url || 'Bez URL-a'
              };
            }
          }
        },
        {
          type: 'object',
          name: 'spacer',
          title: 'Vertikalni razmak / Spacer',
          fields: [
            {
              name: 'height',
              title: 'Visina razmaka (u pikselima - px)',
              type: 'number',
              initialValue: 60,
              validation: Rule => Rule.min(10).max(300)
            }
          ],
          preview: {
            select: {
              height: 'height'
            },
            prepare(selection) {
              const { height } = selection;
              return {
                title: `Razmak / Spacer (${height || 60}px)`,
                subtitle: 'Prazan prostor u tekstu'
              };
            }
          }
        },
        {
          type: 'table',
          title: 'Tabela'
        }
      ]
    },
    {
      name: 'seoTitle',
      title: 'SEO Naslov (Opcionalno)',
      type: 'string',
      description: 'Leave blank to use the main article title.'
    },
    {
      name: 'seoDescription',
      title: 'SEO Opis (Meta Description)',
      type: 'text',
      rows: 3,
      description: 'Recommended up to 155 characters for search engines.'
    },
    {
      name: 'seoImage',
      title: 'SEO / Social Share Slika',
      type: 'image',
      description: 'Image displayed when sharing on social media.'
    }
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      category: 'category.title',
      publishedAt: 'publishedAt',
      media: 'mainImage'
    },
    prepare(selection) {
      const { title, author, category, publishedAt, media } = selection;
      const dateLabel = publishedAt
        ? new Date(publishedAt).toLocaleDateString('hr-HR')
        : 'Bez datuma';
      return {
        title: title,
        subtitle: `${author || 'Nepoznat autor'} | ${category || 'Bez kategorije'} | ${dateLabel}`,
        media: media
      };
    }
  }
};