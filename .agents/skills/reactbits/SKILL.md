---
name: reactbits
description: >-
  Comprehensive guide and catalog for using React Bits components and pro blocks.
  Provides direct access and instructions for 101 animation components in reactbits-starter-main
  and 158 full page section blocks in reactbits-pro-main located at D:\profile\ui-project.
---

# React Bits Skill & Component Catalog

This project has access to the full **React Bits Starter (101 animation components)** and **React Bits Pro (158 section blocks)** locally at `D:\profile\ui-project`.

## Local Resource Paths
- **React Bits Starter (Tailwind + Motion/WebGL/Canvas)**:
  `D:\profile\ui-project\reactbits-starter-main\tw\`
- **React Bits Starter (Vanilla CSS)**:
  `D:\profile\ui-project\reactbits-starter-main\css\`
- **React Bits Pro (Full Page Section Blocks)**:
  `D:\profile\ui-project\reactbits-pro-main\`

---

## 1. React Bits Starter Components (`reactbits-starter-main\tw\`)

Use these 101 animation components for interactive hero sections, cards, texts, backgrounds, and cursor effects:

### Text & Reveal Effects
- `3d-letter-swap.tsx`, `3d-text-reveal.tsx`, `glitch-text.tsx`, `neon-reveal.tsx`
- `particle-text.tsx`, `pixel-reveal.tsx`, `staggered-text.tsx`, `text-cube.tsx`, `text-path.tsx`, `text-scatter.tsx`

### Shaders, Canvas & Ambient Backgrounds
- `silk-waves.tsx`, `shader-reveal.tsx`, `shader-waves.tsx`, `shader-card.tsx`
- `aurora-blur.tsx`, `black-hole.tsx`, `black-hole.tsx`, `blinking-squares.tsx`, `blurred-rays.tsx`
- `chroma-blinds.tsx`, `chroma-waves.tsx`, `color-loops.tsx`, `dither-wave.tsx`
- `falling-rays.tsx`, `flame-paths.tsx`, `fog-sphere.tsx`, `glitter-warp.tsx`, `grain-wave.tsx`
- `halftone-vortex.tsx`, `halftone-wave.tsx`, `light-droplets.tsx`, `lightspeed.tsx`, `liquid-ascii.tsx`
- `liquid-bars.tsx`, `liquid-lines.tsx`, `liquid-swap.tsx`, `radial-liquid.tsx`, `retro-lines.tsx`
- `rising-lines.tsx`, `rubber-fluid.tsx`, `shadow-bars.tsx`, `silk-waves.tsx`, `vortex.tsx`, `warp-twister.tsx`

### Cards, Galleries & Layouts
- `depth-card.tsx`, `warped-card.tsx`, `chroma-card.tsx`, `modal-cards.tsx`, `parallax-cards.tsx`, `rotating-cards.tsx`
- `circle-gallery.tsx`, `infinite-gallery.tsx`, `gradient-carousel.tsx`, `parallax-carousel.tsx`
- `draggable-grid.tsx`, `perspective-grid.tsx`, `square-matrix.tsx`, `mosaic.tsx`
- `center-flow.tsx`, `glass-flow.tsx`, `synaptic-shift.tsx`, `magic-transform.tsx`

### Cursors & Micro-Interactions
- `ascii-cursor.tsx`, `custom-cursor.tsx`, `dither-cursor.tsx`, `glass-cursor.tsx`, `smooth-cursor.tsx`, `user-cursor.tsx`, `cursor-wave.tsx`
- `click-stack.tsx`, `circle-stack.tsx`, `hover-preview.tsx`, `pixelate-hover.tsx`

---

## 2. React Bits Pro Blocks (`reactbits-pro-main\`)

158 complete, production-ready section blocks categorized across 21 folders:

| Category | Path | Blocks | Description |
| :--- | :--- | :--- | :--- |
| **Hero** | `reactbits-pro-main\hero\` | `hero-1.tsx` -> `hero-17.tsx` | High-impact hero sections with 3D/canvas/mockup elements |
| **Navigation** | `reactbits-pro-main\navigation\` | `navigation-1.tsx` -> `navigation-11.tsx` | Floating navs, mega menus, sticky headers |
| **Features** | `reactbits-pro-main\features\` | `features-1.tsx` -> `features-9.tsx` | Bento grids, feature matrix, tabbed feature showcases |
| **Pricing** | `reactbits-pro-main\pricing\` | `pricing-1.tsx` -> `pricing-11.tsx` | Tier cards, billing toggles, feature comparison |
| **Social Proof** | `reactbits-pro-main\social-proof\` | `social-proof-1.tsx` -> `social-proof-12.tsx` | Testimonials, client logos, review cards |
| **Stats** | `reactbits-pro-main\stats\` | `stats-1.tsx` -> `stats-11.tsx` | Animated metrics, stat grids, KPI counters |
| **CTA** | `reactbits-pro-main\cta\` | `cta-1.tsx` -> `cta-10.tsx` | Banner CTAs, high-conversion action sections |
| **Footer** | `reactbits-pro-main\footer\` | `footer-1.tsx` -> `footer-8.tsx` | Multi-column footers, newsletter signup, legal links |
| **About / Team** | `reactbits-pro-main\about\` | `about-1.tsx` -> `about-8.tsx` | Team showcases, company story, values grids |
| **Contact** | `reactbits-pro-main\contact\` | `contact-1.tsx` -> `contact-8.tsx` | Contact forms, office locations, interactive maps |
| **Blog / News** | `reactbits-pro-main\blog\` | `blog-1.tsx` -> `blog-7.tsx` | Article cards, featured posts, category filters |
| **Ecommerce** | `reactbits-pro-main\ecommerce\` | `ecommerce-1.tsx` -> `ecommerce-7.tsx` | Product cards, checkout layouts, product spotlights |
| **How It Works** | `reactbits-pro-main\how-it-works\` | `how-it-works-1.tsx` -> `how-it-works-6.tsx` | Step-by-step guides, process timelines |
| **FAQ** | `reactbits-pro-main\faq\` | `faq-1.tsx` -> `faq-5.tsx` | Accordion FAQs, two-column Q&A layouts |
| **Showcase** | `reactbits-pro-main\showcase\` | `showcase-1.tsx` -> `showcase-5.tsx` | Portfolio grids, project showreels |
| **Comparison** | `reactbits-pro-main\comparison\` | `comparison-1.tsx` -> `comparison-4.tsx` | Feature-by-feature comparison tables |
| **Download** | `reactbits-pro-main\download\` | `download-1.tsx` -> `download-5.tsx` | App download badges, QR codes, platform tabs |
| **Auth / Profile** | `reactbits-pro-main\auth\`, `\profile\` | 6 blocks total | Login/Signup forms, user profile dashboards |
| **Waitlist / 404** | `reactbits-pro-main\waitlist\`, `\404\` | 8 blocks total | Viral waitlist forms, creative 404 error pages |

---

## 3. Workflow for Integrating Components
1. **Identify the Need**: Determine the target component or section (e.g. Hero, Bento Grid, Animated Text, Particle Background).
2. **Inspect the Local File**: Read the component file from `D:\profile\ui-project\reactbits-pro-main\...` or `reactbits-starter-main\tw\...`.
3. **Copy to Project**: Copy the component into `components/ui/` or `components/sections/` inside the project.
4. **Dependencies**: Ensure required dependencies (`framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`, or `three` for 3D components) are installed.
