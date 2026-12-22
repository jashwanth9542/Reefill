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
    src: "/images/editorial/hero-editorial-v4.jpg",
    alt: "An Indian restaurant staff member in a cream linen shirt and charcoal apron handing a neatly packed brown takeaway parcel through a timber-framed doorway to a helmeted delivery rider.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Home Hero — Restaurant doorway delivery handover",
  },
  whatIsReefillDining: {
    src: "/images/editorial/what-is-reefill-dining.jpg",
    alt: "A serene modern Indian dining room with limewash arches, teak tables, rattan chairs, potted olive tree, and chefs working in the open kitchen pass.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Home What Is Reefill — Boutique restaurant & kitchen pass",
  },
  customersTable: {
    src: "/images/editorial/customers-table.jpg",
    alt: "Three Indian friends sharing stoneware plates of chicken dum biryani, blistered garlic naan, and Hakka noodles at a sunlit teakwood restaurant table.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Customers dining",
  },
  kitchenPlating: {
    src: "/images/editorial/kitchen-plating.jpg",
    alt: "An Indian chef in an olive-charcoal cotton apron garnishing a ceramic bowl of steaming paneer Hakka noodles at a sunlit kitchen pass.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Restaurant partner kitchen plating",
  },
  riderStreet: {
    src: "/images/editorial/rider-street.jpg",
    alt: "A smiling Indian delivery partner in an olive shirt and matte helmet placing a sealed kraft paper food parcel into his scooter box along a sunlit neighbourhood street.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Who We Connect — Street delivery partner",
  },
  deliveryDoorstep: {
    src: "/images/editorial/delivery-doorstep.jpg",
    alt: "A courteous delivery rider handing an unbranded brown paper food parcel to a smiling woman in a pastel linen kurta at her timber front door.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Doorstep delivery handoff",
  },
  collectionCounter: {
    src: "/images/editorial/collection-counter.jpg",
    alt: "A restaurant team member in a linen apron passing a twine-tied paper takeaway bag across a stone and fluted timber counter to a smiling guest.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Counter pickup handoff",
  },
  restaurantInterior: {
    src: "/images/editorial/restaurant-interior.jpg",
    alt: "A serene sunlit Indian dining room with arched plaster walls, teak tables, woven cane chairs, indoor palms, and an open brass-lit kitchen pass.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "About Intro — Modern Indian dining room",
  },
  kitchenCounter: {
    src: "/images/editorial/kitchen-counter.jpg",
    alt: "Two twine-tied kraft paper takeaway parcels beside terracotta bowls of steamed veg momos, red chilli sauce, Indo-Asian noodles, and soft naan on a teak counter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "About Purpose — Food and packaging still life",
  },
  servicesDelivery: {
    src: "/images/editorial/services-delivery.jpg",
    alt: "An Indian couple in relaxed cotton clothes serving freshly delivered biryani and paneer stir-fry onto ceramic plates at home beside a folded paper takeaway bag.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Services Delivery — Evening home dining",
  },
  servicesCollection: {
    src: "/images/editorial/services-collection.jpg",
    alt: "A smiling restaurant server in a crisp shirt and charcoal apron handing a brown paper takeaway parcel across a stone counter to a customer in a soft rose kurta.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Services Collection — Self-Collect counter handoff",
  },
  restaurantTeam: {
    src: "/images/editorial/restaurant-team.jpg",
    alt: "An Indian restaurant founder in an olive-sand linen shirt standing warmly beside two chefs in black linen aprons at an oak and copper kitchen counter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Partners Hero — Culinary hospitality team",
  },
  partnersRestaurants: {
    src: "/images/editorial/partners-restaurants.jpg",
    alt: "Indian chefs working in the background behind a busy restaurant counter lined with twine-tied parcel packages, steel tiffins, momos, noodles, and naan.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Partners Restaurants — Active kitchen pass",
  },
  cafeDoorway: {
    src: "/images/editorial/cafe-doorway.jpg",
    alt: "Two people conversing warmly outside an airy modern Indian sandstone and teak courtyard restaurant entrance lined with terracotta planters.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Contact Intro — Restaurant courtyard entrance",
  },
} as const satisfies Record<string, ReefillImageAsset>;
