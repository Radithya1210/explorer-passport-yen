# YEN Design System

## Reference direction
The supplied personal website source is the visual reference. YEN adopts its dark cosmic canvas, restrained glassmorphism, compact floating navigation, cool blue/cyan gradient accents, subtle borders, and Geist/Space Grotesk typography. The implementation is an adaptation for YEN's information architecture, not a copy of the portfolio's personal content.

## Tokens
- Canvas: `#030712`
- Surface: `rgba(10, 15, 29, .78)`
- Raised surface: `rgba(15, 23, 42, .86)`
- Primary text: `#f8fafc`
- Muted text: `#94a3b8`
- Blue: `#2563eb`
- Cyan: `#06b6d4`
- Violet: `#7c83ee`

## Rules
1. Use the shared tokens in `src/index.css`; avoid introducing one-off colors without a reason.
2. Prefer subtle 1px borders and low-contrast glass surfaces over heavy shadows.
3. Keep navigation, cards, forms, and page headings consistent across routes.
4. Keep motion short and restrained; honor `prefers-reduced-motion`.
5. Preserve semantic controls, keyboard focus, and mobile navigation.
6. Keep page-specific data and state in page/context modules, not in global styles.
