# Sree Star — Coimbatore Local SEO, Query Map & Launch Handover Notes

**Recorded:** 2026-12-31  
**Location Scope:** PM Samy Colony, Rathinapuri, Coimbatore, Tamil Nadu, India  
**Search Research Limitation:** Live Google Search Console, Business Profile APIs, and live SERP scraping were unavailable in this local sandbox. All queries below are planning examples based on confirmed local services and user intent (English, Tamil, and Tanglish) and must not be treated as actual search volume, impressions, or ranking positions.

---

## 1. Internal Query-to-Page Map

| Query (Planning Example) | Language | Customer Goal | Preferred URL | Secondary URL | Useful Photo | Next Action | Evidence / Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ladies tailor in Rathinapuri Coimbatore / women's tailoring near me | EN | Find women & girls tailoring studio nearby | `/` | `/contact/` | Garment showcase wall (`SS-BRD-001`, `SS-BLS-001`) | Explore designs / Enquire about stitching | H1, opening copy & 7 services mapped directly on Home |
| கோவையில் பெண்கள் தையல் கடை / ரத்தினபுரி லேடீஸ் டெய்லர் | TA | Tamil visitor finding Rathinapuri tailoring studio | `/ta/` | `/ta/contact/` | Garment-only saree blouse & bridal work | தையல் குறித்து விசாரிக்க / Maps | Reviewed Tamil home equivalent with reciprocal `hreflang` |
| Sree Star fashion designer Rathinapuri directions / phone / hours | EN / Tanglish | Get address, directions & contact options | `/contact/` | `/ta/contact/` | Studio work preview | Open Directions / Send enquiry | Shows only verified details; omits guessed PIN/hours |
| Kovai la ladies tailor enga irukku? | Tanglish | Conversational local directions query | `/contact/` | `/` | — | Open Directions in Google Maps | Neighbourhood directions link safe even without verified pin |
| blouse stitching Coimbatore / simple cotton blouse tailor | EN | Everyday saree blouse fit & stitching enquiry | `/services/blouse-stitching/` | `/journal/saree-blouse-fitting-checklist/` | `SS-BLS-001`..`SS-BLS-005` | Ask about blouse stitching | Lists fit questions & "What to bring" |
| blouse neck gaping what to do / tight blouse sleeves | EN | Fix or check blouse fitting issues | `/journal/saree-blouse-fitting-checklist/` | `/services/blouse-stitching/` | Cotton blouse shoulder & sleeve shot | Check fit before leaving / Ask about stitching | Includes notice-vs-ask table + cotton/silk examples |
| grand blouse stitching Coimbatore / heavy work pattu saree blouse | EN | Plan function or reception blouse around saree | `/services/grand-blouse-designs/` | `/journal/grand-blouse-designs-pattu-sarees/` | `SS-GRD-001`..`SS-GRD-004` | Discuss a grand blouse design | Links to Aari service & gallery |
| pattu saree grand blouse designs sleeves vs back vs neck | EN | Decide embroidery placement with pallu drape | `/journal/grand-blouse-designs-pattu-sarees/` | `/services/grand-blouse-designs/` | Brocade & sleeve work photo | Share saree border & blouse detail | Compares 3 saree types + jewellery balance |
| bridal blouse stitching Coimbatore / muhurtham blouse | EN | Coordinate wedding blouse with saree & schedule | `/services/bridal-blouse-stitching/` | `/journal/muhurtham-blouse-kanjivaram-saree/` | `SS-BRD-001`..`SS-BRD-004` | Check my wedding date | Never promises slots; links to Tamil `/ta/services/bridal-blouse-stitching/` |
| Aari work Coimbatore / Aari work only without stitching | EN / TA / Tanglish | Enquire about Aari work alone or with stitching | `/services/aari-work/` | `/ta/services/aari-work/` | `SS-AAR-001`..`SS-AAR-004` | Request an Aari estimate | Places "Can I get just the Aari work done?" right near top |
| Aari work blouse price Coimbatore / simple vs bridal Aari | EN / TA | Understand cost drivers & how to request quote | `/journal/aari-work-blouse-cost/` | `/services/aari-work/` | Checkered & sleeve Aari close-up | Send fabric state + placement for estimate | Zero fabricated rupee amounts |
| embroidery placement on blouse / chudi neck embroidery | EN | Pick placement & thread contrast on fabric | `/services/embroidery/` | `/journal/embroidery-placement-neckline-sleeves-border/` | Floral back & neckline embroidery | Ask about embroidery for my fabric | Links specifically to Aari work for Aari enquiries |
| lehenga stitching Coimbatore / custom lehenga for girls | EN | Plan lehenga for women or daughter safely | `/services/lehenga-stitching/` | `/journal/lehenga-fitting-checklist/` | `SS-LEH-001`..`SS-LEH-004` | Plan my lehenga fitting | Parent-friendly note; collects parent/guardian contact only |
| how to check lehenga length with heels | EN | Prevent tripping & check seated flare comfort | `/journal/lehenga-fitting-checklist/` | `/services/lehenga-stitching/` | Lehenga skirt & pleated choli view | Bring planned footwear to fitting | Separate short checklist for parents |
| chudi stitching Coimbatore / cotton chudi neck designs | EN / TA | Choose daily or festive chudi fit & necklines | `/services/chudidar-stitching/` | `/journal/cotton-chudi-neck-designs/` | Neckline trim photo | Ask about chudi stitching | Compares Round, Square & V across 3 cotton fabrics |

