# What to Eat Huntsville: SEO checklist

Goal: show up on Google when people search "what to eat in Huntsville".

Tick each item when it is live on whattoeathuntsville.com. To use it in Notion: **Import → Text & Markdown → pick this file**, and the items become tick boxes.

## Already done

- [x] Logo shows as the site icon in Google results and browser tabs
- [x] Secure site (https) and a sitemap (whattoeathuntsville.com/sitemap.xml)
- [x] Every restaurant and guide has its own Google title and description
- [x] Restaurant pages tell Google the name, address and cuisine (structured data)
- [x] Short, thin pages are hidden from Google until they have more to say
- [x] A guide for AI assistants: whattoeathuntsville.com/llms.txt

## On the website

- [x] Homepage title: "What to Eat in Huntsville, AL · Local Food Picks"
- [x] Homepage main heading: "What to eat in Huntsville"
- [x] Main guide page: whattoeathuntsville.com/what-to-eat-in-huntsville (every spot by type of food, plus questions and answers)
- [x] Homepage links to that guide
- [x] Photos have short text descriptions (alt text)

## In Google Search Console (you)

- [x] Site confirmed (domain property)
- [x] Sitemap sent
- [x] Request indexing for the homepage (URL inspection → paste the address → Request indexing)
- [ ] Request indexing for whattoeathuntsville.com/what-to-eat-in-huntsville
- [ ] Request indexing for the 3 new guides: /guides/brunch-breakfast-huntsville-madison, /guides/food-trucks-huntsville-madison, /guides/black-owned-restaurants-huntsville
- [ ] In a week, check Pages → "Why pages aren't indexed"

## Links from other sites (you)

- [ ] Send the link emails in docs/link-ask-emails.md (a few each day, never pay for a link)
- [ ] whattoeathuntsville.com in your TikTok bio
- [ ] whattoeathuntsville.com in your Instagram bio
- [ ] Mention the website in video captions ("full list on our website")
- [ ] Ask Visit Huntsville (huntsville.org) to list you
- [ ] Pitch local news (AL.com, WHNT, WAAY) a story about the site
- [ ] Ask featured restaurants to link back to their page on your site

## Check the result

- [ ] Search "What to Eat Huntsville" (your name): expect to show up within 1 to 2 weeks
- [ ] Search "what to eat in Huntsville": expect weeks to months, faster with more links from other sites

## Google AdSense (rejected Nov 10, 2026 for "low value content")

- [x] "Pick our next spot" page no longer prints the long list of names
- [x] Public facts and menu prices added to 28 short pages
- [x] Tightened `noindex` so short restaurant stubs (<130 words), closed spots, utility pages, and 1–3 spot category pages stay out of `sitemap.xml` (trimmed from 131 → 78 high-value URLs)
- [x] Gated `adsbygoogle.js` so it never loads on `404`, `noindex`, legal, or utility pages
- [x] Added `/contact/` and `/terms/` pages and linked them in the footer
- [x] Expanded all 9 existing guides into 700–1,600 word long-form guides (Quick Picks, FAQ, bylines)
- [x] Added `/stories/` section with 6 original 900–1,350 word Huntsville food & neighborhood articles
- [x] Added 200-word original local intros to all 14 city/cuisine pages with 4+ spots
- [x] Auto-hid empty "Great only" filter and rating badge legend until ratings are filled in
- [ ] Run `npm run deploy` to publish the upgraded site, then resubmit `sitemap.xml` in Google Search Console
- [ ] Request indexing in Google Search Console for `/stories/` and the 6 new story URLs + upgraded guides
- [ ] Optional: add your own words to remaining short stubs (`sheets/short-pages-to-fill.csv`) and set `Great`/`Good` labels in `sheets/restaurant-tags.xlsx`
- [ ] Drive steady traffic from TikTok/Instagram for 2–3 weeks as Google re-crawls, then tap **Request review** in AdSense
