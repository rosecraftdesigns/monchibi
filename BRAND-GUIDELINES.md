# Monchibis — Mosslight Hollow Brand Guidelines

Version 1.0 · July 2026

## Brand idea

**A small bright friendship in a deep green world.** Monchibis turns a short break into a gentle adventure: creatures work independently, but every cheer and choice makes the grove feel more alive. The identity should balance three qualities: **cozy, spirited, and collectible**.

### Personality

- **Warm, never babyish:** rounded forms and kind language, supported by confident contrast and sturdy typography.
- **Magical, never ornate:** one memorable star, one leaf, one crescent; avoid decorative fantasy clutter.
- **Playful, never noisy:** tactile interactions and moments of surprise, with calm space between rewards.
- **Premium, never corporate:** handmade edges, material texture, authored illustration, and consistent rules.

## Identity system

The master lockup lives at `public/brand/mosslight-logo.svg`. The emblem lives at `public/brand/mosslight-mark.svg`. The concept board at `public/brand/brand-concept.png` records the original visual direction; production should use the SVG assets.

The emblem combines four story cues:

1. **Leaf ears** — every Monchibi belongs to the living Hollow.
2. **Round spirit silhouette** — companionship and collectibility.
3. **Sunseed star** — effort, progress, and the player’s spark.
4. **Crescent grove** — shelter, cycles, rest, and return.

### Logo use

- Use the horizontal lockup above 180 px wide. Use the emblem alone below that size.
- Keep clear space equal to one emblem eye on every side.
- Minimum sizes: lockup 180 px digital; emblem 24 px digital.
- Preferred background: Moon Cream. On dark surfaces, use a one-color Moon Cream version.
- Do not stretch, rotate, recolor individual pieces, add glow, outline the wordmark, or place it over busy creature art.
- “Monchibis” is the product name. “Mosslight Hollow” is the world/edition name and remains secondary.

## Color

| Token | Hex | Role |
|---|---:|---|
| Deep Moss | `#173F35` | Brand mark, display type, primary dark surfaces |
| Fern | `#3E7251` | Secondary actions, foliage, supportive emphasis |
| Sunseed Gold | `#F2B84B` | Progress, reward, selected state, star motif |
| Moon Cream | `#FFF4D6` | Primary canvas and reversed marks |
| Berry Coral | `#E86C5B` | Cheer, delight, urgent-but-safe prompts |
| Twilight Navy | `#24324A` | Legendary/fusion systems and deep contrast |

Use Deep Moss and Moon Cream as the default pair. Sunseed Gold should occupy less than 10% of a screen so it retains reward value. Berry Coral signals warmth or action, not errors. Each element family may own a local accent, but system navigation never changes color by element.

Accessibility: body copy must meet WCAG AA (4.5:1); large text and controls must meet 3:1. Never communicate element, rarity, cooldown, or selection by color alone.

## Typography

### Mosslight Display

`public/brand/mosslight-display.woff2` is the custom brand face. It is a renamed and reshaped OFL derivative with widened round forms and a slightly compressed cap height. Use weight 900 only.

Use for the logo fallback, H1/H2, chapter titles, creature names, evolution reveals, and major reward numerals. Use sentence case for UI headings and uppercase only for short identity lines. Recommended tracking: `-0.025em` for headings; `0.06em` for uppercase labels.

### UI sans

Geist remains the interface and reading face. Use 650–850 for interactive labels and 400–550 for prose. Minimum UI text is 12 px; body copy is 16 px. Never set paragraphs in Mosslight Display.

The font source and license notice are in `public/brand/OFL.txt`. The reproducible build script is `tools/build_mosslight_font.py`.

## Iconography

The sprite at `public/brand/icons.svg` includes: `home`, `guide`, `fusion`, `help`, `opening`, `cheer`, `seed`, `timer`, and `team`.

- Canvas: 24 × 24; default display: 18–20 px.
- Stroke: 1.8 px, round cap and join. Filled shapes are reserved for stars/seeds and selected emphasis.
- Icons support text; they do not replace labels in primary navigation.
- Use one icon per action. Avoid emojis and unrelated third-party icon styles.
- New icons must read as silhouettes at 16 px and share the same optical weight.

## Illustration and motion

Creature art is soft-edged, readable in silhouette, and richer in detail with each evolution. Backgrounds should frame battle readability with a quiet center and detailed perimeter. Use paper, moss, bark, water, and warm light as material cues; avoid glassy sci-fi panels.

Motion follows **anticipation → action → settle**. Small interactions run 140–220 ms; reveals run 450–900 ms. Evolution and fusion may take 2–4 seconds and must be skippable after first viewing. Respect reduced-motion preferences. Reward motion moves outward/upward; rest motion drifts downward or breathes in place.

## Voice

Write like a calm field guide who genuinely likes the creatures.

- Prefer verbs: **choose, cheer, invite, grow, discover, rest**.
- Say “invite” rather than “buy”; “team” rather than “loadout”; “form” rather than “tier.”
- Keep buttons to 2–4 words and helper text to one thought.
- Celebrate choices without manufactured urgency. Never use streak loss, shame, or “limited time” pressure in the core experience.

Examples: “Your team is ready.” “The Hollow kept growing while you rested.” “A new path is listening.”

## Brand QA checklist

- Correct logo variant and clear space
- Mosslight Display limited to display roles
- Icon comes from the Mosslight pack and includes a visible label
- Gold still reads as a reward, not general decoration
- Touch targets are at least 44 px and keyboard focus is visible
- Copy is warm, direct, and free of pressure tactics
- Motion is brief, meaningful, and reduced-motion safe

