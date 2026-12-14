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
            await this.dashboard.waitForDisplayed({ timeout: 3000 });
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

    //selectors for My Next Tasks test

    get tasksCaseFilter () {
        return $('//button[@data-testid="tasks-card-case-filter-dropdown"]')
    }

    get sortButton () {
        return $('//button[@data-testid="tasks-card-sort-dropdown"]')
    }
    
    get addTaskButton () {
        return $('//button[@data-testid="link-button-Add Task"]')
    }

    get tasksDropdownOpen () {
        //this selector works for both dropdowns in the box as only one can be open at a time and the other is hidden
        return $('//div[@style="max-height: calc(-4rem + 50vh); scrollbar-width: thin; flex: 0 1 auto;"]//button[@aria-expanded="true"]')
    }

    get caseTasksBtn () {
        return $('//button[@value="caseTasks"]')
    }

    get allMyTasksBtn () {
        return $('//button[.//span[text()="All My Tasks"]]')
    }
    
    get myNextTasksBtn () {
        return $('//button[.//span[text()="My Next Tasks"]]')
    }

    get infoButton () {
        return $('//button[@aria-label="About task views"]')
    }

    get infoButtonPopup () {
        return $('//div[contains(@class, "fui-PopoverSurface fui-InfoButton__info")]')
    }

    get tasktTitleInput () {
        $x('//input[@placeholder="Enter Task Title"]')
    }

    addTask = async (task) => {
        const {
            title,
            assignedTo,
            description = "",
            results,
            billable = false,
            deadline,
            category,
            effort,
            case,
            comment

        } = task;


    }


    //Selectors for Case Filter button
    get mainFilterButton () {
        return $('//button[@data-testid="cases-page-filters-button"]')
    }

    get filtersMenuOpen () {
        return $('(//div[contains(@class, "fui-PopoverSurface ___198gcsu")])')
    }

    filterCategories (x) {
        //this function will select the categories 1-4 in the filter menu
        return $(`//div[@class="fui-Accordion"]/div[${x}]`)
    }

    get filterOverflow () {
        return $('//button[@data-testid="cases-page-overflow-menu-trigger"]')
    }

    get filterOverflowOpen () {
        return $(`//div[@role="presentation"]`);
    }

    get filterTagCount () {
        return $$('//div[@aria-label="TagGroup example with dismissible Tags"]/button');
    }
    
    get filterTags () {
        return $('//div[@aria-label="TagGroup example with dismissible Tags"]');
    }

    get firstFilterTag () {
        return $('//div[@aria-label="TagGroup example with dismissible Tags"]/button[1]')
    }

    get filterDropwdownOpen () {
        return $(`//div[@class="fui-AccordionItem"]//button[@aria-expanded="true"]`)
    }

    get filterDropdownsClosed () {
        return $$(`//div[@class="fui-AccordionItem"]//button[@aria-expanded="false"]`)
    }

    get clearAllFiltersButton () {
        return $('//button[@data-testid="case-filter-clear-filters-button"]')
    }

    get closeFiltersBtn () {
        return $('//button[@data-testid="case-filter-close-button"]')
    }

    filterDropdownOptions (x) {
        return $(`(//div[contains(@class, "fui-AccordionPanel")]//div[contains(@class, "f1qebnn6")])[${x}]`)
    }

    getFilterName = async (filter) => {
        //This function will return the name of the filter you enter as arguments. Text must match exactly
       for (let x = 1; x <= 4; x++) {

        await $(`(//div[@class="fui-Accordion"]/div[${x}])`).click();

        const filters = await $$(`(//div[@class="fui-Accordion"]/div[${x}]//div[contains(@class, "___xc6l230") and contains(@class, "f1e2251h")]/div)`)

            for (let i = 0; i < filters.length; i++) {

            const currentText = await filters[i].getText();
            const name = currentText.split('\n').pop().trim();
            
            if (name === filter) {
                return name;
            }
            }
        }
    return null
    }

    filterCase = async (caseName, ...filters) => {
       //This function takes The case name and as many filters as you want as arguments. Text must match exactly and case name must be first
       //Enter null as the first argument to only apply filters without specifying a case
    for (let y = 0; y < filters.length; y++) {


       for (let x = 1; x <= 4; x++) {


           await $(`(//div[@class="fui-Accordion"]/div[${x}])`).click();


           const filterOptions = await $$(`(//div[@class="fui-Accordion"]/div[${x}]//div[contains(@class, "___xc6l230") and contains(@class, "f1e2251h")]/div)`)
           const filterButtons = await $$(`(//div[@class="fui-Accordion"]/div[${x}]//button)`)


           for (let i = 0; i < filterOptions.length; i++) {


               const currentText = await filterOptions[i].getText()


               if (currentText.includes(filters[y])) {
                   await filterButtons[i + 1].click()
               }
           }
       }
    }
    if (caseName !== null) {
       return caseName
    }
}



}


export default new MainPage();