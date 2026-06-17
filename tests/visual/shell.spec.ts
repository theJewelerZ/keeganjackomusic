import { expect, test } from "@playwright/test";

async function expectNoHorizontalOverflow(page: import("@playwright/test").Page) {
  const hasOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });

  expect(hasOverflow).toBe(false);
}

test.describe("site shell visual QA", () => {
  test("desktop shell exposes brand, primary navigation, CTAs, and footer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");

    await expect(
      page.getByRole("link", { name: "Keegan Jacko Music home" }),
    ).toBeVisible();
    const primaryNav = page.getByRole("navigation", {
      name: "Primary navigation",
    });
    await expect(primaryNav).toBeVisible();
    await expect(primaryNav.getByRole("link", { name: "About" })).toBeVisible();
    await expect(primaryNav.getByRole("link", { name: "Music" })).toBeVisible();
    await expect(primaryNav.getByRole("link", { name: "Tour" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Join Road Crew" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Book Keegan" }).first()).toBeVisible();

    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    await expect(page.getByRole("contentinfo")).toContainText(
      "Road-tested country with a rock edge.",
    );
    await expect(page.getByRole("contentinfo")).toContainText(
      "Facebook: NEEDS ARTIST CONFIRMATION",
    );

    await expectNoHorizontalOverflow(page);
  });

  test("mobile shell uses accessible menu and keeps shell content in viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: "Menu" });
    await expect(
      page.getByRole("link", { name: "Keegan Jacko Music home" }),
    ).toBeVisible();
    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeVisible();
    const mobileNav = page.getByRole("navigation", {
      name: "Mobile navigation",
    });
    await expect(
      mobileNav.getByRole("link", { name: "Road Crew", exact: true }),
    ).toBeVisible();
    await expect(
      mobileNav.getByRole("link", { name: "Join Road Crew" }),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeHidden();

    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    await expect(page.getByRole("contentinfo")).toContainText(
      "Apple Music: NEEDS ARTIST CONFIRMATION",
    );

    await expectNoHorizontalOverflow(page);
  });
});
