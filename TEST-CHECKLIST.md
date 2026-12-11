# ASCEND 3.6 manual test checklist

## Home
- [ ] Main Focus appears when configured.
- [ ] Users without a Main Focus can open personalization.
- [ ] Continue learning opens the most recently opened guide, or a useful recommended guide.
- [ ] Daily check-in displays one unfinished task and its checkbox updates saved task state.
- [ ] Explore shortcuts open Guides, Routines and Progress.
- [ ] Home no longer shows the old carousel, stat grid or inspiration rail.

## Navigation
- [ ] Overview, Guide library, Face & skin care, Routines, Wellness, My focus, Progress and Goals open correctly.
- [ ] More tools expands on desktop and routes to Skincare, Grooming, Wardrobe & style, Collection and Quick guide.
- [ ] Settings remains accessible from the sidebar profile and mobile More menu.
- [ ] Mobile navigation routes to Home, Guides and Routines; More exposes the remaining pages.

## Guide library
- [ ] Search filters by title, summary, category, level and guide text.
- [ ] Category filter works.
- [ ] Status filter works for not started, in progress, completed and saved.
- [ ] Sorting works.
- [ ] Empty results show a clear message and reset control.
- [ ] Save/bookmark controls still work.

## Guide reader
- [ ] Opening a guide starts at its saved chapter or Overview.
- [ ] Only the selected chapter is visible.
- [ ] Chapter menu switches chapters and saves the current chapter.
- [ ] Previous and Next controls work and disable at the ends.
- [ ] Step checkboxes still save progress.
- [ ] Guide progress, save action and related-guide navigation work.

## Existing app and data
- [ ] Existing `ascend-progress-v1` data loads without reset.
- [ ] Main Focus and selected interests remain intact.
- [ ] Routines, wellness notes, grooming, style, goals and product collection remain functional.
- [ ] Export a JSON backup and re-import it successfully.
- [ ] Settings and color palettes still work.

## Responsive and accessibility
- [ ] Test desktop widths around 1280px and 1440px.
- [ ] Test mobile widths around 390px and 430px.
- [ ] No horizontal overflow.
- [ ] Text and buttons remain readable and usable.
- [ ] Keyboard users can reach navigation and filter controls.
- [ ] Reduced-motion preference is respected.


## Face & Skin 3.7
- [ ] Face & Skin hero and guide links display.
- [ ] Existing skincare guides open from the new section.
- [ ] Product photos load or show a graceful fallback.
- [ ] Product retailer links open in a new tab.
- [ ] Product shelf appears only inside the routine chapter of relevant skin guides.
- [ ] Wellness library expandable instructions work.
- [ ] Clinical source links open.
- [ ] Chat topic suggestions submit a query and show a curated response.
- [ ] Chat works for acne, blackheads, dryness, sunscreen, under-eyes, eye comfort, eyebrows and neck posture.
- [ ] Unknown chat queries return a transparent fallback instead of fabricated answers.
- [ ] Chat messages are not written into localStorage.
- [ ] No photo upload, camera permission, face score or simulated scan is present.


## V3.9 additions

- [ ] Open Settings and select each ready-made theme. Confirm the active palette is clear and the whole interface updates.
- [ ] Change the custom color with the picker and with a HEX value. Confirm the preview and live accent update.
- [ ] Refresh the page and confirm the chosen theme/custom color persists.
- [ ] Navigate to Ask ASCEND from the desktop sidebar, mobile navigation, home shortcut and Face & Skin page.
- [ ] In static hosting mode, confirm the assistant clearly indicates Guide Mode rather than claiming to be live AI.
- [ ] With the secure API connected, ask a general question, then ask a contextual follow-up.
- [ ] Request products, then ask for alternatives; confirm the previous product names are provided as context and citations are displayed.
- [ ] Open guides across multiple categories and check that the visual gallery and wide reader adapt correctly.
- [ ] Check desktop, tablet and mobile layouts, keyboard focus and reduced-motion preferences.
