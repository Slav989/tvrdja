export default {
  name: 'article',
  title: 'Članak',
  type: 'document',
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
        { type: 'block' },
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
              description: 'Širina na računarima (10 do 100, npr. 50 za polovicu, 100 za punu širinu)',
              initialValue: 100,
              validation: Rule => Rule.min(10).max(100)
            },
            {
              name: 'mobileWidth',
              title: 'Širina slike na mobitelu (%)',
              type: 'number',
              description: 'Širina na mobilnim ekranima ispod 768px (npr. 100 ili 80)',
              initialValue: 100,
              validation: Rule => Rule.min(10).max(100)
            },
            {
              name: 'height',
              title: 'Visina slike (u pikselima - px)',
              type: 'number',
              description: 'Opcionalna fiksna visina u px (npr. 300, 450, 600). Ako ostaviš prazno, visina se računa automatski.',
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
              description: 'Unesi link videa (npr. YouTube, Vimeo ili direktni embed URL)',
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
              description: 'Upiši širinu od 10 do 100 (npr. 100 za punu širinu)',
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
              description: 'Upiši željeni razmak u px (npr. 40, 80, 120, 150)',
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
    // SEO POLJA
    {
      name: 'seoTitle',
      title: 'SEO Naslov (Opcionalno)',
      type: 'string',
      description: 'Ostavi prazno ako želiš da se koristi glavni naslov članka.'
    },
    {
      name: 'seoDescription',
      title: 'SEO Opis (Meta Description)',
      type: 'text',
      rows: 3,
      description: 'Preporučeno do 155 znakova za Google rezultate pretrage.'
    },
    {
      name: 'seoImage',
      title: 'SEO / Social Share Slika',
      type: 'image',
      description: 'Slika koja se prikazuje pri dijeljenju na društvenim mrežama.'
    }
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      category: 'category.title',
      media: 'mainImage'
    },
    prepare(selection) {
      const { title, author, category, media } = selection;
      return {
        title: title,
        subtitle: `${author || 'Nepoznat autor'} | ${category || 'Bez kategorije'}`,
        media: media
      };
    }
  }
};