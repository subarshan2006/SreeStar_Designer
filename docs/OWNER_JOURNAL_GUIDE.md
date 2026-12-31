# Owner Guide: Adding Journal Articles & Work Photos (No Layout Edits Needed)

This guide explains how Sree Star's journal articles and work photos are structured so you can add, draft, preview, or update content without editing any page layout files.

---

## 1. How to Add or Edit a Journal Article

All journal guides live in a single file:

- `data/journal-posts.json`

### Draft vs Published Status
Every article has a `"status"` field:
- `"status": "draft"` — Keeps the article private and automatically excludes it from `/journal/`, the Home page, and `sitemap.xml`.
- `"status": "published"` — Publishes the article to `/journal/[slug]/`, lists it on `/journal/`, and adds it to `sitemap.xml`.

### Required Fields for Each Article
Copy an existing block in `data/journal-posts.json` and update these fields:
- `"id"`: Unique short ID (e.g., `"guide-8"`)
- `"status"`: `"draft"` while writing, `"published"` when ready
- `"slug"`: Clean lowercase URL path (e.g., `"sample-blouse-for-better-fit"`)
- `"category"` & `"categoryLabel"`: Service topic slug and display name
- `"browserTitle"` & `"metaDescription"`: Concise, specific search preview title & summary
- `"headline"`: Visible H1 heading on the page
- `"introAnswer"`: 2–3 sentence direct answer opening the guide
- `"cardExcerpt"`: Short card summary for `/journal/`
- `"author"`: Real studio/author credit (e.g., `"Sree Star Studio"`)
- `"publishDate"` & `"updatedDate"`: Static `YYYY-MM-DD` dates (never auto-updated on builds)
- `"imageUrl"`, `"imageAlt"`, `"imageCaption"`, `"imageRightsStatus"`: Public photo path under `public/designs/` (only `"approved"` garment-only photos)
- `"designBriefPrivate"`: Internal photo note (never shown publicly on the page)
- `"relatedServiceHref"` & `"relatedServiceLabel"`: Direct link back to the relevant `/services/.../` page
- `"relatedGuideHref"` & `"relatedGuideLabel"`: Link to a helpful companion guide
- `"nextStepAction"`: Practical closing prompt before the service link
- `"sections"`: Array of sections with `"heading"`, `"paragraphs"`, optional `"bullets"`, and optional `"table"` (`"headers"` and `"rows"`).

---

## 2. How to Add Approved Work Photos to `/gallery/`

All gallery entries live in:
- `data/catalog-500-designs.json`

### Photo Standards
1. **Prefer garment-only photos** (front, back, or sleeve/hem detail) with no customer faces, measurement slips, order numbers, or location metadata.
2. **Compress before uploading** as `.webp` (or `.jpg`) at ~`960px` max edge for `public/designs/` and ~`440px` max edge for `public/designs/thumbs/`.
3. **Use descriptive stable filenames** (example: `sreestar-maroon-silk-floral-aari-sleeve-d-0118.webp`) and match a stable reference code (example: `SS-AAR-011`).
4. **Rights status**: Keep `"rightsStatus": "needs_owner_verification"` while checking permission; change to `"rightsStatus": "approved"` only when cleared for public display.
5. **Descriptive alt text**: Describe the garment and detail accurately without stuffing `"Sree Star"` or `"Coimbatore"` into every `alt` attribute.
