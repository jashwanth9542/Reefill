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
    src: "/images/editorial/hero-handoff-v8.jpg",
    alt: "At a sunlit glass doorway beside warm dark timber shelves, a smiling Indian restaurant professional hands a sealed brown kraft paper meal bag to a smiling helmeted delivery partner.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Home Hero — Sunlit glass doorway delivery handoff",
  },
  whatIsReefillDining: {
    src: "/images/editorial/what-is-reefill-v8.jpg",
    alt: "Sunlit arched modern Indian dining room featuring fluted walnut walls, woven cane chairs, indoor palms, terracotta amphorae, brass lamps, and chefs working in an open kitchen pass.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Home What Is Reefill — Sunlit modern dining room",
  },
  customersTable: {
    src: "/images/editorial/customers-table-v8.jpg",
    alt: "Three young Indian friends laughing warmly at a sunlit window table while sharing steamed momos in a bamboo basket, wok-tossed noodles, curry, and blistered garlic naan.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category:
      "Home Who We Connect — Friends sharing Indian & Indo-Asian dishes",
  },
  kitchenPlating: {
    src: "/images/editorial/kitchen-plating-v8.jpg",
    alt: "An Indian chef in a charcoal cotton apron carefully plating steaming Hakka noodles and crispy paneer stir-fry into ceramic bowls at a commercial stainless pass.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Commercial kitchen pass plating",
  },
  riderStreet: {
    src: "/images/editorial/rider-street-v8.jpg",
    alt: "A helmeted delivery partner carrying an unbranded matte black parcel pack riding his scooter beside a sunlit cream wall draped in blooming magenta bougainvillea.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Neighbourhood delivery route",
  },
  deliveryDoorstep: {
    src: "/images/editorial/delivery-doorstep-v8.jpg",
    alt: "A friendly delivery partner in a charcoal jacket handing a neatly folded unbranded kraft paper food bag across a sunlit teak apartment doorway to a smiling woman.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Home Services — Doorstep handoff",
  },
  collectionCounter: {
    src: "/images/editorial/collection-counter-v8.jpg",
    alt: "A restaurant host in an olive shirt and dark apron passing a twine-handle kraft paper bag across a cream stone and fluted timber pickup counter to a smiling guest in a linen kurta.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Home Services — Counter Self-Collect handoff",
  },
  restaurantInterior: {
    src: "/images/editorial/restaurant-interior-v8.jpg",
    alt: "Sunlit Indian neighbourhood restaurant dining hall illuminated by woven rattan pendant lamps with diners laughing over momos, noodles, curries, and garlic naan.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "About Intro — Bustling neighbourhood dining room",
  },
  kitchenCounter: {
    src: "/images/editorial/kitchen-counter-v8.jpg",
    alt: "Three neatly twine-tied kraft paper takeaway boxes beside stoneware bowls of steamed veg momos, Hakka noodles, chilli chutney, and charred naan on sunlit oak wood.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "About Purpose — Prepared food & takeaway parcel still life",
  },
  servicesHero: {
    src: "/images/editorial/services-hero-v8.jpg",
    alt: "Sunlit modern Indian kitchen pass lined with steel and brass tiffin carriers, twine-tied parcels, freshly steamed momos, tossed noodles, and blistered naan while chefs cook behind.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Services Intro — Kitchen pass food & tiffin prep",
  },
  servicesDelivery: {
    src: "/images/editorial/services-delivery-v8.jpg",
    alt: "An Indian family happily unpacking delivered kraft food boxes of Indo-Asian noodles, chilli paneer, curry, and naan together around a warm teak home dining table.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Services Delivery — Family home dining",
  },
  servicesCollection: {
    src: "/images/editorial/services-collection-v8.jpg",
    alt: "An attentive hospitality host preparing twine-tied brown paper bags and steamed dishes behind a calm modern fluted wood Self-Collect counter.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Services Collection — Counter preparation",
  },
  restaurantTeam: {
    src: "/images/editorial/restaurant-team-v8.jpg",
    alt: "An Indian restaurant founder and culinary leaders standing warmly together in clean linen and aprons inside an arched sunlit dining room and open kitchen.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Partners Hero — Culinary owner & kitchen team portrait",
  },
  partnersRestaurants: {
    src: "/images/editorial/partners-restaurants-v8.jpg",
    alt: "Restaurant owner standing comfortably alongside two kitchen staff in dark and beige aprons inside a sunlit hospitality space.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Partners Restaurants — Partner hoteliers & team",
  },
  partnersDelivery: {
    src: "/images/editorial/partners-delivery-v8.jpg",
    alt: "Across fluted wooden doorway panels in warm daylight, a smiling restaurant staff member hands an order parcel to a smiling helmeted delivery partner.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Partners Delivery — Restaurant-to-rider doorstep handoff",
  },
  cafeDoorway: {
    src: "/images/editorial/cafe-doorway-v8.jpg",
    alt: "Calm cream plaster and warm teak frontage of a modern coastal Indian cafe framed by leafy potted palms in morning sunlight.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Contact Intro — Neighbourhood restaurant exterior",
  },
} as const satisfies Record<string, ReefillImageAsset>;
