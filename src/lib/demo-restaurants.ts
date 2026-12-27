export type CuisineFilter =
  | "All"
  | "Biryani & Coastal"
  | "South Indian Tiffins"
  | "Indo-Asian"
  | "North Indian & Grills"
  | "Chai & Quick Bites";

export type DemoFulfillmentMode =
  "Delivery & Self-Collect" | "Self-Collect Ready";

export interface DemoMenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  priceInr: number;
  dietary: "Veg" | "Non-Veg";
  isPopular?: boolean;
  imageSrc: string;
  imageAlt: string;
}

export interface DemoRestaurant {
  slug: string;
  name: string;
  area: string;
  cuisine: Exclude<CuisineFilter, "All">;
  cuisineTags: string[];
  description: string;
  fulfillmentNote: DemoFulfillmentMode;
  prepWindowNote: string;
  coverImage: string;
  coverAlt: string;
  isDemonstration: true;
  menu: DemoMenuItem[];
}

export const CUISINE_FILTERS: CuisineFilter[] = [
  "All",
  "Biryani & Coastal",
  "South Indian Tiffins",
  "Indo-Asian",
  "North Indian & Grills",
  "Chai & Quick Bites",
];

/**
 * Frontend-only illustrative demonstration restaurants and sample menu items.
 * These are fictional showcase kitchens designed to demonstrate food discovery,
 * menu exploration, and cart interaction. They do not represent live partner
 * availability or real-time ordering.
 */
