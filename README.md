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
| Blog article text | `app/blog/<slug>/page.tsx` (shared design in `components/ArticleLayout.tsx`; list new articles in `lib/site.ts` posts and `lib/articles.ts`) |
| Service pages text | `lib/serviceDetails.ts` (one shared template: `app/services/[slug]/page.tsx`) |

## Leads from the forms

Every form posts to `/api/lead`, which sends each lead by email (Resend), to Telegram, or both.

**Email (Resend)**

- `RESEND_API_KEY`: from resend.com → API Keys
- `LEAD_EMAIL_TO` (optional): who receives leads, comma-separated. Default `contact@amolexdigitaltech.com`
- `LEAD_EMAIL_FROM` (optional): the sender. Until the domain is verified in Resend it uses `onboarding@resend.dev`, which can only deliver to the email address of your Resend account. After verifying `amolexdigitaltech.com` in Resend, set it to e.g. `Amolex Website <website@amolexdigitaltech.com>`

**Telegram**

- `TELEGRAM_BOT_TOKEN`: create a bot with @BotFather
- `TELEGRAM_CHAT_ID`: the chat or group that should receive the leads

With none of these set, leads are only written to the server log.

## Deploy to Cloudflare

The site runs on Cloudflare Workers through the OpenNext adapter.

```bash
npx wrangler login                          # once, opens the browser
npm run deploy                              # build and publish
npx wrangler secret put TELEGRAM_BOT_TOKEN  # once, paste the bot token
npx wrangler secret put TELEGRAM_CHAT_ID    # once, paste the chat id
npx wrangler secret put RESEND_API_KEY      # once, paste the Resend API key
npx wrangler secret put LEAD_EMAIL_FROM     # after the domain is verified in Resend
```

`npm run preview` runs the Cloudflare build on your computer first.
For local testing of these secrets, copy `.dev.vars.example` to `.dev.vars`.

## To do before launch

- Replace team initials with photos (`app/about/page.tsx`)
- Replace the sample article text with the published post
- Add the full text of the two "Coming soon" articles
