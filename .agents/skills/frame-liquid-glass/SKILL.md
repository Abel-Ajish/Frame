---
name: frame-liquid-glass
description: Design and implement FRAME photo-editor interfaces using an Instagram-inspired aurora palette and restrained Liquid Glass surfaces, fluid motion, and accessible contrast.
---

# FRAME Aurora Glass UI Skill

Use this skill when changing the FRAME photo editor's visual design, interaction motion, navigation, panels, gallery, or responsive behavior.

## Visual direction
- Keep this an original photo-studio interface, not an Instagram clone. Borrow expressive gradients, confident typography, generous image space, rounded controls, and lively transitions.
- Palette: near-black ink backgrounds; plum/violet ambient light; pink and coral accents; a small amount of cool blue; warm white text. Use gradients for primary actions and active states, not every surface.
- Use glass selectively for functional layers: sticky navigation, floating editor toolbar, transient dialogs, and toasts. Use quieter surfaces for the photo canvas and editing content so the image stays the focus.
- Glass recipe: translucent dark fill, 1px soft white edge, inner highlight, backdrop blur and saturation, restrained shadow. Provide a solid translucent fallback when backdrop-filter is unavailable.
- Preserve text contrast and keyboard focus rings. Avoid important text over busy transparent backgrounds.

## Motion language
- Use spring-like easing with cubic-bezier(.16,1,.3,1) for entering screens, panels, and active navigation.
- Use short press feedback, gentle lift on hover, and subtle scale on active controls. Avoid large bounces or perpetual animation.
- Animate Editor/Gallery transitions, modal entry, floating toolbar appearance, and image arrival.
- Respect prefers-reduced-motion: reduce; remove non-essential motion.

## Layout and responsive rules
- Keep the photo preview as the dominant visual area.
- Keep editing controls grouped in a legible inspector; on tablet/mobile stack the inspector below the canvas.
- Keep navigation and floating tools usable at narrow widths; never let blur reduce readability.
- Retain keyboard shortcuts, crop/export behavior, local-only photo storage, and gallery compatibility.

## Quality gate
1. Check desktop, tablet, and narrow mobile widths.
2. Verify active, hover, focus, and disabled states.
3. Verify contrast over light and dark photographs.
4. Check reduced-motion behavior.
5. Run build and lint/test commands; fix regressions before pushing.
6. Open the deployed site and verify navigation, upload, editing, export, and gallery flows.

## References
- Apple Liquid Glass overview: https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass
- Apple HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials
- Apple Adopting Liquid Glass: https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
- Vercel React Best Practices: https://vercel.com/blog/introducing-react-best-practices

Apple's guidance is design inspiration: keep Liquid Glass in the functional layer and avoid coating the photo/content layer in decorative blur.