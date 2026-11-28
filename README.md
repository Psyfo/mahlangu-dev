# mahlangu.dev

Personal site of **Sipho Omotola Mahlangu**: what I'm building now, and how to get in
touch. Senior full stack engineer working on event-driven backends and AI-native
systems, kept boring in production.

Not a CV site. The CV, letterhead, and the rest of the stationery suite live in the
brand kit as print-ready documents; the site is a now page plus a front door.

It is also the personal door to **[Afrogenitor](https://afrogenitor.com)**, the
software engineering company I founded in 2026. Company work (contracts, embedded
engineering, advisory) goes through Afrogenitor, so the site points there from the
hero, the header, the Now list, a dedicated Company panel, and the footer, and the
contact form delivers to the Afrogenitor inbox.

## Sections

- **Hero**: `~/$ whoami`, name, positioning line, signature statement
- **Now**: `~/$ cat now.md`, what I'm actively building and exploring
- **Company**: `~/$ ssh afrogenitor.com`, a panel in Afrogenitor's own colours (the
  one sanctioned exception to the site palette) with its services and a route to
  start a conversation there
- **Skills** and **Areas of Interest**: current capability, not career history
- **Projects**: featured work (BYO Pulse, uVelaphi, client builds) in a slider
- **Contact**: terminal-window email form with a topic picker (project or contract,
  career question, something else), plus direct channels
- **Command palette**: keyboard navigation via Ctrl+K / Cmd+K

## Brand

The "Prompt" system: the wordmark is the site's shell header formalized
(`~/mahlangu.dev▮`), dark-only with a single teal accent. Tokens, motifs, and rules
in [docs/BRAND.md](docs/BRAND.md). Brand marks are generated assets in
`public/brand/` (outlined SVGs plus favicon tiles); the OG card artboard source lives
in the handoff kit.

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS v4** (CSS-variable tokens, single dark theme)
- **Framer Motion** (entrances, respects reduced motion)
- **cmdk** (command palette)
- **Zoho CPaaS** email API (contact form delivery, via `/api/contact`)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm run build` must pass before pushing; CI runs the same build against PRs.

The contact form sends through Zoho CPaaS (Zoho's transactional email API) on the
Afrogenitor account and needs one secret at runtime, `ZOHO_CPAAS_EMAIL_API_KEY`
(source of truth: Doppler workplace Afrogenitor, project `afrogenitor-web`, config
`prd`; set as a runtime-only env var in Coolify). `ZOHO_CPAAS_BASE_URL`,
`CONTACT_FROM_ADDRESS`, and `CONTACT_TO_ADDRESS` are optional and default to the EU
endpoint and `contact@afrogenitor.com`. Without the key the form returns a friendly
503 and the rest of the site works normally. The notification email is built in
`src/app/api/contact/email.ts` in Afrogenitor's notification style, labelled "via
mahlangu.dev", with the sender as reply-to. Umami analytics is injected at build time via
`NEXT_PUBLIC_UMAMI_WEBSITE_ID` and stays off in local dev.

## Hosting

Deployed on [Coolify](https://coolify.mahlangu.dev) (self-hosted), auto-deploying
from `master`. Coolify builds the repo's `Dockerfile`, which ships only Next's
standalone output (about 400 MB, down from 2.25 GB under Nixpacks); the mail
secrets are runtime-only env vars and never enter the image. Migrated
2026-07-19 from a DigitalOcean droplet; the old PM2/rsync deploy pipeline is gone.

## Contact

- **Company:** [afrogenitor.com](https://afrogenitor.com)
- **Email:** [contact@afrogenitor.com](mailto:contact@afrogenitor.com)
- **LinkedIn:** [sipho-mahlangu](https://www.linkedin.com/in/sipho-mahlangu/)
- **GitHub:** [@Psyfo](https://github.com/Psyfo)
