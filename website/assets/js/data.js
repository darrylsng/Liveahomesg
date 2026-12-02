/*
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to update the website.
 *  Every list below renders automatically on the page.
 *
 *  Items marked `sample: true` show a small "Sample" tag on the
 *  site. Replace them with real content and delete the flag.
 *
 *  Dates: use ISO format with the Singapore offset, e.g.
 *  "2027-01-10T14:00:00+08:00". Past masterclasses drop out of
 *  the schedule automatically; launch statuses update by date.
 * ─────────────────────────────────────────────────────────────
 */
window.SITE = {
  config: {
    brand: "Live A Home",
    // Registration form delivery — set ONE of these (checked in this order):
    // 1. A form service endpoint that accepts JSON POST (e.g. Formspree, Getform, your CRM webhook)
    formEndpoint: "",
    // 2. WhatsApp number in international format, digits only (e.g. "6591234567")
    whatsapp: "",
    // 3. Email address — opens the visitor's email app with the details filled in
    email: "",

    googleReviewsUrl: "",      // Link to your Google Business Profile reviews
    googleWriteReviewUrl: "",  // "Write a review" short link from Google Business Profile
    youtubeChannelUrl: "",     // e.g. "https://www.youtube.com/@yourchannel"
    instagramUrl: "",
    ceaAgency: "",             // e.g. "Agency Name · Licence L3XXXXXXX"
  },

  /* ── TEAM LISTINGS ─────────────────────────────────────── */
  listings: [
    { sample: true, title: "Three-bedroom condominium", area: "Marine Parade", district: "D15", type: "Condo", deal: "Sale", price: "S$2,180,000", size: "1,163 sqft", beds: 3, baths: 2, tenure: "99-year", image: "", agent: "Team lead" },
    { sample: true, title: "Five-room HDB flat, high floor", area: "Punggol", district: "D19", type: "HDB", deal: "Sale", price: "S$788,000", size: "1,206 sqft", beds: 3, baths: 2, tenure: "99-year", image: "", agent: "Associate" },
    { sample: true, title: "Two-bedroom with study", area: "Tiong Bahru", district: "D03", type: "Condo", deal: "Rent", price: "S$5,200 / month", size: "764 sqft", beds: 2, baths: 2, tenure: "Freehold", image: "", agent: "Associate" },
    { sample: true, title: "Intermediate terrace house", area: "Serangoon Gardens", district: "D19", type: "Landed", deal: "Sale", price: "S$4,350,000", size: "1,722 sqft land", beds: 5, baths: 4, tenure: "999-year", image: "", agent: "Team lead" },
    { sample: true, title: "Four-room HDB, near MRT", area: "Toa Payoh", district: "D12", type: "HDB", deal: "Rent", price: "S$3,600 / month", size: "990 sqft", beds: 3, baths: 2, tenure: "99-year", image: "", agent: "Associate" },
    { sample: true, title: "One-bedroom loft", area: "Novena", district: "D11", type: "Condo", deal: "Sale", price: "S$1,250,000", size: "560 sqft", beds: 1, baths: 1, tenure: "Freehold", image: "", agent: "Associate" },
  ],

  /* ── NEW LAUNCHES ──────────────────────────────────────── *
   * risks: level is "low" | "moderate" | "elevated"
   * ebookUrl: path or link to the PDF guide for this launch
   */
  launches: [
    {
      sample: true,
      name: "Project Linden",
      area: "Bukit Timah",
      district: "D10",
      tenure: "Freehold",
      units: "~ 220 units",
      mix: "1 to 4 bedrooms",
      previewDate: "2026-12-12T10:00:00+08:00",
      launchDate: "2027-01-10T10:00:00+08:00",
      ebookUrl: "ebooks/sample-launch-guide.pdf",
      summary: "Low-rise freehold development near nature reserves and established schools.",
      risks: [
        { label: "Supply nearby", level: "low", note: "Few competing launches within 1 km." },
        { label: "Entry price vs. area resale", level: "elevated", note: "Expected premium over nearby resale; plan for a longer hold." },
        { label: "Rental demand", level: "moderate", note: "Family-oriented tenant pool; slower leasing for 1-bedders." },
        { label: "Tenure", level: "low", note: "Freehold." },
      ],
    },
    {
      sample: true,
      name: "Project Harbour",
      area: "Pasir Panjang",
      district: "D05",
      tenure: "99-year",
      units: "~ 540 units",
      mix: "1 to 5 bedrooms",
      previewDate: "2027-01-23T10:00:00+08:00",
      launchDate: "2027-02-20T10:00:00+08:00",
      ebookUrl: "ebooks/sample-launch-guide.pdf",
      summary: "Large-format development along the Greater Southern Waterfront growth corridor.",
      risks: [
        { label: "Supply nearby", level: "elevated", note: "Several sites in the same corridor over the next few years." },
        { label: "Entry price vs. area resale", level: "moderate", note: "Priced in line with recent launches nearby." },
        { label: "Rental demand", level: "low", note: "Close to business parks and universities." },
        { label: "Tenure", level: "moderate", note: "99-year lease; factor in lease decay for long holds." },
      ],
    },
    {
      sample: true,
      name: "Project Teak",
      area: "Tampines",
      district: "D18",
      tenure: "99-year",
      units: "~ 380 units",
      mix: "2 to 5 bedrooms",
      previewDate: "2027-03-06T10:00:00+08:00",
      launchDate: "2027-03-27T10:00:00+08:00",
      ebookUrl: "ebooks/sample-launch-guide.pdf",
      summary: "Mass-market launch aimed at HDB upgraders in the east regional centre.",
      risks: [
        { label: "Supply nearby", level: "moderate", note: "One other launch expected in the area within 12 months." },
        { label: "Entry price vs. area resale", level: "low", note: "Pricing expected close to newer resale condos." },
        { label: "Rental demand", level: "moderate", note: "Steady, but yields depend on unit type." },
        { label: "Tenure", level: "moderate", note: "99-year lease." },
      ],
    },
  ],

  /* ── MASTERCLASS SCHEDULE ──────────────────────────────── */
  masterclasses: [
    { sample: true, date: "2026-12-13T14:00:00+08:00", minutes: 120, title: "2027 property outlook: what changed this year", topic: "Market", format: "In person", venue: "Venue to be confirmed" },
    { sample: true, date: "2026-12-20T19:30:00+08:00", minutes: 90,  title: "First-timer foundations: from budget to keys", topic: "Financing", format: "Online", venue: "Zoom — link sent after registration" },
    { sample: true, date: "2027-01-10T14:00:00+08:00", minutes: 120, title: "New launch vs. resale: reading the numbers", topic: "New launches", format: "In person", venue: "Venue to be confirmed" },
    { sample: true, date: "2027-01-24T19:30:00+08:00", minutes: 90,  title: "Upgrader roadmap: timing your HDB-to-condo move", topic: "Planning", format: "Online", venue: "Zoom — link sent after registration" },
    { sample: true, date: "2027-02-07T14:00:00+08:00", minutes: 120, title: "Rental yield reality check", topic: "Investment", format: "In person", venue: "Venue to be confirmed" },
    { sample: true, date: "2027-02-21T19:30:00+08:00", minutes: 90,  title: "How to read a showflat (and what it won't show you)", topic: "New launches", format: "Online", venue: "Zoom — link sent after registration" },
  ],

  /* ── MASTERCLASS REPLAYS ───────────────────────────────── *
   * youtubeUrl: full link to the video on YouTube
   */
  replays: [
    { sample: true, date: "2026-11-15", title: "Reading a new launch price list", topic: "New launches", duration: "1h 12m", youtubeUrl: "", summary: "How price lists are structured, where the value sits in a stack, and the questions to ask before you ballot." },
    { sample: true, date: "2026-10-18", title: "Stamp duties, explained simply", topic: "Policy", duration: "58m", youtubeUrl: "", summary: "The types of stamp duty buyers and sellers meet, and how they change the maths of a move." },
    { sample: true, date: "2026-09-20", title: "Financing 101: loan limits and ratios", topic: "Financing", duration: "1h 05m", youtubeUrl: "", summary: "A walkthrough of the ratios banks use, so you know your real budget before viewing." },
    { sample: true, date: "2026-08-16", title: "Choosing a district for the next ten years", topic: "Market", duration: "1h 20m", youtubeUrl: "", summary: "Using master plan signals, transport and supply to compare neighbourhoods." },
  ],

  /* ── GOOGLE REVIEWS ────────────────────────────────────── *
   * Copy reviews from your Google Business Profile.
   * For live syncing, see website/README.md.
   */
  reviews: {
    sample: true,
    rating: 5.0,
    count: 0,
    items: [
      { sample: true, name: "Reviewer name", when: "Month 2026", rating: 5, text: "Paste the reviewer's words from Google here, exactly as written." },
      { sample: true, name: "Reviewer name", when: "Month 2026", rating: 5, text: "Paste the reviewer's words from Google here, exactly as written." },
      { sample: true, name: "Reviewer name", when: "Month 2026", rating: 5, text: "Paste the reviewer's words from Google here, exactly as written." },
      { sample: true, name: "Reviewer name", when: "Month 2026", rating: 5, text: "Paste the reviewer's words from Google here, exactly as written." },
    ],
  },

  /* ── ARTICLES ──────────────────────────────────────────── *
   * press: links out to coverage in newspapers & publications
   * insights: your own write-ups (drafted with the AI research agent)
   */
  press: [
    { sample: true, publisher: "Publication name", date: "2026-11-02", title: "Headline of the feature — links to the original article", url: "" },
    { sample: true, publisher: "Publication name", date: "2026-09-14", title: "Headline of the interview or quote — links to the source", url: "" },
  ],

  insights: [
    {
      sample: true,
      date: "2026-11-25",
      title: "What our risk markers mean — and what they don't",
      topic: "New launches",
      readMins: 4,
      excerpt: "Every launch we cover carries four markers. Here is how we score them, and why none of them is a verdict.",
      body: [
        "Every new launch on this site carries four risk markers: supply nearby, entry price versus area resale, rental demand and tenure. Each is rated low, moderate or elevated.",
        "Supply nearby looks at how many other projects are likely to compete for the same buyers and tenants around the time you would want to sell or lease.",
        "Entry price versus area resale compares the expected launch pricing with recent transactions for comparable resale homes close by. An elevated reading doesn't make a project a poor buy; it means the plan should allow for a longer hold.",
        "Rental demand considers the likely tenant pool — proximity to work hubs, schools and transport — and which unit types tend to lease well.",
        "Tenure is the simplest: freehold, 999-year or 99-year, and what that means for the length of time you expect to hold.",
        "Markers are a starting point for a conversation, not financial advice. Your own budget, timeline and goals decide what matters most — which is exactly what we cover in a one-to-one review.",
      ],
    },
    {
      sample: true,
      date: "2026-11-08",
      title: "Seven checks at a showflat that have nothing to do with the styling",
      topic: "Buying",
      readMins: 5,
      excerpt: "Showflats are designed to impress. These are the questions that tell you what living there will actually be like.",
      body: [
        "1. Ask which stack the showflat represents, then find that stack on the site plan. Orientation and facing change everything.",
        "2. Look for what the showflat hides: structural columns, bay windows and air-con ledges that count towards the area you pay for.",
        "3. Check ceiling heights in the showflat against the brochure — loose furniture and lighting can make rooms feel larger.",
        "4. Ask about the finishes list. Styled pieces are often not included in the sale.",
        "5. Note the distance to the refuse point, substation and road on the site plan.",
        "6. Ask for the expected completion date and the payment schedule, then map both against your own timeline.",
        "7. Leave with the floor plan and price list, and compare at home — not in the gallery.",
      ],
    },
    {
      sample: true,
      date: "2026-10-21",
      title: "Before you book: a calm new launch checklist",
      topic: "Planning",
      readMins: 3,
      excerpt: "A short list to work through before launch day so the decision stays yours.",
      body: [
        "Confirm your financing with an in-principle approval before preview weekend.",
        "Set your ceiling price and preferred unit types in writing, and bring a second choice.",
        "Understand the payment schedule for the project you are considering and how it interacts with your current home.",
        "Read the risk markers on our launch pages and ask us about anything rated elevated.",
        "Book a preview slot early — the best stacks are often decided in the first weekend.",
      ],
    },
  ],

  /* ── TESTIMONIAL VIDEOS ────────────────────────────────── *
   * youtubeId: the code after "v=" in a YouTube link
   */
  testimonials: [
    { sample: true, name: "Client name", context: "First-time buyers", quote: "Client's one-line takeaway from the video goes here.", youtubeId: "" },
    { sample: true, name: "Client name", context: "HDB upgraders", quote: "Client's one-line takeaway from the video goes here.", youtubeId: "" },
    { sample: true, name: "Client name", context: "Sellers", quote: "Client's one-line takeaway from the video goes here.", youtubeId: "" },
  ],
};
