export class EditorPage
{
    constructor (page)
    {
        this.page = page;
// Тех описание страницы - селекторы/локаторы
this.articleTitle = page.getByRole('textbox', { name: 'Article Title' });
this.articleAbout = page.getByRole('textbox', { name: 'What\'s this article about?' });
this.articleText = page.getByRole('textbox', { name: 'Write your article (in' });
this.articleTags = page.getByRole('textbox', { name: 'Enter tags' });
this.PublishButton = page.getByRole('button', { name: 'Publish Article' });
this.UpdateButton = page.getByRole('button', { name: 'Update Article' });
    }

     //бизнесовые сценарии

async newarticle(article){
    const {title, about, text, tags} = article;

  await this.articleTitle.click();
  await this.articleTitle.fill(title);
  await this.articleAbout.click();
  await this.articleAbout.fill(about);
  await this.articleText.click();
  await this.articleText.fill(text);
  await this.articleTags.click();
  await this.articleTags.fill(tags);
  await this.PublishButton.click();
    }

async editarticle(article){
    const {newtext} = article;

  await this.articleText.click();
  await this.articleText.fill(newtext);
  await this.UpdateButton.click();
    }

}
  
/*
  await page.getByRole('link', { name: ' New Article' }).click();
  await page.getByRole('textbox', { name: 'Article Title' }).click();
  await page.getByRole('textbox', { name: 'Article Title' }).fill('Название новой статьи 56734280');
  await page.getByRole('textbox', { name: 'What\'s this article about?' }).click();
  await page.getByRole('textbox', { name: 'What\'s this article about?' }).fill('Пишем о чем статья');
  await page.getByRole('textbox', { name: 'Write your article (in' }).click();
  await page.getByRole('textbox', { name: 'Write your article (in' }).fill('Длинный текст статьи');
  await page.getByRole('textbox', { name: 'Enter tags' }).click();
  await page.getByRole('textbox', { name: 'Enter tags' }).fill('тэги,статья');
  await page.getByRole('button', { name: 'Publish Article' }).click();
  */