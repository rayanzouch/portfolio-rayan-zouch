# Rayan Zouch | Portfolio

A bilingual portfolio for cloud and infrastructure engineering. Built with Next.js 15, React and TypeScript. The app exports a static site for Cloudflare Pages.

## Development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` for the production export in `out/`.

## Content and design

- Edit English and French profile data in `src/components/profile.ts`. The terminal and the visible sections use the same experience and project data.
- Replace `public/Resume_Rayan_ZOUCH.pdf` to update the downloadable résumé.
- Change colors, typography and responsive layouts in `src/app/globals.css`.
- The RZ mark and server illustration are local SVGs. Geist is self-hosted under the [SIL Open Font License](public/fonts/OFL.txt).
- English is the default language. The EN/FR control saves the visitor’s preference locally when available.

## Checks before publishing

Test both languages at phone and desktop sizes. Check keyboard navigation, the project dialogs, résumé download, email copy and the terminal. The terminal accepts a fixed list of portfolio commands, shown with `help`. It never executes shell commands.

For Cloudflare Pages, use `npm run build` and the output directory `out`.
