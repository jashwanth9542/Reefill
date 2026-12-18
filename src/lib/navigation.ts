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

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_SERVICE_LINKS: NavItem[] = [
  { label: "Our Services", href: "/services" },
  { label: "Food Delivery", href: "/services#delivery" },
  { label: "Food Collection", href: "/services#collection" },
];