---

## 2. Private Image Shot List & Rights Verification

### Photos Flagged for Rights/Screenshot Verification (Currently Hidden From `/gallery/`)
Ten files originally supplied inside the raw upload folder contain third-party app UI chrome, handles, or non-garment-only backgrounds and are marked `"rightsStatus": "needs_owner_verification"` in `data/catalog-500-designs.json`:
- `D-0068`, `D-0082`, `D-0083`, `D-0086`, `D-0092`, `D-0096`, `D-0100`, `D-0101`, `D-0105`, `D-0114`

### Customer Results Carousel (`data/customer-results.ts`)
- Confirm written permission for all adult customer result portraits shown on the Home page showcase, and written parent/guardian consent for the two images depicting children (`customer-05` / `customer-violet-puff-sleeve-kids-frock.jpeg` and `customer-14` / `customer-mother-daughter-silk-combo-dress.jpeg`). Replace with garment-only photos if consent is not documented.

### Private Shot List Needed From Studio
1. **Saree Blouse Stitching (`SS-BLS-*`)**: Front, back, and close-up garment-only photos showing shoulder seam alignment and sleeve hem finishing on a plain cotton blouse and a silk saree blouse, plus designer note on closure/lining choice.
2. **Chudi & Chudidar (`SS-CHU-*`)**: Currently `0` chudi photos on disk (`Chudi` gallery tab is hidden until real photos arrive). Shoot front-facing garment-only cotton chudi necklines (Round, Square, V) and side-slit/bottom finish.
3. **Lehenga Stitching (`SS-LEH-*`)**: Clean hem detail close-up + full flared skirt & choli lay-flat shot without floor clutter.
4. **Aari Work Alone (`SS-AAR-*`)**: Matching wide garment view + macro stitch-scale close-up of a narrow neckline border vs elbow sleeve motif vs full bridal layout.
5. **Grand & Bridal Blouses (`SS-GRD-*`, `SS-BRD-*`)**: Saree border + blouse draped together (no face) alongside a detail shot of cuff/back embroidery.

---

## 3. Google Business Profile Review Checklist (No Duplicate Listing)

