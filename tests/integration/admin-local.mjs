import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { chromium, expect } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';

// This test provisions a disposable identity only on the local Supabase stack.
const local = JSON.parse(execFileSync('npx', ['supabase', 'status', '-o', 'json'], {
  encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
}));
assert.equal(local.API_URL, 'http://127.0.0.1:54321');
process.env.SUPABASE_URL = local.API_URL;
process.env.SUPABASE_PUBLISHABLE_KEY = local.PUBLISHABLE_KEY;
const { reqHandler } = await import('../../dist/creaciones-maye/server/server.mjs');
const server = createServer(reqHandler);
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const baseURL = 'http://127.0.0.1:' + server.address().port;
const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };
const admin = createClient(local.API_URL, local.SECRET_KEY, { auth });
const visitor = createClient(local.API_URL, local.PUBLISHABLE_KEY, { auth });
const email = 'maye-' + randomUUID() + '@example.test';
const password = randomUUID() + 'G7!';
let browser;
let id;
let categoryId;
let productId;
let stage = 'preparación';
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(8000);
  const failures = [];
  page.on('pageerror', (err) => failures.push(err.name));
  await page.route('**/*', (route) => {
    const origin = new URL(route.request().url()).origin;
    return [baseURL, local.API_URL].includes(origin) ? route.continue() : route.abort();
  });
  await page.goto('/admin/activar');
  await expect(page.getByRole('alert')).toContainText('enlace');
  await expect(page.getByLabel('Nueva contraseña')).toHaveCount(0);
  // An invitation opens a new document, not a fragment navigation on the invalid link screen.
  await page.goto('about:blank');

  stage = 'invitación y perfil';
  const invite = await admin.auth.admin.generateLink({ type: 'invite', email });
  assert.ok(!invite.error);
  id = invite.data.user.id;
  const role = await admin.from('profiles').insert({ id, role: 'owner' });
  assert.ok(!role.error);
  const result = await visitor.auth.verifyOtp({
    type: 'invite',
    token_hash: invite.data.properties.hashed_token,
  });
  assert.ok(result.data.session);
  const { access_token, refresh_token } = result.data.session;

  stage = 'entrada desde la invitación';
  const fragment = new URLSearchParams({ access_token, refresh_token, type: 'invite' });
  await page.goto('/admin/activar#' + fragment);
  await page.locator('input, [role="alert"]').first().waitFor();
  if (await page.getByRole('alert').isVisible()) {
    console.error('Activación local:', await page.getByRole('alert').textContent());
  }
  await expect(page.getByLabel('Nueva contraseña')).toBeVisible();
  assert.equal(new URL(page.url()).hash.length, 0);
  await page.getByLabel('Nueva contraseña').fill(password);
  await page.getByLabel('Repite la contraseña').fill('distintas');
  await page.getByRole('button', { name: /guardar contraseña/i }).click();
  await expect(page.getByRole('alert')).toContainText('no coinciden');
  await page.getByLabel('Repite la contraseña').fill(password);
  await page.getByRole('button', { name: /guardar contraseña/i }).click();
  stage = 'guardar contraseña y abrir panel';
  await expect(page.getByRole('heading', { name: /Un taller que crece/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Resumen' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('link', { name: /Creaciones Maye/ })).toBeVisible();
  await expect(page.locator('.metric-lilac strong')).toHaveText('0');
  await expect(page.locator('.metric-cream strong')).toHaveText('0');
  await expect(page.getByText('Aún no llegan cotizaciones.')).toBeVisible();
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));
    assert.equal(dimensions.documentWidth, dimensions.viewportWidth, 'El panel no debe desbordarse horizontalmente.');
    if (viewport.width === 1440) {
      await page.screenshot({ path: '/private/tmp/creaciones-maye-admin-dashboard.png', fullPage: true });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  stage = 'búsqueda indexada y detalle por slug';
  const marker = randomUUID().replaceAll('-', '').slice(0, 10);
  const category = await admin.from('categories').insert({
    name: 'Colección Maye' + marker, slug: 'index-category-' + marker, status: 'published',
  }).select('id').single();
  assert.ok(!category.error);
  categoryId = category.data.id;
  const product = await admin.from('products').insert({
    category_id: categoryId, name: 'Conejito nube', slug: 'index-product-' + marker,
    description: 'Amigurumi de colección', status: 'published',
  }).select('id').single();
  assert.ok(!product.error);
  productId = product.data.id;
  await page.goto('/catalogo');
  await page.getByRole('searchbox', { name: 'Buscar en el catálogo' }).fill('Colección Maye' + marker);
  await expect(page.getByRole('link', { name: /Conejito nube/ })).toBeVisible();
  await page.getByRole('link', { name: /Conejito nube/ }).click();
  await expect(page.getByRole('heading', { name: 'Conejito nube' })).toBeVisible();

  await page.goto('/admin/productos');
  await expect(page.getByRole('heading', { name: 'Productos', exact: true })).toBeVisible();

  stage = 'recarga de ruta privada';
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Productos', exact: true })).toBeVisible();
  stage = 'cerrar sesión';
  await page.getByRole('button', { name: 'Salir' }).click();
  await expect(page.getByLabel('Correo electrónico')).toBeVisible();
  stage = 'solicitud de recuperación por el correo de prueba local';
  await page.getByLabel('Correo electrónico').fill(email);
  const recoveryRequest = page.waitForResponse((response) =>
    response.request().method() === 'POST' && response.url().startsWith(local.API_URL + '/auth/v1/recover')
  );
  await page.getByRole('button', { name: /Solicitar enlace/ }).click();
  const recovery = await recoveryRequest;
  assert.equal(recovery.ok(), true);
  assert.equal(new URL(recovery.url()).searchParams.get('redirect_to'), baseURL + '/admin/cambiar-contrasena');
  await expect(page.getByRole('status')).toContainText('Si tu correo está registrado');
  stage = 'enlace de recuperación y cambio de contraseña';
  const reset = await admin.auth.admin.generateLink({ type: 'recovery', email });
  assert.ok(!reset.error);
  const verification = await visitor.auth.verifyOtp({
    type: 'recovery', token_hash: reset.data.properties.hashed_token,
  });
  assert.ok(verification.data.session);
  const recovered = new URLSearchParams({
    access_token: verification.data.session.access_token,
    refresh_token: verification.data.session.refresh_token,
    type: 'recovery',
  });
  await page.goto('/admin/cambiar-contrasena#' + recovered);
  await expect(page.getByRole('heading', { name: 'Cambiar contraseña' })).toBeVisible();
  await expect(page.getByLabel('Nueva contraseña')).toBeVisible();
  assert.equal(new URL(page.url()).hash.length, 0);
  const updatedPassword = randomUUID() + 'X8!';
  await page.getByLabel('Nueva contraseña').fill(updatedPassword);
  await page.getByLabel('Repite la contraseña').fill(updatedPassword);
  await page.getByRole('button', { name: /guardar contraseña/i }).click();
  await expect(page.getByRole('heading', { name: /Un taller que crece/ })).toBeVisible();
  await page.getByRole('button', { name: 'Salir' }).click();
  stage = 'rechazar contraseña anterior y entrar con contraseña nueva';
  await page.getByLabel('Correo electrónico').fill(email);
  await page.getByLabel('Contraseña').fill(password);
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await expect(page.getByRole('alert')).toContainText('No pudimos iniciar sesión');
  await page.getByLabel('Contraseña').fill(updatedPassword);
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await expect(page.getByRole('heading', { name: /Un taller que crece/ })).toBeVisible();

  stage = 'revocar el rol sin borrar la sesión';
  const changed = await admin.from('profiles').update({ role: 'editor' }).eq('id', id);
  assert.ok(!changed.error);
  await page.getByRole('link', { name: 'Cotizaciones', exact: true }).click();
  await expect(page.getByLabel('Correo electrónico')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Productos' })).toHaveCount(0);
  assert.equal(failures.length, 0);
  console.log('OK — dashboard en 390/768/1440; búsqueda por categoría, detalle por slug, Auth y rol revocado en Docker.');
} catch (error) {
  // Never echo browser traces, credential fields or callback URLs.
  const detail = typeof error.message === 'string'
    ? error.message.replace(/https?:\/\/\S+/g, '[URL]').slice(0, 500)
    : '';
  console.error('Falló la prueba local en', stage, error.name, error.code ?? '', detail);
  process.exitCode = 1;
} finally {
  await browser?.close();
  server.closeAllConnections();
  server.close();
  if (productId) {
    const cleanup = await admin.from('products').delete().eq('id', productId);
    assert.ok(!cleanup.error, 'No se pudo retirar el producto temporal de Docker.');
  }
  if (categoryId) {
    const cleanup = await admin.from('categories').delete().eq('id', categoryId);
    assert.ok(!cleanup.error, 'No se pudo retirar la categoría temporal de Docker.');
  }
  if (id) {
    const cleanup = await admin.auth.admin.deleteUser(id);
    assert.ok(!cleanup.error, 'No se pudo retirar el usuario temporal de Docker.');
  }
}
