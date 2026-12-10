// Derives PROVISIONAL hero crops from the supplied homepage mockup.
// The master files (hero-home.webp etc.) were not in the repository; see docs/ASSET_MANIFEST.md.
// Only the emblem + Earth artwork is cropped — baked-in mockup text, nav and icons are excluded.
import sharp from 'sharp';
const src = 'src/assets/reference/homepage-mockup.webp';
const jobs = [
  // desktop: emblem + Earth, right of the mockup's text column
  { out: 'public/images/heroes/desktop/hero-home-provisional', box: { left: 748, top: 92, width: 924, height: 672 } },
  // mobile: tighter, emblem-centred portrait-ish crop
  { out: 'public/images/heroes/mobile/hero-home-provisional', box: { left: 800, top: 92, width: 800, height: 672 } },
];
for (const j of jobs) {
  const base = sharp(src).extract(j.box);
  await base.clone().webp({ quality: 82 }).toFile(`${j.out}.webp`);
  await base.clone().avif({ quality: 55 }).toFile(`${j.out}.avif`);
  console.log(j.out, j.box.width, j.box.height);
}