export const DEMO_RESTAURANTS: DemoRestaurant[] = [
  {
    slug: "waltair-spice-kitchen",
    name: "Waltair Spice Kitchen",
    area: "Illustrative Zone · Visakhapatnam",
    cuisine: "Biryani & Coastal",
    cuisineTags: ["Andhra Meals", "Dum Biryani", "Coastal Curries"],
    description:
      "Illustrative regional dining kitchen showcasing clay-pot dum biryanis, homestyle Andhra pappu platters, and spiced coastal curries at dine-in menu pricing.",
    fulfillmentNote: "Delivery & Self-Collect",
    prepWindowNote: "Illustrative kitchen sample menu",
    coverImage: "/images/demo/demo-biryani-v10.jpg",
    coverAlt:
      "Fragrant basmati dum biryani served in a traditional gleaming copper handi pot.",
    isDemonstration: true,
    menu: [
      {
        id: "wsk-dum-biryani",
        name: "Handi Coastal Chicken Dum Biryani",
        description:
          "Layered basmati rice slow-steamed with regional spices, caramelized onions, and cooling cucumber raita.",
        category: "Biryanis & Claypots",
        priceInr: 260,
        dietary: "Non-Veg",
        isPopular: true,
        imageSrc: "/images/demo/demo-biryani-v10.jpg",
        imageAlt:
          "Copper handi chicken dum biryani served on warm cream porcelain.",
      },
      {
        id: "wsk-veg-biryani",
        name: "Subz Mirchi Claypot Pulao",
        description:
          "Fragrant long-grain rice cooked with seasonal vegetables, fresh curry leaves, and roasted cashews.",
        category: "Biryanis & Claypots",
        priceInr: 210,
        dietary: "Veg",
        imageSrc: "/images/demo/dish-copper-biryani.jpg",
        imageAlt:
          "Close-up of saffron-tinted spiced pulao served in a copper pot.",
      },
      {
        id: "wsk-andhra-thali",
        name: "Coastal Home-Style Veg Thali",
        description:
          "Steamed sona masoori rice paired with mudda pappu, spiced vegetable fry, rasam, curd, and crisp papad.",
        category: "Wholesome Meals",
        priceInr: 185,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/dish-kadhai-naan.jpg",
        imageAlt:
          "Brass-handled curry kadhai served beside garlic naan and onion salad.",
      },
      {
        id: "wsk-gongura-bowl",
        name: "Gongura Paneer Masala & Steamed Rice",
        description:
          "Tangy sorrel-leaf cottage cheese curry served alongside warm steamed rice and crisp fryums.",
        category: "Wholesome Meals",
        priceInr: 225,
        dietary: "Veg",
        imageSrc: "/images/demo/dish-leaf-meal.jpg",
        imageAlt:
          "Traditional coastal rice meal arranged on a fresh banana leaf.",
      },
    ],
  },
  {
    slug: "bayleaf-tiffin-house",
    name: "Bayleaf Tiffin House",
    area: "Illustrative Zone · Visakhapatnam",
    cuisine: "South Indian Tiffins",
    cuisineTags: ["Crisp Dosas", "Morning Tiffins", "Filter Coffee"],
    description:
      "Illustrative morning-to-evening tiffin kitchen featuring crisp roasted dosas, fresh coconut chutneys, and traditional brass filter coffee.",
    fulfillmentNote: "Delivery & Self-Collect",
    prepWindowNote: "Illustrative kitchen sample menu",
    coverImage: "/images/demo/demo-tiffin-v10.jpg",
    coverAlt:
      "Golden crispy South Indian masala dosa served on fresh banana leaf with chutneys and sambar.",
    isDemonstration: true,
    menu: [
      {
        id: "bth-masala-dosa",
        name: "Crisp Ghee Roast Masala Dosa",
        description:
          "Golden stone-ground crepe filled with spiced potato masala, served with fresh coconut chutney and sambar.",
        category: "Tiffins & Dosas",
        priceInr: 95,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/demo-tiffin-v10.jpg",
        imageAlt:
          "Golden crisp masala dosa on fresh green banana leaf with chutneys.",
      },
      {
        id: "bth-pesarattu",
        name: "Upma Pesarattu",
        description:
          "Protein-rich green moong crepe folded over semolina upma with ginger alluvial chutney.",
        category: "Tiffins & Dosas",
        priceInr: 110,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/dish-crisp-dosa.jpg",
        imageAlt: "Crisp golden rolled tiffin dosa with spiced potato masala.",
      },
      {
        id: "bth-punugulu",
        name: "Crispy Evening Punugulu & Chutney",
        description:
          "Golden crunchy fermented rice-lentil bites paired with spicy red tomato and peanut chutneys.",
        category: "Filter Coffee & Sides",
        priceInr: 75,
        dietary: "Veg",
        imageSrc: "/images/demo/dish-idli-sambar.jpg",
        imageAlt:
          "Steamed breakfast tiffin served with hot sambar and coconut chutney.",
      },
      {
        id: "bth-filter-coffee",
        name: "Brass Davara Filter Coffee",
        description:
          "Slow-dripped chicory-blended roast whisked with frothy farm milk.",
        category: "Filter Coffee & Sides",
        priceInr: 45,
        dietary: "Veg",
        imageSrc: "/images/demo/dish-filter-coffee.jpg",
        imageAlt: "Warm frothy cup of milk coffee on natural woven linen.",
      },
    ],
  },
  {
    slug: "kailash-wok-and-momos",
    name: "Kailash Wok & Momos",
    area: "Illustrative Zone · Visakhapatnam",
    cuisine: "Indo-Asian",
    cuisineTags: ["Steamed Momos", "Hakka Noodles", "Chilli Paneer"],
    description:
      "Illustrative contemporary Indo-Asian kitchen highlighting bamboo-steamed momos, wok-tossed noodles, and crisp tossed starters.",
    fulfillmentNote: "Delivery & Self-Collect",
    prepWindowNote: "Illustrative kitchen sample menu",
    coverImage: "/images/demo/demo-indo-asian-v10.jpg",
    coverAlt:
      "Steaming hot handmade momos backlit by natural morning daylight alongside warm broth.",
    isDemonstration: true,
    menu: [
      {
        id: "kwm-veg-momos",
        name: "Bamboo-Steamed Veg Momos (8 pcs)",
        description:
          "Hand-pleated parcels stuffed with finely julienned cabbage, carrots, ginger, and roasted red chilli dip.",
        category: "Steamed Momos",
        priceInr: 130,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/demo-indo-asian-v10.jpg",
        imageAlt:
          "Steaming plate of freshly made veg momos in morning sunlight.",
      },
      {
        id: "kwm-hakka-noodles",
        name: "Smoky Wok-Tossed Veg Hakka Noodles",
        description:
          "High-flame tossed noodles with crisp bell peppers, shredded greens, crushed black pepper, and spring onions.",
        category: "Wok Noodles & Bowls",
        priceInr: 165,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/dish-hakka-noodles.jpg",
        imageAlt:
          "Bowl of wok-tossed Indo-Asian Hakka noodles with crisp bell peppers.",
      },
      {
        id: "kwm-chilli-paneer",
        name: "Crisp Garlic Chilli Paneer",
        description:
          "Golden seared cottage cheese tossed with roasted garlic, green chillies, and soy-caramel glaze.",
        category: "Wok Noodles & Bowls",
        priceInr: 195,
        dietary: "Veg",
        imageSrc: "/images/demo/dish-chilli-paneer.jpg",
        imageAlt:
          "Glazed chilli paneer with crisp peppers and spring onion greens.",
      },
      {
        id: "kwm-chicken-momos",
        name: "Juicy Ginger Chicken Momos (8 pcs)",
        description:
          "Steamed minced chicken dumplings seasoned with scallion oil and served with sesame-garlic chutney.",
        category: "Steamed Momos",
        priceInr: 155,
        dietary: "Non-Veg",
        imageSrc: "/images/demo/demo-indo-asian-v10.jpg",
        imageAlt: "Hot steamed momos served fresh in natural light.",
      },
    ],
  },
  {
    slug: "coastal-claypot-meals",
    name: "Coastal Claypot Meals",
    area: "Illustrative Zone · Anakapalli",
    cuisine: "Biryani & Coastal",
    cuisineTags: ["Family Packs", "Biryani Handis", "Regional Platters"],
    description:
      "Illustrative Anakapalli neighbourhood kitchen offering honest-price family thalis, roasted rice platters, and homestyle coastal curries.",
    fulfillmentNote: "Delivery & Self-Collect",
    prepWindowNote: "Illustrative kitchen sample menu",
    coverImage: "/images/demo/demo-thali-v10.jpg",
    coverAlt:
      "Wholesome South Indian steel thali platter with steamed rice, sambar, curries, chapati, and vada.",
    isDemonstration: true,
    menu: [
      {
        id: "ccm-anakapalli-thali",
        name: "Anakapalli Full Coastal Bhojanam",
        description:
          "Steamed rice, mudda pappu, bendakaya fry, tomato rasam, seasoned curd, and gongura pachadi.",
        category: "Traditional Thalis",
        priceInr: 195,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/demo-thali-v10.jpg",
        imageAlt:
          "South Indian steel thali platter with steamed rice, sambar, and curries.",
      },
      {
        id: "ccm-natukodi-pulao",
        name: "Raju Gari Spice Chicken Pulao",
        description:
          "Aromatic short-grain pulao simmered with coarsely ground black pepper, fennel, and mint.",
        category: "Pulaos & Combos",
        priceInr: 250,
        dietary: "Non-Veg",
        isPopular: true,
        imageSrc: "/images/demo/dish-copper-biryani.jpg",
        imageAlt: "Copper pot filled with spiced biryani pulao.",
      },
      {
        id: "ccm-curd-rice",
        name: "Tempered Curd Rice & Pomegranate",
        description:
          "Comforting whipped yogurt rice tempered with mustard seeds, curry leaves, green chilli, and fresh pomegranate.",
        category: "Traditional Thalis",
        priceInr: 120,
        dietary: "Veg",
        imageSrc: "/images/demo/dish-uthappam.jpg",
        imageAlt: "Crisp onion and curry-leaf South Indian griddled meal.",
      },
    ],
  },
  {
    slug: "bhimili-charcoal-table",
    name: "Bhimili Charcoal Table",
    area: "Illustrative Zone · Visakhapatnam",
    cuisine: "North Indian & Grills",
    cuisineTags: ["Paneer Tikka", "Garlic Naan", "Tandoor Platters"],
    description:
      "Illustrative charcoal tandoor kitchen showcasing blistered garlic naans, smoky paneer tikka skewers, and rich slow-simmered gravies.",
    fulfillmentNote: "Delivery & Self-Collect",
    prepWindowNote: "Illustrative kitchen sample menu",
    coverImage: "/images/demo/demo-tandoor-v10.jpg",
    coverAlt:
      "Charcoal-grilled marinated paneer tikka garnished with fresh herbs, mint chutney, and pickled onion.",
    isDemonstration: true,
    menu: [
      {
        id: "bct-paneer-tikka",
        name: "Charcoal Ajwaini Paneer Tikka",
        description:
          "Hung-curd marinated cottage cheese cubes roasted over embers with charred bell peppers and mint chutney.",
        category: "Tandoor Starters",
        priceInr: 230,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/demo-tandoor-v10.jpg",
        imageAlt:
          "Charcoal-grilled paneer tikka arranged cleanly with mint chutney.",
      },
      {
        id: "bct-garlic-naan-combo",
        name: "Smoky Makhani Bowl & 2 Garlic Naans",
        description:
          "Slow-simmered tomato-cashew gravy served alongside crisp blistered garlic butter naan.",
        category: "Curries & Breads",
        priceInr: 245,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/dish-butter-naan.jpg",
        imageAlt: "Rich butter gravy plated beside freshly baked garlic naan.",
      },
      {
        id: "bct-chicken-tikka",
        name: "Kasoori Murgh Tikka Platter",
        description:
          "Charred fenugreek-marinated boneless chicken skewers finished with clarified butter and pickled shallots.",
        category: "Tandoor Starters",
        priceInr: 270,
        dietary: "Non-Veg",
        imageSrc: "/images/demo/dish-tandoor-platter.jpg",
        imageAlt: "Assorted wood-platter charcoal grill skewers and mint dip.",
      },
    ],
  },
  {
    slug: "maddilapalem-roast-and-chai",
    name: "Maddilapalem Roast & Chai",
    area: "Illustrative Zone · Maddilapalem",
    cuisine: "Chai & Quick Bites",
    cuisineTags: ["Masala Chai", "Filter Coffee", "Self-Collect Snacks"],
    description:
      "Illustrative neighbourhood chai bar highlighting quick counter Self-Collect snacks, ginger-cardamom chai, and freshly brewed coffee.",
    fulfillmentNote: "Self-Collect Ready",
    prepWindowNote: "Illustrative kitchen sample menu",
    coverImage: "/images/demo/demo-chai-bites-v10.jpg",
    coverAlt:
      "Two crisp golden samosas served on a white plate with mint chutney, tamarind dip, and green chillies.",
    isDemonstration: true,
    menu: [
      {
        id: "mrc-masala-chai",
        name: "Crushed Ginger Cardamom Chai (Flask for 2)",
        description:
          "Rich Assam tea leaves simmered slowly with fresh ginger root and green cardamom.",
        category: "Brews & Coffees",
        priceInr: 80,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/dish-masala-chai.jpg",
        imageAlt: "Warm cup of spiced masala chai in sunlit dining room.",
      },
      {
        id: "mrc-samosa-plate",
        name: "Warm Aloo Punjabi Samosa (2 pcs)",
        description:
          "Flaky pastry triangles filled with roasted cumin potato-pea masala and tamarind-mint chutneys.",
        category: "Quick Bites",
        priceInr: 65,
        dietary: "Veg",
        isPopular: true,
        imageSrc: "/images/demo/demo-chai-bites-v10.jpg",
        imageAlt:
          "Golden crisp samosas served with mint and tamarind chutneys.",
      },
      {
        id: "mrc-davara-coffee",
        name: "Single-Cup Heritage Filter Coffee",
        description: "Hot decoction folded into velvety milk in a classic cup.",
        category: "Brews & Coffees",
        priceInr: 50,
        dietary: "Veg",
        imageSrc: "/images/demo/dish-filter-coffee.jpg",
        imageAlt: "Warm frothy cup of hot milk coffee served on linen.",
      },
    ],
  },
];

export function getDemoRestaurantBySlug(
  slug: string,
): DemoRestaurant | undefined {
  return DEMO_RESTAURANTS.find((restaurant) => restaurant.slug === slug);
}

export function formatInr(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}
