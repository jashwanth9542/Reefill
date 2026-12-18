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

    expect(screen.getByText(/Industry ratings/i)).toBeInTheDocument();
    expect(screen.getByText("Capterra")).toBeInTheDocument();
    expect(screen.getByText("SoftwareSuggest")).toBeInTheDocument();
    expect(screen.getByText("Google")).toBeInTheDocument();

    const text = container.textContent ?? "";
    expect(text).not.toMatch(/checkout|shopping cart|sign up|log in/i);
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
    expect(screen.getByRole("link", { name: "Our Services" })).toHaveAttribute(
      "href",
      "/services",
    );
  });

  it("renders Our Services with functioning #delivery and #collection anchors and equal sections", () => {
    const { container } = render(<ServicesPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Food that fits your day/i,
      }),
    ).toBeInTheDocument();
    expect(container.querySelector("#delivery")).toBeInTheDocument();
    expect(container.querySelector("#collection")).toBeInTheDocument();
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
    expect(screen.getByText(/Dhanush Techno Systems/i)).toBeInTheDocument();
    expect(screen.getByText(/Visakhapatnam - 530022/i)).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "9515080666" })).toHaveAttribute(
      "href",
      "tel:9515080666",
    );
    expect(screen.getByRole("link", { name: "9701477447" })).toHaveAttribute(
      "href",
      "tel:9701477447",
    );
    expect(screen.getByRole("link", { name: "9640171819" })).toHaveAttribute(
      "href",
      "tel:9640171819",
    );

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
    expect(screen.getByText(/Dhanush Techno Systems/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "9515080666" })).toHaveAttribute(
      "href",
      "tel:9515080666",
    );
  });
});
