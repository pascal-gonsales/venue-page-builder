# Customization Guide

Rebrand this page for a real venue by swapping a fixed set of template variables. No logic changes are needed. Files: `index.html`, `styles.css`, `app.js`.

The demo ships as **Northstar Demo Bistro** in **Demo City** with synthetic data. Replace it value by value.

---

## 1. Venue identity (`index.html`)

| Where | What to change |
|---|---|
| `<title>` and `<meta name="description">` | Venue name, neighborhood, one-line pitch. Keep the description under about 155 characters. |
| Open Graph and Twitter meta | Title, description, and image URL. |
| `<link rel="canonical">` and `og:url` | Your real domain. |
| JSON-LD block | Name, address, phone, email, image, cuisine. |
| Language toggle | Keep or remove the EN/FR buttons depending on your market. |
| Sticky quick bar (`.quick-bar`) | Max-capacity number, package count, neighborhood. |

## 2. Hero (`index.html`)

| Variable | Notes |
|---|---|
| Hero background image | Swap the `<img src>` inside `.hero-bg-pic`. |
| Logo text | `.hero-logo`. Replace text or drop in an `<img>` logo. |
| Tagline (three lines) | The three `.char-line` spans. Keep them short and sensory; the reveal animates word by word. |
| Sub-line | `.hero-sub`. |
| CTA label | The text in `.hero-cta`. |
| Availability lozenge | `.live-avail` copy. |

## 3. Gallery (`index.html`)

- Five `.swiper-slide` anchors. Each has a large lightbox image (`href`), a thumbnail (`img src`), `alt` text, and a `.slide-label`.
- Section heading: `#gallery-title` and its italic sub-line.

## 4. Packages (`index.html` + `app.js`)

Two places must stay in sync, linked by the `data-pkg` attribute.

**In `index.html`** (the four `.pkg-card` articles): name, price label, three bullet points, and the icon SVG. The center card carries `.pkg-popular` and the `.pkg-ribbon` ("MOST POPULAR"). Move the ribbon by moving that class to a different card.

**In `app.js`** (the `PACKAGE_DETAILS` object, per language): for each package key, the modal `name`, `price`, `pitch`, and the detail `sections`. **The keys must match the `data-pkg` values** in the HTML and the `<option value>` values in the package `<select>`.

The four demo keys are `reception`, `seated`, `tasting`, `private-room`. Rename them consistently across all three spots, or just edit the content under the existing keys.

The enhancements block below the grid (`.enh-item`) holds four add-on labels.

## 5. Capacity (`index.html`)

Three `.cap-panel` blocks (Seated, Cocktail, Private Room). Each `.cap-room` has a big number (`.cap-num`), a room label, and a one-line description. Tab labels live in the `.cap-tab` buttons. If you change the tab `data-cap` values, match them to the panel `data-panel` values.

## 6. Inquiry form (`index.html` + `app.js`)

| Variable | Where |
|---|---|
| Form endpoint | The `<form action>`. Replace `https://formspree.io/f/YOUR_FORM_ID` with your real Formspree endpoint. |
| Email subject | The hidden `_subject` input. |
| SLA note | `.inq-sla`. |
| Quick-pick date chips | The `.date-chip` buttons: `data-date`, labels, and `aria-label`. |
| Guest slider range | `min` / `max` / `value` on `#guestSlider` and the tick labels. |
| Occasion and package options | The two `<select>` lists. |
| Privacy line | `.inq-privacy`. |

URL pre-fill is built in: `?date=2026-09-19&guests=30&occasion=wedding&package=tasting` fills the form on load. UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`) pass through to the submission.

## 7. Footer (`index.html`)

Venue name and tagline, direct phone, email, and location lines. Keep or adjust the maker credit (`.foot-demo-note`).

---

## 8. Brand colors (`styles.css`)

All colors are CSS variables in the `:root` block. Swap these to rebrand:

```css
:root {
  --brand-deep: #14181F;   /* deepest background / overlay */
  --brand:      #1F2A3A;   /* primary surface */
  --brand-light:#33455C;   /* lighter surface */
  --accent:     #C9A961;   /* accent / CTA */
  --accent-bright: #E8C97E;
  --cream:      #F5F1E8;   /* text on dark */
  --cream-dim:  #C9C4B6;
  --ink:        #14181F;   /* text on accent */
}
```

`--accent` drives every call to action and highlight. `--cream` and `--brand-deep` are tuned for contrast and usually stay put.

### Color themes (`colorways/`)

Three ready-made palettes ship in `colorways/`. A small loader in `<head>` reads a `?theme=` query parameter and, only if it matches a known name, appends that stylesheet after `styles.css` so its `:root` variables win the cascade.

| Query | File | Palette |
|---|---|---|
| `?theme=charcoal` | `colorways/charcoal.css` | Charcoal + rust |
| `?theme=navy` | `colorways/navy.css` | Navy + gold (matches the shipped default) |
| `?theme=burgundy` | `colorways/burgundy.css` | Burgundy + cream |

If `?theme=` is absent or not one of these three names, the loader does nothing and the default `:root` palette in `styles.css` applies (no broken stylesheet link). Each colorway overrides the same variable names listed above, so adding your own theme is a matter of dropping a new `colorways/<name>.css` and registering it in the loader's `THEMES` map.

### Fonts

Default is Cormorant Garamond (serif) plus Inter (sans), set in `:root` (`--serif`, `--sans`) and imported in `<head>`. To change, swap the Google Fonts link and the two variables.

### Pattern divider

The thin diamond band between sections is a single inline SVG on `.pattern-divider`. Recolor it, swap it, or remove the three `<hr class="pattern-divider">` tags to drop it.

---

## 9. Copy and translation (`app.js`)

All on-page strings live in the `I18N` object (`en` and `fr` maps), keyed by the `data-i18n` attributes in the HTML. To edit a string, change it in both language maps. To run a single language, leave only that map and remove the language toggle from the HTML.

---

## Pre-deploy checklist

- [ ] Form endpoint replaced (no `YOUR_FORM_ID` left).
- [ ] All images load (no 404s in the browser console).
- [ ] Tagline lines approved.
- [ ] Four packages updated in both `index.html` and `app.js`.
- [ ] Capacity numbers correct for all three tabs.
- [ ] Footer contact is the venue's real contact.
- [ ] Meta description is under about 155 characters and names the offering and area.
- [ ] Open Graph image URL points at a real, public image.
