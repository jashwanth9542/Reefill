export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Explore", href: "/explore" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export const PUBLIC_PAGE_ROUTES: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Mission", href: "/mission" },
  { label: "Our Services", href: "/services" },
  { label: "Explore Food (Demo)", href: "/explore" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Restaurant Onboarding (Demo)", href: "/restaurant-partner" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_CUSTOMER_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore Food (Demo)", href: "/explore" },
  { label: "About Reefill", href: "/about" },
  { label: "Our Mission", href: "/mission" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_SERVICE_LINKS: NavItem[] = [
  { label: "Our Services", href: "/services" },
  { label: "Food Delivery", href: "/services#delivery" },
  { label: "Self-Collect Pickup", href: "/services#collection" },
  { label: "Restaurant POS & Tech", href: "/services#restaurant-pos" },
  { label: "Customer Rewards", href: "/services#rewards" },
];

export const FOOTER_PARTNER_LINKS: NavItem[] = [
  { label: "Partner With Us", href: "/partners" },
  { label: "Restaurant Onboarding", href: "/restaurant-partner" },
  { label: "Delivery Partners", href: "/partners#delivery-partners" },
];
