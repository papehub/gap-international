# GAP International

Bilingual consulting website built with React 19, TypeScript, TanStack Start and Router, Vite, Tailwind CSS 4 and SAYTU’s shadcn/ui Radix Nova components.

Use Node 22.12 or later and pnpm 11. Install with `pnpm install --frozen-lockfile`. Run `pnpm dev` for development, `pnpm typecheck` for TypeScript verification and `pnpm build` to generate the static site in `dist/client`. Run `pnpm preview` to serve the compiled site on localhost port 4329.

The shadcn/ui registry settings are in `components.json`. Edit the bilingual copy and the public inquiry address in `src/content.ts`.

## Website inquiries
Cloudflare Pages uses functions/api/contact.js. Vercel uses the api/contact.js wrapper.
Set server-only RESEND_API_KEY (send-only, limited to a verified sending domain)
and CONTACT_FROM (a distinct verified sender such as website@gapinter.org).
Do not change incoming OVH mail routing. Keep preview credentials separate.
Limit POST /api/contact at the hosting edge before enabling delivery, e.g. five
requests per minute per IP. Without credentials, visitors can copy their inquiry
and send it directly. Static-only hosting cannot deliver the form.
Before merging, verify receipt in contact@gapinter.org with a consenting tester
and verify Reply opens the tester's address. A 202 only means provider acceptance.

The default is a copyable email address and explicit compose link. Set VITE_DIRECT_INQUIRIES=enabled at build time only after configuring delivery and abuse controls. Verify in preview before enabling in production.
