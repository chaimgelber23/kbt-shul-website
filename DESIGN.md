# KBT website design record

## Current look (from live commit 72189ab, June 2026)
- Navy banner (`bg-navy`) with gold serif headings (`serif-heading text-primary`).
- Cream page backgrounds (`bg-bg-light`, `bg-bg-alt`).
- White shiur cards with a round gold-gradient Play button.

## Decisions

### 2026-12-02: Newest shiur in the Shiurim banner (status: built, preview only)
- Before: the newest shiurim were only in "Latest Shiurim" at the bottom of /shiurim (about 4,000 px down). No page listed every shiur newest first.
- After: the navy banner on /shiurim shows "Newest shiur" with a gold Play button, the title, date and length, and a "See all shiurim" link. The new page /shiurim/latest lists every shiur newest first, 30 at a time, with "Show more shiurim".
- Why: the owner wants visitors to see Rav Steinhauer's most recent shiur right away. He picked option B (inside the banner) from a two-option preview, and asked for a "See all shiurim" link.
- Rules: date and length are separated by spacing, not a middle dot. Length rounds down to match the shiur cards.
- Evidence: C:/tmp/claude-kbt-newest-20261202 (before-*, new-*, all-* screenshots).
