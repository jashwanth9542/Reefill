/**
 * Reefill Content & Client-Verification Configuration
 * ---------------------------------------------------
 * Content Accuracy Policy:
 * - Public UI renders ONLY confirmed scope descriptions or verified client facts.
 * - Unverified details (emails, app store URLs, origin dates, mission/vision
 *   statements, onboarding timelines, social profiles, and legal links) remain
 *   null or marked `pending` internally.
 */

export interface VerifiedAppLinks {
  appleAppStoreUrl: string | null;
  googlePlayStoreUrl: string | null;
  appScreenshotPath: string | null;
}

export interface VerifiedContactChannels {
  companyName: string | null;
  officeAddress: string[] | null;
  contactNumbers: string[];
  generalEmail: string | null;
  customerAssistanceEmail: string | null;
  restaurantPartnershipsEmail: string | null;
  deliveryPartnershipsEmail: string | null;
  businessCollaborationEmail: string | null;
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
  appleAppStoreUrl: null,
  googlePlayStoreUrl: null,
  appScreenshotPath: null,
};

export const VERIFIED_CONTACT: VerifiedContactChannels = {
  companyName: "Dhanush Techno Systems",
  officeAddress: [
    "Dhanush Techno Systems,",
    "54-12-55/11, Opp. Tea Tree Lane,",
    "Bhanu Nagar, Maddilapalem,",
    "Visakhapatnam - 530022",
  ],
  contactNumbers: ["9515080666", "9701477447", "9640171819"],
  generalEmail: null,
  customerAssistanceEmail: null,
  restaurantPartnershipsEmail: null,
  deliveryPartnershipsEmail: null,
  businessCollaborationEmail: null,
  supportHours: null,
  enquiryFormEndpoint: null,
};

export const VERIFIED_SOCIAL_LINKS: VerifiedSocialLink[] = [];

export const VERIFIED_LEGAL_LINKS: VerifiedLegalLink[] = [];

export interface IndustryRatingItem {
  platform: "capterra" | "softwaresuggest" | "google";
  platformLabel: string;
  subLabel?: string;
  score: string;
  summary: string;
}

export const INDUSTRY_RATINGS: IndustryRatingItem[] = [
  {
    platform: "capterra",
    platformLabel: "Capterra",
    score: "4.7",
    summary: "Reviews voted us as the value-for-money billing solution",
  },
  {
    platform: "softwaresuggest",
    platformLabel: "SoftwareSuggest",
    score: "4.7",
    summary: "Rated as the most user-friendly restaurant POS",
  },
  {
    platform: "google",
    platformLabel: "Google",
    subLabel: "28K Reviews",
    score: "4.9",
    summary: "Restaurateurs rated us the most recommended POS provider",
  },
];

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
    status: "pending-client-approval",
    approvedContent: null,
    internalDraftNote:
      "Awaiting client-approved founding story, founding year, and regional background for /about Section 02.",
  },

  missionAndVision: {
    status: "pending-client-approval",
    approvedContent: null,
    internalDraftNote:
      "Awaiting client-approved Mission, Vision, and Values statements for /about Section 03.",
  },

  partnershipOnboardingProcess: {
    status: "pending-client-approval",
    approvedContent: null,
    internalDraftNote:
      "Awaiting client-confirmed onboarding steps, eligibility rules, and commercial terms before publishing on /partners.",
  },
};

export interface EnquiryCategory {
  id: string;
  title: string;
  description: string;
  audienceLabel: string;
  verifiedEmail: string | null;
}

export const ENQUIRY_CATEGORIES: EnquiryCategory[] = [
  {
    id: "general",
    title: "General enquiries",
    description:
      "Questions about Reefill, our brand information, or media and community requests.",
    audienceLabel: "Brand & general",
    verifiedEmail: VERIFIED_CONTACT.generalEmail,
  },
  {
    id: "customer",
    title: "Customer assistance",
    description:
      "Help with using the Reefill mobile application for food delivery or collection.",
    audienceLabel: "App users",
    verifiedEmail: VERIFIED_CONTACT.customerAssistanceEmail,
  },
  {
    id: "restaurant",
    title: "Restaurant partnerships",
    description:
      "For independent kitchens and hospitality teams interested in offering delivery or collection with Reefill.",
    audienceLabel: "Kitchens & restaurants",
    verifiedEmail: VERIFIED_CONTACT.restaurantPartnershipsEmail,
  },
  {
    id: "delivery",
    title: "Delivery partnerships",
    description:
      "For prospective delivery partners looking to connect with Reefill about local delivery opportunities.",
    audienceLabel: "Riders & drivers",
    verifiedEmail: VERIFIED_CONTACT.deliveryPartnershipsEmail,
  },
  {
    id: "business",
    title: "Business collaboration",
    description:
      "Commercial discussions, local community initiatives, and strategic brand collaborations.",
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
    question: "How do customers use Reefill for food delivery or collection?",
    answer:
      "Reefill's food delivery and collection services are accessed through the existing Reefill mobile application. This website serves as an informational guide to the brand, its services, and its partnerships.",
  },
  {
    category: "Delivery",
    question: "What is Reefill Food Delivery?",
    answer:
      "Food Delivery allows customers to have freshly prepared meals from participating local kitchens brought directly to their door via Reefill's delivery partners.",
  },
  {
    category: "Collection",
    question: "What is Reefill Food Collection?",
    answer:
      "Food Collection allows customers to arrange their meal through the Reefill app and pick it up in person directly from the participating restaurant counter.",
  },
  {
    category: "Customer assistance",
    question: "Where can I get help or enquire about partnering with Reefill?",
    answer:
      "Visit our Contact Us page or reach our office directly by phone to discuss customer assistance, general enquiries, restaurant partnerships, and delivery partnerships.",
  },
];
