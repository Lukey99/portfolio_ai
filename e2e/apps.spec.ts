import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { apps } from '../src/content/apps';

const PHONE = { width: 320, height: 640 };

const stepTrigger = (page: Page) => page.getByRole('button', { name: /Choisir une étape/ });
const appTrigger = (page: Page) => page.getByRole('button', { name: /Choisir une application/ });
const menu = (page: Page) => page.getByRole('navigation', { name: 'Applications' });

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState('networkidle');
}

// Polls until fade-ins and theme transitions are over: a real violation
// persists, and fails once the timeout is reached.
async function expectNoViolation(page: Page, message: string) {
  await expect
    .poll(
      async () =>
        (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()).violations
          .filter(v => ['critical', 'serious'].includes(v.impact ?? ''))
          .map(v => `${v.id} → ${v.nodes[0]?.target.join(' ')}`),
      { message, timeout: 10_000 }
    )
    .toEqual([]);
}

test.describe('Applications — ordinateur', () => {
  test('le header mène à la page, ouverte sur Carnet de séance', async ({ page }) => {
    await open(page, '/');
    await page.locator('header').getByRole('link', { name: 'Applications' }).click();
    await page.waitForURL('**/apps/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Carnet de séance');
  });

  test("l'accueil montre trois applis, avant le parcours, et renvoie vers la page", async ({
    page,
  }) => {
    await open(page, '/');
    const section = page.locator('#apps');
    await expect(section.getByRole('heading', { level: 3 })).toHaveText([
      'Carnet de séance',
      'Học tiếng Việt',
      'Invoicera',
    ]);
    await expect(page.locator('#projects')).not.toContainText('Fenrir');
    // The section comes before the experiences
    const appsTop = await section.evaluate(el => el.getBoundingClientRect().top);
    const expTop = await page.locator('#experience').evaluate(el => el.getBoundingClientRect().top);
    expect(appsTop).toBeLessThan(expTop);
    await section.getByRole('link', { name: 'Học tiếng Việt' }).click();
    await page.waitForURL('**/apps/hoc-tieng-viet/');
    await open(page, '/');
    await section.getByRole('link', { name: /Voir les \d+ applications/ }).click();
    await page.waitForURL('**/apps/');
  });

  test("changer d'appli au clavier garde le focus et revient à l'Aperçu", async ({ page }) => {
    await open(page, '/apps/fenrir/');
    await page.getByRole('button', { name: 'Étape suivante' }).click();
    await expect(stepTrigger(page)).toContainText('Problème · 2/5');
    const link = menu(page).getByRole('link', { name: /Invoicera/ });
    await link.focus();
    await page.keyboard.press('Enter');
    await page.waitForURL('**/apps/invoicera/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Invoicera');
    await expect(stepTrigger(page)).toContainText('Aperçu · 1/5');
    await expect(link).toBeFocused();
    await expect(link).toHaveAttribute('aria-current', 'page');
  });

  test("la liste des étapes s'utilise au clavier", async ({ page }) => {
    await open(page, '/apps/fenrir/');
    await stepTrigger(page).focus();
    await page.keyboard.press('Enter');
    const tech = page.getByRole('button', { name: 'Tech', exact: true });
    await expect(tech).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(tech).toBeHidden();
    await expect(stepTrigger(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await tech.focus();
    await page.keyboard.press('Enter');
    await expect(stepTrigger(page)).toContainText('Tech · 4/5');
    await expect(stepTrigger(page)).toBeFocused();
  });

  test("le visuel s'agrandit, Échap le ferme et rend le focus", async ({ page }) => {
    await open(page, '/apps/fenrir/');
    const enlarge = page.getByRole('button', { name: 'Agrandir le visuel' });
    await enlarge.click();
    await expect(page.getByRole('dialog', { name: 'Visuel agrandi' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(enlarge).toBeFocused();
  });

  test('le contenu passe en anglais', async ({ page }) => {
    await open(page, '/apps/fenrir/');
    await page.getByRole('button', { name: 'Switch to English' }).click();
    await expect(page.getByText('On hold')).toBeVisible();
    await expect(page.getByRole('link', { name: 'View the demo' })).toBeVisible();
  });
});

test.describe('Applications — chaque fiche', () => {
  for (const { slug } of apps) {
    test(`${slug} — visuels chargés, axe en sombre et en clair`, async ({ page }) => {
      test.setTimeout(90_000);
      await open(page, `/apps/${slug}/`);
      for (let step = 1; step <= 5; step++) {
        await expect(stepTrigger(page)).toContainText(`${step}/5`);
        await expect(page.getByText('Visuel à venir')).toHaveCount(0);
        const image = page.locator('.app-media img');
        if (await image.count()) {
          await expect
            .poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth))
            .toBeGreaterThan(0);
        }
        await expectNoViolation(page, `${slug} ${step}/5 sombre`);
        await page.evaluate(() => document.documentElement.classList.add('light'));
        await expectNoViolation(page, `${slug} ${step}/5 clair`);
        await page.evaluate(() => document.documentElement.classList.remove('light'));
        if (step < 5) await page.getByRole('button', { name: 'Étape suivante' }).click();
      }
    });
  }
});

test.describe('Applications — 320 px', () => {
  test.use({ viewport: PHONE });

  test('le sélecteur change d’appli, sans débordement horizontal', async ({ page }) => {
    await open(page, '/apps/');
    await expect(appTrigger(page)).toContainText(`Artefact Claude · 1/${apps.length}`);
    await appTrigger(page).click();
    await expect(menu(page).getByRole('list', { name: 'Apps web' })).toBeVisible();
    await expectNoViolation(page, 'sélecteur ouvert');
    await menu(page).getByRole('link', { name: /Fenrir/ }).click();
    await page.waitForURL('**/apps/fenrir/');
    await expect(appTrigger(page)).toContainText(/App web · \d+\/\d+/);
    await expect(appTrigger(page)).toBeFocused();
    for (let step = 1; step <= 5; step++) {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `étape ${step}`).toBe(0);
      if (step < 5) await page.getByRole('button', { name: 'Étape suivante' }).click();
    }
  });
});
