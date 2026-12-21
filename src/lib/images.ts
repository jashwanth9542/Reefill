export interface ReefillImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * Temporary candid 35mm documentary preview photographs for the Reefill prototype.
   * Each asset is unique across all five pages and contains zero text or logos.
   * Replace with client-owned photography and written model/venue consent
   * before public deployment.
   */
  isTemporaryPreview: true;
  category: string;
}

export const PREVIEW_IMAGES = {
  heroHandoff: {
    src: "/images/preview/real-hero-handoff.jpg",
    alt: "An Indian restaurant worker in a dark cotton apron handing a plain brown paper food parcel to an Indian delivery rider at the restaurant doorway.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Home Hero — Restaurant-to-delivery handoff",
  },
  customersTable: {
    src: "/images/preview/real-customers-table.jpg",
    alt: "Three Indian friends laughing and sharing steamed momos, Hakka noodles, curry, and naan around a sunlit restaurant window table.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Customers dining",
  },
  kitchenPlating: {
    src: "/images/preview/real-kitchen-plating.jpg",
    alt: "An Indian chef focused on plating steaming wok-tossed Hakka noodles and chilli paneer into stoneware bowls on the kitchen pass.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Indo-Asian kitchen plating",
  },
  riderStreet: {
    src: "/images/preview/real-rider-street.jpg",
    alt: "An Indian delivery rider wearing a dark helmet and unbranded insulated backpack riding a scooter along a leafy Indian neighbourhood street.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Experience — Delivery partner on neighbourhood street",
  },
  deliveryDoorstep: {
    src: "/images/preview/real-delivery-doorstep.jpg",
    alt: "An Indian delivery partner handing a folded brown paper food bag to a smiling Indian customer at an apartment doorway.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Doorstep delivery handoff",
  },
  collectionCounter: {
    src: "/images/preview/real-collection-counter.jpg",
    alt: "A smiling Indian guest in a cotton kurta collecting a plain brown paper food parcel from an Indian host across a teak and stone counter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Home Services — Counter collection handoff",
  },
  restaurantInterior: {
    src: "/images/preview/real-restaurant-interior.jpg",
    alt: "A sunlit modern Indian boutique hotel dining room with plaster arches, brass pendant lamps, cane chairs, potted palms, and chefs at the open pass.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "About Intro — Modern Indian hotel dining room",
  },
  kitchenCounter: {
    src: "/images/preview/real-kitchen-counter.jpg",
    alt: "An Indian restaurant wooden prep counter with twine-tied brown paper parcels, brass tiffin carriers, steamed momos, Hakka noodles, chilli chutney, and naan.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "About Purpose — Indian and Indo-Asian kitchen counter",
  },
  servicesDelivery: {
    src: "/images/preview/real-services-delivery.jpg",
    alt: "An Indian family serving freshly delivered Indo-Asian Hakka noodles, chilli paneer, curry, and naan out of ceramic bowls beside brown takeaway parcels at home.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Services Delivery — Home dining table unpacking",
  },
  servicesCollection: {
    src: "/images/preview/real-services-collection.jpg",
    alt: "An Indian customer picking up a twine-tied brown kraft food bag beside steaming bamboo dim sum baskets on a modern fluted-teak pickup counter.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Services Collection — Pickup lounge counter",
  },
  restaurantTeam: {
    src: "/images/preview/real-restaurant-team.jpg",
    alt: "A middle-aged Indian restaurant owner standing beside two aproned kitchen staff members inside a warm modern Indian dining room.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Partners Hero — Restaurant owner and culinary team",
  },
  partnersRestaurants: {
    src: "/images/preview/real-partners-restaurants.jpg",
    alt: "Two Indian chefs preparing dishes behind a terracotta-tiled open kitchen pass in a bright contemporary Indian restaurant with cane chairs and indoor plants.",
    width: 1408,
    height: 768,
    isTemporaryPreview: true,
    category: "Partners Restaurants — Modern Indian open kitchen pass",
  },
  cafeDoorway: {
    src: "/images/preview/real-cafe-doorway.jpg",
    alt: "Two Indian locals conversing naturally outside the teak-framed courtyard entrance of a modern sandstone Indian neighbourhood restaurant with potted palms.",
    width: 1200,
    height: 900,
    isTemporaryPreview: true,
    category: "Contact Intro — Modern Indian restaurant courtyard entrance",
  },
} as const satisfies Record<string, ReefillImageAsset>;
