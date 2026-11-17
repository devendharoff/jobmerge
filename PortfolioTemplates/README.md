# JobMerge Portfolio Templates Library

This directory contains complete, standalone source code for all handcrafted portfolio templates in JobMerge.

## Directory Structure
Each portfolio template has its own dedicated directory named by its slug:

```text
PortfolioTemplates/
├── <template-slug>/
│   ├── components/       # All modular section components (Hero, Works, About, Contact, etc.)
│   ├── page.tsx          # Full Next.js / React page assembly
│   ├── prompt.md         # Exact ready-to-run AI agent prompt (Cursor, Bolt, v0, Lovable)
│   └── metadata.json     # Template details, dependencies, colors, and asset references
```

## Prompt Architecture
All templates adhere to standard AI multi-file scaffold specifications:
- Zero placeholders or stubs.
- Verbatim responsive Tailwind CSS & Framer Motion animations.
- Real CDN media & high-quality visual assets.
- Complete dependency installation and copy-paste instructions.
