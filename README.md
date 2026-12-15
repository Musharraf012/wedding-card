# Wedding invitation

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Make it yours

1. All details (names, parents, dates, venues, map links, messages) are environment variables. See `.env.example`.
   - Locally: copy it to `.env.local`.
   - On Vercel: Project > Settings > Environment Variables, then **Redeploy** (they are applied at build time, so a change only shows after a redeploy).
   - Anything left empty uses the sample value in `src/config/wedding.ts`.
2. Replace `public/audio/background.mpeg` with audio you have the right to use.
3. Replace the images in `public/art/` with your own WebP files.
4. Colours and fonts are at the top of `src/app/globals.css`. `npm run art` regenerates the placeholder art (and overwrites files with the same names).

## Deploy on Vercel

Push the folder to a Git repository and import it at vercel.com/new (or run `npx vercel --prod`). No environment variables are needed.
If you use a custom domain, set `siteUrl` in the config so the WhatsApp preview points at it, then redeploy.

## Good to know

- The WhatsApp preview is generated from the config at build time (`/opengraph-image`). WhatsApp caches previews, so finalise details before sending the link widely.
- `noindex` keeps the page out of search results. It is not a password: anyone with the link can open it.
- Changing the date, names or venues needs a redeploy.
- The preview image uses the Latin subset of the fonts; names in other scripts need a matching font file added there.
