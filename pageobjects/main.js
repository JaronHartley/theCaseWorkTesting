import { $ } from '@wdio/globals'
import { browser } from '@wdio/globals'
import credentials from './credentials.js';

class MainPage {

//url
    websiteURL () {
        return browser.url(`https://app.thecasework.com/`)
    }

//login 
    loginBoxes (x) {
        // use "username" and "password" as arguements
        return $(`//input[@name="${x}"]`)
    }

    get loginButton () {
        return $('//button[@data-testid="login-submit"]')
    }


    async login (user, pass) {
        await browser.maximizeWindow()
        await this.loginBoxes("username").setValue(user)
        await this.loginBoxes("password").setValue(pass)
        await this.loginButton.click()

        try {
            await this.navBarButtonSelectors("/").waitForDisplayed({ timeout: 5000 });
        } catch (error) {
            await browser.refresh();
            await this.navBarButtonSelectors("/").waitForDisplayed({ timeout: 30000 });
    }
        
    }
//selectors for NavBar test

    expandCollapseSelectors (x) {
        // Collapse = "Collapse", expand = "Expand"
        return $(`//button[@aria-label="${x} navigation"]`)
    }

    navBarButtonSelectors (x) {
        // dashboard = "/", cases = "/cases", templates = "/templates", insights = "/insights"
        return $(`//button[@value="${x}"]`)
    }

    

    get recentCasesButton () {
        return $('//button[@data-testid="vert-nav-recent-cases"]')
    }

    get clients () {
        return $('//button[@data-testid="vert-nav-clients-parties"]')
    }

    get settings () {
        return $('//button[@data-testid="vert-nav-account-settings"]')
    }

    get recentCasesOpen () {
        return $('//div[@class="fui-NavSubItemGroup"]')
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

    get casesAndInsightsHeader () { 
        return $('//div[@style="scrollbar-width: thin; overflow-x: clip;"]')
    }

    get clientsHeader () {
        return $('//span[@class="fui-Title2 fui-Text ___15xadyy fk6fouc fojgt09 fcen8rp fl43uef fpgzoln f1w7gpdv f6juhto f1gl81tg f2jf649"]')
    }

    get templatesHeader () {
        return $('//div[@style="scrollbar-width: thin; flex: 1 1 auto;"]/span')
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
            await this.navBarButtonSelectors("/cases").click();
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
        await expect(this.expandCollapseSelectors("Collapse")).toBeDisplayed();
        await this.expandCollapseSelectors("Collapse").click();
        await expect(this.expandCollapseSelectors("Expand")).toBeExisting();
        await this.expandCollapseSelectors("Expand").click();
        await expect(this.expandCollapseSelectors("Collapse")).toBeExisting();
        return true
    }

    clickEachNavBarButton = async () => {
        await this.navBarButtonSelectors("/").click();
        await expect(this.myNextTasks).toBeExisting();
        await expect(this.myNextTasks).toHaveText(expect.stringContaining('My Next Tasks'));
        await this.navBarButtonSelectors("/cases").click();
        await expect(this.casesAndInsightsHeader).toBeExisting();
        await expect(this.casesAndInsightsHeader).toHaveText(expect.stringContaining('Cases'));
        await this.clients.click();
        await expect(this.clientsHeader).toBeExisting();
        await expect(this.clientsHeader).toHaveText(expect.stringContaining('Clients / 3rd Parties'));
        await this.navBarButtonSelectors("/templates").click();
        await expect(this.templatesHeader).toBeExisting();
        await expect(this.templatesHeader).toHaveText(expect.stringContaining('Templates'));
        await this.navBarButtonSelectors("/insights").click();
        await expect(this.casesAndInsightsHeader).toBeExisting();
        await expect(this.casesAndInsightsHeader).toHaveText(expect.stringContaining('Insights'));
        await this.settings.click();
        await expect(this.settingsHeader).toBeExisting();
        await expect(this.settingsHeader).toHaveText(expect.stringContaining('Account Settings'));
        return true
    }

}


export default new MainPage();