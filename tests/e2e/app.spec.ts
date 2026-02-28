import { expect, test } from '@playwright/test';

test('photo wall default load and visual baseline', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Photo Wall' })).toBeVisible();
  await expect(page.locator('[aria-label="photo-wall"]')).toBeVisible();
  await expect(page).toHaveScreenshot('photo-wall-default.png', { fullPage: true });
});

test('can open editor and show required controls', async ({ page }) => {
  await page.goto('/');
  await page.locator('.thumb').first().click();

  await expect(page.getByRole('heading', { name: 'Editor' })).toBeVisible();
  await expect(page.getByText('Shadow')).toBeVisible();
  await expect(page.getByText('White Balance Temp')).toBeVisible();
  await expect(page.getByText('Curve')).toBeVisible();
  await expect(page.getByText('Sharpening')).toBeVisible();

  await expect(page).toHaveScreenshot('editor-open.png', { fullPage: true });
});
