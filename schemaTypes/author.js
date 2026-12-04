export default {
  name: 'author',
  title: 'Autor',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Ime i prezime',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' }
    },
    {
      name: 'image',
      title: 'Fotografija',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'bio',
      title: 'Biografija',
      type: 'text'
    }
  ]
}