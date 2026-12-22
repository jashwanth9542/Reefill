export interface ReefillImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * Minimalist editorial preview photographs for the Reefill prototype.
   * Each asset is unique across all five pages and contains zero text or logos.
   * Replace with client-owned photography and written model/venue consent
   * before public deployment.
   */
  isTemporaryPreview: true;
  category: string;
}

export const PREVIEW_IMAGES = {
  heroHandoff: {
    src: "/images/preview/min-hero-handoff.jpg",
    alt: "An Indian hospitality worker in a charcoal apron handing a crisp unbranded brown paper parcel to a delivery rider at a minimalist plaster and teak doorway.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Home Hero — Minimalist doorway handoff",
  },
  customersTable: {
    src: "/images/preview/min-customers-table.jpg",
    alt: "Three Indian friends in neutral linen clothing sharing stoneware plates of steamed momos, Hakka noodles, and naan at an uncluttered teak table.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Customers dining",
  },
  kitchenPlating: {
    src: "/images/preview/min-kitchen-plating.jpg",
    alt: "An Indian chef in a plain charcoal apron finishing a handmade ceramic bowl of steaming Hakka noodles and glazed chilli paneer against a pale plaster wall.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Minimalist kitchen plating",
  },
  riderStreet: {
    src: "/images/preview/min-rider-street.jpg",
    alt: "An Indian delivery rider in a matte dark helmet and unbranded black backpack riding a scooter past a sunlit cream limewash wall with bougainvillea.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Minimalist street delivery",
  },
  deliveryDoorstep: {
    src: "/images/preview/min-delivery-doorstep.jpg",
    alt: "An Indian delivery partner in charcoal casual wear handing a plain brown paper food parcel to an Indian woman in a sand-coloured kurta at a clean teak doorway.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Minimalist doorstep handoff",
  },
  collectionCounter: {
    src: "/images/preview/min-collection-counter.jpg",
    alt: "An Indian server in a dark linen apron handing an unbranded brown paper bag across a fluted teak and pale stone counter to a smiling guest in an off-white kurta.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Minimalist counter handover",
  },
  restaurantInterior: {
    src: "/images/preview/min-restaurant-interior.jpg",
    alt: "A serene modern Indian dining room with warm limewash arches, woven cane chairs, teak tables, a single olive planter, and two chefs at an uncluttered open pass.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "About Intro — Minimalist boutique restaurant interior",
  },
  kitchenCounter: {
    src: "/images/preview/min-kitchen-counter.jpg",
    alt: "Two twine-tied plain kraft paper parcels beside minimalist stoneware bowls of steamed momos, Hakka noodles, chilli sauce, and folded naan on a clean wooden table.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "About Purpose — Minimalist takeaway still life",
  },
  servicesDelivery: {
    src: "/images/preview/min-services-delivery.jpg",
    alt: "Two Indian adults in neutral linen attire serving steaming Indo-Asian noodles and paneer curry from minimal ceramic bowls beside a folded brown takeaway bag.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Services Delivery — Calm home dining",
  },
  servicesCollection: {
    src: "/images/preview/min-services-collection.jpg",
    alt: "An Indian customer in sand linen wear picking up a twine-tied brown paper parcel beside a bamboo dim sum basket on a pale stone and fluted teak counter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Services Collection — Calm counter pickup",
  },
  restaurantTeam: {
    src: "/images/preview/min-restaurant-team.jpg",
    alt: "An Indian restaurant owner in an olive linen shirt and two kitchen team members in natural and charcoal aprons beside a clean teak table.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Partners Hero — Minimalist team portrait",
  },
  partnersRestaurants: {
    src: "/images/preview/min-partners-restaurants.jpg",
    alt: "Two Indian chefs in dark aprons quietly plating dishes along a dark stone pass against warm plaster walls and brushed steel.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Partners Restaurants — Minimalist open kitchen pass",
  },
  cafeDoorway: {
    src: "/images/preview/min-cafe-doorway.jpg",
    alt: "Two Indian people in neutral linen attire conversing outside a smooth sandstone and teak modern Indian restaurant doorway beside a terracotta planter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Contact Intro — Minimalist restaurant doorway",
  },
} as const satisfies Record<string, ReefillImageAsset>;
