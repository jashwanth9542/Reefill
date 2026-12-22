export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Contact Us", href: "/contact" },
];

export const PUBLIC_PAGE_ROUTES: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Mission", href: "/mission" },
  { label: "Our Services", href: "/services" },
  { label: "Partner With Us", href: "/partners" },
  { label: "District Level Partner", href: "/district-level-partner" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Mission", href: "/mission" },
  { label: "Partner With Us", href: "/partners" },
  { label: "District Level Partner", href: "/district-level-partner" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_SERVICE_LINKS: NavItem[] = [
  { label: "Our Services", href: "/services" },
  { label: "Food Delivery", href: "/services#delivery" },
  { label: "Self-Collect Pickup", href: "/services#collection" },
  { label: "Restaurant POS & Tech", href: "/services#restaurant-pos" },
  { label: "Customer Rewards", href: "/services#rewards" },
];
