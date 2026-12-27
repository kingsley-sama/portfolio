# kingsley.okpo

My portfolio site: a [Next.js](https://nextjs.org) app (App Router, TypeScript, React 19).

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Other commands

```bash
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
```

## Layout

| Path | What's in it |
| --- | --- |
| `app/layout.tsx` | Shell, fonts, metadata, the pre-paint theme script |
| `app/page.tsx` | Home |
| `app/projects/page.tsx` | Projects, rendered from `data/projects.tsx` |
| `app/globals.css` | The whole design — CSS custom properties, light and dark themes |
| `components/` | Sidebar, theme toggle, back-to-top, the n8n-style workflow diagram |
| `data/` | Experience and project content, kept out of the markup |

Fonts (Newsreader, Inter, IBM Plex Mono) are self-hosted at build time by
`next/font`, so there is no request to Google at runtime.