- **Existing Listing Confirmed:** `Sree Star fashion designer`, PM Samy Colony, Rathinapuri, Coimbatore, Tamil Nadu. Do not create a second listing.
- **Draft Description for Owner Review:**
  > “Sree Star is a tailoring and fashion design studio for women and girls in PM Samy Colony, Rathinapuri, Coimbatore. We stitch saree blouses, grand designer blouses, wedding blouses, lehengas and chudidars. You can also enquire about embroidery or Aari work alone on a blouse piece. Tell us about your fabric, the design you have in mind and the date of your function.”
- **Neutral Customer Review Request:**
  > “Thank you for choosing Sree Star. If you’d like to share your experience, please leave an honest review of the garment or embroidery work you received.”
- **Items to Verify in Live Business Profile Dashboard:**
  1. Exact street/door number and verified Rathinapuri PIN code (compare directory discrepancies; do not guess).
  2. Verified public phone number and WhatsApp Business number.
  3. Accurate opening hours and Sunday/holiday schedule.
  4. Verified map pin placement in PM Samy Colony.
  5. Primary category availability (check live profile before selecting `Women's clothing store` / `Tailor` / `Fashion designer`) and secondary categories.
  6. Add all 7 services, upload garment-only approved photos, and link the verified production website URL.

---

## 4. Owner Launch Checklist (Outstanding Details Needed Before Public Deployment)

- [ ] **Production Domain (`NEXT_PUBLIC_SITE_URL`)**: e.g., `https://...` (needed for absolute canonicals, Open Graph URLs, `robots.txt`, and `sitemap.xml`).
- [ ] **Exact Street Number & Verified PIN Code** (`NEXT_PUBLIC_STREET_ADDRESS`, `NEXT_PUBLIC_POSTAL_CODE`).
- [ ] **Public Phone & Verified WhatsApp Number** (`NEXT_PUBLIC_PHONE_NUMBER`, `NEXT_PUBLIC_WHATSAPP_NUMBER`).
- [ ] **Opening Hours & Holiday Exceptions** (`NEXT_PUBLIC_OPENING_HOURS`).
- [ ] **Verified Google Maps Place URL** (`NEXT_PUBLIC_GOOGLE_MAPS_URL`) and Instagram Handle (`NEXT_PUBLIC_INSTAGRAM_HANDLE`).
- [ ] **Enquiry Inbox Destination** (`BOOKING_WEBHOOK_URL` or `RESEND_API_KEY` + `NOTIFICATION_EMAIL`) — currently `/api/leads/` returns HTTP `503` until connected so forms never claim false success.
- [ ] **Search Console & Analytics IDs** (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`).
- [ ] **Service Scope Confirmations** (before advertising publicly): machine embroidery, Maggam, Zardosi, alterations, home collection/measurements, courier delivery, express/rush stitching, ready-made clothing, accepted delicate fabrics, trial process, minimum notice, and standard charges.
- [ ] **Customer & Guardian Photo Consent**: Confirm permissions for customer portraits in `HeroSection` or swap for garment-only shots.

---

## 5. First 90 Days Plan

- **Launch:** Publish verified Home, Services, Our Work, Journal, Contact, and reviewed Tamil pages. Verify canonicals, `sitemap.xml`, `robots.txt`, and mobile/enquiry routing. Record launch date and baseline.
- **Days 1–30:** Monitor Search Console indexing, queries by landing page, Image Search impressions, and Business Profile calls/directions/website clicks; log real customer questions in English/Tamil without PII.
- **Days 31–60:** Compare matching periods; refine page titles/intros where impressions are high and clicks lag, and clarify service CTAs or photos where page visits rarely become enquiries.
- **Days 61–90:** Publish follow-up guides only where genuine customer questions & garment photos support them (e.g., bringing an old well-fitting blouse, pairing one silk saree border with two sleeve layouts, bridal blouse + long necklace planning, pre-cutting coordination for Aari-only orders, matching chudi thread shades, lehenga flare for seated functions, embroidered cotton chudi panels).
