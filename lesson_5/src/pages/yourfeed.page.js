export class YourFeedPage
{
    constructor (page)
    {
        this.page = page;

        this.profileName = page.getByRole('navigation');
        this.articleLink = page.getByRole('link', { name: ' New Article' });
        this.articleName = page.getByRole('link');
        this.globalButton = page.getByRole('button', { name: 'Global Feed' });
    }

    getProfileName(){
        return this.profileName;
    }

    async gotoEditor(){
        await this.articleLink.click();
    }

    getArticleName(){
        return this.articleName;
    }

    async gotoGlobal(){
        await this.globalButton.click();
    }

}
 