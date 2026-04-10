export class GlobalFeedPage
{
    constructor (page)
    {
        this.page = page;
        this.AnyArticle = page.locator('a.preview-link');
    }

    async gotoArticle(index = 0) {
    // ждём, пока на странице появится хотя бы одна статья
    await this.AnyArticle.first().waitFor();

    // кликаем по нужной (по умолчанию — первой)
    await this.AnyArticle.nth(index).click(); 
}




}

 
/*
test('test', async ({ page }) => {
  await page.goto('https://realworld.qa.guru/');
  await page.getByRole('link', { name: 'лорвтпалвоптлрсм56' }).click();
  await page.getByRole('link', { name: ' Login' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('kristina_g26@yahoo.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Qwerty123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'Global Feed' }).click();
  await page.getByRole('link', { name: 'Magnam vindico vindico' }).click();
  await page.getByRole('textbox', { name: 'Write a comment...' }).click();
  await page.getByRole('textbox', { name: 'Write a comment...' }).fill('mycomment1');
  await page.getByRole('button', { name: 'Post Comment' }).click();
  await page.getByText('mycomment1').click();
}); */