

export class ArticlePage
{
    constructor (page)
    {
        this.page = page;
// Тех описание страницы - селекторы/локаторы
this.DeleteButton = page.getByRole('button', { name: ' Delete Article' }).first();
this.EditButton = page.getByRole('link', { name: ' Edit Article' }).first();
this.CommentText = page.getByRole('textbox', { name: 'Write a comment...' });
this.CommentButton = page.getByRole('button', { name: 'Post Comment' });
this.FavoriteButton = page.getByRole('button', { name: /Favorite/ }).first();
this.favoriteCounter = this.FavoriteButton.locator('.counter');
this.FollowButton = page.getByText('FusionApril 1, 2026 Follow').first();
this.UnfollowButton = page.getByRole('button', { name: ' Unfollow Fusion ( 2 )' }).first();
    }

     //бизнесовые сценарии


async gotoUpdate(){
        await this.EditButton.click();
    }

async gotoDelete(){
  //здесь будет диалоговое окно после нажатия кнопки
        await this.page.once('dialog', async (dialog) => {
  // Если нужно подтвердить удаление:
        await dialog.accept();
      });
        await this.DeleteButton.click();
    }

async writeaComment(comment){
    const {textforcomment} = comment;

  await this.CommentText.click();
  await this.CommentText.fill(textforcomment);
  await this.CommentButton.click();
    }

async getFavoriteCount() {
    const text = await this.favoriteCounter.textContent();
    const num = Number(text.match(/\d+/)[0]); // достаём число из "( 0 )"
    return num;
  }
async makeFavorite(){
    await this.FavoriteButton.click(); 
}


}
 
/*

  });
  await page.getByRole('button', { name: ' Delete Article' }).nth(1).click();
    await page.getByRole('link', { name: ' Edit Article' }).nth(1).click();
  await page.getByRole('textbox', { name: 'Write your article (in' }).click();
  await page.getByRole('textbox', { name: 'Write your article (in' }).fill('Lorem ipsum 2');
  await page.getByRole('button', { name: 'Update Article' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: ' Delete Article' }).nth(1).click();
  await page.getByRole('button', { name: 'Global Feed' }).click();
  await page.getByRole('link', { name: 'Arcesso tactus copiose.' }).click();
  await page.getByRole('textbox', { name: 'Write a comment...' }).click();
  await page.getByRole('textbox', { name: 'Write a comment...' }).fill('тест комментов');
  await page.getByRole('button', { name: 'Post Comment' }).click();
  await page.getByText('KristinaApril 1,').click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button').filter({ hasText: /^$/ }).click();
  await page.getByRole('button', { name: ' Favorite ( 0 )' }).nth(1).click();
  await page.getByText('FusionApril 1, 2026 Follow').nth(1).click();
  await page.getByRole('button', { name: ' Unfollow Fusion ( 2 )' }).nth(1).click();
});
});*/