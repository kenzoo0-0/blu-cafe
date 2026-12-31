# BLU Coffee & Kitchen

Phase 1 is a static café website preview built with HTML, CSS and JavaScript.
Open `index.html` locally in a browser. The Menu link opens `menu.html`.
JavaScript is required for the configured
content, navigation interactions and gallery viewer. No installation or backend
is required.

## Edit content

Edit `config.js` to update the brand, tagline, hero, about text, menu, gallery
and visit information. The page reads this file before `content.js` renders it.
Menu entries use the `category` IDs in `menuCategories` to group the menu page.
`script.js` handles navigation and the gallery viewer. `styles.css` contains
the responsive styles and color palette.

## Unconfirmed information

- Add verified menu entries to `menu` using `name`, `price`, `description`
  and `image` fields. The image takes `src`, `alt`, `width` and `height`.
- Fill in `location.city`, `country`, `address` (an array of lines) and
  `mapsUrl` when confirmed.
- Add confirmed `hours` rows with `days` and `time`, and update
  `hoursSummary` and `hoursPlaceholder` as appropriate.
- Fill in `contact.email`, `whatsapp` (international digits only) and
  `instagramUrl` when supplied. Maps and Instagram links must use HTTPS.
- Update the footer notice once the preview is ready for a different status.

## Visual assets

`assets/blu-logo.svg` is a temporary text-based logo. Replace it with an
approved logo when available and update `logo` in the configuration.
The menu images in `assets/images/` are optimized illustrative references
from the local `Menu/` folder. They do not establish product availability,
ingredients or pricing. Confirm image usage rights before any public release.
The existing café photographs are illustrative references, not photographs
of the BLU premises. Replace them with approved images when available.
Keep image paths relative to `index.html` and update their descriptions and
dimensions in the configuration. The existing fonts are loaded locally.
