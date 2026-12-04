import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { table } from '@sanity/table'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Tvrđa',

  projectId: 'kc18x336',
  dataset: 'production',

  plugins: [
    structureTool(),
    table()
  ],

  schema: {
    types: schemaTypes,
  },
})