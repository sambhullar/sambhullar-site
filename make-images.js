// Makes the small AVIF and WebP copies that visitors download.
// Run after replacing assets/hero.jpg (2560 x 1440) or assets/sam-bhullar.jpg (781 x 781):
//   npm install sharp
//   node make-images.js
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'assets');

// name, width of the centered cut from hero.jpg, output width, output height, AVIF quality, also WebP
const banner = [
  ['hero-phone-776', 1060, 776, 1054, 60, false],   // phones up to 440 px wide
  ['hero-phone-884', 1060, 884, 1201, 65, true],
  ['hero-phone-1060', 1060, 1060, 1440, 65, true],
  ['hero-mid-1350', 1350, 1350, 1440, 65, true],    // 441 to 559 px wide
  ['hero-1120', 2560, 1120, 630, 65, false],        // tablets and computers
  ['hero-1366', 2560, 1366, 768, 65, true],
  ['hero-1600', 2560, 1600, 900, 65, false],
  ['hero-1920', 2560, 1920, 1080, 65, true],
  ['hero-2560', 2560, 2560, 1440, 65, true],
  ['about-bg-520', 520, 520, 1440, 60, true],       // faint backdrop behind About Sam: phones
  ['about-bg-1024', 1024, 1024, 1440, 60, true],    // tablets
  ['about-bg-1600', 2560, 1600, 900, 50, true],     // computers
];
const portrait = [440, 640, 781];

async function save(png, name, avifQuality, webpQuality) {
  await sharp(png).avif({ quality: avifQuality, effort: 6, chromaSubsampling: '4:4:4' }).toFile(path.join(dir, name + '.avif'));
  if (webpQuality) await sharp(png).webp({ quality: webpQuality, effort: 6, smartSubsample: true }).toFile(path.join(dir, name + '.webp'));
  console.log(name, (fs.statSync(path.join(dir, name + '.avif')).size / 1024).toFixed(0) + ' KB');
}

(async () => {
  const hero = path.join(dir, 'hero.jpg');
  const size = await sharp(hero).metadata();
  if (size.width !== 2560 || size.height !== 1440) throw new Error('hero.jpg must be 2560 x 1440');
  for (const [name, cut, width, height, quality, webp] of banner) {
    let image = sharp(hero);
    if (cut !== 2560) image = image.extract({ left: (2560 - cut) / 2, top: 0, width: cut, height: 1440 });
    if (width !== cut) image = image.resize(width, height, { kernel: 'lanczos3', fit: 'fill' });
    await save(await image.png({ compressionLevel: 1 }).toBuffer(), name, quality, webp && (name.startsWith('about') ? 80 : 82));
  }
  for (const width of portrait) {
    let image = sharp(path.join(dir, 'sam-bhullar.jpg'));
    if (width !== 781) image = image.resize(width, width, { kernel: 'lanczos3' });
    await save(await image.png({ compressionLevel: 1 }).toBuffer(), 'sam-bhullar-' + width, 68, 85);
  }
})();
