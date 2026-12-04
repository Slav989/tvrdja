const SANITY_PROJECT_ID = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'kc18x336';
const SANITY_DATASET = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const SANITY_API_VERSION = '2024-01-01';

export const sanityClient = {
  async fetch(query, params = {}) {
    const searchParams = new URLSearchParams();
    searchParams.set('query', query);

    for (const [key, value] of Object.entries(params)) {
      searchParams.set(`$${key}`, JSON.stringify(value));
    }

    const url = `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?${searchParams.toString()}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Sanity CDN fetch failed (${response.status}): ${response.statusText}`);
    }

    const data = await response.json();
    return data.result;
  },
};