import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';

const URL = 'https://realworld.qa.guru/';


let email = faker.internet.email();
let password = faker.internet.password();
let username = faker.person.fullName(({ lastName: 'Moriarti'}));

let user = {
    email: faker.internet.email(),
    password: faker.internet.password(),
    username: faker.person.fullName(({ lastName: 'Moriarti'}))
}

let products = ['tomato', 'eggs', 'sausage', 'cucumber', 'saur cream', 'sparkle water'];



/*
let password = '1234H';
*/

  async function gotoURL (page){
     await page.goto(URL);
     return page;
  }

test('Пользователь может зарегистрироваться, используюя email и пароль', async ({ page }) => {

 
  await gotoURL(page);
  await page.goto(URL);
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill(user.username);
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(user.email);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(user.password);
  await page.getByRole('button', { name: 'Sign up' }).click();
  //todo может быть проблемный ассерт из-за длинного имени
  await expect(page.getByRole('navigation')).toContainText(user.username);
});

test('Пользователь не может повторно зарегистрироваться, используюя тот же email и пароль', async ({ page }) => {

const {email, password, username} = user;

  await page.goto(URL);
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill(username);
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign up' }).click();
  //todo может быть проблемный ассерт из-за длинного имени
  await expect(page.getByRole('navigation')).toContainText(username);
});