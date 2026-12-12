// Image CDN URL for a given width. Most CDNs (ImageKit, Cloudinary, imgix) resize and
// convert to AVIF/WebP from URL parameters; adjust this one line to match yours.
export function imageUrl(src: string, width: number) {
  return `${src}${src.includes('?') ? '&' : '?'}w=${width}&format=auto`
}

export function imageSrcSet(src: string) {
  return [400, 600, 800, 1200].map((w) => `${imageUrl(src, w)} ${w}w`).join(', ')
}
