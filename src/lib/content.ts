/**
 * Reefill Content & Client-Approved Configuration
 * -----------------------------------------------
 * Populated with client-approved copy for Reefill (M/s. Dhanush Techno Systems),
 * Visakhapatnam & Anakapalli, Andhra Pradesh, India.
 */

export interface VerifiedAppLinks {
  websiteUrl: string;
  appleAppStoreUrl: string | null;
  googlePlayStoreUrl: string | null;
  appScreenshotPath: string | null;
}

export interface VerifiedContactChannels {
  companyName: string;
  serviceRegion: string;
  officeAddress: string[];
  contactNumbers: string[];
  supportHours: string | null;
  /** Only enable when client confirms receiving owner, spam protection, and privacy notice. */
  enquiryFormEndpoint: string | null;
}

export interface VerifiedSocialLink {
  platform: string;
  label: string;
  href: string;
}

export interface VerifiedLegalLink {
  label: string;
  href: string;
}

export interface PendingClientCopy<T> {
  status: "pending-client-approval" | "approved";
  approvedContent: T | null;
  internalDraftNote: string;
}

export const CLIENT_BRAND_ASSETS = {
  wordmarkIsTemporary: false,
  faviconSupplied: true,
} as const;

export const VERIFIED_APP_LINKS: VerifiedAppLinks = {
  websiteUrl: "https://www.reefill.in",
  appleAppStoreUrl: null,
  googlePlayStoreUrl: null,
  appScreenshotPath: null,
};

export const VERIFIED_CONTACT: VerifiedContactChannels = {
  companyName: "M/s. Dhanush Techno Systems",
  serviceRegion: "Visakhapatnam & Anakapalli, Andhra Pradesh, India",
  officeAddress: [
    "M/s. Dhanush Techno Systems,",
    "54-12-55/11, Opp. Tea Tree Lane,",
    "Bhanu Nagar, Maddilapalem,",
    "Visakhapatnam - 530022",
  ],
  contactNumbers: ["+91 9515080666", "9701477447", "9640171819"],
  supportHours: null,
  enquiryFormEndpoint: null,
};

export const VERIFIED_SOCIAL_LINKS: VerifiedSocialLink[] = [];

export const VERIFIED_LEGAL_LINKS: VerifiedLegalLink[] = [];

export const APPROVED_DIFFERENTIATORS = [
  {
    title: "Exact Menu Prices",
    description:
      "You pay what’s printed on the restaurant’s menu card—no inflated online pricing or surprise markups.",
  },
  {
    title: "Built for Local Restaurants",
    description:
      "Unlike high-commission national aggregators, we offer low-to-zero commission partnerships (including our 0% commission campaign) so local hoteliers keep what they earn.",
  },
  {
    title: "Flexible Fulfillment — Delivery & Self-Collect",
    description:
      "Enjoy convenient doorstep delivery or skip the wait and save even more with Reefill Self-Collect pickup.",
  },
  {
    title: "All-in-One Restaurant Tech",
    description:
      "From seamless online ordering to integrated POS management, we equip local food businesses with the digital tools they need to grow independently.",
  },
] as const;

export const APPROVED_REWARDS = [
  {
    title: "50% OFF Your First Order",
    description: "Welcome to a smarter way to eat.",
  },
  {
    title: "6th-Order Loyalty Reward",
    description:
      "Order 5 times and get the average amount of those 5 orders free on your 6th order.",
  },
  {
    title: "Refer & Earn + Wallet Credits",
    description:
      "Share Vizag’s own food app with friends and family to unlock extra savings on every meal.",
  },
] as const;

export const APPROVED_MISSION = {
  headline: "Protecting Local Margins. Serving Honest Meals.",
  subheadline:
    "Our mission is to build a fair, community-first food-tech ecosystem where local restaurants thrive and customers never overpay for the food they love.",
  problemParagraphs: [
    "Across India, third-party food delivery apps have forced local restaurants into a tough corner—charging steep commissions that eat away at hard-earned profits, while customers end up paying far more than the actual dine-in menu price.",
    "We believed Visakhapatnam deserved a better, homegrown alternative.",
  ],
  coreMission:
    "To empower local restaurants with sustainable technology and transparent pricing—giving customers direct access to exact menu prices, real rewards, and reliable service.",
  pillars: [
    {
      number: "01",
      title: "Fairness for Merchants",
      description:
        "Local eateries are the heart of our city’s culture. By eliminating exploitative commission structures and providing an integrated ordering and POS platform, we help hoteliers protect their profit margins and own their customer relationships.",
    },
    {
      number: "02",
      title: "Transparency for Customers",
      description:
        "Great food shouldn’t come with fine print. Every order on Reefill is built on exact menu prices, clear offers, and genuine loyalty rewards—from our first-order welcome discount to our 6th-order free average reward.",
    },
    {
      number: "03",
      title: "Strength in Community",
      description:
        "We are proudly local. Every order placed on Reefill keeps value circulating within the Visakhapatnam and Anakapalli food ecosystem—supporting neighborhood kitchens, local delivery riders, and regional enterprise.",
    },
  ],
} as const;

