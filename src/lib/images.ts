export interface ReefillImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * Original editorial photography assets organized under /images/editorial/.
   * Every photograph is unique across the entire website and contains no
   * fabricated brand logos or text overlays. Replace with client-owned photography
   * and signed venue/model releases prior to public launch.
   */
  isTemporaryPreview: true;
  category: string;
}

export const PREVIEW_IMAGES = {
  heroHandoff: {
    src: "/images/editorial/hero-handoff-v5.jpg",
    alt: "At a sunlit modern Indian restaurant doorway framed by fern planters, a hospitality worker in a linen shirt and charcoal apron hands a folded brown kraft food parcel to a smiling delivery partner standing beside his scooter.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Home Hero — Sunlit restaurant doorway delivery handover",
  },
  whatIsReefillDining: {
    src: "/images/editorial/what-is-reefill-v5.jpg",
    alt: "Sunlit arched modern Indian dining room with polished teakwood tables, rattan chairs, potted palms, brass lamps, and chefs working in an open kitchen pass.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Home What Is Reefill — Boutique dining room & open kitchen pass",
  },
  customersTable: {
    src: "/images/editorial/customers-table-v5.jpg",
    alt: "Three Indian friends smiling over lunch at a sunlit teak restaurant table sharing plates of biryani, garlic butter naan, and wok-tossed noodles.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Customers dining together",
  },
  kitchenPlating: {
    src: "/images/editorial/kitchen-plating-v5.jpg",
    alt: "An Indian chef in a charcoal apron garnishing steaming stoneware bowls of Indo-Asian Hakka noodles and paneer stir-fry at a busy stainless pass.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Kitchen chef plating fresh meals",
  },
  riderStreet: {
    src: "/images/editorial/rider-street-v5.jpg",
    alt: "An Indian delivery partner wearing a matte helmet riding smoothly with a delivery pack along a calm sunlit neighbourhood street.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Neighbourhood delivery rider",
  },
  deliveryDoorstep: {
    src: "/images/editorial/delivery-doorstep-v5.jpg",
    alt: "A delivery partner handing a neatly packed unbranded brown kraft paper food parcel across an Indian apartment entrance to a resident in a patterned kurta.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Home Services — Doorstep delivery handoff",
  },
  collectionCounter: {
    src: "/images/editorial/collection-counter-v5.jpg",
    alt: "A smiling restaurant host in a crisp linen shirt and dark apron passing a kraft paper takeaway bag across a wooden counter to a customer.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Home Services — Restaurant counter Self-Collect pickup",
  },
  restaurantInterior: {
    src: "/images/editorial/restaurant-interior-v5.jpg",
    alt: "Bright modern Indian dining space with cane chairs, teak tables, sunlit indoor plants, and chefs preparing meals behind a terracotta-tiled kitchen counter.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "About Intro — Modern Indian dining space & kitchen",
  },
  kitchenCounter: {
    src: "/images/editorial/kitchen-counter-v5.jpg",
    alt: "Two twine-tied kraft paper takeaway boxes beside stoneware bowls of steamed veg momos, red chilli chutney, Hakka noodles, and naan on a rustic teak counter.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "About Purpose — Freshly prepared food & parcel still life",
  },
  servicesDelivery: {
    src: "/images/editorial/services-delivery-v5.jpg",
    alt: "An Indian couple in relaxed cotton clothes serving freshly delivered paneer curry and Indo-Asian noodles onto stoneware bowls beside a brown paper takeaway bag.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Services Delivery — Home dining table with delivered dishes",
  },
  servicesCollection: {
    src: "/images/editorial/services-collection-v5.jpg",
    alt: "A smiling Indian restaurant server behind a fluted timber and terrazzo pickup counter watching a guest collect her twine-tied takeaway bag beside a bamboo steamer.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Services Collection — Counter Self-Collect handoff",
  },
  restaurantTeam: {
    src: "/images/editorial/restaurant-team-v5.jpg",
    alt: "An Indian restaurant founder in an olive linen shirt standing beside two chefs in crisp cream and charcoal aprons inside a warm limewash kitchen space.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Partners Hero — Culinary founder and kitchen team",
  },
  partnersRestaurants: {
    src: "/images/editorial/partners-restaurants-v5.jpg",
    alt: "Two Indian chefs working calmly side by side behind a dark granite kitchen pass finishing freshly cooked stoneware plates in soft morning daylight.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Partners Restaurants — Dedicated restaurant kitchen pass",
  },
  partnersDelivery: {
    src: "/images/editorial/partners-delivery-v5.jpg",
    alt: "A scooter delivery rider carrying a dark insulated parcel box along a sunlit tree-lined Indian residential neighbourhood street.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Partners Delivery — Local delivery partner route",
  },
  cafeDoorway: {
    src: "/images/editorial/cafe-doorway-v5.jpg",
    alt: "Two guests conversing outside an airy sandstone courtyard restaurant with open teak pivot doors and an olive tree in a terracotta planter.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Contact Intro — Sandstone restaurant courtyard entrance",
  },
} as const satisfies Record<string, ReefillImageAsset>;
