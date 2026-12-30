import { chromium, type Browser } from "playwright";
import { expect } from "playwright/test";

async function checkImagePlaceholder(
  browser: Browser,
  url: string,
  imagePath: string,
  width: number,
) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  let release!: () => void;
  const imageGate = new Promise<void>((resolve) => { release = resolve; });
  await page.route(
    (requestUrl) => requestUrl.pathname === "/_next/image" && requestUrl.searchParams.get("url") === imagePath,
    async (route) => {
      await imageGate;
      await route.continue();
    },
  );
  try {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    const image = page.locator(`main img[src*="${encodeURIComponent(imagePath)}"]`).first();
    await expect(image).toHaveCSS("background-image", /data:image/);
    await image.scrollIntoViewIfNeeded();
    expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(0);
    const size = () => image.evaluate(({ clientWidth, clientHeight }) => [clientWidth, clientHeight]);
    const before = await size();
    release();
    await expect(image).toHaveCSS("background-image", "none", { timeout: 15_000 });
    expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(await size()).toEqual(before);
  } finally {
    release();
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch({ channel: "chrome" });
  const origin = process.env.SCPH_COAST_TEST_ORIGIN ?? "http://127.0.0.1:3007";
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(origin, { waitUntil: "domcontentloaded" });

    const nav = page.getByRole("navigation", { name: "Main", exact: true });
    const material = page.locator("header [data-scrolled]");
    await expect(material).toHaveCSS("backdrop-filter", /blur\(20px\)/);
    await expect(nav.getByRole("button")).toHaveCount(0);
    await expect(nav.getByRole("listitem")).toHaveText([
      "About Us",
      "Our Work",
      "Resources",
      "Get Involved",
      "Contact Us",
    ]);
    const homeLogo = page.locator("header").getByRole("link", { name: "SCPH home" });
    await expect(homeLogo).toHaveAttribute("href", "/");

    for (const width of [1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(nav).toBeVisible();
      await expect.poll(() => nav.evaluate((menu) => {
        const bar = menu.closest("[data-scrolled]")?.getBoundingClientRect();
        const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>('[data-slot="navigation-menu-item"] > a'));
        return links.length === 5 && links.every((link) => {
          const label = Array.from(link.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
          if (!label || !bar) return false;
          const range = document.createRange();
          range.selectNodeContents(label);
          const pill = link.getBoundingClientRect();
          return range.getClientRects().length === 1 && pill.left >= bar.left && pill.right <= bar.right - 12;
        });
      })).toBe(true);
    }

    const involved = nav.getByRole("link", { name: "Get Involved", exact: true });
    await expect(involved).toHaveAttribute("href", "/network");
    await page.keyboard.press("Tab");
    await involved.focus();
    await expect(involved).toHaveCSS("outline-width", "2px");
    const eventsLink = nav.getByRole("link", { name: "All events" });
    await expect(eventsLink).toBeVisible();
    await expect(nav.getByRole("link", { name: /GTP 2026/ })).toHaveAttribute("href", "/events/gtp-2026/about");
    await expect(nav.getByRole("link", { name: /PHAM 2024/ })).toHaveAttribute("target", "_blank");
    await involved.press("ArrowDown");
    await expect(nav.getByRole("link", { name: "Networks" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(eventsLink).toHaveCount(0);
    await expect(involved).toBeFocused();
    await involved.press("ArrowDown");
    await expect(nav.getByRole("link", { name: "Networks" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(eventsLink).toHaveCount(0);
    await involved.hover();
    await expect(nav.getByRole("link", { name: "Journalist workshops" })).toBeVisible();
    await expect(page).toHaveURL(`${origin}/`);
    await page.mouse.move(0, 0);

    const waitingItems = page.locator('main [class*="waiting"]');
    const waiting = waitingItems.first();
    await expect(waiting).toHaveCSS("opacity", "0");
    // Keep an element handle so the assertion follows this item after its class changes.
    const target = await waiting.elementHandle();
    if (!target) throw new Error("Missing below-fold reveal target");
    const position = (inset: number) => target.evaluate((element, depth) => {
      scrollBy({ top: element.getBoundingClientRect().top - innerHeight + depth, behavior: "instant" });
    }, inset);
    await position(24);
    await page.evaluate(() => new Promise(requestAnimationFrame).then(() => new Promise(requestAnimationFrame)));
    expect(await target.evaluate((element) => getComputedStyle(element).opacity)).toBe("0");
    await position(104);
    await expect.poll(() => target.evaluate((element) => getComputedStyle(element).opacity)).toBe("1");
    await position(-24);
    await position(104);
    expect(await target.evaluate((element) => getComputedStyle(element).opacity)).toBe("1");

    const priorities = page.locator("[data-priority-motion]");
    const toggles = priorities.getByRole("button");
    const first = toggles.nth(0);
    const second = toggles.nth(1);
    const firstPanel = priorities.locator("[data-open]").nth(0);
    const secondPanel = priorities.locator("[data-open]").nth(1);
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(firstPanel).toHaveAttribute("inert", "");
    await expect(secondPanel).toHaveCSS("transition-duration", "0.2s");
    await second.click();
    await expect(secondPanel).toHaveAttribute("inert", "");
    await first.press("Enter");
    await expect(firstPanel).toHaveCSS("transition-duration", "0s");
    await expect(first).toHaveAttribute("aria-expanded", "true");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(priorities).toBeAttached();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await expect(waitingItems).toHaveCount(0);
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    expect(await secondPanel.evaluate((panel) => panel.getAnimations())).toHaveLength(0);
    await page.getByRole("button", { name: "Open menu" }).click();
    const drawer = page.getByRole("dialog");
    expect(await drawer.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    const mobile = page.getByRole("navigation", { name: "Mobile" });
    await mobile.getByRole("button", { name: "Expand Get Involved menu" }).click();
    await mobile.getByRole("link", { name: "Community hub" }).click();
    await expect(page).toHaveURL(/\/network\/community-hub$/);
    await expect(mobile).toHaveCount(0);
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(mobile.getByRole("link", { name: "Community hub" })).toHaveAttribute("aria-current", "page");
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
    });
    await expect(material).toHaveCSS("backdrop-filter", "none");
    await Promise.all([
      checkImagePlaceholder(browser, origin, "/images/scph/group-photo-2.png", 1440),
      checkImagePlaceholder(browser, `${origin}/network`, "/images/scph/group-photo-2.png", 390),
      checkImagePlaceholder(browser, origin, "/images/gtp/conference/river.webp", 390),
    ]);
    await page.route("https://public.tableau.com/**", (route) => route.abort());
    await page.setViewportSize({ width: 500, height: 900 });
    await page.goto(`${origin}/planetary-health`, { waitUntil: "domcontentloaded" });
    const tableauFrame = page.locator('[style*="--scph-viz-mobile-height"]');
    await expect(tableauFrame).toHaveCSS("min-height", "1027px");

    await page.setViewportSize({ width: 1440, height: 900 });
    await nav.getByRole("link", { name: "About Us", exact: true }).hover();
    await nav.getByRole("link", { name: "Who We Are" }).click();
    await expect(page).toHaveURL(/\/about-us#journey$/);
    await expect(page.locator("#journey")).toBeInViewport();
    await nav.getByRole("link", { name: "Contact Us" }).click();
    await expect(page.locator("#contact")).toBeInViewport();
    const profileTrigger = page.locator("#team button[aria-haspopup=dialog]:has(img)").first();
    await profileTrigger.click();
    const profile = page.getByRole("dialog");
    const portrait = profile.locator("img");
    await expect(profile).toBeVisible();
    await expect(portrait).toBeVisible();
    await expect(portrait).toHaveCSS("object-fit", "contain");
    const imageSource = (image: HTMLImageElement) => {
      const url = new URL(image.src);
      return url.searchParams.get("url") ?? url.pathname;
    };
    expect(await portrait.evaluate(imageSource)).toBe(await profileTrigger.locator("img").evaluate(imageSource));
    await page.setViewportSize({ width: 320, height: 640 });
    await expect(profile.getByRole("button", { name: "Close profile" })).toBeVisible();
    expect(await profile.evaluate((panel) => panel.scrollWidth)).toBeLessThanOrEqual(288);
    await page.keyboard.press("Escape");
    await expect(profileTrigger).toBeFocused();
    await page.setViewportSize({ width: 1440, height: 900 });

    const work = nav.getByRole("link", { name: "Our Work", exact: true });
    await work.hover();
    await expect(nav.getByRole("link", { name: "Knowledge & Learning", exact: true })).toHaveAttribute("href", "/research");
    await expect(nav.getByRole("link", { name: "Impact & Influence", exact: true })).toHaveAttribute("href", "/projects");
    await expect(nav.getByRole("link", { name: "Planetary Health Assessment" })).toBeVisible();
    await work.locator("svg").click();
    await expect(page).toHaveURL(/\/programmes$/);
    await expect(work).toHaveAttribute("aria-expanded", "false");
    await involved.press("Enter");
    await expect(page).toHaveURL(/\/network$/);

    await page.goto(`${origin}/about-us#foundation`);
    await expect(page).toHaveURL(`${origin}/#planetary-health`);
    await expect(page.locator("#planetary-health")).toBeInViewport();

    await page.goto(`${origin}/media`, { waitUntil: "domcontentloaded" });
    const heroHomeLink = page.getByRole("main").getByRole("link", { name: "Home", exact: true });
    await expect(heroHomeLink).toHaveCount(0);
    await expect(homeLogo).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(heroHomeLink).toBeVisible();

    const touch = await browser.newPage({ viewport: { width: 1440, height: 900 }, hasTouch: true });
    await touch.goto(origin, { waitUntil: "domcontentloaded" });
    await expect(touch.getByRole("button", { name: "Open menu" })).toBeVisible();
    await touch.close();

    console.log("Coast glass navigation, viewport reveals, accordion, accessibility preferences, and slow-image checks passed");
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
