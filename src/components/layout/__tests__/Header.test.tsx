import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Header } from "@/components/layout/Header";

let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

describe("Header & MobileNavigation", () => {
  beforeEach(() => {
    mockPathname = "/";
  });

  it("renders the Reefill Home link and all five navigation routes", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: "Reefill — Home" }),
    ).toHaveAttribute("href", "/");

    const desktopNav = screen.getByRole("navigation", {
      name: "Main navigation",
    });
    const links = desktopNav.querySelectorAll("a");
    expect(links).toHaveLength(5);

    const activeLink = screen.getByRole("link", { name: "Home" });
    expect(activeLink).toHaveAttribute("aria-current", "page");
  });

  it("marks the active interior route with aria-current=page", () => {
    mockPathname = "/services";
    render(<Header />);

    const servicesLink = screen.getByRole("link", { name: "Our Services" });
    expect(servicesLink).toHaveAttribute("aria-current", "page");

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).not.toHaveAttribute("aria-current");
  });

  it("opens mobile menu, closes on Escape with focus restored, and closes on link selection", () => {
    render(<Header />);

    const toggleButton = screen.getByRole("button", {
      name: "Open navigation menu",
    });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");

    const mobileNav = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });
    expect(mobileNav).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
    expect(toggleButton).toHaveFocus();

    fireEvent.click(toggleButton);
    const mobileAboutLink = screen
      .getByRole("navigation", { name: "Mobile navigation" })
      .querySelector('a[href="/about"]');
    expect(mobileAboutLink).not.toBeNull();
    fireEvent.click(mobileAboutLink!);
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
  });
});
