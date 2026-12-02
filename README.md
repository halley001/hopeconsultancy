# Hope Consultancy – booking website (MVP)

A static, bilingual (English/French) site for Hope Consultancy, a travel agency in Buea, Douala and Yaoundé.
Visitors pick a service, fill a short form, and WhatsApp opens with their booking request ready to send.
Staff confirm the booking by hand in WhatsApp Business.

**No backend, no database, no WhatsApp API, so it costs nothing to run.**

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and content (English default text) |
| `styles.css` | Styling in the brand colours (green + deep purple) |
| `app.js` | `CONFIG` (WhatsApp number), EN/FR translations, form → WhatsApp message |
| `serve.ps1` | Local preview server, no install needed |
| `img/` | Original photos/flyers; `img/web/` holds the resized copies the site uses |

## Run locally

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Then open http://localhost:8080.

## Before going live

- [x] WhatsApp number confirmed: `+237 694 51 24 98` (`app.js` → `CONFIG.whatsappNumber`).
- [x] Logo (`img/logo.png`, cropped from the office photo). A clean original file from the designer would be sharper.
- [ ] Confirm the current offers (`img/web/offer-*.jpg`) are still valid; swap flyers as new campaigns come out.
- [ ] Ask the agency to review the service descriptions and the French text.
- [ ] Add Douala / Yaoundé office addresses if they have them.
- [ ] Deploy for free (Netlify drag-and-drop, Cloudflare Pages or GitHub Pages) and connect a domain.

## Editing content

Visible text lives in the `I18N` object in `app.js` (keys match the `data-i18n` attributes in `index.html`).
Change both `en` and `fr` entries.

## Phase 2 ideas (quote separately)

- WhatsApp Business Platform (Cloud API): automatic confirmations and reminders. Needs Meta verification, a server, and per-message fees.
- Admin dashboard or booking log (Google Sheets or a small database).
- Online deposits via MTN MoMo / Orange Money.
- Destination landing pages (Turkey, Dubai, UK, Canada, Belarus) for Facebook/TikTok ads.
