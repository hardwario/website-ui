---
"@hubpav/hwio-ui": patch
---

DaisyUI goes from 5.8.0 to 5.8.3, its latest stable release (owner ruling of November 14, 2026: every package on its latest stable release). Its three fixes (the mega menu's hover indicator in right-to-left pages, the avatar status dots and the radial progress ring in print) touch no component here. The CSS DaisyUI writes for the components differs only in order: two `:root` rules and some keyframes move, one `:root` rule is split in two, and no two rules that set the same property change places. Nothing changes visually.
