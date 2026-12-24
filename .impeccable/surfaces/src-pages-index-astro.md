---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/menu.astro","src/pages/iletisim.astro","src/pages/404.astro","src/layouts/Layout.astro"]
---

# Surface brief: Kartal Kahve site (all pages)

- **Scope:** Ana Sayfa, Menü, İletişim, 404 and shared header/footer.
- **Mode:** Persuade.
- **Audience/job:** Neighbours and seaside walkers on a phone, outdoors; see the menu and prices, decide to drop by, find the café.
- **Proof:** The café roasts its own beans twice a week (copy: "Haftada iki kez kendi kavurduğumuz çekirdekler"); real menu with prices. No reviews, years or claims (fictional sample business).
- **Constraints:** Copy addresses the visitor formally ("siz"). Content stays in `src/data/menu.ts` and `src/data/isletme.ts`. Must not read as a chain café. No photos.
- **Open decisions:** none.

## Direction contract

**THESIS:** The café's own handwritten counter cards: every page is a set of corrugated price cards taped up on the shop counter, so the site reads as this neighbourhood shop talking, refusing the chain-café default of white grid, hero photo and polite cards.

**OWN-WORLD:** Corrugated kraft board as the page ground; cut cardboard panels with torn/cut edges carry every section; thick black marker lettering (Caveat Brush) for headlines, product names and prices; a sturdy grotesque (Archivo) for running text and labels; translucent masking tape and staples as real fixings; plain white card stock for small notices; one fluorescent pink reserved for the single loudest thing on screen (the "Haftada iki kez kavrum" star and the primary action) and nothing else.

**STORY:** The visitor understands within one screen that this is a neighbourhood café that roasts its own coffee by the shore, sees real prices immediately, believes it because the menu is right there in the shop's own hand, and taps "Menüyü görüntüleyin" or "Yol tarifi alın".

**FIRST VIEWPORT:** Phone: marker logo card top-left, menu button top-right; one large taped kraft card owning the viewport with the h1 "Kartal sahilinde taze kavrum, ev yapımı tatlı." in marker at ~52px, the pink star sticker pinned on its top-right corner reading "Haftada iki kez kavrum", the subline, three price rows in tabular marker figures, then the pink primary action and white secondary action directly under the card, inside the first 844px.

**FORM:** Grounded candidate 3 of 7 (neighbourhood counter price cards), raised by: VU meter (one fluorescent reserved for the peak), gate board (prices in a fixed tabular column), paper automata (visible real construction: tape, staples, cut edges), Saville sleeve (one card owns the first viewport). seed:37f5f855105da475

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
