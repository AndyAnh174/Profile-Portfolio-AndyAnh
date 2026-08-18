---
name: frontend-design
description: >-
  Expert guide for creating distinctive, modern, and production-grade frontend user interfaces.
  Enforces purposeful aesthetic choices, typography pairing, color harmony, and micro-interactions,
  while eliminating generic "AI slop" UI patterns.
---

# Frontend Design Skill

Use this skill whenever designing, building, or refining web interfaces, landing pages, dashboards, or web apps.

## 1. Aesthetic Direction First

Never generate a layout without committing to a clear visual style:
- **Dark Luxe / Obsidian**: Deep blacks (`#09090b`), subtle glowing borders, subtle glassmorphism, accent gold/violet/emerald highlights.
- **Minimalist Editorial**: Large bold typography, generous whitespace, crisp monochromatic contrast, subtle line grids.
- **Neobrutalism**: High contrast borders (`border-2 border-black`), sharp shadows (`shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`), vibrant primary colors, badge stamps.
- **Cyber / High-Tech**: Monospace details, technical badges, grid backgrounds, particle systems, neon cyan/lime accents.
- **Bento Grid**: Modular rounded containers (`rounded-2xl` / `rounded-3xl`), varying aspect ratios, interactive hover highlights.

## 2. Eliminating Generic "AI Slop"
- ❌ **Avoid**: Centered generic hero with generic purple-indigo gradient text, 3 identical feature cards with generic lucide icons, low-contrast gray text.
- ✅ **Do**: Distinct asymmetrical layouts, high-contrast typography, interactive background canvas/shaders, rich card states with hover depth and micro-animations.

## 3. Typography Rules
- Pair a distinctive display font with a clean, highly legible body font.
  - *Headings*: Syne, Clash Display, Plus Jakarta Sans, Cabinet Grotesk, Outfit.
  - *Body*: Inter, Plus Jakarta Sans, DM Sans.
  - *Code/Badges*: JetBrains Mono, Fira Code, Space Mono.
- Use tight tracking on big headings (`tracking-tight` or `tracking-tighter`).

## 4. Animation & Motion Design
- **Framer Motion**: Use physics-based spring transitions (`transition={{ type: "spring", stiffness: 300, damping: 30 }}`).
- **Stagger Children**: Stagger entrance animations for lists, grids, and hero badges.
- **Interactive Depth**: Tilt effects, magnetic buttons, custom cursor reactions, spotlight hover effects.
