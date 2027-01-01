# sambhullar-site
Sam Bhullar: Pearland and Brazoria County, Texas

## Changing the banner or the portrait
Visitors download small AVIF and WebP copies, not `hero.jpg` or `sam-bhullar.jpg`. After replacing either file, make the copies again, or the old picture keeps showing:

    npm install sharp
    node make-images.js

Then commit everything in `assets/`. Keep `hero.jpg` at 2560 x 1440 and `sam-bhullar.jpg` at 781 x 781.

The Texas flag flies from a pole that is out of the frame on the right: blue stripe and star on the right, white over red on the left, and no pole showing. Tablets crop the right side, so they have their own pictures with a smaller flag: `hero-tablet.jpg` (861 to 1102 px wide) and `hero-tablet-small.jpg` (560 to 860 px wide). When the banner changes, change those two as well.

## Fonts
Every page carries small built-in copies of the fonts, holding only the characters it uses now. Any other character loads from `fonts/` by itself, so normal text edits need nothing extra.
