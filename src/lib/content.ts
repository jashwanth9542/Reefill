/**
 * Reefill Content & Client-Approved Configuration
 * -----------------------------------------------
 * Populated with client-approved copy for Reefill (M/s. Dhanush Techno Systems),
 * Visakhapatnam & Anakapalli, Andhra Pradesh, India.
 */

export interface VerifiedAppLinks {
  websiteUrl: string;
  websiteLabel: string;
  platformsLabel: string;
  appleAppStoreUrl: string | null;
  googlePlayStoreUrl: string | null;
  appScreenshotPath: string | null;
}

export interface VerifiedContactChannels {
  companyName: string;
  serviceRegion: string;
  officeAddress: string[];
  contactNumbers: string[];
  websiteUrl: string;
  websiteLabel: string;
  generalEmail: string;
  customerAssistanceEmail: string;
  restaurantPartnershipsEmail: string;
  deliveryPartnershipsEmail: string;
  businessCollaborationEmail: string;
  expansionEmail: string;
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
  websiteLabel: "www.reefill.in",
  platformsLabel: "Google Play Store (Android) & iOS",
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
  websiteUrl: "https://www.reefill.in",
  websiteLabel: "www.reefill.in",
  generalEmail: "info@reefill.in",
  customerAssistanceEmail: "info@reefill.in",
  restaurantPartnershipsEmail: "info@reefill.in",
  deliveryPartnershipsEmail: "info@reefill.in",
  businessCollaborationEmail: "info@reefill.in",
  expansionEmail: "info@reefill.in",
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

export const APPROVED_DLP_PROGRAM = {
  eyebrow: "District Level Partner",
  heading: "Why Become a Reefill District Level Partner?",
  intro:
    "Local restaurants across every district are looking for a fair alternative to high-commission aggregators. With Reefill, you aren’t starting from scratch—you are bringing a ready-made, tested platform built on exact menu prices, low-to-zero merchant commissions, and real customer loyalty.",
  highlights: [
    {
      title: "Proven Business Model",
      description:
        "Launch with the exact playbook that powers Reefill across Visakhapatnam and Anakapalli.",
    },
    {
      title: "Strong Merchant Demand",
      description:
        "Restaurant owners actively welcome a platform that protects their profit margins instead of charging steep commissions.",
    },
    {
      title: "Complete Tech Ready",
      description:
        "Android app, iOS app, web ordering (www.reefill.in), Self-Collect pickup, and integrated restaurant POS—all built and maintained by our core team.",
    },
    {
      title: "Built-in Growth Offers",
      description:
        "Leverage proven customer hooks like 50% OFF first order, Self-Collect savings, referral wallet credits, and the 6th-order loyalty reward to drive rapid local adoption.",
    },
  ],
  roleIntro:
    "As a District Level Partner, you are the face of Reefill in your district:",
  roleSteps: [
    {
      index: "01",
      title: "Merchant Onboarding & Relations",
      description:
        "Connect with local hotels, restaurants, cafes, and cloud kitchens to bring them onto Reefill.",
    },
    {
      index: "02",
      title: "Hyperlocal Promotion",
      description:
        "Run grassroots marketing—WhatsApp broadcasts, local merchant leaflets, residential society/college promotions, and town-level campaigns.",
    },
    {
      index: "03",
      title: "Community & Rider Coordination",
      description:
        "Build a reliable local network of delivery partners and ensure smooth day-to-day customer experience.",
    },
    {
      index: "04",
      title: "Local Growth Leadership",
      description:
        "Grow order volume across your district while maintaining Reefill’s commitment to honest pricing and merchant support.",
    },
  ],
  reefillProvides: [
    {
      title: "Technology & Platform Management",
      description:
        "End-to-end app updates, payment gateway integration, order routing, and server infrastructure.",
    },
    {
      title: "Marketing Collateral & Brand Identity",
      description:
        "Ready-to-use promotional templates, flyers, banners, and campaign scripts tailored to your district.",
    },
    {
      title: "Onboarding & Strategic Guidance",
      description:
        "Direct support from the M/s. Dhanush Techno Systems team to help you launch, scale, and retain partner restaurants.",
    },
  ],
  whoWeLookFor: [
    "Entrepreneurs, local business networks, or sales leaders with strong ties to the hospitality and retail community in their district.",
    "Self-driven partners who are passionate about empowering local restaurants and building a homegrown brand in their city.",
  ],
  expansionDeskCta:
    "Ready to lead Reefill in your district? Get in touch with our expansion team today:",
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
      "District Level Partner role & Expansion Desk approved in APPROVED_DLP_PROGRAM; individual kitchen onboarding turnaround steps remain unconfigured.",
  },
};

export interface EnquiryCategory {
  id: string;
  title: string;
  description: string;
  audienceLabel: string;
  verifiedEmail: string;
}

export const ENQUIRY_CATEGORIES: EnquiryCategory[] = [
  {
    id: "general",
    title: "General enquiries",
    description:
      "Questions about Reefill across Visakhapatnam and Anakapalli, brand information, or community requests.",
    audienceLabel: "Brand & general",
    verifiedEmail: VERIFIED_CONTACT.generalEmail,
  },
  {
    id: "customer",
    title: "Customer assistance",
    description:
      "Help with Reefill food ordering, Self-Collect pickup, loyalty rewards, wallet credits, or orders on Android, iOS, and www.reefill.in.",
    audienceLabel: "App & web users",
    verifiedEmail: VERIFIED_CONTACT.customerAssistanceEmail,
  },
  {
    id: "restaurant",
    title: "Restaurant partnerships",
    description:
      "For local hotels, restaurants, cafes, and cloud kitchens interested in low-to-zero commission partnerships (including our 0% commission campaign) and integrated POS.",
    audienceLabel: "Kitchens & hoteliers",
    verifiedEmail: VERIFIED_CONTACT.restaurantPartnershipsEmail,
  },
  {
    id: "delivery",
    title: "Delivery partnerships",
    description:
      "For prospective delivery partners looking to join Reefill’s local delivery network across Visakhapatnam and Anakapalli.",
    audienceLabel: "Riders & drivers",
    verifiedEmail: VERIFIED_CONTACT.deliveryPartnershipsEmail,
  },
  {
    id: "district",
    title: "District Level Partnerships",
    description:
      "Connect with the Reefill Expansion Desk (M/s. Dhanush Techno Systems) to lead merchant onboarding, hyperlocal promotion, and district operations.",
    audienceLabel: "DLP Expansion Desk",
    verifiedEmail: VERIFIED_CONTACT.expansionEmail,
  },
  {
    id: "business",
    title: "Business collaboration",
    description:
      "Commercial discussions, local initiatives, and strategic collaborations with M/s. Dhanush Techno Systems.",
    audienceLabel: "Organisations",
    verifiedEmail: VERIFIED_CONTACT.businessCollaborationEmail,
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
      "Reefill is available on Google Play Store (Android), iOS, and web ordering at www.reefill.in, currently serving Visakhapatnam and Anakapalli, Andhra Pradesh, India.",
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
    question:
      "How can restaurants, riders, or District Level Partners connect with Reefill?",
    answer:
      "Reach M/s. Dhanush Techno Systems directly via email at info@reefill.in, call +91 9515080666, or visit our Partner With Us and Contact Us pages.",
  },
];
