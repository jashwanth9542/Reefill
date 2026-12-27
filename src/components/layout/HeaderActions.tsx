"use client";

import Link from "next/link";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useOptionalDemoCart } from "@/components/explore/CartProvider";

export function HeaderActions() {
  const cart = useOptionalDemoCart();
  const totalCount = cart?.totalCount ?? 0;

  return (
    <div className="flex items-center gap-2 sm:gap-2.5">
      {totalCount > 0 ? (
        <Link
          href="/explore/cart"
          className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-gold bg-gold px-3.5 py-2 text-[13.5px] font-semibold text-deep-brown-ink hover:border-gold-hover hover:bg-gold-hover xl:px-4"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden min-[390px]:inline">Cart</span>
          <span className="sr-only min-[390px]:hidden">Cart</span>
          <span className="inline-flex min-w-[20px] items-center justify-center rounded-[3px] bg-deep-brown px-1.5 py-0.5 text-[12px] font-semibold tabular-nums text-cream">
            {totalCount}
          </span>
          <span className="sr-only">
            {totalCount === 1 ? "demonstration item" : "demonstration items"}
          </span>
        </Link>
      ) : (
        <Link
          href="/explore"
          className="hidden min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-deep-brown bg-deep-brown px-3.5 py-2 text-[13.5px] font-semibold text-cream hover:border-warm-brown hover:bg-warm-brown sm:inline-flex xl:px-4"
        >
          <UtensilsCrossed
            className="h-3.5 w-3.5 shrink-0"
            aria-hidden="true"
          />
          <span>Explore Food</span>
        </Link>
      )}
    </div>
  );
}
