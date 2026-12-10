// Derives PROVISIONAL favicon / touch icons from the emblem in the supplied mockup.
// Replace with the logo master when it arrives; see docs/ASSET_MANIFEST.md.
import sharp from 'sharp';
const src = 'src/assets/reference/homepage-mockup.webp';
const emblem = sharp(src).extract({ left: 868, top: 86, width: 640, height: 640 });
for (const [size, out] of [[32, 'public/favicon-32.png'], [192, 'public/icon-192.png'], [180, 'public/apple-touch-icon.png']]) {
  await emblem.clone().resize(size, size, { kernel: 'lanczos3' }).png().toFile(out);
  console.log(out);
}
