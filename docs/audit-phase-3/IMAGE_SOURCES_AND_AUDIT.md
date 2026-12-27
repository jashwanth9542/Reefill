# Reefill Authentic Commercial Photography Upgrade — Audit & Provenance Registry

Date: 2026-12-26
Branch: `feature/reefill-local-stories-redesign` (on top of checkpoint commit `87970a0`)

## 1. Executive Summary & Image Audit Results

All previously AI-generated imagery across `public/images/editorial/*-v8.jpg`, `public/images/editorial/*-v9.jpg`, and `public/images/demo/demo-*.jpg` (`21` active AI renders + `3` unused orphan files) exhibited repeated studio-render motifs, smooth synthetic skin/lighting, and reused menu thumbnails.

In this upgrade:
- **Zero layout or copy redesign** was performed; all existing Reefill routes, grid proportions, components, animations (`0`), and palette tokens remain intact.
- **Brand identity assets untouched**: Client-supplied logos under `public/images/brand/` remain unchanged.
- **33 completely unique, visually inspected, natural-daylight commercial photographs** were downloaded at full original resolution from open commercial-use archives (**WordPress Photo Directory CC0 1.0**, **Wikimedia Commons**, and **Openverse / Flickr CC BY & CC BY-SA**) — strictly excluding all `NC` (NonCommercial) and `ND` (NoDerivatives) licenses:
  - **15 Editorial Hospitality & Operations slots** (`public/images/editorial/*-v10.jpg`, mapped in `src/lib/images.ts`, verified unique across all core pages by `Pages.test.tsx`).
  - **6 Demo Kitchen Cover & Category slots** (`public/images/demo/demo-*.jpg`).
  - **12 Distinct Menu Dish photographs** (`public/images/demo/dish-*.jpg`) in `src/lib/demo-restaurants.ts`, eliminating previous image repetition within individual demonstration menus.
