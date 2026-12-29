import { expect, test } from '@playwright/test';

test('visitor can open public information pages', async ({ page }) => {
  await page.goto('/nosotros');
  await expect(page.getByRole('heading', { name: /hecho con calma/i })).toBeVisible();
  await page.goto('/contacto');
  await expect(page.getByRole('heading', { name: /tu idea empieza/i })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://creacionesmaye.baramado.com.co/contacto');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://creacionesmaye.baramado.com.co/contacto');
});

test('unknown public route shows a useful not found page', async ({ page }) => {
  await page.goto('/ruta-que-no-existe');
  await expect(page.getByRole('heading', { name: /no encontramos esta página/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /volver al inicio/i })).toBeVisible();
});
