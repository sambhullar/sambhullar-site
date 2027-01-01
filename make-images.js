// Makes the small AVIF and WebP copies that visitors download.
// Run after replacing assets/hero.jpg (2560 x 1440), assets/hero-tablet.jpg (2560 x 1440),
// assets/hero-tablet-small.jpg (2000 x 1440) or assets/sam-bhullar.jpg (781 x 781):
//   npm install sharp
//   node make-images.js
// Tablets have their own banner: the Texas flag is smaller and ends at the right edge of
// the picture, so the blue stripe and the star are never cropped away.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'assets');

// name, source, left edge of the cut, width of the cut, output width, output height, AVIF quality, WebP quality (0 = none)
const banner = [
  ['hero-phone-776', 'hero.jpg', 750, 1060, 776, 1054, 60, 0],     // phones up to 559 px wide
  ['hero-phone-884', 'hero.jpg', 750, 1060, 884, 1201, 65, 82],
  ['hero-phone-1060', 'hero.jpg', 750, 1060, 1060, 1440, 65, 82],
  ['hero-tablet-small-1120', 'hero-tablet-small.jpg', 0, 2000, 1120, 806, 62, 0],   // 560 to 860 px wide
  ['hero-tablet-small-2000', 'hero-tablet-small.jpg', 0, 2000, 2000, 1440, 62, 80],
  ['hero-tablet-1366', 'hero-tablet.jpg', 0, 2560, 1366, 768, 62, 0],               // 861 to 1102 px wide
  ['hero-tablet-2204', 'hero-tablet.jpg', 0, 2560, 2204, 1240, 62, 80],
  ['hero-mid-1350', 'hero-tablet-small.jpg', 45, 1350, 1350, 1440, 65, 82],         // faint backdrop, 441 to 559 px
  ['hero-1120', 'hero.jpg', 0, 2560, 1120, 630, 65, 0],            // computers
  ['hero-1366', 'hero.jpg', 0, 2560, 1366, 768, 65, 82],
  ['hero-1600', 'hero.jpg', 0, 2560, 1600, 900, 65, 0],
  ['hero-1920', 'hero.jpg', 0, 2560, 1920, 1080, 65, 82],
  ['hero-2560', 'hero.jpg', 0, 2560, 2560, 1440, 65, 82],
  ['about-bg-520', 'hero.jpg', 1020, 520, 520, 1440, 60, 80],      // faint backdrop behind About Sam: phones
  ['about-bg-1024', 'hero.jpg', 768, 1024, 1024, 1440, 60, 80],    // tablets
  ['about-bg-1600', 'hero.jpg', 0, 2560, 1600, 900, 50, 80],       // computers
];
const portrait = [440, 640, 781];

async function save(png, name, avifQuality, webpQuality) {
  await sharp(png).avif({ quality: avifQuality, effort: 5, chromaSubsampling: '4:4:4' }).toFile(path.join(dir, name + '.avif'));
  if (webpQuality) await sharp(png).webp({ quality: webpQuality, effort: 6, smartSubsample: true }).toFile(path.join(dir, name + '.webp'));
  console.log(name, (fs.statSync(path.join(dir, name + '.avif')).size / 1024).toFixed(0) + ' KB');
}

(async () => {
  const only = process.argv[2];
  for (const [name, source, left, cut, width, height, quality, webp] of banner) {
    if (only && !name.startsWith(only)) continue;
    let image = sharp(path.join(dir, source)).extract({ left, top: 0, width: cut, height: 1440 });
    if (width !== cut) image = image.resize(width, height, { kernel: 'lanczos3', fit: 'fill' });
    await save(await image.png({ compressionLevel: 1 }).toBuffer(), name, quality, webp);
  }
  for (const width of portrait) {
    if (only && !'sam-bhullar'.startsWith(only)) continue;
    let image = sharp(path.join(dir, 'sam-bhullar.jpg'));
    if (width !== 781) image = image.resize(width, width, { kernel: 'lanczos3' });
    await save(await image.png({ compressionLevel: 1 }).toBuffer(), 'sam-bhullar-' + width, 68, 85);
  }
})();
