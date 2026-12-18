"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden md:block">
      <ul className="flex items-center gap-6 lg:gap-8">
        {PRIMARY_NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center whitespace-nowrap border-b-2 px-0.5 text-[15px] transition-colors duration-150 lg:text-base ${
                  isActive
                    ? "border-gold font-semibold text-deep-brown"
                    : "border-transparent font-medium text-warm-brown hover:border-deep-brown/30 hover:text-deep-brown"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
