export default {
  name: 'category',
  title: 'Kategorija',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Naziv kategorije',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' }
    },
    {
      name: 'description',
      title: 'Opis',
      type: 'text'
    }
  ]
}