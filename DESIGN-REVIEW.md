# Cinematic design review

## Existing project

The previous cinematic version used a long homepage and a separate menu. The current version has dedicated Home, About, Gallery, Visit and Menu pages. The menu groups entries into Food and Drinks. Navigation includes mobile expansion, current-page highlighting, a gallery lightbox, map and WhatsApp links, and back-to-top links.

The menu inventory is Beef Lasagna, Tiramisu, Caramel Macchiato, Matcha Latte, Iced Taro Latte and Strawberry Smoothie. No prices or descriptions were supplied. The existing café imagery is illustrative, and the menu images are reference images. The original assets, including unused photographs, are retained.

The earlier experiment supplied the full-frame hero, local typography, lightbox, parallax and repeatable reveals. Its repeated card treatment and similar section compositions left room for a more photographic editorial presentation.

## Direction

The design takes inspiration from the clarity and pacing of Apple's official website. BLU retains its own wordmark, warm ivory, bronze accents and charcoal surfaces. A full-frame hero introduces the tagline, while the About spread pairs a large photograph with an asymmetric text column. The gallery uses a sticky lead photograph on wider screens and a compact arrangement on mobile. The menu uses open editorial rows on desktop and larger stacked images on phones.

Navigation remains ordinary HTML. Subtle page arrivals, hover feedback, a reading indicator, repeatable reveals and restrained hero movement provide continuity. Reduced-motion preferences disable the motion effects. Responsive photo variants and reserved image dimensions reduce transfer size and layout shifts.

## Review

Both pages were rendered in headless Edge at 1440, 1280, 768, 390 and 360 pixels. The desktop and mobile compositions were visually reviewed. Checks covered image decoding, horizontal overflow, menu inventory, navigation and category links, mobile navigation, gallery opening and closing, repeated reveal and exit, and reduced-motion behavior. Map and WhatsApp link destinations were checked in the page.

Rapid navigation exposed an interrupted native page transition during review. The final design uses a lightweight page-arrival animation with normal navigation instead.

## Limitations

The Google Maps link searches the supplied address. An exact business pin was not independently verified. External WhatsApp delivery was not tested. The photographs are illustrative and their public-use rights have not been established. No physical-device performance measurements or independent accessibility audit were performed.
