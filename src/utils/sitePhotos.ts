// Photos for the store's banners and tiles.
// A file with the same name in src/assets/site (for example hero-running.jpg) replaces the default.
const files = import.meta.glob<string>('/src/assets/site/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

const local: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), url]),
)

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`

// Free photos from Unsplash (Unsplash License: free to use, also commercially). Photographer in each comment.
const DEFAULTS: Record<string, string> = {
  'hero-running': unsplash('1594882645126-14020914d58d'), // Venti Views
  'hero-football': unsplash('1517927033932-b3d18e61fb3a'), // Jannes Glas
  'hero-cricket': unsplash('1675693303492-9a5bc898bf94'), // Aditya Chandegara
  'category-running': unsplash('1502904550040-7534597429ae'), // Steven Lelham
  'category-football': unsplash('1574629810360-7efbbe195018'), // Emilio Garcia
  'category-cricket': unsplash('1531415074968-036ba1b575da'), // Alessandro Bogliari
  'category-badminton': unsplash('1626721105368-a69248e93b32'), // Stephan Rothe
  'category-training': unsplash('1599058917212-d750089bc07e'), // Karsten Winegeart
  'category-accessories': unsplash('1711649116396-54e1ba20e828'), // Liana S
  'promo-football': unsplash('1431324155629-1a6deb1dec8d'), // Abigail Keenan
  'promo-cricket': unsplash('1631194758628-71ec7c35137e'), // vicky adams
  newsletter: unsplash('1474546652694-a33dd8161d66'), // Austris Augusts
  signin: unsplash('1552674605-db6ffd4facb5'), // Fitsum Admasu
}

export const sitePhoto = (name: string): string | undefined => local[name] ?? DEFAULTS[name]
