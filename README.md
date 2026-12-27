# sambhullar-site
Sam Bhullar: Pearland and Brazoria County, Texas

## Changing the banner or the portrait
Visitors download small AVIF and WebP copies, not `hero.jpg` or `sam-bhullar.jpg`. After replacing either file, make the copies again, or the old picture keeps showing:

    npm install sharp
    node make-images.js

Then commit everything in `assets/`. Keep `hero.jpg` at 2560 x 1440 and `sam-bhullar.jpg` at 781 x 781.

## Fonts
Both pages carry small built-in copies of the fonts, holding only the characters the pages use now. Any other character loads from `fonts/` by itself, so normal text edits need nothing extra.
