// El cursor propio vive en <body>, por debajo de los <dialog> modales: con uno abierto
// tiene que volver el puntero normal o la persona se queda sin ratón.
import { test, expect } from '@playwright/test';

const puntero = (loc) => loc.evaluate((e) => getComputedStyle(e).cursor);

test('el ratón se ve dentro de la reserva y vuelve el cursor propio al cerrarla', async ({ page }) => {
  await page.goto('/index.html');
  await expect(page.locator('html')).toHaveAttribute('data-reserva-lista', 'si', { timeout: 15_000 });
  test.skip(!(await page.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches)), 'solo con ratón');
  await expect(page.locator('html')).toHaveClass(/con-cursor/);

  const boton = page.locator('.btn-reservar:visible').first();
  expect(await puntero(boton)).toBe('none');
  await boton.click();

  const dialogo = page.locator('dialog[data-reserva]');
  await expect(dialogo).toBeVisible();
  expect(await puntero(dialogo)).not.toBe('none');
  expect(await puntero(dialogo.locator('button').first())).not.toBe('none');

  await page.keyboard.press('Escape');
  await expect(dialogo).toBeHidden();
  expect(await puntero(boton)).toBe('none');
});
