// Derives PROVISIONAL hero crops from the supplied homepage mockup.
// The master files (hero-home.webp etc.) were not in the repository; see docs/ASSET_MANIFEST.md.
// Only the emblem + Earth artwork is cropped — baked-in mockup text, nav and icons are excluded.
import sharp from 'sharp';
const src = 'src/assets/reference/homepage-mockup.webp';
const jobs = [
  // desktop: the full-width scene between the mockup's nav and icon row. The baked-in headline area (left, upper) is masked out in Hero.astro.
  { out: 'public/images/heroes/desktop/hero-home-provisional', box: { left: 0, top: 80, width: 1672, height: 688 } },
  // nav emblem (provisional, low resolution) until the logo master arrives
  { out: 'public/images/brand/emblem-provisional', box: { left: 86, top: 16, width: 104, height: 88 } },
  // mobile: tighter, emblem-centred portrait-ish crop
  { out: 'public/images/heroes/mobile/hero-home-provisional', box: { left: 800, top: 92, width: 800, height: 672 } },
];
for (const j of jobs) {
  const base = sharp(src).extract(j.box);
  await base.clone().webp({ quality: 82 }).toFile(`${j.out}.webp`);
  await base.clone().avif({ quality: 55 }).toFile(`${j.out}.avif`);
  console.log(j.out, j.box.width, j.box.height);
}