export const PENDING_CLIENT_COPY: {
  originStory: PendingClientCopy<{ paragraphs: string[] }>;
  missionAndVision: PendingClientCopy<{
    mission: string;
    vision: string;
    values: { title: string; description: string }[];
  }>;
  partnershipOnboardingProcess: PendingClientCopy<{
    steps: { title: string; description: string }[];
  }>;
} = {
  originStory: {
    status: "approved",
    approvedContent: {
      paragraphs: [
        "Food delivery shouldn’t mean inflated menu prices for customers or crushing commissions for local restaurants. Reefill was born right here in Visakhapatnam to fix that imbalance.",
        "We are a homegrown hyperlocal food ordering, delivery, self-collect, and restaurant Point of Sale (POS) platform serving Visakhapatnam. Whether you are craving late-night biryani from a beloved neighborhood kitchen or picking up lunch on your way home, Reefill makes ordering direct, transparent, and rewarding for everyone at the table.",
      ],
    },
    internalDraftNote: "Approved from client copy (About Us — Who We Are).",
  },

  missionAndVision: {
    status: "approved",
    approvedContent: {
      mission: APPROVED_MISSION.coreMission,
      vision: APPROVED_MISSION.subheadline,
      values: APPROVED_MISSION.pillars.map((p) => ({
        title: p.title,
        description: p.description,
      })),
    },
    internalDraftNote:
      "Approved from client copy (Our Mission & Three Pillars).",
  },

  partnershipOnboardingProcess: {
    status: "pending-client-approval",
    approvedContent: null,
    internalDraftNote:
      "Individual kitchen onboarding turnaround steps remain unconfigured.",
  },
};

export interface EnquiryCategory {
  id: string;
  title: string;
  description: string;
  audienceLabel: string;
  verifiedPhone: string;
}

export const ENQUIRY_CATEGORIES: EnquiryCategory[] = [
  {
    id: "general",
    title: "General enquiries",
    description:
      "Questions about Reefill across Visakhapatnam and Anakapalli, brand information, or community requests.",
    audienceLabel: "Brand & general",
    verifiedPhone: VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666",
  },
  {
    id: "customer",
    title: "Customer assistance",
    description:
      "Help with Reefill food ordering, Self-Collect pickup, loyalty rewards, wallet credits, or your active orders.",
    audienceLabel: "App users",
    verifiedPhone: VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666",
  },
  {
    id: "restaurant",
    title: "Restaurant partnerships",
    description:
      "For local hotels, restaurants, cafes, and cloud kitchens interested in low-to-zero commission partnerships (including our 0% commission campaign) and integrated POS.",
    audienceLabel: "Kitchens & hoteliers",
    verifiedPhone: VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666",
  },
  {
    id: "delivery",
    title: "Delivery partnerships",
    description:
      "For prospective delivery partners looking to join Reefill’s local delivery network across Visakhapatnam and Anakapalli.",
    audienceLabel: "Riders & drivers",
    verifiedPhone: VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666",
  },
  {
    id: "business",
    title: "Business collaboration",
    description:
      "Commercial discussions, local initiatives, and strategic collaborations with M/s. Dhanush Techno Systems.",
    audienceLabel: "Organisations",
    verifiedPhone: VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666",
  },
];

export interface ServiceFaqItem {
  category:
    "Delivery" | "Collection" | "App availability" | "Customer assistance";
  question: string;
  answer: string;
}

export const CONFIRMED_SERVICE_FAQS: ServiceFaqItem[] = [
  {
    category: "App availability",
    question: "Where can I access Reefill and which areas are served?",
    answer:
      "Reefill is available through the Reefill mobile application, currently serving Visakhapatnam and Anakapalli, Andhra Pradesh, India.",
  },
  {
    category: "Delivery",
    question: "Are menu prices the same as the restaurant’s dine-in menu?",
    answer:
      "Yes. Reefill is built on exact menu prices — you pay what is printed on the restaurant’s menu card with zero hidden online pricing or surprise markups.",
  },
  {
    category: "Collection",
    question: "How does Reefill Self-Collect pickup work?",
    answer:
      "Order directly through Reefill and choose Self-Collect pickup to skip the wait at the restaurant counter, pick up your freshly prepared meal on your way, and save even more.",
  },
  {
    category: "Customer assistance",
    question: "What rewards and loyalty offers are available on Reefill?",
    answer:
      "Reefill offers 50% OFF your first order, a 6th-Order Loyalty Reward (order 5 times and get the average amount of those 5 orders free on your 6th order), and Refer & Earn + Wallet Credits.",
  },
  {
    category: "Customer assistance",
    question: "How can restaurants or delivery partners connect with Reefill?",
    answer:
      "Reach M/s. Dhanush Techno Systems directly by phone at +91 9515080666, or visit our Partner With Us and Contact Us pages.",
  },
];
