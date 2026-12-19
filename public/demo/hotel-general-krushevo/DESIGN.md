# Хотел Генерал Крушево · design notes

Status: **design only**, not implemented. Slug `hotel-general-krushevo`, page will live at `/demo/hotel-general-krushevo`.
Inspiration: Dribbble "Valora Heights – Luxury Hotel Website Design" (editorial luxury hotel layout: big serif headlines, full-bleed hero with a floating booking bar, rounded photo cards, thin gold rules, calm dark/cream rhythm). We borrow the mood and layout ideas, not the content or assets.

Language: Macedonian (Cyrillic) as the main language in the kit's `sr` slot (button label `МК`, `data-l="sr"`), English in `data-en`, `<html lang="mk">`. Reuse the Macedonian kit label overrides from `mount-log-cabin` (`text.sr`), changing "Кабината" to "Хотелот" in `over`.

Theme: **Winter + minimal luxury**, driven by the logo and the hero photo (hotel lit at night in deep snow, pine forest).

## Palette (from the logo)

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#121A22` | logo background navy; dark sections, body text on light |
| `--navy-2` | `#1B2631` | cards on dark, nav solid |
| `--pine` | `#1E6B3F` | logo green; buttons, icons, links |
| `--pine-deep` | `#123F27` | hover, offers overlay tint |
| `--gold` | `#C9A54C` | logo plaque; `<em>` in headings, rules, stats numerals, kicker |
| `--gold-soft` | `#E3CC8A` | gold on dark backgrounds (AA on `--ink`) |
| `--cream` / `--paper` | `#F5F0E6` / `#FBF8F2` | light sections |
| `--line` | `rgba(18,26,34,.12)` | hairlines |
| `--muted` | `#6B7178` | secondary text on light |

Contrast checks to do at build: `--gold` on `--ink` ≈ 7:1 (ok), white on hero gradient, `--pine` buttons with white text ≈ 6:1 (ok).

## Typography

- Display: **Cormorant Garamond** 500/600 (has Cyrillic), large, tight (`line-height:.95`, `letter-spacing:-.02em`), italic for `<em>`.
- Text: **Manrope** 400/500/600 (has Cyrillic), 17px / 1.6.
- Kicker: Manrope 600, 12px, uppercase, `letter-spacing:.28em`, gold, with a 40px gold rule before it (echoes the rules beside "КРУШЕВО" in the logo).

## Motion

Slow and calm (winter / luxury): hero zoom-out 1.08 → 1 over 18s; `.rv` reveal 1s `cubic-bezier(.2,.7,.2,1)`, stagger 90ms; subtle falling-snow layer on the hero only (CSS, ~40 dots, transform-only, off for `prefers-reduced-motion`); card hover lift 4px + image scale 1.04; gold underline grows on nav link hover.

## Photos (in `photos/`)

| File | Content | Planned use |
|---|---|---|
| `hero-exterior-night-snow.webp` | hotel at night in snow, balconies lit | hero (`object-position:55% 45%`), contact |
| `logo.webp` | full logo on navy | footer mark, favicon source; nav uses a simplified inline SVG (roof + pine) |
| `restaurant-bar.webp` | bar with lit wooden shelf wall | intro bento, experiences big card |
| `dining-hall.webp` | large dining hall | offers banner background, strip |
| `room-triple.webp` | attic room, three single beds | stay card |
| `bathroom-marble.webp` | marble bathroom, wood vanity | stay strip, bento |
| `stained-glass-wall.webp` | stained-glass mural in the hall | intro bento accent, strip |

Missing (placeholders until the hotel sends them): double room photo, view from the balconies, daytime exterior, breakfast. Optional openly licensed (Wikimedia Commons, credited in footer) Krushevo landscape or Makedonium for the experiences section, never presented as the hotel.

## Sections and copy (MK / EN)

1. **Nav** · brand mark + „Хотел Генерал“ · links: Хотелот / The hotel, Соби / Rooms, Ресторан / Restaurant, Понуди / Offers, Контакт / Contact · `МК | EN` · button „Резервирај“ / Book.
2. **Hero** · kicker „Крушево · Македонија · Хотел“ · h1 „Зима меѓу <em>боровите</em> на Крушево“ / Winter among the pines of Krushevo · line „Топли соби, ресторан и мир во највисокиот град во Македонија.“ / Warm rooms, a restaurant and quiet in the highest town in North Macedonia. · glass booking bar (Пристигнување, Заминување, Гости, „Провери достапност“).
3. **Stats** · only real facts. Known now: ✓ Ресторан и бар (Restaurant & bar). Everything else is a placeholder: rating + platform, number of rooms, capacity, altitude of the hotel. If fewer than three real facts at build time, drop the band.
4. **Intro** · kicker „Добредојдовте во Хотел Генерал“ · h2 „Планински хотел со <em>топла</em> душа“ · lead: short description from the hotel (PLACEHOLDER, ask the owner; do not write claims). Bento: restaurant-bar (large), stained-glass-wall, bathroom-marble.
5. **Rooms** `section.dark#sobi` · one `.stay` card per room type. Known: „Трокреветна соба“ / Triple room (photo, TV, bathroom from photos). Other types, sizes, prices: PLACEHOLDER „цена на барање“. `.strip`: room, bathroom, stained glass, dining hall. Note: „* Демо: цените се примери и лесно се менуваат.“
6. **Restaurant / experiences** `#restoran` · big card dining-hall „Ресторан и бар“ · icon cards for things that are true of the town (Makedonium, Ilinden 1903 history, paragliding, ski slope), each worded as "nearby in Krushevo" and confirmed with the owner before shipping (PLACEHOLDER for distances).
7. **Winter offers** `section.winter#ponude` · background dining-hall or hero with `--pine-deep` overlay · 3 offers: „Викенд за двајца“, „Зимски одмор среде недела“, „Семеен пакет“, all marked „демо пример“.
8. **Direct booking** `#rezervacija` · „Резервирајте директно, без посредници“ · kit calendar + sticky summary (photo room-triple), commission-saving line kept.
9. **Contact** `#kontakt` · phone, Viber/WhatsApp, Instagram, address: all PLACEHOLDER (not provided). Map: Google Maps search „Хотел Генерал Крушево“.
10. **Footer** · big wordmark „Хотел <em>Генерал</em>“, logo, tagline „Крушево · Македонија“, „Демо веб-страница од Luna Digital · lunadigital.pro“.
11. **Demo badge** bottom-left.

## Placeholders to fill before sending

Rating and review count, number and types of rooms, capacity, prices, description text, amenities list, phone, Viber/WhatsApp, Instagram, email, exact address, extra photos (double room, view, daytime exterior), distances to town sights.
