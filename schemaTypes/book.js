export default {
  name: 'book',
  title: 'Books',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'publishedAt',
      title: 'Published Date / Year',
      type: 'date',
      options: {
        dateFormat: 'YYYY',
      },
      description: 'Godina ili datum izdanja za automatsko sortiranje.',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'link',
      title: 'External Link',
      type: 'url',
    },
    {
      name: 'order',
      title: 'Manual Order Position (Optional)',
      type: 'number',
      description: 'Opcionalno: npr. 10, 20, 30... Ako ostavite prazno, sortira se automatski po datumu izdanja.',
    },
  ],
}