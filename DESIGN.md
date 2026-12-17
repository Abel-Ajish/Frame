# FRAME — Design system

FRAME is a focused photo editor, not a marketing page or a social-media feed. The photograph is the hero. Keep the surrounding interface quiet, precise and useful.

## Reference basis

This is an original adaptation informed by the photography-first Pinterest design analysis, the restrained gallery and accent treatment in the Dribbble analysis, and Apple's image-led, minimal chrome principles from VoltAgent's awesome-design-md collection.

Reference analyses:
- https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/pinterest/DESIGN.md
- https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/dribbble/DESIGN.md
- https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md

Do not copy any reference brand wholesale. Use the principles below as FRAME's own system.

## Brand character
- Photography-first, calm, direct, tactile and editorial.
- Avoid generic AI-generated styling: no ambient gradient backgrounds, oversized marketing taglines inside the editor, stacks of rounded cards, decorative glowing borders, random icons, or excessive uppercase micro-labels.
- Prefer real hierarchy and alignment over decorative effects.
- Use clear names for actions and controls. Keep interface copy short and practical.

## Colour

| Token | Value | Use |
|---|---|---|
| App background | #F4F3F1 | Warm neutral workspace |
| Surface | #FFFFFF | Inspector, dialogs |
| Soft surface | #F8F7F5 | Presets and quiet controls |
| Preview surface | #E9E8E5 | Image stage background |
| Primary ink | #171717 | Headlines and primary action |
| Body | #383735 | Control labels |
| Muted | #777570 | Secondary information |
| Hairline | #E3E1DC | Dividers and outlines |
| Accent | #E94C89 | Selection, focus and a few high-signal details |
| Accent soft | #FBEAF1 | Selected preset state |

The accent is not a background theme. Most controls remain neutral. Never add pink-purple-blue gradients to the page.

## Typography
- Use DM Sans / system sans for all app UI.
- Use DM Mono only for compact technical metadata such as dimensions, shortcut hints and small section labels.
- Main workspace title: 24–28px, semibold, tight tracking.
- Panel title: 18–20px, semibold.
- Body and control labels: 11–13px; do not shrink essential labels to tiny uppercase text.
- Avoid display serifs in the editing workspace.

## Shape, spacing and surfaces
- Main workspace panels: 8–10px radius, thin neutral border, no visible shadow unless needed for separation.
- Buttons: 6–8px radius; icon-only controls use a compact square hit area.
- Preset controls: 6px radius, neutral fill; selected state uses a light accent tint and clear border.
- Use an 8px / 12px / 16px / 24px spacing rhythm.
- Do not put every group in a card. Use hairline dividers to organize the inspector.

## Liquid-glass motion and material
- Reserve translucent blur for the floating toolbar over the image and brief overlays only.
- Keep the nav, inspector, dialogs and gallery opaque and readable.
- Toolbar: translucent charcoal, subtle 1px light edge, 16–20px backdrop blur, restrained shadow.
- Motion: 140–200ms ease for button feedback; 180–240ms for toolbar and screen content. Use only a few pixels of travel.
- No pulsing, shimmering, neon glow, large bounce or background movement.
- Respect prefers-reduced-motion.

## Layout
- Header is a simple horizontal app bar with wordmark and Editor / Gallery navigation.
- No large marketing hero in the editing view. Use a compact Editor heading and file name.
- Main editor: large preview on the left, narrow inspector on the right.
- The image stage is the dominant surface. Use a neutral stage background to frame both light and dark photos.
- Inspector groups: Presets, Fine Adjustments, Export. Keep export controls anchored at the bottom.
- Gallery is a straightforward responsive image grid; allow the photos to establish the visual rhythm.

## Responsive behaviour
- Desktop: preview and 300–320px inspector side-by-side.
- Tablet: preserve the preview as the first and largest region; inspector may become a second column or stack beneath it.
- Mobile: stack preview then inspector, compact the toolbar, preserve clear labels and touch targets. Hide nonessential header metadata before allowing nav overlap.

## Quality gate
1. Check the app at 1280px, 768px and 390px widths.
2. Test the empty editor, uploaded image, long file name, all adjustment controls, crop dialog, export and gallery.
3. Inspect the UI over both bright and dark source photographs.
4. Check focus-visible and disabled controls.
5. Verify reduced-motion styles.
6. Run lint and production build, then verify the deployed app in Agent Chrome.
## Appearance themes

FRAME supports both light and dark themes. The theme button sits in the app header and the selection is persisted locally under `frame-theme`.

Dark theme tokens:
- App background: `#151514`
- Surface: `#20201F`
- Soft surface: `#292826`
- Preview stage: `#111110`
- Primary ink: `#F1F0EC`
- Body: `#D1CFC9`
- Muted: `#AAA69E`
- Hairline: `#393834`
- Accent: `#F078A5`
- Accent soft: `#402632`

Dark mode keeps the same hierarchy and spacing. Do not invert photographs, canvas pixels or saved exports; only the surrounding interface changes. Check the inspector, crop dialog, gallery, inputs, empty state and toolbar in both themes. Keep the selected theme after refresh and ensure the mobile header does not wrap.

## Expanded editing controls

- Exposure is a separate brightness adjustment with a neutral midpoint.
- Soft focus is a subtle blur effect; do not make it the default.
- Text overlay is optional and rendered into the exported image. Keep its controls compact: text, colour and size.
- Creative presets include Portrait, Noir, Pastel, Crisp, Matte and Dream. Presets must be reversible through history and reset.
- Crop choices include common social, portrait, landscape and square ratios.
- When saving an edit, preserve both the original source and the rendered preview so reopening an edit never applies its adjustments twice.
