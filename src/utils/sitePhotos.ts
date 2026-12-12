// Site graphics dropped into src/assets/site are picked up automatically.
// Names: hero, promo, category-<slug> (for example category-running.jpg)
const files = import.meta.glob<string>('/src/assets/site/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

const photos: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), url]),
)

export const sitePhoto = (name: string): string | undefined => photos[name]
