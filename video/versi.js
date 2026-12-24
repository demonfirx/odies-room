// Nine real screenshots taken along the way, from the door.
export const VERSI = Object.entries(import.meta.glob('./versi/*.jpg', { eager: true, query: '?url', import: 'default' })).sort(([a], [b]) => a.localeCompare(b)).map(([, u]) => u)
