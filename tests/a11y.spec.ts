import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/noivas', '/corporate', '/bares', '/universitarios', '/distribuidores', '/privacidade'];

for (const route of routes) {
  test(`axe-core WCAG 2.1 AA — ${route}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-1440', 'roda uma vez, no viewport desktop');
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
