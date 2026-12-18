// Sanity image helpers.
//
// Every image slot on the site uses one of four shapes (see the asset
// checklist in the Sanity Site project):
//   16:9  project hero          master 2560×1440
//   16:10 postcards, gallery    master 2400×1500
//   7:5   work thumbnails       master 1400×1000
//   2:3   mobile backgrounds    master 1200×1800
//
// Sanity's image CDN resizes, crops and converts on the fly, so we only
// ever upload the master and ask for the widths each slot needs. The
// editor's hotspot (set in the Studio) decides what stays in frame.

export const RATIO = {
  hero: 16 / 9,
  landscape: 16 / 10,
  thumb: 7 / 5,
  portrait: 2 / 3,
} as const;

export interface SanityImage {
  url: string;
  alt?: string | null;
  hotspot?: { x: number; y: number } | null;
}

/** GROQ projection for an image field: use as `field{ ${IMAGE_FIELDS} }`. */
export const IMAGE_FIELDS = `"url": asset->url, "alt": coalesce(alt, ""), hotspot`;

export function imageUrl(img: SanityImage, width: number, ratio?: number): string {
  const params = new URLSearchParams();
  params.set('w', String(Math.round(width)));
  if (ratio) {
    params.set('h', String(Math.round(width / ratio)));
    params.set('fit', 'crop');
    if (img.hotspot) {
      params.set('crop', 'focalpoint');
      params.set('fp-x', img.hotspot.x.toFixed(3));
      params.set('fp-y', img.hotspot.y.toFixed(3));
    }
  }
  params.set('auto', 'format'); // WebP/AVIF where the browser supports it
  params.set('q', '78');
  return `${img.url}?${params.toString()}`;
}

export function imageSrcset(img: SanityImage, widths: number[], ratio?: number): string {
  return widths.map((w) => `${imageUrl(img, w, ratio)} ${w}w`).join(', ');
}
