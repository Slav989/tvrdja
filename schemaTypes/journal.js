export default {
  name: 'journal',
  title: 'Journal Editions',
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
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'pdfFile',
      title: 'PDF File',
      type: 'file',
      options: {
        accept: '.pdf',
      },
    },
    {
      name: 'order',
      title: 'Manual Order Position (Optional)',
      type: 'number',
      description: 'Opcionalno: npr. 10, 20, 30... Ako ostavite prazno, sortira se automatski po datumu izdanja.',
    },
  ],
}