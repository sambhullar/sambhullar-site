// Makes the small AVIF and WebP copies that visitors download.
// Run after replacing assets/hero.jpg (2560 x 1440), one of the three layer files below,
// or assets/sam-bhullar.jpg (781 x 781):
//   npm install sharp
//   node make-images.js
// Computers show hero.jpg. Phones and tablets show the same banner in two layers with clear
// backgrounds, so both flags and every landmark fit any screen: the flags sit at the top and
// the landmarks at the bottom, each as wide as the screen.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'assets');

// name, source, left edge of the cut, width of the cut, output width, output height, AVIF quality, WebP quality (0 = none)
const banner = [
  ['hero-phone-776', 'hero.jpg', 750, 1060, 776, 1054, 60, 0],     // faint backdrop on phones
  ['hero-phone-884', 'hero.jpg', 750, 1060, 884, 1201, 65, 82],
  ['hero-phone-1060', 'hero.jpg', 750, 1060, 1060, 1440, 65, 82],
  ['hero-1120', 'hero.jpg', 0, 2560, 1120, 630, 65, 0],            // computers
  ['hero-1366', 'hero.jpg', 0, 2560, 1366, 768, 65, 82],
  ['hero-1600', 'hero.jpg', 0, 2560, 1600, 900, 65, 0],
  ['hero-1920', 'hero.jpg', 0, 2560, 1920, 1080, 65, 82],
  ['hero-2560', 'hero.jpg', 0, 2560, 2560, 1440, 65, 82],
  ['about-bg-520', 'hero.jpg', 1020, 520, 520, 1440, 60, 80],      // faint backdrop behind About Sam: phones
  ['about-bg-1024', 'hero.jpg', 768, 1024, 1024, 1440, 60, 80],    // tablets
  ['about-bg-1600', 'hero.jpg', 0, 2560, 1600, 900, 50, 80],       // computers
];
// name, layer file, output widths, widths that also get a WebP copy
const layers = [
  ['hero-landmarks', 'hero-layer-landmarks.webp', [860, 1290, 2204], [1290, 2204]],          // phones and tablets, bottom
  ['hero-flags-phone', 'hero-layer-flags-phone.webp', [860, 1290], [1290]],                  // up to 559 px wide, top
  ['hero-flags-tablet', 'hero-layer-flags-tablet.webp', [1290, 2204], [2204]],               // 560 to 1102 px wide, top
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
  for (const [name, source, widths, webp] of layers) {
    if (only && !name.startsWith(only)) continue;
    for (const width of widths) {
      const image = sharp(path.join(dir, source)).resize(width);
      await save(await image.png({ compressionLevel: 1 }).toBuffer(), name + '-' + width, 62, webp.includes(width) ? 80 : 0);
    }
  }
  for (const width of portrait) {
    if (only && !'sam-bhullar'.startsWith(only)) continue;
    let image = sharp(path.join(dir, 'sam-bhullar.jpg'));
    if (width !== 781) image = image.resize(width, width, { kernel: 'lanczos3' });
    await save(await image.png({ compressionLevel: 1 }).toBuffer(), 'sam-bhullar-' + width, 68, 85);
  }
})();
