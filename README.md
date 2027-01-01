# sambhullar-site
Sam Bhullar: Pearland and Brazoria County, Texas

## Changing the banner or the portrait
Visitors download small AVIF and WebP copies, not `hero.jpg` or `sam-bhullar.jpg`. After replacing either file, make the copies again, or the old picture keeps showing:

    npm install sharp
    node make-images.js

Then commit everything in `assets/`. Keep `hero.jpg` at 2560 x 1440 and `sam-bhullar.jpg` at 781 x 781.

The Texas flag flies from a pole that is out of the frame on the right: blue stripe and star on the right, white over red on the left, and no pole showing.

Phones and tablets (up to 1102 px wide) show the same banner in layers, so the whole picture fits every screen: `hero-layer-flags-phone.webp` or `hero-layer-flags-tablet.webp` at the top and `hero-layer-landmarks.webp` at the bottom, each 2560 px wide with a clear background. When something in `hero.jpg` changes, change it in those files as well.

## Fonts
Every page carries small built-in copies of the fonts, holding only the characters it uses now. Any other character loads from `fonts/` by itself, so normal text edits need nothing extra.
