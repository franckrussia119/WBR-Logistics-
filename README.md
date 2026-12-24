# WBR Trans-Logistics

One Next.js 14 website for WBR Trans-Logistics. It merges the two earlier
versions (`Logistic-Company-` and `WBR-Logistics-`): services with their own
pages, industries, offices and routes, projects, quote and contact forms,
and **real shipment tracking** managed from the admin page.

## Shipment tracking

In `/admin` → *Shipment tracking*, add a shipment (tracking number, status,
from, to, current location, expected delivery, updates). Give the number to
the client; they type it on `/tracking` or on the home page. The list of
shipments is never sent to visitors: only the one whose exact number is typed.

## Local development

```bash
npm ci
ADMIN_PASSWORD=change-me-123 npm run dev   # http://localhost:3000
```

## Deploying on Coolify

Build pack **Dockerfile**, port **3000**. Add `ADMIN_PASSWORD` and a persistent
volume at `/app/data` (see below). The old `GEMINI_API_KEY` is not used.

## Content

Placeholder figures ("15+ years", "50K+ shipments"), invented testimonials,
example projects, the demo tracking code and the fictional offices from the
earlier versions were removed: those sections appear once real ones are
entered in `/admin`. Phone and WhatsApp are empty until the client adds them.

## Admin page: the client edits the site himself

All texts, photos, contact details, services, projects and lists are edited
at **`/admin`** (e.g. `https://example.com/admin`). Changes are live as soon as
they are saved; no code change or redeploy is needed.

- Sign in with the password set in the `ADMIN_PASSWORD` environment variable.
- **Messages:** every form sent on the site (contact, quote…) is kept in the
  admin page's inbox. With `RESEND_API_KEY` set, each one is also emailed.
- **Earlier versions:** each save keeps the previous version (the last 30,
  plus the original content), so any mistake can be undone.
- Uploaded photos are stored in `DATA_DIR/uploads` and served at `/media/...`.
- Code: content defaults in `content/defaults.ts`, admin forms in
  `content/schema.ts`, the admin kit in `cms/` and `app/admin/`.

### Environment variables (Coolify)

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_PASSWORD` | **yes** | Password of `/admin` (at least 8 characters). |
| `RESEND_API_KEY` | recommended | Emails each form message ([resend.com](https://resend.com)). |
| `CONTACT_FROM_EMAIL` | with Resend | Sender, e.g. `Website <contact@yourdomain.com>` (domain verified in Resend). |
| `CONTACT_TO_EMAIL` | no | Inbox for form messages (defaults to the email set in `/admin`). |
| `TELEGRAM_TOKEN`, `TELEGRAM_CHAT_ID` | no | Telegram alert for each form message. |

### Persistent storage (required)

Coolify → the application → **Storages** → add a volume with destination
path **`/app/data`**. Without it, every redeploy erases the edits made in
`/admin`, the uploaded photos and the messages. Back it up from time to time.
