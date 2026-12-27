import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";
import ExploreCartPage from "@/app/explore/cart/page";
import ExploreCheckoutPage from "@/app/explore/checkout/page";
import ExplorePage from "@/app/explore/page";
import DemoRestaurantPage from "@/app/explore/restaurants/[slug]/page";
import MissionPage from "@/app/mission/page";
import NotFound from "@/app/not-found";
import HomePage from "@/app/page";
import PartnersPage from "@/app/partners/page";
import RestaurantPartnerPage from "@/app/restaurant-partner/page";
import ServicesPage from "@/app/services/page";
import { CartProvider } from "@/components/explore/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { PUBLIC_PAGE_ROUTES } from "@/lib/navigation";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(""),
}));

function renderWithCart(ui: React.ReactElement) {
  return render(<CartProvider>{ui}</CartProvider>);
}

describe("Reefill public pages & frontend demo compliance", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders Home with one H1, simple mobile food discovery, category filter, Delivery/Self-Collect links, and zero DLP copy", () => {
    const { container } = renderWithCart(<HomePage />);

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/Good food\. Closer to you\./i);

    expect(
      screen.queryByPlaceholderText(/Search dishes or kitchens/i),
    ).toBeNull();
    expect(screen.queryByText(/DELIVERY · PICKUP/i)).toBeNull();

    expect(
      screen.getAllByRole("link", { name: /Explore Menus/i })[0],
    ).toHaveAttribute("href", "/explore");
    expect(
      screen.getAllByRole("link", { name: /Discover Our Story/i })[0],
    ).toHaveAttribute("href", "/about");

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Featured Local Restaurants/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Your local food connection/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Own a Restaurant/i,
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

    // Test interactive category filter cleanly
    fireEvent.click(screen.getByRole("button", { name: /Indo-Asian/i }));
    expect(screen.getByText("Kailash Wok & Momos")).toBeInTheDocument();
    expect(screen.queryByText("Waltair Spice Kitchen")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^All$/i }));
    expect(screen.getByText("Waltair Spice Kitchen")).toBeInTheDocument();

    expect(
      container.querySelector('a[href="/district-level-partner"]'),
    ).toBeNull();
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/District[- ]Level Partner/i);
    expect(text).not.toMatch(/sign up|log in|pay now|live delivery tracking/i);
  });

  it("renders About Us and Our Mission pages cleanly without District-Level Partnership links", () => {
    const { container: aboutContainer } = renderWithCart(<AboutPage />);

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
    expect(aboutContainer.textContent).not.toMatch(
      /District[- ]Level Partner/i,
    );

    const { container: missionContainer } = renderWithCart(<MissionPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Protecting Local Margins. Serving Honest Meals./i,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/The Three Pillars of Reefill/i).length).toBe(1);
    expect(missionContainer.textContent).not.toMatch(
      /District[- ]Level Partner/i,
    );
  });

  it("renders Our Services, Partner With Us, and Contact Us cleanly without DLP", () => {
    const { container: servicesContainer } = renderWithCart(<ServicesPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Food that fits your day/i,
      }),
    ).toBeInTheDocument();
    expect(servicesContainer.querySelector("#delivery")).toBeInTheDocument();
    expect(servicesContainer.querySelector("#collection")).toBeInTheDocument();
    expect(
      servicesContainer.querySelector("#restaurant-pos"),
    ).toBeInTheDocument();
    expect(servicesContainer.querySelector("#rewards")).toBeInTheDocument();

    const { container: partnersContainer } = renderWithCart(<PartnersPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Good food brings people together/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /Open Restaurant Onboarding Experience/i,
      }),
    ).toHaveAttribute("href", "/restaurant-partner");
    expect(
      partnersContainer.querySelector('a[href="/district-level-partner"]'),
    ).toBeNull();
    expect(partnersContainer.textContent).not.toMatch(
      /District[- ]Level Partner/i,
    );

    const { container: contactContainer } = renderWithCart(<ContactPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Contact Us/i }),
    ).toBeInTheDocument();
    expect(contactContainer.textContent).toMatch(/Visakhapatnam - 530022/i);
    expect(contactContainer.textContent).not.toMatch(/www\.reefill\.in/i);
    expect(contactContainer.textContent).not.toMatch(/info@reefill\.in/i);
    expect(contactContainer.textContent).not.toMatch(
      /District[- ]Level Partner/i,
    );
    expect(
      screen.queryByText("District Level Partnerships"),
    ).not.toBeInTheDocument();
  });

  it("supports frontend restaurant search & filtering on /explore", () => {
    renderWithCart(<ExplorePage />);

    expect(screen.getByText(/Demonstration data notice/i)).toBeInTheDocument();
    expect(screen.getByText("Waltair Spice Kitchen")).toBeInTheDocument();

    const searchInput = screen.getByLabelText(
      /Search demo restaurants or dishes/i,
    );
    fireEvent.change(searchInput, { target: { value: "Momos" } });

    expect(screen.getByText("Kailash Wok & Momos")).toBeInTheDocument();
    expect(screen.queryByText("Waltair Spice Kitchen")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Clear search query" }));
    fireEvent.click(
      screen.getByRole("button", { name: "South Indian Tiffins" }),
    );
    expect(screen.getByText("Bayleaf Tiffin House")).toBeInTheDocument();
    expect(
      screen.queryByText("Bhimili Charcoal Table"),
    ).not.toBeInTheDocument();
  });

  it("supports adding dishes, adjusting quantities in cart, and honest checkout disclaimer", async () => {
    const pageElement = await DemoRestaurantPage({
      params: Promise.resolve({ slug: "waltair-spice-kitchen" }),
    });
    const { unmount } = renderWithCart(pageElement);

    const addButtons = screen.getAllByRole("button", { name: "Add" });
    fireEvent.click(addButtons[0]);

    expect(screen.getAllByText(/1 item/i).length).toBeGreaterThanOrEqual(1);
    unmount();

    const { unmount: unmountCart } = renderWithCart(<ExploreCartPage />);
    expect(
      screen.getByText("Handi Coastal Chicken Dum Biryani"),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", {
        name: /Increase quantity of Handi Coastal Chicken Dum Biryani/i,
      }),
    );
    expect(screen.getByText(/2 dishes saved locally/i)).toBeInTheDocument();
    unmountCart();

    renderWithCart(<ExploreCheckoutPage />);
    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Sample Customer" },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/Illustrative Delivery Address/i), {
      target: { value: "54-12-55 Maddilapalem Visakhapatnam" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Confirm Demonstration Preview/i }),
    );

    expect(
      screen.getByText(
        "This is a demonstration only. Your order has not been placed.",
      ),
    ).toBeInTheDocument();
  });

  it("validates the Restaurant Partner onboarding demo form and displays exact disclaimer on submit", () => {
    renderWithCart(<RestaurantPartnerPage />);

    fireEvent.click(
      screen.getByRole("button", { name: /Submit Onboarding Demo/i }),
    );
    expect(
      screen.getByText(/Please enter the restaurant or kitchen name/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Restaurant name/i)).toHaveFocus();

    fireEvent.change(screen.getByLabelText(/Restaurant name/i), {
      target: { value: "Vizag Sample Kitchen" },
    });
    fireEvent.change(screen.getByLabelText(/Contact person/i), {
      target: { value: "Ramesh Kumar" },
    });
    fireEvent.change(screen.getByLabelText(/Phone number/i), {
      target: { value: "9515080666" },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "kitchen@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Restaurant location/i), {
      target: { value: "Maddilapalem, Visakhapatnam" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Submit Onboarding Demo/i }),
    );

    expect(
      screen.getByText(
        "This is a frontend demonstration. Please use the verified Reefill contact details to make a real enquiry.",
      ),
    ).toBeInTheDocument();
  });

  it("renders custom 404 and Footer cleanly without removed copy or DLP routes", () => {
    const { container } = renderWithCart(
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
    expect(container.textContent).not.toMatch(/www\.reefill\.in/i);
    expect(container.textContent).not.toMatch(/info@reefill\.in/i);
    expect(container.textContent).not.toMatch(/District[- ]Level Partner/i);
    expect(
      container.querySelector('a[href="/district-level-partner"]'),
    ).toBeNull();
    expect(
      PUBLIC_PAGE_ROUTES.some((r) => r.href === "/district-level-partner"),
    ).toBe(false);
  });

  it("uses unique non-repeated /images/editorial/ assets across the core company pages and onboarding", () => {
    const pages = [
      <HomePage key="home" />,
      <AboutPage key="about" />,
      <MissionPage key="mission" />,
      <ServicesPage key="services" />,
      <PartnersPage key="partners" />,
      <RestaurantPartnerPage key="onboarding" />,
      <ContactPage key="contact" />,
    ];
    const seenSrcs = new Set<string>();

    for (const page of pages) {
      const { container } = renderWithCart(page);
      container.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src") ?? "";
        if (!src.includes("/images/editorial/")) return;
        expect(seenSrcs.has(src)).toBe(false);
        seenSrcs.add(src);
      });
    }

    expect(seenSrcs.size).toBe(15);
  });
});
