import { expect, test } from '@playwright/test';

test('ICSE Class X English routes remain usable at 390px and 360px', async ({ page }, testInfo) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  const viewports = [
    { width: 390, height: 844 },
    { width: 360, height: 800 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);

    await page.goto('/learn/icse/class-10');
    await expect(page.locator('main h1')).toBeVisible();

    const subjectGrid = page.locator('main section.grid').first();
    await expect(subjectGrid).toBeVisible();

    const gridLayout = await subjectGrid.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        columns: style.gridTemplateColumns.split(' ').length,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      };
    });
    expect(gridLayout.columns).toBe(1);
    expect(gridLayout.scrollWidth).toBeLessThanOrEqual(gridLayout.clientWidth);

    const englishCard = page.locator('article[aria-label="English: coming soon"]');
    await expect(englishCard).toBeVisible();
    await expect(englishCard).toContainText('No published chapters yet.');
    await expect(englishCard.locator('a')).toHaveCount(0);

    const cardBounds = await englishCard.boundingBox();
    expect(cardBounds).not.toBeNull();
    expect(cardBounds.x).toBeGreaterThanOrEqual(0);
    expect(cardBounds.x + cardBounds.width).toBeLessThanOrEqual(viewport.width + 1);

    await page.screenshot({
      path: testInfo.outputPath(`class-x-subjects-${viewport.width}px.png`),
      fullPage: true,
    });

    await page.goto('/learn/icse/class-10/english');
    await expect(page.getByRole('heading', { name: 'English', exact: true })).toBeVisible();
    await expect(
      page.getByText('Content for this registered subject has not been published yet.', { exact: true }),
    ).toBeVisible();
    await expect(page.locator('main section a')).toHaveCount(0);

    const subjectsLink = page.getByRole('link', { name: '← Subjects' });
    await expect(subjectsLink).toHaveAttribute('href', '/learn/icse/class-10');
    await subjectsLink.click();
    await expect(page.locator('main h1')).toBeVisible();

    const subjectPageWidth = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(subjectPageWidth).toBeLessThanOrEqual(0);

    await page.goto('/learn/icse/class-10/english');
    await page.screenshot({
      path: testInfo.outputPath(`class-x-english-placeholder-${viewport.width}px.png`),
      fullPage: true,
    });
  }

  expect(pageErrors).toEqual([]);
});
