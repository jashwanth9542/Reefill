export interface ReefillImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * All preview images in /images/preview/ are temporary visual placeholders
   * generated for the Local Stories design prototype. Replace with client-owned
   * photography and written model/venue consent before public deployment.
   */
  isTemporaryPreview: true;
  category: string;
}

export const PREVIEW_IMAGES = {
  heroHandoff: {
    src: "/images/preview/hero-handoff.jpg",
    alt: "A restaurant team member smiling as they hand a sealed brown paper food package to a delivery rider at the restaurant doorway.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Restaurant-to-delivery-partner handoff",
  },
  customersTable: {
    src: "/images/preview/customers-table.jpg",
    alt: "Three friends sharing freshly prepared dishes around a sunlit wooden restaurant table in conversation.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Customers enjoying food together",
  },
  kitchenPlating: {
    src: "/images/preview/kitchen-plating.jpg",
    alt: "A cook in a dark apron carefully plating freshly cooked dishes at a kitchen pass.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Restaurant kitchen activity",
  },
  riderStreet: {
    src: "/images/preview/rider-street.jpg",
    alt: "A bicycle delivery rider wearing a dark helmet and unbranded insulated backpack cycling along a tree-lined neighbourhood street.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Delivery partner working",
  },
  deliveryDoorstep: {
    src: "/images/preview/delivery-doorstep.jpg",
    alt: "A delivery partner handing a brown paper food bag to a smiling customer at a residential front door.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Food delivery doorstep handoff",
  },
  collectionCounter: {
    src: "/images/preview/collection-counter.jpg",
    alt: "A customer collecting a sealed brown paper food bag from a bistro team member across a warm wooden counter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Restaurant counter collection",
  },
  restaurantTeam: {
    src: "/images/preview/restaurant-team.jpg",
    alt: "An independent restaurant owner and two aproned kitchen staff standing together in their dining room before service.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Restaurant owners and staff",
  },
  restaurantInterior: {
    src: "/images/preview/restaurant-interior.jpg",
    alt: "A sunlit neighbourhood restaurant dining room with wooden tables and two cooks preparing for service behind the open kitchen pass.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Local restaurant interior",
  },
  kitchenCounter: {
    src: "/images/preview/kitchen-counter.jpg",
    alt: "A wooden kitchen counter arranged with handmade ceramic bowls, twine-tied brown paper takeaway parcels, fresh herbs, and sourdough bread.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Food preparation",
  },
  cafeDoorway: {
    src: "/images/preview/cafe-doorway.jpg",
    alt: "A warm timber neighbourhood restaurant storefront with potted herbs outside and two passers-by walking along the pavement.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Everyday local neighbourhood context",
  },
} as const satisfies Record<string, ReefillImageAsset>;
