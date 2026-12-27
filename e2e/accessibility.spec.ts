import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import type { Result } from 'axe-core';

// A violation of either impact fails the build: "serious" covers contrast,
// scrollable regions without keyboard access, missing landmarks, etc.
const BLOCKING = ['critical', 'serious'];

function blocking(violations: Result[]) {
  return violations
    .filter(v => BLOCKING.includes(v.impact ?? ''))
    .map(v => `${v.impact} ${v.id} (${v.nodes.length}) → ${v.nodes[0]?.target.join(' ')}`);
}

// Waits for time-based animations and transitions (fade-ins, theme colour
// transitions) to finish, so axe never measures colours halfway through.
// Ignored: infinite loops (decorative orbs) and scroll-driven animations
// (hero parallax), which stay "running" for as long as the page is open.
async function settle(page: import('@playwright/test').Page) {
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        a =>
          a.playState !== 'running' ||
          a.effect?.getTiming().iterations === Infinity ||
          a.timeline !== document.timeline
      )
  );
}

// Helper : active le light mode via la classe CSS, puis restaure
async function withLightMode(page: import('@playwright/test').Page, fn: () => Promise<void>) {
  await page.evaluate(() => document.documentElement.classList.add('light'));
  await settle(page);
  await fn();
  await page.evaluate(() => document.documentElement.classList.remove('light'));
}

test.describe('Accessibilité E2E — Dark mode', () => {
  test('page accueil — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await settle(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .exclude('[aria-hidden="true"]')
      .analyze();

    expect(blocking(results.violations)).toEqual([]);
  });

  test('page tech — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/tech');
    await page.waitForLoadState('networkidle');
    await settle(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .exclude('[aria-hidden="true"]')
      .analyze();

    expect(blocking(results.violations)).toEqual([]);
  });

  test('page coulisses — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/tech/coulisses');
    await page.waitForLoadState('networkidle');
    await settle(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .exclude('[aria-hidden="true"]')
      .analyze();

    expect(blocking(results.violations)).toEqual([]);
  });

  test('page contact — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/contact');
    await page.waitForLoadState('networkidle');
    await settle(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .exclude('[aria-hidden="true"]')
      .analyze();

    expect(blocking(results.violations)).toEqual([]);
  });


  test('tous les liens ont un texte accessible', async ({ page }) => {
    await page.goto('/');
    const links = page.getByRole('link');
    const count = await links.count();
    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      const text = await link.textContent();
      const ariaLabel = await link.getAttribute('aria-label');
      expect(text?.trim() || ariaLabel?.trim()).toBeTruthy();
    }
  });

  test('les images ont des alt text', async ({ page }) => {
    await page.goto('/');
    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt).not.toBeNull();
    }
  });
});

test.describe('Accessibilité E2E — Light mode', () => {
  test('page accueil light — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await withLightMode(page, async () => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .exclude('[aria-hidden="true"]')
        .analyze();
      expect(blocking(results.violations)).toEqual([]);
    });
  });

  test('page tech light — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/tech');
    await page.waitForLoadState('networkidle');
    await withLightMode(page, async () => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .exclude('[aria-hidden="true"]')
        .analyze();
      expect(blocking(results.violations)).toEqual([]);
    });
  });

  test('page coulisses light — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/tech/coulisses');
    await page.waitForLoadState('networkidle');
    await withLightMode(page, async () => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .exclude('[aria-hidden="true"]')
        .analyze();
      expect(blocking(results.violations)).toEqual([]);
    });
  });

  test('page contact light — aucune violation critique ou sérieuse', async ({ page }) => {
    await page.goto('/contact');
    await page.waitForLoadState('networkidle');
    await withLightMode(page, async () => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .exclude('[aria-hidden="true"]')
        .analyze();
      expect(blocking(results.violations)).toEqual([]);
    });
  });

  test('contraste suffisant en light mode — page accueil', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await withLightMode(page, async () => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2aa'])
        .withRules(['color-contrast'])
        .exclude('.section-watermark')
        .analyze();
      expect(results.violations).toHaveLength(0);
    });
  });

  for (const path of ['/tech', '/tech/coulisses']) {
    test(`contraste suffisant en light mode — ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      await withLightMode(page, async () => {
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2aa'])
          .withRules(['color-contrast'])
          .exclude('.section-watermark')
          .analyze();
        expect(results.violations).toHaveLength(0);
      });
    });
  }
});

test.describe('Accessibilité E2E — Dashboard qualité', () => {
  for (const theme of ['dark', 'light'] as const) {
    test(`chaque onglet du dashboard — ${theme} — aucune violation critique ou sérieuse`, async ({
      page,
    }) => {
      await page.goto('/tech/coulisses');
      await page.waitForLoadState('networkidle');
      if (theme === 'light') {
        await page.evaluate(() => document.documentElement.classList.add('light'));
      }
      const tabs = page.getByRole('tab');
      await expect(tabs).toHaveCount(4);
      for (const tab of await tabs.all()) {
        await tab.click();
        await expect(tab).toHaveAttribute('aria-selected', 'true');
        // Views fade in: re-run axe until the animation settles. A real
        // violation persists and fails once the timeout is reached.
        await expect
          .poll(
            async () =>
              blocking(
                (
                  await new AxeBuilder({ page })
                    .include('#tests-dashboard')
                    .withTags(['wcag2a', 'wcag2aa'])
                    .analyze()
                ).violations
              ),
            { message: await tab.innerText(), timeout: 10_000 }
          )
          .toEqual([]);
      }
    });
  }

  test('les onglets se pilotent au clavier', async ({ page }) => {
    await page.goto('/tech/coulisses');
    await page.waitForLoadState('networkidle');
    await page.getByRole('tab', { selected: true }).focus();
    await page.keyboard.press('ArrowRight');
    const second = page.getByRole('tab').nth(1);
    await expect(second).toHaveAttribute('aria-selected', 'true');
    await expect(second).toBeFocused();
    await page.keyboard.press('End');
    await expect(page.getByRole('tab').last()).toBeFocused();
  });
});

test.describe('Responsive E2E — 320 px', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const path of ['/', '/tech', '/tech/coulisses', '/contact']) {
    test(`${path} — pas de débordement horizontal`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBe(0);
    });
  }
});
