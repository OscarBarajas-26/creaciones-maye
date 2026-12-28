import { expect, test } from '@playwright/test';

test('unauthenticated visitor is redirected to admin login', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.getByRole('heading', { name: 'Administración' })).toBeVisible();
});
