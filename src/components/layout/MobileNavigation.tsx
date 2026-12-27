"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";

export function MobileNavigation() {
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const pathname = usePathname();
  const isOpen = openPathname === pathname;
  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPathname(null);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target;
      if (
        wrapperRef.current &&
        target instanceof Node &&
        !wrapperRef.current.contains(target)
      ) {
        setOpenPathname(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() =>
          setOpenPathname((prev) => (prev === pathname ? null : pathname))
        }
        className="inline-flex h-[46px] w-[46px] min-h-[46px] min-w-[46px] items-center justify-center rounded-[4px] border border-deep-brown/20 bg-white text-deep-brown hover:border-deep-brown/45 hover:bg-cream-soft"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <nav
          id={menuId}
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-40 border-t border-hairline border-b-2 border-b-gold/75 bg-white px-4 pb-6 pt-3 shadow-md min-[360px]:px-5 min-[390px]:px-6 sm:px-8"
        >
          <ul className="flex flex-col divide-y divide-hairline">
            {PRIMARY_NAV_ITEMS.map((item, index) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenPathname(null)}
                    className={`flex min-h-[48px] items-center justify-between py-2.5 text-base ${
                      isActive
                        ? "font-semibold text-deep-brown underline decoration-gold decoration-2 underline-offset-4"
                        : "font-medium text-warm-brown hover:text-deep-brown"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.05em] text-warm-brown">
                        Active
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-hairline pt-4">
            <Link
              href="/explore"
              onClick={() => setOpenPathname(null)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-deep-brown bg-deep-brown px-3 py-2 text-[14px] font-semibold text-cream hover:bg-warm-brown"
            >
              Explore Food
            </Link>
            <Link
              href="/restaurant-partner"
              onClick={() => setOpenPathname(null)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-gold bg-gold px-3 py-2 text-[14px] font-semibold text-deep-brown-ink hover:bg-gold-hover"
            >
              Partner Kitchen
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
