import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import {MainPage} from '../src/pages/main.page';
import { RegisterPage } from '../src/pages/register.page';
import { YourFeedPage } from '../src/pages/yourfeed.page';
import { EditorPage } from '../src/pages/editor.page';
import { ArticlePage } from '../src/pages/myarticle.page';
import { GlobalFeedPage } from '../src/pages/globalfeed.page';


const URL = 'https://realworld.qa.guru/';

let article = {
    title: faker.lorem.sentence(),
    about: faker.lorem.paragraph(),
    text: faker.lorem.text(),
    tags: faker.lorem.words(),
    newtext: faker.lorem.text()
}

let comment = {
    textforcomment: faker.lorem.paragraph()
}


test.only('Пользователь может зарегистрироваться, используюя email и пароль', async ({ page }) => {

    let user = {
    email: faker.internet.email({provider: 'qaguru.dev'}),
    password: faker.internet.password(),
    username: faker.person.fullName({ lastName: 'Moriarti'})
    }

    const main = new MainPage(page);
    const register = new RegisterPage(page);
    const yourfeed = new YourFeedPage(page);

    await main.open();
    await main.gotoRegister();
    await register.signup(user);
    
    // простой вариант
    //await expect(yourfeed.profileName).toContainText(user.username);

    await expect(yourfeed.getProfileName()).toContainText(user.username);
    await yourfeed.gotoEditor();


});

test.only('Пользователь может написать статью', async ({ page }) => {

    let user = {
    email: faker.internet.email({provider: 'qaguru.dev'}),
    password: faker.internet.password(),
    username: faker.person.fullName({ lastName: 'Moriarti'})
    }
    
    const main = new MainPage(page);
    const register = new RegisterPage(page);
    const yourfeed = new YourFeedPage(page);
    const editor = new EditorPage(page);

    await main.open();
    await main.gotoRegister();
    await register.signup(user);

    await expect(yourfeed.getProfileName()).toContainText(user.username);
    // кликаем на написание статьи
    await yourfeed.gotoEditor();
    // создаем новую статью
    await editor.newarticle(article);
    // проверяем статью на странице
    await expect(page.getByRole('heading', { level: 1 })).toContainText(article.title);

});


test.only('Пользователь может отредактировать свою статью', async ({ page }) => {

    let user = {
    email: faker.internet.email({provider: 'qaguru.dev'}),
    password: faker.internet.password(),
    username: faker.person.fullName({ lastName: 'Moriarti'})
    }
    
    const main = new MainPage(page);
    const register = new RegisterPage(page);
    const yourfeed = new YourFeedPage(page);
    const editor = new EditorPage(page);
    const myarticle = new ArticlePage(page);

    await main.open();
    await main.gotoRegister();
    await register.signup(user);

    await expect(yourfeed.getProfileName()).toContainText(user.username);
    // кликаем на написание статьи
    await yourfeed.gotoEditor();
    // создаем новую статью
    await editor.newarticle(article);
     //кликаем на редактирование
    await myarticle.gotoUpdate();
    //меняем текст статьи
    await editor.editarticle(article);
    //проверяем
    await expect(page.locator('p')).toContainText(article.newtext);

});

test.only('Пользователь может удалить свою статью', async ({ page }) => {

    let user = {
    email: faker.internet.email({provider: 'qaguru.dev'}),
    password: faker.internet.password(),
    username: faker.person.fullName({ lastName: 'Moriarti'})
    }
    
    const main = new MainPage(page);
    const register = new RegisterPage(page);
    const yourfeed = new YourFeedPage(page);
    const editor = new EditorPage(page);
    const myarticle = new ArticlePage(page);

    await main.open();
    await main.gotoRegister();
    await register.signup(user);

    await expect(yourfeed.getProfileName()).toContainText(user.username);
    // кликаем на написание статьи
    await yourfeed.gotoEditor();
    // создаем новую статью
    await editor.newarticle(article);
     //кликаем на удаление
    await myarticle.gotoDelete();
    //проверяем, что мы попали на YourFeed после удаления
    await expect(page.getByRole('button', { name: 'Your Feed' })).toBeVisible();
    //проверяем, что здесь нет нашей статьи
    await expect(page.locator('h1').filter({ hasText: article.title })).toHaveCount(0);
});

test.only('Пользователь может написать комментарий к чужой статье', async ({ page }) => {

    let user = {
    email: faker.internet.email({provider: 'qaguru.dev'}),
    password: faker.internet.password(),
    username: faker.person.fullName({ lastName: 'Moriarti'})
    }
    
    const main = new MainPage(page);
    const register = new RegisterPage(page);
    const yourfeed = new YourFeedPage(page);
    const editor = new EditorPage(page);
    const myarticle = new ArticlePage(page);
    const global = new GlobalFeedPage(page);

    await main.open();
    await main.gotoRegister();
    await register.signup(user);

    await expect(yourfeed.getProfileName()).toContainText(user.username);
    // кликаем на Global чтобы увидеть все статьи
    await yourfeed.gotoGlobal();
    // кликаем на статью рандомную (почти)
    await global.gotoArticle(2);
     //пишем коммент
    await myarticle.writeaComment(comment);
    //проверяем, что коммент написан
    await expect(page.locator('p.card-text')).toContainText(comment.textforcomment);
});

test.only('Пользователь может добавить автора в Favorites', async ({ page }) => {

    let user = {
    email: faker.internet.email({provider: 'qaguru.dev'}),
    password: faker.internet.password(),
    username: faker.person.fullName({ lastName: 'Moriarti'})
    }
    
    const main = new MainPage(page);
    const register = new RegisterPage(page);
    const yourfeed = new YourFeedPage(page);
    const editor = new EditorPage(page);
    const myarticle = new ArticlePage(page);
    const global = new GlobalFeedPage(page);

    await main.open();
    await main.gotoRegister();
    await register.signup(user);

    await expect(yourfeed.getProfileName()).toContainText(user.username);
    // кликаем на Global чтобы увидеть все  статьи
    await yourfeed.gotoGlobal();
    // кликаем на статью рандомную (почти)
    await global.gotoArticle(2);
    //записываем старое значение каунтера
    const before = await myarticle.getFavoriteCount();
     //кликаем на Favorites
    await myarticle.makeFavorite();
    //проверяем, что значение изменилось на +1
    await expect(myarticle.favoriteCounter).toHaveText(new RegExp(`\\(\\s*${before + 1}\\s*\\)`));
}); 