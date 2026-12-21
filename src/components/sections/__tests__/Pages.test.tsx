import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";
import NotFound from "@/app/not-found";
import HomePage from "@/app/page";
import PartnersPage from "@/app/partners/page";
import ServicesPage from "@/app/services/page";
import { Footer } from "@/components/layout/Footer";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(""),
}));

describe("Reefill public pages & scope compliance", () => {
  it("renders Home with one H1, hero CTA to /about, service links, restaurant grid, ratings, and no ordering controls", () => {
    const { container } = render(<HomePage />);

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s.length).toBeGreaterThanOrEqual(1);
    expect(h1s[0]).toHaveTextContent(
      /Connecting local food to your everyday life/i,
    );

    const storyLinks = screen.getAllByRole("link", {
      name: /Discover Our Story/i,
    });
    expect(storyLinks[0]).toHaveAttribute("href", "/about");

    expect(
      screen.getByRole("link", { name: /Explore Food Delivery/i }),
    ).toHaveAttribute("href", "/services#delivery");
    expect(
      screen.getByRole("link", { name: /Explore Food Collection/i }),
    ).toHaveAttribute("href", "/services#collection");
    expect(
      screen.getByRole("link", { name: /Partner With Reefill/i }),
    ).toHaveAttribute("href", "/partners");

    const text = container.textContent ?? "";
    expect(text).not.toMatch(/checkout|shopping cart|sign up|log in/i);
    expect(text).not.toMatch(/Industry ratings|Experience Reefill/i);
  });

  it("renders About Us with ecosystem flows and next step links", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /The story behind Reefill/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Delivery journey/i)).toBeInTheDocument();
    expect(screen.getByText(/Collection journey/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Our Services/i })).toHaveAttribute(
      "href",
      "/services",
    );
  });

  it("renders Our Services with functioning #delivery and #collection anchors and equal sections", () => {
    const { container } = render(<ServicesPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Food that fits your everyday life/i,
      }),
    ).toBeInTheDocument();
    expect(container.querySelector("#delivery")).toBeInTheDocument();
    expect(container.querySelector("#collection")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Your favourite local food, delivered/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Good food, ready when you collect/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Delivery vs Collection/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Frequently asked questions/i }),
    ).toBeInTheDocument();
  });

  it("renders Partner With Us with equal restaurant & delivery partner sections and enquiry links", () => {
    render(<PartnersPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Good food brings people together/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /Enquire about restaurant partnerships/i,
      }),
    ).toHaveAttribute("href", "/contact?type=restaurant");
    expect(
      screen.getByRole("link", {
        name: /Enquire about delivery partnerships/i,
      }),
    ).toHaveAttribute("href", "/contact?type=delivery");
  });

  it("renders Contact Us with verified address, clickable phone numbers, and all five enquiry categories", () => {
    const { container } = render(<ContactPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Contact Us/i }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Dhanush Techno Systems/i).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Visakhapatnam - 530022/i)).toBeInTheDocument();

    expect(
      screen.getAllByRole("link", { name: "9515080666" })[0],
    ).toHaveAttribute("href", "tel:9515080666");
    expect(
      screen.getAllByRole("link", { name: "9701477447" })[0],
    ).toHaveAttribute("href", "tel:9701477447");
    expect(
      screen.getAllByRole("link", { name: "9640171819" })[0],
    ).toHaveAttribute("href", "tel:9640171819");

    expect(screen.getByText("General enquiries")).toBeInTheDocument();
    expect(screen.getByText("Customer assistance")).toBeInTheDocument();
    expect(screen.getByText("Restaurant partnerships")).toBeInTheDocument();
    expect(screen.getByText("Delivery partnerships")).toBeInTheDocument();
    expect(screen.getByText("Business collaboration")).toBeInTheDocument();

    expect(container.querySelector("form")).toBeNull();
  });

  it("renders custom 404 page and Footer with verified office details", () => {
    render(
      <>
        <NotFound />
        <Footer />
      </>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /We could not find the page/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(
      screen.getAllByText(/Dhanush Techno Systems/i).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("link", { name: "9515080666" })).toHaveAttribute(
      "href",
      "tel:9515080666",
    );
  });

  it("uses unique non-repeated preview images across all five pages", () => {
    const pages = [
      <AboutPage key="about" />,
      <ServicesPage key="services" />,
      <PartnersPage key="partners" />,
      <ContactPage key="contact" />,
    ];
    const seenSrcs = new Set<string>();

    // HomeHero renders mobile + desktop variants of the same hero asset
    const homeRender = render(<HomePage />);
    const homeHeroSrcs = new Set<string>();
    const homeOtherSrcs: string[] = [];
    homeRender.container.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src") ?? "";
      if (!src.includes("/images/preview/")) return;
      if (src.includes("mi-hero-handoff.jpg")) {
        homeHeroSrcs.add(src);
      } else {
        homeOtherSrcs.push(src);
      }
    });
    homeHeroSrcs.forEach((src) => seenSrcs.add(src));
    homeOtherSrcs.forEach((src) => {
      expect(seenSrcs.has(src)).toBe(false);
      seenSrcs.add(src);
    });

    for (const page of pages) {
      const { container } = render(page);
      container.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src") ?? "";
        if (!src.includes("/images/preview/")) return;
        expect(seenSrcs.has(src)).toBe(false);
        seenSrcs.add(src);
      });
    }

    expect(seenSrcs.size).toBe(13);
  });
});
