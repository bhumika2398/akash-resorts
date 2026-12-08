# What the resort still needs to send or approve

## Before the site goes live
- [ ] **Email delivery.** SMTP host, port, user and password (`EMAIL_*` in `.env.local`). Until then no request is emailed: the site says so and offers WhatsApp.
- [ ] **Domain name.** Set `NEXT_PUBLIC_SITE_URL` to it and rebuild (canonical links, sitemap and share images depend on it).
- [ ] **Street address.** None is in the files. Fill `address` in `src/data/resort.ts`.
- [ ] **Map pin.** Show the map on Contact and confirm it points at the resort.
- [ ] **Rights to the background pictures** in `public/images/background images/`. They look like downloaded wallpapers.
- [ ] **Approve Terms, Privacy and Cookies.** Plain-language drafts, not legal advice.

## Prices and rules the price sheet does not settle
The site makes these assumptions. Please confirm or correct each one.
- [ ] Extra bed ₹650 is charged **per person, per night**.
- [ ] Extra beds cannot outnumber guests; there is no other stated limit.
- [ ] The staycation rate applies only to a **one-night** stay, with any activity package in the same cart (dates need not match).
- [ ] The 5-person minimum counts people aged 6 and over, not children under 6.
- [ ] Can children stay in La Maison Rouge ("2 to 3 adults")?
- [ ] Each stay is a single unit. How many of each are there?
- [ ] Does Le Rocher Villa cost ₹5,500 whatever the group size?
- [ ] **Spelling:** the price sheet says "La Maison de Rouge" and "La Roocher"; your folders say "La Maison Rouge" and "Le Rocher Villa". The site uses the folder spelling.

## For the next round
- [ ] **Screenshots from your two reference videos** (youtube.com/watch?v=IF35V80-p68 and youtube.com/shorts/QATdnCByoeo). The hero waits for these.
- [ ] "Akash Resort Master Prompt v2.md" is not in the project folder. Add it so it can be followed.
- [ ] Turnstile keys, when you deploy (`docs/firewall-setup.md`).
- [ ] Is a bonfire included in packages, or charged extra?

## Missing facts
- [ ] Meals for Dawn to Dusk Escape
- [ ] Prices for boating, kayaking, banana boat ride, standing ride, speedboat, jet ski, trekking
- [ ] Amenities for La Maison Rouge and Le Rocher Villa
- [ ] Check-in and check-out times, cancellation, refunds, taxes, age and weight limits
- [ ] Menus, cuisines and dietary options
- [ ] Distances, route and pickup options
- [ ] Payment methods (and Razorpay account details when you want online payment)

## Photos
- [ ] **Real food photos.** The food pictures look computer generated and now carry no label, at your request. Replace them with photos of your own dishes when you can.
- [ ] **Interiors of Le Rocher Villa**, and a clearer exterior (only one dim picture exists).
- [ ] **A real photo of the filled pool.** The water in the current picture was painted onto your photo of the empty pool.
- [ ] Photos of the activities in use and of the water sports (those folders are empty).
- [ ] La Maison Rouge and villa pictures carry an AI editing mark (painted out). Confirm they show the buildings as they are.
- [ ] Longer, steady videos (15 to 30 seconds) for the hero.

## Guest stories and extras
- [ ] The star rating each Google reviewer gave, and the full text of reviews cut off at "More".
- [ ] A rough sketch of where things are, for the illustrated map (positions are imagined).
- [ ] The "In the room" lists (bed, fan, table, curtains and so on) were read from your photos. Confirm they are still there.

## Added with the fourth round
- [ ] Cancellation, refund, payment and tax rules, to complete the terms and conditions
- [ ] Have the terms and privacy wording checked before launch
- [ ] Where each place really sits on the property, if the illustrated map should match it

## Added with the fifth round
- [ ] **A wide (landscape) photo of the glass house**, taken from further back. The home page now uses your tall photo with the sides filled in.
- [ ] Your own photos of the activities and water sports, to replace the stock pictures
- [ ] What exactly is the "Standing ride"? The card shows water skiing.
- [ ] Confirm every water sport listed is actually offered on the lake
