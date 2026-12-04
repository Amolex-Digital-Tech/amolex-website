# Amolex Digital Tech website

Next.js (App Router) website for [amolexdigitaltech.com](https://www.amolexdigitaltech.com).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where to edit things

| What | File |
| --- | --- |
| Phone numbers, email, address, client logos, projects, team, services, blog list | `lib/site.ts` |
| Page layouts | `app/*/page.tsx` |
| Colours, fonts, spacing | `app/globals.css` |
| Header and footer | `components/Header.tsx`, `components/Footer.tsx` |
| Logos, video | `public/logos`, `public/media` |
| Blog article text | `app/blog/4-step-marketing-framework/page.tsx` (add new articles as new folders and list them in `lib/articles.ts`) |

## Leads from the forms

Every form posts to `/api/lead`. To receive leads in Telegram, set these environment
variables (see `.env.example`):

- `TELEGRAM_BOT_TOKEN`: create a bot with @BotFather
- `TELEGRAM_CHAT_ID`: the chat or group that should receive the leads

Without them, leads are only written to the server log.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). Add the two
environment variables in the Vercel project settings, then point the domain
`amolexdigitaltech.com` at the Vercel project.

## To do before launch

- Replace team initials with photos (`app/about/page.tsx`)
- Name the company behind `public/logos/sun-waves.png` (`lib/site.ts`)
- Add a Birhan Ethiopia Clinic logo
- Replace the sample article text with the published post
- Add the full text of the two "Coming soon" articles
