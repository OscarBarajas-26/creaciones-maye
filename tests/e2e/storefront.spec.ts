import { expect, test } from '@playwright/test';

test('visitor can browse the catalog and add a product to a quote', async ({ page }) => {
  await page.goto('/catalogo');
  await expect(page.getByRole('heading', { name: /rincón para encontrar/i })).toBeVisible();
  await expect(page.getByText('Conejito de lavanda')).toBeVisible();
  await page.locator('a[href="/producto/conejito-de-lavanda"]').click();
  await page.getByRole('button', { name: /agregar a mi cotización/i }).click();
  await page.getByRole('link', { name: /mi cotización/i }).click();
  await expect(page.getByText('Conejito de lavanda')).toBeVisible();
});
