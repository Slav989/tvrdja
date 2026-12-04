import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'kc18x336', // <--- stavi isti Project ID kao u sanity.config.js
    dataset: 'production'
  }
})