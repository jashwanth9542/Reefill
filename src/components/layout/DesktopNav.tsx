"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden lg:block">
      <ul className="flex items-center gap-3.5 xl:gap-5">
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
                className={`inline-flex min-h-[44px] min-w-[52px] items-center justify-center whitespace-nowrap border-b-2 px-2.5 text-[13.5px] xl:text-[14.5px] ${
                  isActive
                    ? "border-gold font-semibold text-deep-brown"
                    : "border-transparent font-medium text-warm-brown hover:border-gold/50 hover:text-deep-brown"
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
