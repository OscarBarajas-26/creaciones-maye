import { expect, test } from '@playwright/test';

test('unauthenticated visitor is redirected to admin login', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.getByRole('heading', { name: 'Administración' })).toBeVisible();
});

test('activation requires a valid Supabase link', async ({ page }) => {
  await page.goto('/admin/activar#error=access_denied');
  await expect(page.getByRole('alert')).toContainText('enlace');
  await expect(page.getByLabel('Nueva contraseña')).toHaveCount(0);
  await expect(page).toHaveURL(/\/admin\/activar$/);
  await page.getByRole('link', { name: 'Volver al inicio de sesión' }).click();
  await page.getByRole('button', { name: /Solicitar enlace/ }).click();
  await expect(page.getByRole('alert')).toContainText('Escribe tu correo');
});
