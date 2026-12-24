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

## RAMA bilingual AI Q&A (disabled by default)

The public assistant is branded RAMA. The existing `/api/anta` endpoint,
Turnstile action `anta`, and `ANTA_*` / `VITE_ANTA_*` environment variables
are intentionally retained for compatibility with the configured security controls.

RAMA avatar: [African Woman with Patterned Headwrap and Hoop Earrings](https://freesvg.org/african-woman-with-patterned-headwrap-and-hoop-earrings), published by OpenClipart via FreeSVG, CC0 public domain.

The website is primarily on Cloudflare Pages. The same-origin API is
`functions/api/anta.js` on Pages and `api/anta.js` on Vercel.
An environment variable in Vercel does not reach Pages. Use Vercel for a
protected Vercel preview or store the key on Cloudflare for the live site.
Do not put credentials in source, VITE_* variables, or a chat message.

For a restricted preview:
- Create a dedicated OpenAI project and a restricted API key for RAMA.
- Add server-only `OPENAI_API_KEY` and `ANTA_TURNSTILE_SECRET` as encrypted
  secrets in that preview hosting environment. Create a Turnstile widget
  restricted to the exact approved hostname.
- Set `ANTA_ALLOWED_HOSTS` to the exact preview hostname, without https.
- Set `ANTA_ENABLED=enabled` at runtime, and the build variables
  `VITE_ANTA_ENABLED=enabled` and `VITE_ANTA_TURNSTILE_SITE_KEY` (public key).
  Redeploy the preview.
- Protect preview access and apply an edge rate limit to POST /api/anta.
- Check both languages, errors and the contact form. No paid API calls
  are required for the mock tests: node --test tests/anta.test.js.

Before a public launch, confirm model access, rate limits and project budget
alerts (alerts aren't a guaranteed spending cap), processor and privacy
disclosures. Enable only on the selected host and set the exact approved
production hostname(s). No chat data is stored by website code; prompts
are processed by OpenAI, subject to provider retention practices.
Disable in an emergency by removing ANTA_ENABLED or revoking the dedicated
key. The chatbot limits question and response size and needs a fresh
server-validated Turnstile token per request; the 5-reply browser session
limit is not a server-side quota. Keep public edge rate limits enabled.
Existing Resend, DNS and OVH mail settings are independent and must not change.
