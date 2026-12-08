# Redesign plan: "Forest after sunset"

Backup of the previous site: `C:\Users\marsr\akash-resorts-backup-2026-12-08`.
Originals in `public/images/` are read only.

## Decisions
- Stays take their names from the owner's folders: Maison de Verre, La Maison Rouge, Le Rocher Villa.
  Lake View Rooms is not in the new brief and is removed.
- Colours: ivory `#F8F6F1`, sand beige `#DCC8B1`, stone taupe `#A8937A`, soft charcoal `#2E2E2A`. Type: Cormorant Garamond headings, Raleway text.
- One data source in `src/data/`; one price calculator in `src/lib/pricing.ts`, used by the browser and the server.
- Earlier features keep a home: 3D planes on Home, film reel on Gallery, guest book on Guest Stories,
  grounds map on Adventure, film on About, illustrative food pictures on Dining, footer reveal everywhere.

## Stages (built together, then checked at 390, 768 and 1440)
- [x] 1. Design system: tokens, type, logo, navbar, footer, shared controls
- [x] 2. Packages: data, cards, filter, compare, detail tabs
- [x] 3. Stays: editorial cards, compare, detail with booking panel
- [x] 4. Cart, checkout, booking API, price tests
- [x] 5. Home: scroll-zoom hero, booking bar, sections
- [x] 6. About, Adventure, Dining, Gallery film reel, Guest Stories, FAQ, Contact, policies
- [x] 7. SEO: metadata, share images, sitemap, robots, llms.txt, JSON-LD
- [x] 8. Performance: Lighthouse mobile, keyboard check, final report

## Second round (8 December 2026)
- [x] New palette and logo, icon set
- [x] Packages: date and Day-out/Evening picker, wide cards with day line, detail sections
- [x] Stays: search bar, stay tabs with thumbnail carousel, picture tiles, detail sections
- [x] Hero: scroll zoom, changing scenes, Reserve your stay
- [x] Gallery 3D planes with filters; all food pictures; activity pictures

## Result
- Build, lint, typecheck and 9 price tests pass.
- Booking flow checked at 390 and 1440px; screenshots at 390, 768 and 1440px.
- Lighthouse accessibility, best practices and SEO: 100 on the pages measured.
- Performance: **mobile 66 to 74, desktop 72 to 86, below the 90 target** (script start-up time; slow test machine).

## Third round (8 December 2026)
- [x] "Illustrative" labels removed; package list removed from Dining
- [x] Pool filled with water in the published photo (original untouched)
- [x] Activity and Staycation packages as two pages; add-ons clickable everywhere
- [x] Security headers, request checks, rate limit, optional Turnstile, npm audit, firewall guide
- [x] Booking layer in src/lib/booking
- [ ] Hero in the style of the reference videos: waiting for screenshots

## Fourth round (8 December 2026)
- [x] New four-colour theme, Cormorant Garamond and Raleway, redrawn logo
- [x] Hero: whole glass house first, then scroll into it, inside, and out to the lake (replaces the picture slideshow)
- [x] Package pictures are mood photographs (Wikimedia Commons, credited on /terms), none of the property
- [x] Package cards: activity columns, inclusions, add-on tick boxes, number of people, cart and Book now
- [x] Home tabs: Day-out, Evening, 1-day staycation; live resort time
- [x] Terms and conditions and privacy policy linked from every booking box
- [x] Interactive grounds map (tap, zoom, drag); phone bottom bar
- [x] Build, lint, typecheck, 9 price tests, booking flow at 390 and 1440px, security checks, audit
- Lighthouse a11y, best practices, SEO: 100. Performance: **desktop 83 (home) to 100 (packages), mobile 53 to 78, below 90.**

## Fifth round (8 December 2026)
- [x] Hero fills the screen (glass house centred, whole), reference layout, scroll walk-through. Booking bar removed
- [x] Home: About us, round pictures and three cards, map, stays, activities. Gallery and package sections removed
- [x] Dark glass navbar; Guest Stories moved into Gallery (/guest-stories redirects there)
- [x] Gallery: film reel removed, 3D planes kept
- [x] Stays redesigned; Packages and Staycation made compact (pick a picture, one panel)
- [x] Adventure: every activity with picture, line and Book or Add to cart
- [x] Dining: one full-screen scene per meal
- [x] Map: Mango lawn and Garden path added; better Stone steps picture
- [x] Footer credit centred as a plain link
- [x] Build, lint, typecheck, 9 price tests, booking flows at 390 and 1440px, security checks
- Lighthouse a11y, best practices, SEO: 100. Performance: **desktop 87 (home) to 100 (packages), mobile 61 to 80, below 90.**
