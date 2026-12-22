import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";
import DistrictLevelPartnerPage from "@/app/district-level-partner/page";
import MissionPage from "@/app/mission/page";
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
  it("renders Home with one H1, hero CTA to /about, Why Reefill, Services, Rewards, POS, and Expand With Us links", () => {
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
      screen.getByRole("heading", {
        level: 2,
        name: /More than delivery. A local food network/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Three distinct communities around one local table/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Continue exploring Reefill/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore Food Delivery/i }),
    ).toHaveAttribute("href", "/services#delivery");
    expect(
      screen.getByRole("link", { name: /Explore Food Collection/i }),
    ).toHaveAttribute("href", "/services#collection");
    expect(
      screen.getByRole("link", { name: /Explore Restaurant POS/i }),
    ).toHaveAttribute("href", "/services#restaurant-pos");
    expect(
      screen.getByRole("link", { name: /Partner With Reefill/i }),
    ).toHaveAttribute("href", "/partners");
    expect(
      screen.getByRole("link", { name: /Expand With Us/i }),
    ).toHaveAttribute("href", "/district-level-partner");

    const text = container.textContent ?? "";
    expect(text).not.toMatch(/checkout|shopping cart|sign up|log in/i);
    expect(text).not.toMatch(/Industry ratings|Experience Reefill/i);
  });

  it("renders About Us and Our Mission dedicated pages cleanly with Expand With Us links", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Vizag’s Own Food Ordering Platform/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Protecting Local Margins/i)).toBeInTheDocument();
    expect(screen.getByText(/Fairness for Merchants/i)).toBeInTheDocument();
    expect(screen.getByText(/50% OFF Your First Order/i)).toBeInTheDocument();
    expect(screen.getByText(/6th-Order Loyalty Reward/i)).toBeInTheDocument();
    expect(screen.getByText(/Delivery journey/i)).toBeInTheDocument();
    expect(screen.getByText(/Collection journey/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Expand With Us/i }),
    ).toHaveAttribute("href", "/district-level-partner");
    expect(screen.getByRole("link", { name: /Our Services/i })).toHaveAttribute(
      "href",
      "/services",
    );
    expect(
      screen.getByRole("link", { name: /Read Our Full Mission/i }),
    ).toHaveAttribute("href", "/mission");

    render(<MissionPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Protecting Local Margins. Serving Honest Meals./i,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/The Three Pillars of Reefill/i).length).toBe(1);
  });

  it("renders Our Services with #delivery, #collection, #restaurant-pos, #rewards, comparison, and FAQs", () => {
    const { container } = render(<ServicesPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Food that fits your day/i,
      }),
    ).toBeInTheDocument();
    expect(container.querySelector("#delivery")).toBeInTheDocument();
    expect(container.querySelector("#collection")).toBeInTheDocument();
    expect(container.querySelector("#restaurant-pos")).toBeInTheDocument();
    expect(container.querySelector("#rewards")).toBeInTheDocument();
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
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /All-in-One Restaurant Ordering & POS/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Delivery vs Collection/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Frequently asked questions/i }),
    ).toBeInTheDocument();
  });

  it("renders Partner With Us and dedicated District Level Partner (/district-level-partner) page", () => {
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
    expect(
      screen.getByRole("link", { name: /Explore District Level Partner/i }),
    ).toHaveAttribute("href", "/district-level-partner");

    render(<DistrictLevelPartnerPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Why Become a Reefill District Level Partner/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Your Role as a DLP/i).length).toBe(2);
    expect(screen.getByText(/What Reefill Provides/i)).toBeInTheDocument();
    expect(screen.getByText(/Who Should Apply\?/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Open DLP Enquiry Channel/i }),
    ).toHaveAttribute("href", "/contact?type=district");
  });

  it("renders Contact Us with verified office address, email, website, phones, and all six enquiry categories", () => {
    const { container } = render(<ContactPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Contact Us/i }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Dhanush Techno Systems/i).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Visakhapatnam - 530022/i)).toBeInTheDocument();

    expect(
      screen.getAllByRole("link", { name: "+91 9515080666" })[0],
    ).toHaveAttribute("href", "tel:+919515080666");
    expect(
      screen.getAllByRole("link", { name: "9701477447" })[0],
    ).toHaveAttribute("href", "tel:9701477447");
    expect(
      screen.getAllByRole("link", { name: "9640171819" })[0],
    ).toHaveAttribute("href", "tel:9640171819");
    expect(container.textContent).not.toMatch(/www\.reefill\.in/i);
    expect(container.textContent).not.toMatch(/info@reefill\.in/i);
    expect(container.textContent).not.toMatch(
      /Google Play Store \(Android\) & iOS/i,
    );

    expect(screen.getByText("General enquiries")).toBeInTheDocument();
    expect(screen.getByText("Customer assistance")).toBeInTheDocument();
    expect(screen.getByText("Restaurant partnerships")).toBeInTheDocument();
    expect(screen.getByText("Delivery partnerships")).toBeInTheDocument();
    expect(screen.getByText("District Level Partnerships")).toBeInTheDocument();
    expect(screen.getByText("Business collaboration")).toBeInTheDocument();

    expect(container.querySelector("form")).toBeNull();
  });

  it("renders custom 404 page and Footer with verified office, 7-page links, and phone details without removed copy", () => {
    const { container } = render(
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
    expect(screen.getByRole("link", { name: "Our Mission" })).toHaveAttribute(
      "href",
      "/mission",
    );
    expect(
      screen.getByRole("link", { name: "District Level Partner" }),
    ).toHaveAttribute("href", "/district-level-partner");
    expect(
      screen.getAllByText(/Dhanush Techno Systems/i).length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("link", { name: "+91 9515080666" }),
    ).toHaveAttribute("href", "tel:+919515080666");
    expect(container.textContent).not.toMatch(/www\.reefill\.in/i);
    expect(container.textContent).not.toMatch(/info@reefill\.in/i);
    expect(container.textContent).not.toMatch(
      /Google Play Store \(Android\) & iOS/i,
    );
  });

  it("uses unique non-repeated preview images across all seven public routes", () => {
    const pages = [
      <AboutPage key="about" />,
      <MissionPage key="mission" />,
      <ServicesPage key="services" />,
      <PartnersPage key="partners" />,
      <DistrictLevelPartnerPage key="dlp" />,
      <ContactPage key="contact" />,
    ];
    const seenSrcs = new Set<string>();

    // HomeHero renders mobile + desktop variants of the same hero asset
    const homeRender = render(<HomePage />);
    const homeHeroSrcs = new Set<string>();
    const homeOtherSrcs: string[] = [];
    homeRender.container.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src") ?? "";
      if (!src.includes("/images/editorial/")) return;
      if (src.includes("hero-editorial-v4.jpg")) {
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
        if (!src.includes("/images/editorial/")) return;
        expect(seenSrcs.has(src)).toBe(false);
        seenSrcs.add(src);
      });
    }

    expect(seenSrcs.size).toBe(14);
  });
});
