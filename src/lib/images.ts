export interface ReefillImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * Temporary preview photographs generated for the Local Stories prototype.
   * Each asset is assigned to a single unique placement across the website.
   * Replace with client-owned photography and written model/venue consent
   * before public deployment.
   */
  isTemporaryPreview: true;
  category: string;
}

export const PREVIEW_IMAGES = {
  heroHandoff: {
    src: "/images/preview/mi-hero-handoff.jpg",
    alt: "An Indian restaurant team member smiling as they hand a sealed brown kraft paper food bag to an Indian delivery partner at a fluted teak and brass doorway.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Home Hero — Restaurant-to-delivery handoff",
  },
  customersTable: {
    src: "/images/preview/mi-customers-table.jpg",
    alt: "Three Indian friends sharing steamed momos, Hakka noodles, curry, and naan around a sunlit wooden restaurant table.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Customers dining",
  },
  kitchenPlating: {
    src: "/images/preview/mi-kitchen-plating.jpg",
    alt: "An Indian chef in a dark apron plating wok-tossed Hakka noodles and chilli paneer into ceramic bowls at a restaurant kitchen pass.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Indo-Asian kitchen plating",
  },
  riderStreet: {
    src: "/images/preview/mi-rider-street.jpg",
    alt: "An Indian delivery partner wearing a plain dark helmet and unbranded insulated backpack riding along a tree-lined neighbourhood street.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Delivery partner in neighbourhood",
  },
  deliveryDoorstep: {
    src: "/images/preview/mi-delivery-doorstep.jpg",
    alt: "An Indian delivery partner handing a sealed brown paper food parcel to a smiling Indian customer at an apartment doorway.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Doorstep delivery handoff",
  },
  collectionCounter: {
    src: "/images/preview/mi-collection-counter.jpg",
    alt: "A smiling Indian guest in a cotton kurta collecting a sealed brown paper food bag from an Indian hospitality host across a fluted teak and stone restaurant counter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Counter collection handoff",
  },
  restaurantInterior: {
    src: "/images/preview/mi-restaurant-interior.jpg",
    alt: "A sunlit modern Indian boutique hotel and restaurant dining room with fluted teak paneling, arched plaster niches, brass pendant lamps, cane chairs, and chefs at the open pass.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "About Intro — Modern Indian hotel dining room",
  },
  kitchenCounter: {
    src: "/images/preview/mi-kitchen-counter.jpg",
    alt: "A wooden kitchen counter arranged with twine-tied brown paper parcels, steamed momos, Hakka noodles, chilli sauce, fresh coriander, and warm naan.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "About Purpose — Indo-Asian and Indian kitchen counter",
  },
  servicesDelivery: {
    src: "/images/preview/mi-services-delivery.jpg",
    alt: "An Indian restaurant staff member handing a sealed brown kraft paper food bag at the doorway to a smiling Indian delivery rider.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Services Delivery — Kitchen-to-rider handoff",
  },
  servicesCollection: {
    src: "/images/preview/mi-services-collection.jpg",
    alt: "An Indian cafe host handing a folded brown kraft paper food bag across a wooden counter to a smiling Indian customer.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Services Collection — Counter handover",
  },
  restaurantTeam: {
    src: "/images/preview/mi-restaurant-team.jpg",
    alt: "An Indian restaurant owner and two aproned kitchen staff standing together beside their open kitchen pass in a warm arched dining room.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Partners Hero — Restaurant owner and culinary team",
  },
  partnersRestaurants: {
    src: "/images/preview/mi-partners-restaurants.jpg",
    alt: "Two Indian chefs preparing dishes behind a terracotta-tiled open kitchen pass in a bright contemporary Indian restaurant with cane chairs and indoor plants.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Partners Restaurants — Modern Indian open kitchen pass",
  },
  cafeDoorway: {
    src: "/images/preview/mi-cafe-doorway.jpg",
    alt: "A contemporary Indian neighbourhood restaurant storefront with teak fascia, potted palms, and two Indian locals walking past along the pavement.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Contact Intro — Contemporary Indian neighbourhood frontage",
  },
} as const satisfies Record<string, ReefillImageAsset>;
