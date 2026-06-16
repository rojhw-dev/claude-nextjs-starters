<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:tailwind-agent-rules -->
# This is NOT the Tailwind CSS you know

Tailwind CSS 4 has breaking changes from v3:
- Use `@import "tailwindcss"` instead of `@tailwind base/components/utilities`
- No `tailwind.config.js` — configure via `@theme {}` blocks in CSS
- CSS variables use `--color-*` prefix (e.g., `--color-background`, `--color-foreground`)
- Colors use `oklch()` color model
- Plugin imports use `@plugin` directive

Read `node_modules/tailwindcss/` docs before writing any CSS configuration.
<!-- END:tailwind-agent-rules -->
