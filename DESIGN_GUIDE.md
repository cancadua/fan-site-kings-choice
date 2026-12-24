# Design guide

One calm, warm look for every page: a dark brown room, slightly lighter cards, and gold only for
actions, active items and small marks.

## Tokens (`src/styles/_variables.scss`)

| Token                         | Use                                                      |
| ----------------------------- | -------------------------------------------------------- |
| `$page`                       | Page background and insets inside a card (notes, fields) |
| `$band`                       | Every second section of the home page                    |
| `$card`, `$line`              | Card background and its 1px border                       |
| `$text`, `$muted`             | Main text, labels and subtitles                          |
| `$gold`                       | Buttons, active tab, list dots, links                    |
| `$good`, `$danger…`           | Populated cities, losses and errors                      |
| `$font-heading`, `$font-body` | Lora 700 for titles, Mulish for everything else          |

Don't write colors in component files; use a token.

## Building blocks

- `.page` + `.page-header`: a page without artwork (h1 and one line of intro).
- `app-nav-hub`: event and knight pages. Artwork (or a flat band with the icon), key facts, tabs.
- `.card` or `app-content-section`: one card per section, `h2` inside.
- `app-content-step`: one card per checklist step.
- Mixins in `_mixins.scss`: `card`, `card-link`, `button-primary`, `button-secondary`, `field`,
  `tab-row` / `tab`, `dot-list`, `heading`, `page-title`, `focus-ring`.
- Alliance pages include `alliance-page` from `_alliance-page.scss`.

## Rules

- Sentence case; no uppercase text, letter-spacing or text shadows.
- Icons come from `app-icon`; no emoji.
- Body text is 16px, the smallest text 13px. Touch targets are at least 44px.
- Artwork sits only at the top of a page or in a thumbnail, always darkened under text.