- **Visual Quality Screening**: Over `220` landscape open-license candidates were downloaded and visually inspected; blurry snapshots, heavy camera-flash glare, third-party delivery branding (e.g., Grubhub/DoorDash/McDonald's signage), leftover/half-eaten tableware, and flat vector graphics were rejected.
- **Honest Provenance & Client Handoff**: All photographs carry `isTemporaryPreview: true` until client-commissioned photography of real Reefill restaurant partners, staff, and delivery riders in Visakhapatnam & Anakapalli is supplied.

## 2. Replacement Mapping — 15 Active Editorial Slots (`src/lib/images.ts`)

| Slot Key | New Asset Path | Optimized Size | Source Title | Creator | License | Source Record |
| --- | --- | --- | --- | --- | --- | --- |
| `heroHandoff` | `public/images/editorial/hero-handoff-v10.jpg` | 1344x756 (127.6 KB) | A vibrant display of Indian food showcasing a&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/316693e060/) |
| `deliveryDoorstep` | `public/images/editorial/delivery-doorstep-v10.jpg` | 1248x832 (67.3 KB) | A Takeaway Bag being Delivered through a Car Window | Meanwell Packaging | BY 2.0 | [Source](https://commons.wikimedia.org/?curid=120365101) |
| `collectionCounter` | `public/images/editorial/collection-counter-v10.jpg` | 1248x832 (90.7 KB) | brewing through a Nel cloth filter | skinnydiver | BY-SA 2.0 | [Source](https://www.flickr.com/photos/53197929@N00/5736292164) |
| `whatIsReefillDining` | `public/images/editorial/what-is-reefill-v10.jpg` | 1344x756 (124.3 KB) | Lamb Saag and Chicken Korma - Northern Indian, Palms Food Court | avlxyz | BY-SA 2.0 | [Source](https://www.flickr.com/photos/10559879@N00/3122165824) |
| `restaurantInterior` | `public/images/editorial/restaurant-interior-v10.jpg` | 1344x756 (232.9 KB) | An outdoor dining area with wooden tables and&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/5106ad280f/) |
| `kitchenCounter` | `public/images/editorial/kitchen-counter-v10.jpg` | 1248x832 (53.4 KB) | Port of San Diego's Top Green Chef Cook-off | Port of San Diego | BY 2.0 | [Source](https://www.flickr.com/photos/8123170@N06/8248734396) |
| `missionTable` | `public/images/editorial/mission-community-v10.jpg` | 1344x756 (289.6 KB) | A stainless-steel tray holds small bowls filled with&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/1116af2dbd/) |
| `servicesHero` | `public/images/editorial/services-hero-v10.jpg` | 1344x756 (131.4 KB) | A crispy dosa served on a white tray&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/2676a2a4dc/) |
| `servicesDelivery` | `public/images/editorial/services-delivery-v10.jpg` | 1152x864 (74.3 KB) | Food delivery driver delivering online order | Meanwell Packaging | BY 2.0 | [Source](https://commons.wikimedia.org/w/index.php?curid=120365105) |
| `servicesCollection` | `public/images/editorial/services-collection-v10.jpg` | 1152x864 (156.2 KB) | Newark-on-Trent, Interior of 'Cherizena Coffee Shop', 23-24 Stodman Street - geograph.org.uk - 7846323 | Michael Garlick | BY-SA 2.0 | [Source](https://commons.wikimedia.org/?curid=168735284) |
| `restaurantTeam` | `public/images/editorial/restaurant-team-v10.jpg` | 1344x756 (66.2 KB) | in the kitchen | qmnonic | BY 2.0 | [Source](https://www.flickr.com/photos/58575431@N00/4290558018) |
| `partnersRestaurants` | `public/images/editorial/partners-restaurants-v10.jpg` | 1152x864 (103.0 KB) | The cook's smile, cooking vegetarian green bean soup, big wooden paddle spoon, young woman in a brown shirt, pot, kitchen, Breitenbush Hot Springs, Breitenbush, Oregon, USA | Wonderlane | CC0 1.0 | [Source](https://www.flickr.com/photos/71401718@N00/6231890399) |
| `partnersDelivery` | `public/images/editorial/partners-delivery-v10.jpg` | 1152x864 (60.1 KB) | Food delivery driver in car | Meanwell Packaging | BY 2.0 | [Source](https://commons.wikimedia.org/?curid=120365102) |
| `restaurantOnboarding` | `public/images/editorial/restaurant-onboarding-v10.jpg` | 1344x756 (111.3 KB) | Boss lady, bain marie - Oasis Bakery | avlxyz | BY-SA 2.0 | [Source](https://www.flickr.com/photos/10559879@N00/4631994974) |
| `cafeDoorway` | `public/images/editorial/cafe-doorway-v10.jpg` | 1248x832 (190.1 KB) | Folded and umbrellas and wood tables | winecountrymedia | BY 2.0 | [Source](https://www.flickr.com/photos/136394702@N02/23306065532) |

## 3. Replacement Mapping — 6 Category Covers & 12 Distinct Menu Dish Assets (`src/lib/demo-restaurants.ts`)

| Slot Key | New Asset Path | Optimized Size | Source Title | Creator | License | Source Record |
| --- | --- | --- | --- | --- | --- | --- |
| `demoBiryani` | `public/images/demo/demo-biryani-v10.jpg` | 1200x800 (71.1 KB) | Presentation - Lamb Biryani - Biryani House AUD8.50 | avlxyz | BY-SA 2.0 | [Source](https://www.flickr.com/photos/10559879@N00/3643374206) |
| `demoTiffin` | `public/images/demo/demo-tiffin-v10.jpg` | 1200x800 (136.3 KB) | A golden, crispy South Indian Masala dosa served&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/8966b2e824/) |
| `demoIndoAsian` | `public/images/demo/demo-indo-asian-v10.jpg` | 1200x800 (93.7 KB) | Hot Momo (dumpling) at Ladakh Photographed by Sumita Roy | Sumita Roy Dutta | BY-SA 4.0 | [Source](https://commons.wikimedia.org/w/index.php?curid=42825639) |
| `demoThali` | `public/images/demo/demo-thali-v10.jpg` | 1200x800 (138.4 KB) | South Indian Thali @ Sangeetha @ Paris | *_* | BY 2.0 | [Source](https://www.flickr.com/photos/22539273@N00/35221855495) |
| `demoTandoor` | `public/images/demo/demo-tandoor-v10.jpg` | 1200x800 (206.9 KB) | Grilled paneer tikka arranged on a black plate,&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/6376a2a4b2/) |
| `demoChaiBites` | `public/images/demo/demo-chai-bites-v10.jpg` | 1200x800 (168.1 KB) | Two crispy golden samosas served on a white&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/573688d195/) |
| `dishCopperBiryani` | `public/images/demo/dish-copper-biryani.jpg` | 1000x680 (69.5 KB) | Lamb Biryani - Biryani House AUD8.50 | avlxyz | BY-SA 2.0 | [Source](https://www.flickr.com/photos/10559879@N00/3643374430) |
| `dishKadhaiNaan` | `public/images/demo/dish-kadhai-naan.jpg` | 1000x680 (68.6 KB) | Top-down view of an Indian-style meal on a&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/41969c85e2/) |
| `dishIdliSambar` | `public/images/demo/dish-idli-sambar.jpg` | 1000x680 (38.4 KB) | Idli - Masala Dosa with Jai 11July06 - 1 | roland | CC0 1.0 | [Source](https://www.flickr.com/photos/35034347371@N01/190753233) |
| `dishCrispDosa` | `public/images/demo/dish-crisp-dosa.jpg` | 1000x680 (83.1 KB) | A crisp dosa on a wooden tray with&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/1476a187d2/) |
| `dishFilterCoffee` | `public/images/demo/dish-filter-coffee.jpg` | 1000x680 (98.4 KB) | A frothy cup of coffee served with a&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/2166b0e958/) |
| `dishHakkaNoodles` | `public/images/demo/dish-hakka-noodles.jpg` | 1000x680 (74.9 KB) | Chicken Hakka Noodles from Wah Taj ! Herndon VA | ShashiBellamkonda | BY 2.0 | [Source](https://www.flickr.com/photos/35899785@N00/2496718093) |
| `dishChilliPaneer` | `public/images/demo/dish-chilli-paneer.jpg` | 1000x680 (76.2 KB) | Paneer tikka masala is an Indian dish of&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/3165c5006e/) |
| `dishLeafMeal` | `public/images/demo/dish-leaf-meal.jpg` | 1000x680 (126.0 KB) | A traditional Kerala meal is served on a&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/3496a8f260/) |
| `dishUthappam` | `public/images/demo/dish-uthappam.jpg` | 1000x680 (130.3 KB) | A crispy Uttapam (a type of dosa, commonly&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/8386a82d21/) |
| `dishTandoorPlatter` | `public/images/demo/dish-tandoor-platter.jpg` | 1000x680 (137.7 KB) | A delicious assortment of grilled kebabs, paneer, and&hellip; | WordPress Photo Directory contributor | CC0 1.0 | [Source](https://wordpress.org/photos/photo/3376b19588/) |
| `dishButterNaan` | `public/images/demo/dish-butter-naan.jpg` | 1000x680 (104.4 KB) | Butter Chicken and Naan | Joshua Rappeneker | BY-SA 2.0 | [Source](https://www.flickr.com/photos/41894167210@N01/416383475) |
| `dishMasalaChai` | `public/images/demo/dish-masala-chai.jpg` | 1000x680 (104.2 KB) | how about a cup of heavenly Chai this Sunday afternoon? | uteart | BY 2.0 | [Source](https://www.flickr.com/photos/47346831@N00/3206781456) |

## 4. Removed Obsolete AI Placeholders

Removed from `public/images/editorial/` after verifying zero remaining code references:
- `hero-handoff-v8.jpg`, `what-is-reefill-v8.jpg`, `delivery-doorstep-v8.jpg`, `collection-counter-v8.jpg`, `restaurant-interior-v8.jpg`, `kitchen-counter-v8.jpg`, `services-hero-v8.jpg`, `services-delivery-v8.jpg`, `services-collection-v8.jpg`, `restaurant-team-v8.jpg`, `partners-delivery-v8.jpg`, `cafe-doorway-v8.jpg`
- `partners-restaurants-v9.jpg`, `restaurant-onboarding-v9.jpg`, `mission-community-v9.jpg`
- Unused orphan files `customers-table-v8.jpg`, `kitchen-plating-v8.jpg`, `rider-street-v8.jpg`

Previously generated `public/images/demo/demo-*.jpg` files (`6`) were overwritten with optimized MozJPEG conversions from the verified commercial stock photographs above.

## 5. Slots Recommended for Future Client Shoot (When Available)

While all `33` slots on disk now use verified non-AI commercial stock photography (`0` AI assets remaining):
- **Reefill Partner Storefronts & Branded Packaging** (`heroHandoff`, `deliveryDoorstep`, `servicesDelivery`, `partnersDelivery`, `restaurantOnboarding`): Swap with genuine Reefill courier uniforms/thermal bags and real Visakhapatnam / Anakapalli kitchen owners once client brand photography is commissioned.
- **Kitchen Interiors & POS Counter** (`restaurantInterior`, `servicesCollection`, `cafeDoorway`): Swap with photographed interior/exterior views of verified launch kitchens upon client onboarding completion.
