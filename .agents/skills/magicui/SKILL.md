---
name: magicui
description: >-
  Workflow and best practices for integrating Magic UI components into Next.js/React applications.
  Utilizes the magicuidesign-mcp server and components.json registry.
---

# Magic UI Skill

Use this skill when looking for, installing, or crafting interactive UI with Magic UI components.

## 1. Magic UI Registry & MCP Tools
- Registry endpoint configured in `components.json`:
  `"@magicui": "https://magicui.design/r/{name}"`
- MCP Server: `magicuidesign-mcp` is configured locally. Use MCP tools to search (`searchRegistryItems`), list (`listRegistryItems`), or retrieve (`getRegistryItem`) exact component source code.

## 2. Key Component Categories

### Backgrounds & Particles
- `retro-grid`, `animated-grid-pattern`, `dot-pattern`, `ripple`, `particles`, `meteors`, `flickering-grid`, `globe`

### Text & Typographic Effects
- `hyper-text`, `word-rotate`, `number-ticker`, `sparkles-text`, `blur-in`, `flip-text`, `typing-animation`, `text-reveal`

### Borders, Badges & Highlights
- `border-beam`, `shine-border`, `neon-gradient-card`, `magic-card`, `pulsating-button`, `shimmer-button`, `interactive-hover-button`

### Navigation & Layouts
- `bento-grid`, `marquee`, `dock`, `animated-list`, `avatar-circles`, `icon-cloud`, `orbiting-circles`, `animated-beam`

## 3. Integration Rules
- Components are designed for Tailwind CSS and Framer Motion.
- Ensure helper utility `cn()` (`lib/utils.ts` with `clsx` and `tailwind-merge`) is present.
- Respect dark and light theme tokens configured in `tailwind.config` / `globals.css`.
