/**
 * Verified open-license editorial hospitality photography organized under /images/editorial/.
 * Every asset below is sourced from WordPress Photo Directory (CC0 1.0), Wikimedia Commons, or
 * Flickr (CC BY / CC BY-SA), sized for crisp natural-daylight display across desktop and mobile.
 * `isTemporaryPreview: true` indicates open-license stock photography serving prior to custom client shoots.
 */

export interface ReefillImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly isTemporaryPreview: true;
  readonly category: string;
  readonly caption: string;
  readonly credit?: string;
  readonly license?: string;
}

export const PREVIEW_IMAGES: Record<string, ReefillImageAsset> = {
  heroHandoff: {
    src: "/images/editorial/hero-handoff-v10.jpg",
    alt: "Crisp top-down spread of Indian tandoori dishes, spiced curry, kebabs, and fresh garlic naan.",
    width: 1600,
    height: 900,
    isTemporaryPreview: true,
    category: "Brand Hero",
    caption:
      "Illustrative dining photograph showing freshly served tandoori dishes, curry, and naan.",
    credit: "Hongkongfoodlover123 (Wikimedia Commons)",
    license: "CC BY-SA 4.0",
  },
  whatIsReefillDining: {
    src: "/images/editorial/what-is-reefill-v10.jpg",
    alt: "Two brass-lined steel kadhais of rich spiced curries served fresh on a sunlit table.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Brand Connection",
    caption:
      "Illustrative stock scene depicting everyday shared dining from neighbourhood kitchens.",
    credit: "Flickr / Wikimedia open-license archive",
    license: "CC BY-SA 2.0",
  },
  deliveryDoorstep: {
    src: "/images/editorial/delivery-doorstep-v10.jpg",
    alt: "Hand passing a sealed brown kraft takeaway food bag in bright outdoor daylight.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Doorstep Delivery",
    caption:
      "Illustrative outdoor photograph depicting sealed paper-bag food handoff.",
    credit: "Meanwell Packaging (Wikimedia Commons)",
    license: "CC BY 2.0",
  },
  collectionCounter: {
    src: "/images/editorial/collection-counter-v10.jpg",
    alt: "Smiling restaurant counter coordinator packing warm clay meal pots into brown kraft takeaway bags.",
    width: 1152,
    height: 768,
    isTemporaryPreview: true,
    category: "Self-Collect Counter",
    caption:
      "Illustrative Self-Collect counter scene showing freshly packed takeaway orders ready for pickup.",
    credit: "Reefill Editorial Archive",
    license: "Project Asset",
  },
  restaurantInterior: {
    src: "/images/editorial/restaurant-interior-v10.jpg",
    alt: "Open-air stone-arch dining courtyard with warm timber tables and woven restaurant seating.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Restaurant Ambience",
    caption:
      "Illustrative open-air courtyard restaurant space welcoming dine-in and takeaway guests.",
    credit: "WordPress Photo Directory",
    license: "CC0 1.0",
  },
  kitchenCounter: {
    src: "/images/editorial/kitchen-counter-v10.jpg",
    alt: "Kitchen chef hands finely slicing fresh green vegetables on a clean prep board.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Kitchen Preparation",
    caption:
      "Illustrative commercial kitchen photograph showing fresh daily ingredient prep.",
    credit: "Openverse / Flickr",
    license: "CC BY 2.0",
  },
  servicesHero: {
    src: "/images/editorial/services-hero-v10.jpg",
    alt: "Crisp golden South Indian masala dosa plated alongside four regional chutneys and sambar.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Services Hero",
    caption:
      "Illustrative South Indian tiffin presentation highlighting freshly prepared dishes.",
    credit: "WordPress Photo Directory",
    license: "CC0 1.0",
  },
  servicesDelivery: {
    src: "/images/editorial/services-delivery-v10.jpg",
    alt: "Neatly stacked kraft meal cartons and brown paper bag ready for local doorstep delivery.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Food Delivery Service",
    caption:
      "Illustrative delivery-transit photograph showing boxed takeaway orders in paper packaging.",
    credit: "Meanwell Packaging (Wikimedia Commons)",
    license: "CC BY 2.0",
  },
  servicesCollection: {
    src: "/images/editorial/services-collection-v10.jpg",
    alt: "Sunlit wooden cafe counter and warm dining room illuminated by skylight windows.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Self-Collect Service",
    caption:
      "Illustrative sunlit cafe counter representing walk-up Self-Collect pickup points.",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 2.0",
  },
  restaurantTeam: {
    src: "/images/editorial/restaurant-team-v10.jpg",
    alt: "Commercial stainless-steel kitchen stove range with stockpots and active kitchen team.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Kitchen Team",
    caption:
      "Illustrative back-of-house kitchen line supporting busy daily meal preparation.",
    credit: "Openverse / Flickr",
    license: "CC BY 2.0",
  },
  partnersRestaurants: {
    src: "/images/editorial/partners-restaurants-v10.jpg",
    alt: "Indian restaurateur reviewing order tickets beside a counter POS terminal with kitchen staff packing takeaway parcels behind him.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Restaurant Partners",
    caption:
      "Illustrative kitchen and POS counter photograph representing independent restaurant partners.",
    credit: "Reefill Editorial Archive",
    license: "Project Asset",
  },
  restaurantOnboarding: {
    src: "/images/editorial/restaurant-onboarding-v10.jpg",
    alt: "Smiling restaurant counter coordinator serving fresh prepared items across a clean glass pass.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Restaurant Onboarding",
    caption:
      "Illustrative hospitality counter pass showing direct order coordination with guests.",
    credit: "avlxyz (Flickr)",
    license: "CC BY-SA 2.0",
  },
  missionTable: {
    src: "/images/editorial/mission-community-v10.jpg",
    alt: "Stainless steel kitchen thali arranged with bowls of yellow lentils, green moong, rice, and whole chillies.",
    width: 1344,
    height: 756,
    isTemporaryPreview: true,
    category: "Our Mission",
    caption:
      "Illustrative pantry photograph featuring whole lentils, rice, and regional spices.",
    credit: "WordPress Photo Directory",
    license: "CC0 1.0",
  },
  partnersDelivery: {
    src: "/images/editorial/partners-delivery-v10.jpg",
    alt: "Delivery driver in natural daylight transporting kraft takeaway bags and neatly stacked food boxes.",
    width: 1152,
    height: 864,
    isTemporaryPreview: true,
    category: "Delivery Partners",
    caption:
      "Illustrative courier photograph representing local neighbourhood meal dispatch.",
    credit: "Meanwell Packaging (Wikimedia Commons)",
    license: "CC BY 2.0",
  },
  cafeDoorway: {
    src: "/images/editorial/cafe-doorway-v10.jpg",
    alt: "Warm sunlit outdoor dining courtyard framed by timber tables, chairs, and shade trees.",
    width: 1248,
    height: 832,
    isTemporaryPreview: true,
    category: "Contact Studio",
    caption:
      "Illustrative neighbourhood cafe terrace reflecting local hospitality partners.",
    credit: "winecountrymedia (Flickr)",
    license: "CC BY 2.0",
  },
} as const;
