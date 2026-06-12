const { test, expect } = require('@playwright/test');

test.describe('SauceDemo - Suite de Pruebas de Automatización', () => {

  // ESCENARIO 1: Caso Positivo
  test('Debería iniciar sesión, agregar la mochila al carrito y validar su presencia', async ({ page }) => {
    // . Navegar a la página
    await page.goto('https://www.saucedemo.com');
    
    // 1. Iniciar sesión
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Validar que entramos al inventario
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // 2. Agregar el producto "Sauce Labs Backpack" al carrito
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Validar de forma robusta que el carrito tiene 1 elemento
    const badge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(badge).toBeVisible();
    await expect(badge).toHaveText('1');

    // 3. Abrir el carrito
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

    // 4. Validar que el producto esté en el carrito
    const cartItemName = page.locator('[data-test="inventory-item-name"]');
    await expect(cartItemName).toBeVisible();
    await expect(cartItemName).toHaveText('Sauce Labs Backpack');
  });

  // 2: Caso Negativo 
  test('Debería denegar el acceso con contraseña incorrecta y mostrar mensaje de error', async ({ page }) => {
    //  Navegar a la página
    await page.goto('https://www.saucedemo.com');

    // 1. Intentar iniciar sesión con contraseña incorrecta
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('password_incorrecto');
    await page.locator('[data-test="login-button"]').click();

    // 2. Validar mensaje de error
    const errorMessageContainer = page.locator('[data-test="error"]');
    await expect(errorMessageContainer).toBeVisible();
    await expect(errorMessageContainer).toContainText('Epic sadface: Username and password do not match any user in this service');
  });

});