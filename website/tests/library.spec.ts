import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import catalog from '../src/catalog.json' with { type: 'json' };

const { categories, skills, starters } = catalog;

for (const language of ['fa', 'en']) {
  const path = language === 'fa' ? './' : './en/';

  test(language + ' restores search and keyboard focus after browser Back', async ({ page }) => {
    await page.goto(path);
    await page.locator('#query').fill('نيم فاصله');
    const card = page.locator('.card-link').filter({ hasText: 'persian-writing' }).first();
    await card.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#skill-name')).toBeFocused();
    await expect(page).toHaveURL(/skill=/);
    await page.goBack();
    await expect(page.locator('#query')).toHaveValue('نيم فاصله');
    await expect(card).toBeFocused();
    await expect(page).not.toHaveURL(/skill=/);
  });

  test(
    language + ' catalog matches every category and has no accessibility violations',
    async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('dir', language === 'fa' ? 'rtl' : 'ltr');
      const rows = page.locator('.row');
      await expect(rows).toHaveCount(skills.length);
      await expect(page.locator('.starter-chip')).toHaveCount(starters.length);

      // Axe audit in light mode
      const lightAudit = await new AxeBuilder({ page }).analyze();
      expect(
        lightAudit.violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary]),
      ).toEqual([]);

      // Axe audit in dark mode
      await page.locator('#theme-toggle').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      const darkAudit = await new AxeBuilder({ page }).analyze();
      expect(
        darkAudit.violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary]),
      ).toEqual([]);
      await page.locator('#theme-toggle').click();

      // Default view hides duplicate #caption; selecting a category reveals its hint
      await expect(page.locator('#caption')).toBeHidden();

      // Desktop sidebar group filtering keeps all 11 category links visible and toggles cleanly
      const langGroupBtn = page.locator('.sidebar-slot .group-tab[data-group="lang"]');
      const langGroupCount = skills.filter((s) =>
        [
          'writing-and-editing',
          'poetry-literature-and-reference',
          'translation-dari-and-tajik',
        ].includes(s.category),
      ).length;
      await langGroupBtn.click();
      await expect(langGroupBtn).toHaveAttribute('aria-pressed', 'true');
      await expect(rows).toHaveCount(langGroupCount);
      await expect(page.locator('nav [data-filter]:visible')).toHaveCount(categories.length + 1);
      await langGroupBtn.click();
      await expect(langGroupBtn).toHaveAttribute('aria-pressed', 'false');
      await expect(rows).toHaveCount(skills.length);

      for (const cat of categories) {
        await page.locator(`nav [data-filter="${cat.key}"]`).click();
        await expect(page.locator('#caption')).toBeVisible();
        await expect(rows).toHaveCount(cat.count);
        expect(await rows.evaluateAll((items) => items.map((a) => a.dataset.id))).toEqual(
          skills.filter((s) => s.category === cat.key).map((s) => s.id),
        );
      }

      await page.goBack();
      await expect(rows).toHaveCount(categories.at(-2)!.count);
    },
  );

  test(
    language + ' mobile and tablet navigation, keyboard and scroll restoration',
    async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 812 });
      await page.goto(path);
      await page.locator('#filters').click();
      await expect(page.locator('dialog[data-mode="nav"]')).toBeVisible();
      await page.locator('dialog[data-mode="nav"] .group-tab[data-group="docs"]').click();
      await expect(page.locator('dialog[data-mode="nav"]')).toBeHidden();
      await expect(page.locator('#active-filters .active-chip')).toHaveCount(1);
      await page.locator('.clear-all-btn').click();

      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(path);

      await page.locator('#filters').click();
      await page.locator('nav [data-filter="writing-and-editing"]').click();
      const lastCardLink = page.locator('.row').last().locator('.card-link');
      await lastCardLink.scrollIntoViewIfNeeded();
      const before = await page.evaluate(() => window.scrollY);
      expect(before).toBeGreaterThan(0);

      await lastCardLink.click();
      await expect(page.locator('dialog #details')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('dialog')).toBeHidden();
      await expect(lastCardLink).toBeFocused();
      expect(await page.evaluate(() => window.scrollY)).toEqual(before);

      await page.locator('.clear-all-btn').click();
      await page.locator('.starter-chip').first().click();
      for (const width of [375, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 812 });
        await expect(page.locator('dialog #details')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      }
      await page.locator('#close').click();
      await expect(page.locator('dialog')).toBeHidden();
    },
  );
}

