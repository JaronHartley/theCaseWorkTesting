import { $ } from '@wdio/globals'
import { browser } from '@wdio/globals'
import credentials from './credentials.js';

class MainPage {

//url
    websiteURL () {
        return browser.url(`https://app.thecasework.com/`)
    }

//login 
    get usernameBox () {
        return $('//input[@name="username"]')
    }

    get passwordBox () {
        return $('//input[@name="password"]')
    }

    get loginButton () {
        return $('//button[@data-testid="login-submit"]')
    }


    async login (user, pass) {
        await this.usernameBox.setValue(user);
        await this.passwordBox.setValue(pass);
        await this.loginButton.click();

        try {
            await this.dashboard.waitForDisplayed({ timeout: 5000 });
        } catch (error) {
            await browser.refresh();
            await this.dashboard.waitForDisplayed({ timeout: 30000 });
    }
}
//selectors for NavBar test

    get collapseButton () {
        return $('//button[@aria-label="Collapse navigation"]')
    }

    get dashboard () {
        return $('//button[@value="/"]')
    }

    get cases () {
        return $('//button[@value="/cases"]')
    }

    get recentCasesButton () {
        return $('//button[@data-testid="vert-nav-recent-cases"]')
    }

    get clients () {
        return $('//button[@data-testid="vert-nav-clients-parties"]')
    }

    get templates () {
        return $('//button[@value="/templates"]')
    }

    get insights () {
        return $('//button[@value="/insights"]')
    }

    get settings () {
        return $('//button[@data-testid="vert-nav-account-settings"]')
    }

    get recentCasesOpen () {
        return $('//div[@class="fui-NavSubItemGroup"]')
    }

    get expandButton () {
        return $('//button[@aria-label="Expand navigation"]')
    }

    recentCases (x) {
    //This selector is 1-5 for each of the 5 recent cases in dropdown
        return $(`(//div[@class="fui-NavSubItemGroup"]//button)[${x}]`)
    }

    caseRows (x) {
    //This selector function needs to start at 2 because the first row is the header row
    //use this function 2-7 to test recent cases
        return $(`(//div[@role="row"])[${x}]`)
    }

    caseName () {
        return $('//input[@name="caseName"]')
    }

    get myNextTasks () {
        return $(`//div[@style="height: auto; max-height: calc(-4rem + 50vh); scrollbar-width: thin; background-color: var(--colorNeutralCardBackground); border-radius: 10px;"]`)
    }

    get casesHeader () { 
        return $('//div[@style="scrollbar-width: thin; overflow-x: clip;"]')
    }

    get clientsHeader () {
        return $('//span[@class="fui-Title2 fui-Text ___15xadyy fk6fouc fojgt09 fcen8rp fl43uef fpgzoln f1w7gpdv f6juhto f1gl81tg f2jf649"]')
    }

    get templatesHeader () {
        return $('//div[@style="scrollbar-width: thin; flex: 1 1 auto;"]/span')
    }

    get insightsHeader () {
        return $('//div[@style="scrollbar-width: thin; overflow-x: clip;"]')
    }

    get settingsHeader () {
        return $('//div[@style="width: auto; min-height: 0px; scrollbar-width: thin;"]/span')
    }

    recentCasesDropdownTest = async () => {
        //test the recent cases dropdown to ensure it opens and closes correctly
        //and that most recent cases are displayed in the correct order 
        //and that the cases you click are displayed
        await this.recentCasesButton.click();
        await expect(this.recentCasesOpen).toBeExisting();
        for (let i = 2; i <= 7; i++) {
            await this.cases.click();
            await this.caseRows(i).doubleClick();
            const name = await this.caseName().getValue();
            const mostRecentCase = await this.recentCases(1).getText();
            await expect(name).toEqual(mostRecentCase);
        }
        for (let i = 1; i <= 4; i++) {
            await this.recentCases(i).click();
            const recentCase = await this.recentCases(1).getText();
            const name = await this.caseName().getValue();
            await expect(recentCase).toEqual(name);
            await this.recentCases(i+1).click();
        }
        await this.recentCasesButton.click();
        await expect(this.recentCasesOpen).not.toBeExisting();
        return true
    }

    collapseExpandTest = async () => {
        //Open main page and confirm the nav bar can be collapsed and expanded
        await expect(this.collapseButton).toBeDisplayed();
        await this.collapseButton.click();
        await expect(this.expandButton).toBeExisting();
        await this.expandButton.click();
        await expect(this.collapseButton).toBeExisting();
        return true
    }

    clickEachNavBarButton = async () => {
        await this.dashboard.click();
        await expect(this.myNextTasks).toBeExisting();
        await expect(this.myNextTasks).toHaveText(expect.stringContaining('My Next Tasks'));
        await this.cases.click();
        await expect(this.casesHeader).toBeExisting();
        await expect(this.casesHeader).toHaveText(expect.stringContaining('Cases'));
        await this.clients.click();
        await expect(this.clientsHeader).toBeExisting();
        await expect(this.clientsHeader).toHaveText(expect.stringContaining('Clients / 3rd Parties'));
        await this.templates.click();
        await expect(this.templatesHeader).toBeExisting();
        await expect(this.templatesHeader).toHaveText(expect.stringContaining('Templates'));
        await this.insights.click();
        await expect(this.insightsHeader).toBeExisting();
        await expect(this.insightsHeader).toHaveText(expect.stringContaining('Insights'));
        await this.settings.click();
        await expect(this.settingsHeader).toBeExisting();
        await expect(this.settingsHeader).toHaveText(expect.stringContaining('Account Settings'));
        return true
    }

}


export default new MainPage();