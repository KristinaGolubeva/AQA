import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('file:///C:/Users/Kili/Documents/AQA/pw6/burger-order.html');
  await page.getByRole('textbox', { name: 'Имя клиента:' }).fill('Kili');
  await page.getByRole('combobox', { name: 'Тип бургера:' }).selectOption('spicy');
  await page.getByRole('radio', { name: 'Большой' }).click();
  await page.getByRole('checkbox', { name: 'Горчица' }).click();
  await page.getByRole('checkbox', { name: 'Да' }).click();
  // to do не срабатывает
  await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('radio', { name: 'Картой онлайн' }).click();
  await page.getByRole('button', { name: 'Заказать бургер' }).click();
  await expect(page.getByRole('heading')).toContainText('✅ Заказ принят!');
  await expect(page.getByRole('paragraph')).toContainText('Спасибо за заказ, kili!');
  });

  test('Поиск селекторов по классу', async ({ page }) => {
    await page.goto('file:///C:/Users/Kili/Documents/AQA/pw6/burger-order.html');
    await page.locator('.order-form').locator('.form-group').locator('input').first().fill('Kili');
    await page.locator('.order-form').locator('select').first().selectOption('cheeseburger').click();
    await page.locator('.radio-group').filter({hasText: 'Большой'}).click();
    await page.locator('.checkbox-group').filter({hasText: 'Горчица'}).click();
    await page.locator('.switch-label').click();
    await page.locator('.counter-increase').click();
    await page.locator('.radio-group').filter({hasText: 'Картой онлайн'}).click();
    await page.locator('.btn-primary').first().click();

});

  test('Поиск селекторов по ID', async ({ page }) => {
    await page.goto('file:///C:/Users/Kili/Documents/AQA/pw6/burger-order.html');
    await page.locator('#customerName').fill('Kili');
    await page.locator('#burgerType').selectOption('cheeseburger').click();
    await page.locator('.radio-group').filter({hasText: 'Большой'}).click();
    await page.locator('.checkbox-group').filter({hasText: 'Горчица'}).click();
    await page.locator('.switch-label').click();
    await page.locator('#quantity').fill('2');
    await page.locator('.radio-group').filter({hasText: 'Картой онлайн'}).click();
    await page.locator('.btn-primary').first().click();

});

  test('Поиск селекторов по атрибуту и значению', async ({ page }) => {
    await page.goto('file:///C:/Users/Kili/Documents/AQA/pw6/burger-order.html');
    await page.locator('[name="customerName"]').fill('Kili');
    await page.locator('#burgerType').selectOption('cheeseburger').click();
    await page.locator('.radio-group').filter({hasText: 'Большой'}).click();
    await page.locator('.checkbox-group').filter({hasText: 'Горчица'}).click();
    await page.locator('.switch-label').click();
    await page.locator('#quantity').fill('2');
    await page.locator('.radio-group').filter({hasText: 'Картой онлайн'}).click();
    await page.locator('.btn-primary').first().click();

});