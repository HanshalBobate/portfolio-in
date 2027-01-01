# Subsites

Drop any standalone `.html` file in this folder to publish it at the root of the site:

- `subsites/filename.html` -> `https://hanshalbobate.in/filename`

Files that don't end in `.html` (like this `README.md`) are ignored.

After adding or renaming a file:
- **Local dev:** restart `npm run dev` so Next.js picks up the new route rewrite.
- **Live site:** commit and push (or run `npm run build && npm start`) to rebuild.
