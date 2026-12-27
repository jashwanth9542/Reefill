import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RestaurantMenuView } from "@/components/explore/RestaurantMenuView";
import {
  DEMO_RESTAURANTS,
  getDemoRestaurantBySlug,
} from "@/lib/demo-restaurants";
import { buildPageMetadata } from "@/lib/seo";

interface RestaurantPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_RESTAURANTS.map((restaurant) => ({
    slug: restaurant.slug,
  }));
}

export async function generateMetadata({
  params,
}: RestaurantPageProps): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = getDemoRestaurantBySlug(slug);

  if (!restaurant) {
    return buildPageMetadata({
      title: "Demo Kitchen Not Found",
      description: "The requested demonstration kitchen could not be found.",
      path: "/explore",
    });
  }

  return buildPageMetadata({
    title: `${restaurant.name} — Demo Menu`,
    description: `${restaurant.description} (Illustrative frontend-only demonstration data.)`,
    path: `/explore/restaurants/${restaurant.slug}`,
  });
}

export default async function DemoRestaurantPage({
  params,
}: RestaurantPageProps) {
  const { slug } = await params;
  const restaurant = getDemoRestaurantBySlug(slug);

  if (!restaurant) {
    notFound();
  }

  return <RestaurantMenuView restaurant={restaurant} />;
}
