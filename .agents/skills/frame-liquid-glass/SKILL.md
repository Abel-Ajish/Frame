---
name: frame-liquid-glass
description: Maintain FRAME's photography-first design system with restrained Liquid Glass only for floating photo tools and overlays.
---

# FRAME Design Skill

Before changing FRAME visuals, read the repository-root DESIGN.md. It is the authority for palette, typography, layout and motion.

Reference source: https://github.com/VoltAgent/awesome-design-md. FRAME's design system is an original adaptation of its Pinterest, Dribbble and Apple analyses—not a copy of any one brand.

## Non-negotiable visual rules
- The photograph is the main visual. The interface must support it, not compete with it.
- No decorative gradient backgrounds, neon glows, oversized marketing hero copy in the editor, all-glass panels, or generic stacks of rounded cards.
- Keep navigation, inspector and dialogs opaque. Reserve glass for the floating toolbar over the photo and brief overlays.
- Use the neutral palette, small pink accent and sans-serif typography defined in DESIGN.md.
- Keep the desktop editor compact: large preview, narrow inspector, no unnecessary vertical hero space.
- Prefer real visual hierarchy, consistent spacing, hairline dividers and clear labels.
- Keep animations subtle and short; respect reduced motion.

## Functional safeguards
Do not break local-only image handling, canvas adjustments, compare, crop ratios, undo/redo, export formats, or IndexedDB gallery compatibility when editing the UI.

## Required checks
- Inspect desktop, tablet and mobile layouts.
- Check the empty state and a real uploaded photo.
- Exercise crop, presets, sliders, compare, export and gallery.
- Check keyboard focus and reduced motion.
- Run lint/build checks and open the production deployment in Agent Chrome after every push.
## Appearance modes

- Implement both light and dark themes with the header toggle.
- Persist the user's choice locally as `frame-theme`; default to light for first-time visitors.
- Apply theme tokens to every interface surface: editor stage, inspector, controls, gallery, crop dialog, toasts and empty states.
- Never invert the photo canvas or alter exported image pixels when changing the interface theme.
- Verify the choice survives refresh and the toggle remains accessible at mobile widths.
