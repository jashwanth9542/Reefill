"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import type { CuisineFilter } from "@/lib/demo-restaurants";

export interface RestaurantSummary {
  slug: string;
  name: string;
  cuisine: Exclude<CuisineFilter, "All">;
  cuisineTags: string[];
  coverImage: string;
}

interface CategoryShortcut {
  id: string;
  label: string;
  cuisine: CuisineFilter;
  imageSrc: string;
}

const FOOD_CATEGORIES: CategoryShortcut[] = [
  {
    id: "all",
    label: "All",
    cuisine: "All",
    imageSrc: "/images/demo/demo-thali-v10.jpg",
  },
  {
    id: "biryani",
    label: "Biryani",
    cuisine: "Biryani & Coastal",
    imageSrc: "/images/demo/demo-biryani-v10.jpg",
  },
  {
    id: "south-indian",
    label: "South Indian",
    cuisine: "South Indian Tiffins",
    imageSrc: "/images/demo/demo-tiffin-v10.jpg",
  },
  {
    id: "indo-asian",
    label: "Indo-Asian",
    cuisine: "Indo-Asian",
    imageSrc: "/images/demo/demo-indo-asian-v10.jpg",
  },
  {
    id: "tandoor",
    label: "Tandoor",
    cuisine: "North Indian & Grills",
    imageSrc: "/images/demo/demo-tandoor-v10.jpg",
  },
  {
    id: "chai",
    label: "Chai & Bites",
    cuisine: "Chai & Quick Bites",
    imageSrc: "/images/demo/demo-chai-bites-v10.jpg",
  },
];

interface DiscoveryFilterContextValue {
  activeCategory: CategoryShortcut;
  setActiveCategoryId: (id: string) => void;
}

const DiscoveryFilterContext =
  createContext<DiscoveryFilterContextValue | null>(null);

export function HomeDiscoveryFilterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const activeCategory =
    FOOD_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
    FOOD_CATEGORIES[0];

  const value = useMemo(
    () => ({ activeCategory, setActiveCategoryId }),
    [activeCategory],
  );

  return (
    <DiscoveryFilterContext.Provider value={value}>
      {children}
    </DiscoveryFilterContext.Provider>
  );
}

function useDiscoveryFilter() {
  const ctx = useContext(DiscoveryFilterContext);
  if (!ctx) {
    throw new Error(
      "HomeCategoryStrip and HomeFeaturedRestaurantsGrid must be used inside HomeDiscoveryFilterProvider.",
    );
  }
  return ctx;
}

export function HomeCategoryStrip() {
  const { activeCategory, setActiveCategoryId } = useDiscoveryFilter();

  return (
    <div
      role="group"
      aria-label="Filter featured restaurants by category"
      className="no-scrollbar flex gap-4 overflow-x-auto pb-1.5 lg:grid lg:grid-cols-6 lg:gap-6 lg:overflow-visible lg:border-t lg:border-hairline lg:pb-0 lg:pt-6"
    >
      {FOOD_CATEGORIES.map((category) => {
        const isActive = activeCategory.id === category.id;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setActiveCategoryId(category.id)}
            className="flex min-h-[44px] min-w-[68px] shrink-0 flex-col items-center py-1 text-center lg:min-w-0"
          >
            <div
              className={`relative h-14 w-14 overflow-hidden rounded-full bg-white min-[390px]:h-16 min-[390px]:w-16 ${
                isActive
                  ? "ring-2 ring-deep-brown ring-offset-2 ring-offset-cream"
                  : "ring-1 ring-deep-brown/15"
              }`}
            >
              <Image
                src={category.imageSrc}
                alt=""
                aria-hidden="true"
                fill
                loading="lazy"
                quality={72}
                sizes="64px"
                className="object-cover"
              />
            </div>
            <span
              className={`mt-2 pb-1 text-[12.5px] leading-tight sm:text-[13.5px] ${
                isActive
                  ? "border-b-2 border-deep-brown font-semibold text-deep-brown"
                  : "font-medium text-warm-brown"
              }`}
            >
              {category.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function HomeFeaturedRestaurantsGrid({
  restaurants,
}: {
  restaurants: RestaurantSummary[];
}) {
  const { activeCategory } = useDiscoveryFilter();

  const featuredRestaurants = useMemo(() => {
    if (activeCategory.cuisine === "All") {
      return restaurants.slice(0, 3);
    }
    return restaurants.filter(
      (restaurant) => restaurant.cuisine === activeCategory.cuisine,
    );
  }, [activeCategory.cuisine, restaurants]);

  return (
    <>
      <p className="sr-only" aria-live="polite">
        Showing {featuredRestaurants.length} sample{" "}
        {featuredRestaurants.length === 1 ? "kitchen" : "kitchens"} for{" "}
        {activeCategory.label}
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {featuredRestaurants.map((restaurant) => (
          <article key={restaurant.slug} className="group">
            <Link
              href={`/explore/restaurants/${restaurant.slug}`}
              aria-label={`View ${restaurant.name} sample menu`}
              className="block overflow-hidden rounded-[8px] bg-cream"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={restaurant.coverImage}
                  alt=""
                  aria-hidden="true"
                  fill
                  loading="lazy"
                  quality={72}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, calc(100vw - 32px)"
                  className="object-cover"
                />
              </div>
            </Link>

            <div className="mt-2.5 flex items-baseline justify-between gap-3">
              <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                <Link
                  href={`/explore/restaurants/${restaurant.slug}`}
                  className="inline-flex min-h-[44px] items-center hover:text-warm-brown hover:underline hover:decoration-gold hover:underline-offset-4"
                >
                  {restaurant.name}
                </Link>
              </h3>
              <span className="shrink-0 text-[12.5px] font-medium text-warm-brown">
                {restaurant.cuisine}
              </span>
            </div>

            <p className="text-[13px] text-warm-brown">
              {restaurant.cuisineTags.slice(0, 2).join(" · ")} &middot;{" "}
              <span className="text-warm-brown/85">Sample menu</span>
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
