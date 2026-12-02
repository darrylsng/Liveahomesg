# Live A Home — website

A standalone static site (HTML, CSS and plain JavaScript, with no build step). It lives beside the expense tracker app and does not affect it.

```
website/
├── index.html              Page structure and static copy (hero, mission, services)
├── assets/css/styles.css   Design tokens (colours, type, spacing) and all styles
├── assets/js/data.js       ← ALL editable content: listings, launches, masterclasses,
│                             replays, reviews, articles, testimonials, contact config
├── assets/js/app.js        Rendering and interactions
├── assets/img/mark.svg     Logo mark / favicon
└── ebooks/                 Launch ebook PDFs (sample placeholder included)
```

## Preview locally

```bash
cd website && python3 -m http.server 4173
```

Then open http://localhost:4173.

## Deploy

Upload the `website/` folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages). On Vercel, set the project **Root Directory** to `website` with no build command.

## Updating content

Everything is in `assets/js/data.js`:

| Section | What to edit | Notes |
| --- | --- | --- |
| Listings | `listings[]` | `deal` is `Sale` or `Rent`, `type` is `HDB`, `Condo` or `Landed`. Add an `image` path for a photo. |
| New launches | `launches[]` | Statuses ("Preview opens in N days", "Previewing now", "Launched") update automatically from the dates. Risk `level`: `low`, `moderate` or `elevated`. Put PDFs in `ebooks/` and set `ebookUrl`. |
| Masterclass schedule | `masterclasses[]` | Month tabs are built automatically. Past sessions show as "Session ended", and past months drop off. |
| Replays | `replays[]` | Paste the full YouTube link into `youtubeUrl`. The thumbnail is pulled automatically. |
| Google reviews | `reviews` | Copy reviews word for word from your Google Business Profile. |
| Articles | `press[]` (links out), `insights[]` (your own write-ups, opened in a reader) | Insights are labelled "AI-assisted research" with a reviewed-by-team disclosure. |
| Testimonials | `testimonials[]` | Set `youtubeId` (the code after `v=`). The video plays in a privacy-enhanced embed. |

Remove `sample: true` from an item once it holds real content; that hides the "Sample" tag.

## Before going live

1. **Registration form delivery.** In `config`, set `formEndpoint` (a Formspree, Getform or CRM webhook URL that accepts JSON POST), **or** `whatsapp` (digits only, e.g. `6591234567`), **or** `email`. Until one is set, the form validates input but tells visitors that their details have *not* been sent.
2. `googleReviewsUrl` and `googleWriteReviewUrl` add the review buttons.
3. `youtubeChannelUrl` and `instagramUrl` add footer links and a link to the replay channel.
4. `ceaAgency`: your CEA agency name and licence number, which are required on Singapore property marketing.
5. Replace every sample item, the sample ebook PDF and the mission and service copy in `index.html` with your approved wording.

### Live Google reviews (optional)

Reviews are curated by hand so the page stays fast and needs no API key in the browser. For automatic syncing, use the Google Places API from a small server or scheduled function that rewrites the `reviews` block. Never put an API key in `data.js`.
