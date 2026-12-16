import { expect, test } from '@playwright/test';

test('ICSE Class X English lessons, practice and navigation work on mobile and desktop', async ({ page }, testInfo) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  // The flat English sequence begins with seven Language modules; Julius Caesar is chapter 8 and With the Photographer is chapter 9.
  const viewports = [
    { width: 390, height: 844 },
    { width: 360, height: 800 },
    { width: 1366, height: 900 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto('/learn/icse/class-10');
    await expect(page.locator('main h1')).toHaveText('Class X');

    const subjectGrid = page.locator('main section.grid').first();
    await expect(subjectGrid).toBeVisible();
    const classGridLayout = await subjectGrid.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        columns: style.gridTemplateColumns.split(' ').length,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      };
    });
    expect(classGridLayout.columns).toBe(viewport.width < 768 ? 1 : 3);
    expect(classGridLayout.scrollWidth).toBeLessThanOrEqual(classGridLayout.clientWidth);

    const englishCard = page.locator('a[href="/learn/icse/class-10/english"]');
    await expect(englishCard).toBeVisible();
    await expect(englishCard).toContainText('English');
    await expect(englishCard).toContainText('18 published chapters');
    await englishCard.click();

    await expect(page.getByRole('heading', { name: 'English', exact: true })).toBeVisible();
    await expect(page.getByText(/18 published chapters · 231 practice questions/)).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Drama', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Prose', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Poetry', exact: true })).toBeVisible();
    await expect(page.locator('a[href^="/learn/icse/class-10/english/"]')).toHaveCount(18);

    const englishWidth = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(englishWidth).toBeLessThanOrEqual(0);
    await page.screenshot({
      path: testInfo.outputPath(`class-x-english-chapters-${viewport.width}px.png`),
      fullPage: true,
    });

    await page.goto('/learn/icse/class-10/english/julius-caesar-acts-3-5');
    await expect(page.getByRole('heading', { name: 'Julius Caesar (Acts III, IV and V)', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Learning outcomes' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Practice' })).toBeVisible();
    await expect(page.getByText("What is Brutus's main public justification for Caesar's assassination?", { exact: true })).toBeVisible();

    await page.getByRole('radio', { name: /The defence of Roman liberty/ }).check();
    await page.getByRole('button', { name: 'Check answer' }).first().click();
    await expect(page.getByRole('status').first()).toHaveText('Correct.');
    await expect(page.getByText('The defence of Roman liberty', { exact: true }).last()).toBeVisible();

    const secondQuestion = page.locator('article').filter({
      hasText: 'How does Antony turn the crowd after Brutus has spoken?',
    }).last();
    await secondQuestion.getByText('Show answer', { exact: true }).click();
    await expect(secondQuestion).toContainText('Antony begins by appearing respectful and restrained');

    const pager = page.locator('nav[aria-label="Chapter navigation"]');
    await expect(pager).toContainText('Chapter 8 of 18');
    const nextChapter = pager.getByRole('link', { name: /Next/ });
    await expect(nextChapter).toBeVisible();
    await nextChapter.click();
    await expect(page.getByRole('heading', { name: 'With the Photographer', exact: true })).toBeVisible();
    await expect(pager).toContainText('Chapter 9 of 18');

    const previousChapter = pager.getByRole('link', { name: /Previous/ });
    await expect(previousChapter).toBeVisible();
    await expect(previousChapter).toContainText('Julius Caesar');
    await previousChapter.click();
    await expect(page.getByRole('heading', { name: 'Julius Caesar (Acts III, IV and V)', exact: true })).toBeVisible();
    await expect(pager).toContainText('Chapter 8 of 18');

    const forwardAgain = pager.getByRole('link', { name: /Next/ });
    await expect(forwardAgain).toBeVisible();
    await forwardAgain.click();
    await expect(page.getByRole('heading', { name: 'With the Photographer', exact: true })).toBeVisible();
    await expect(pager).toContainText('Chapter 9 of 18');

    const chapterWidth = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(chapterWidth).toBeLessThanOrEqual(0);
    await page.screenshot({
      path: testInfo.outputPath(`class-x-lesson-${viewport.width}px.png`),
      fullPage: true,
    });

    const subjectBack = page.getByRole('link', { name: /All .* chapters/ });
    await expect(subjectBack).toBeVisible();
    await subjectBack.click();
    await expect(page.getByRole('heading', { name: 'English', exact: true })).toBeVisible();
    await expect(page.locator('a[href^="/learn/icse/class-10/english/"]')).toHaveCount(18);
    const returnedSubjectWidth = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(returnedSubjectWidth).toBeLessThanOrEqual(0);
  }

  expect(pageErrors).toEqual([]);
});