test('search, distinct identities, switches, deep links and reset', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('/');
  const input = page.locator('#query');
  await expect(input).toBeFocused();

  await input.fill('نيم فاصله');
  await expect(page.locator('.row .name').filter({ hasText: /^persian-writing$/ })).toBeVisible();

  await input.fill('QuErA');
  const rows = page.locator('.row');
  await expect(rows).toHaveCount(2);

  await rows.first().locator('.card-link').click();
  const url = page.url();
  const first = await page.locator('#source').getAttribute('href');
  await page.locator('#close').click();

  await rows.last().locator('.card-link').click();
  expect(page.url()).not.toEqual(url);
  await expect(page.locator('#source')).not.toHaveAttribute('href', first!);

  await page.locator('#close').click();
  await page.locator('#language').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(input).toHaveValue('QuErA');

  // Reopen last skill and reload
  await rows.last().locator('.card-link').click();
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

test('theme, view switcher, publisher and capability filters, quick CLI copy', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  await page.goto('./en/');

  // Theme toggle persists across reload
  await page.locator('#theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('#theme-toggle').click();

  // Grid / List view switcher & zero border flash in dark mode
  await page.locator('#theme-toggle').click();
  await page.locator('#view-list').click();
  await expect(page.locator('#rows')).toHaveAttribute('data-view', 'list');
  await expect(page.locator('.view-toggle')).toHaveAttribute('data-active', 'list');
  const listBorderColor = await page
    .locator('#rows[data-view="list"] .row')
    .first()
    .evaluate((el) => getComputedStyle(el).borderBottomColor);
  expect(listBorderColor).toBe('rgb(42, 46, 53)');
  await page.locator('#view-grid').click();
  await expect(page.locator('#rows')).toHaveAttribute('data-view', 'grid');
  await expect(page.locator('.view-toggle')).toHaveAttribute('data-active', 'grid');
  await page.locator('#theme-toggle').click();

  // CLI filter + quick copy
  await page.locator('#filter-cli').click();
  const cliSkills = skills.filter((s) => s.install);
  await expect(page.locator('.row')).toHaveCount(cliSkills.length);
  await page.locator('.row[data-id$="/rtl-design"] .quick-copy').click();
  await expect(page.locator('dialog')).toBeHidden();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'npx skills add Baghlani/rtl-design --skill rtl-design',
  );
  await page.locator('#filter-cli').click();
  await expect(page.locator('.row')).toHaveCount(skills.length);

  // MCP filter keeps hero and starters visible with zero height shift
  const heroBoxBefore = await page.locator('#hero').boundingBox();
  await page.locator('#filter-mcp').click();
  const mcpSkills = skills.filter((s) => /mcp/i.test(`${s.en} ${s.repository} ${s.name}`));
  await expect(page.locator('.row')).toHaveCount(mcpSkills.length);
  await expect(page.locator('#hero')).toBeVisible();
  await expect(page.locator('#starters-section')).toBeVisible();
  const heroBoxAfter = await page.locator('#hero').boundingBox();
  expect(Math.abs(heroBoxAfter!.height - heroBoxBefore!.height)).toBeLessThan(1);
  await page.locator('#filter-mcp').click();

  // Publisher click filter
  const firstOwnerBtn = page.locator('.row[data-id^="sepehr071/"] .owner-btn').first();
  await firstOwnerBtn.click();
  const ownerSkills = skills.filter((s) => s.owner === 'sepehr071');
  await expect(page.locator('.row')).toHaveCount(ownerSkills.length);
  await expect(page.locator('#active-filters .active-chip')).toHaveCount(1);
  await page.locator('.clear-all-btn').click();
  await expect(page.locator('.row')).toHaveCount(skills.length);
});

test('starter, command, report, related skill, guide and source action', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  await page.goto('./en/');
  await expect(page.locator('.starter-chip .starter-slug').first()).toBeVisible();
  await page.locator('.starter-chip[data-id$="/rtl-design"]').click();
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

  // Inline how-to guide inside drawer
  await page.locator('.how-drawer summary').click();
  await expect(page.locator('.how-steps')).toBeVisible();

  const related = page.locator('#related a');
  await expect(related).toHaveCount(3);
  const name = await related.first().textContent();
  await related.first().click();
  await expect(page.locator('#skill-name')).toHaveText(name!);
  await page.goBack();
  await expect(page.locator('dialog')).toBeHidden();
});
