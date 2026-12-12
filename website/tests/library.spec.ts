import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import catalog from '../src/catalog.json' with { type: 'json' };
const { categories, skills, starters } = catalog;

for (const language of ['fa', 'en']) {
  const path = language === 'fa' ? './' : './en/';
  test(
    language + ' catalog matches every category and has no accessibility violations',
    async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('dir', language === 'fa' ? 'rtl' : 'ltr');
      const rows = page.locator('.row');
      await expect(rows).toHaveCount(skills.length);
      await expect(page.locator('.starters a')).toHaveCount(starters.length);
      const audit = await new AxeBuilder({ page }).analyze();
      expect(audit.violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary])).toEqual(
        [],
      );
      for (const cat of categories) {
        await page.locator(`nav [data-filter="${cat.key}"]`).click();
        await expect(rows).toHaveCount(cat.count);
        expect(await rows.evaluateAll((items) => items.map((a) => a.dataset.id))).toEqual(
          skills.filter((s) => s.category === cat.key).map((s) => s.id),
        );
      }
      await page.goBack();
      await expect(rows).toHaveCount(categories.at(-2)!.count);
    },
  );

  test(language + ' mobile and tablet navigation, keyboard and scroll restoration', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    await page.locator('#filters').click();
    await page.locator('nav [data-filter="writing-and-editing"]').click();
    await page.locator('.row').last().click();
    const before = await page.locator('#results').evaluate((el) => el.scrollTop);
    expect(before).toBeGreaterThan(0);
    await expect(page.locator('dialog #details')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog')).toBeHidden();
    await expect(page.locator('.row').last()).toBeFocused();
    expect(await page.locator('#results').evaluate((el) => el.scrollTop)).toEqual(before);
    await page.locator('#start').click();
    await page.locator('.starters a').first().click();
    for (const width of [375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 812 });
      await expect(page.locator(width < 1200 ? 'dialog #details' : '.layout #details')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.locator('#close').click();
    await expect(page.locator('#details')).toBeHidden();
  });
}

test('search, distinct identities, switches, deep links and reset', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('/');
  const input = page.locator('#query');
  await expect(input).toBeFocused();
  await input.fill('نيم فاصله');
  await expect(page.locator('.row .name').filter({ hasText: 'persian-writing' })).toBeVisible();
  await input.fill('QuErA');
  const rows = page.locator('.row');
  await expect(rows).toHaveCount(2);
  await rows.first().click();
  const url = page.url();
  const first = await page.locator('#source').getAttribute('href');
  await rows.last().click();
  expect(page.url()).not.toEqual(url);
  await expect(page.locator('#source')).not.toHaveAttribute('href', first!);
  await page.locator('#language').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(input).toHaveValue('QuErA');
  await page.reload();
  await expect(page.locator('#skill-name')).toHaveText('quera');
  await expect(page.locator('#install')).toBeHidden();
  await page.locator('#close').click();
  await input.fill('no-such-result-123');
  await page.locator('#reset').click();
  await expect(rows).toHaveCount(skills.length);
  await page.locator('#sort').click();
  await expect(rows.first().locator('.name')).toHaveText(skills.at(-1)!.name);
});

test('starter, command, report, related skill and source action', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  await page.goto('./en/');
  await page.locator('.starters [data-id$="/rtl-design"]').click();
  await expect(page.locator('#source')).toHaveAttribute(
    'href',
    /Baghlani\/rtl-design\/blob\/main\/skills\/rtl-design\/SKILL.md$/,
  );
  await page.locator('#copy-command').click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'npx skills add Baghlani/rtl-design --skill rtl-design',
  );
  await page.locator('#copy-link').click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
  await expect(page.locator('#report')).toHaveAttribute('href', /entry=.*SKILL.md/);
  const related = page.locator('#related a');
  await expect(related).toHaveCount(3);
  const name = await related.first().textContent();
  await related.first().click();
  await expect(page.locator('#skill-name')).toHaveText(name!);
  await page.goBack();
  await expect(page.locator('#welcome')).toBeVisible();
});
