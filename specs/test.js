import { expect } from '@wdio/globals';
import MainPage from '../pageobjects/main.js';
import Credentials from '../pageobjects/credentials.js';

describe('NavBar', () => {
    it('should correctly navigate through the quick nav bar', async () => {
        //login
        await MainPage.open();
        await MainPage.login(Credentials.user, Credentials.pass);

        //Open main page and confirm the nav bar can be collapsed and expanded
        await expect(MainPage.collapseButton).toBeDisplayed();
        await MainPage.collapseButton.click();
        await expect(MainPage.expandButton).toBeExisting();
        await MainPage.expandButton.click();
        await expect(MainPage.collapseButton).toBeExisting();

        //Test each of the nav bar buttons to ensure they navigate to the correct page
        await MainPage.dashboard.click();
        await expect(MainPage.myNextTasks).toBeExisting();
        await expect(MainPage.myNextTasks).toHaveText(expect.stringContaining('My Next Tasks'));
        await MainPage.cases.click();
        await expect(MainPage.casesHeader).toBeExisting();
        await expect(MainPage.casesHeader).toHaveText(expect.stringContaining('Cases'));
        await MainPage.clients.click();
        await expect(MainPage.clientsHeader).toBeExisting();
        await expect(MainPage.clientsHeader).toHaveText(expect.stringContaining('Clients / 3rd Parties'));
        await MainPage.templates.click();
        await expect(MainPage.templatesHeader).toBeExisting();
        await expect(MainPage.templatesHeader).toHaveText(expect.stringContaining('Templates'));
        await MainPage.insights.click();
        await expect(MainPage.insightsHeader).toBeExisting();
        await expect(MainPage.insightsHeader).toHaveText(expect.stringContaining('Insights'));
        await MainPage.settings.click();
        await expect(MainPage.settingsHeader).toBeExisting();
        await expect(MainPage.settingsHeader).toHaveText(expect.stringContaining('Account Settings'));

        //test the recent cases dropdown to ensure it opens and closes correctly
        //and that most recent cases are displayed in the correct order 
        //and that the cases you click are displayed
        await MainPage.recentCasesButton.click();
        await expect(MainPage.recentCasesOpen).toBeExisting();
        for (let i = 2; i <= 7; i++) {
            await MainPage.cases.click();
            await MainPage.caseRows(i).doubleClick();
            const name = await MainPage.caseName().getValue();
            const mostRecentCase = await MainPage.recentCases(1).getText();
            await expect(name).toEqual(mostRecentCase);
        }
        for (let i = 1; i <= 4; i++) {
            await MainPage.recentCases(i).click();
            const recentCase = await MainPage.recentCases(1).getText();
            const name = await MainPage.caseName().getValue();
            await expect(recentCase).toEqual(name);
            await MainPage.recentCases(i+1).click();
        }
        await MainPage.recentCasesButton.click();
        await expect(MainPage.recentCasesOpen).not.toBeExisting();
})
})


describe('My Next Tasks', () => {

    it('should correctly display the My Next Tasks section', async () => {
        //Test dropdown menus open correctly
        await MainPage.dashboard.click();
        await expect(MainPage.myNextTasks).toBeExisting();
        await MainPage.tasksCaseFilter.click();
        await expect(MainPage.tasksDropdownOpen).toBeExisting();
        await MainPage.sortButton.click();
        await expect(MainPage.tasksDropdownOpen).toBeExisting();        
})

    it('Click on each filter, and sort option.', async () => {
        await MainPage.tasksCaseFilter.click();

        const dropdown = await $('[data-testid="tasks-card-case-filter-dropdown"]');

        // Open it if it isn't already open
        if (await dropdown.getAttribute('aria-expanded') !== 'true') {
        await dropdown.click();
            }

        // Get the ID of the listbox controlled by the dropdown
        const listboxId = await dropdown.getAttribute('aria-controls');

        console.log("Listbox ID:", listboxId);

        // Locate the actual listbox
        const listbox = await $(`#${listboxId}`);

        console.log("Listbox exists:", await listbox.isExisting());

        // Inspect its contents
        console.log("Listbox HTML:", await listbox.getHTML());

        const options = await listbox.$$('[role="option"]');

        console.log("Number of options:", options.length);

        for (let i = 0; i < options.length; i++) {
            console.log(`Option ${i}:`, await options[i].getText());
        }


    })
})




// describe('Case Filters Menu', () => {
//     it('Tests the application and removal of filters.', async () => {

//     await MainPage.cases.click();
//     await MainPage.mainFilterButton.click();

//     //Apply every filter confirm they are applied and that the filter overflow is displayed
//     let appliedFilters = 0;

//     for (let x = 1; x <= 4; x++) {

//     await $(`(//div[@class="fui-Accordion"]/div[${x}])`).click();

//     const buttons = await $$(`(//div[@class="fui-Accordion"]/div[${x}]//button)`);
    
//         for (let i = buttons.length - 1; i >= 1; i--) {
//             await buttons[i].click();
//             appliedFilters++
//     }    
// }
//     await expect(await MainPage.filterTagCount.length).toEqual(appliedFilters);
//     await expect(MainPage.filterTags).toBeExisting();
//     await expect(MainPage.filterOverflow).toBeExisting();

//     //Clicking on the filter overflow displays the rest of the filters that are applied
//     await MainPage.filterOverflow.click();
//     await expect(MainPage.filterOverflowOpen).toBeExisting();

//     //Clear all filters button test
//     await MainPage.mainFilterButton.click();
//     await MainPage.clearAllFiltersButton.click();
//     await expect((await MainPage.filterTagCount).length).toEqual(0);

//     //Add filters again to check the other removal method of clicking each filter
//     for (let x = 1; x <= 4; x++) {

//     await $(`(//div[@class="fui-Accordion"]/div[${x}])`).click();
    

//     const buttons = await $$(`(//div[@class="fui-Accordion"]/div[${x}]//button)`);
    
//         for (let i = buttons.length - 1; i >= 1; i--) {
//             await buttons[i].click();       
//         }
//     } 
//     //Remove filters by clicking each one
//     while (await MainPage.filterTagCount.length > 0) {
//         await MainPage.firstFilterTag.click()
//     }
//     await expect(await MainPage.filterTagCount.length).toEqual(0)

// })

//     it('Should open and close the filter dropdowns', async () => {
//         //Open dropdowns to confirm they open and close correctly
//     await MainPage.mainFilterButton.click();
//     for (let x = 4; x >= 1; x--) {
//         await MainPage.filterCategories(x).click();
//         await expect(MainPage.filterDropwdownOpen).toBeExisting();
//         await MainPage.filterCategories(x).click();
//         await expect(await MainPage.filterDropdownsClosed.length).toEqual(4);
//     }
//     })

//     it('Should correctly single out a case using the filters', async () => {
//     //loop through the filters to get the names of the filters. Apply filters and check for case
//     //Set caseName to the case you want to filter and the filters you want to use 
//         const caseName = await MainPage.filterCase("theCase(Doesn't)Work", "Eliana Healy", "Frodo Baggins", "Completed")
//         const rows = await $$('//div[@role="row"]')
//         const caseNameChecker = await rows[1].getText()
//         await expect(rows.length).toEqual(2)
//         await expect(caseNameChecker.includes(caseName)).toBe(true)
//     })
    
//     it('Should correctly display no matching cases when filters have no relevant cases.', async () => {
//     //Apply filters to return no cases. I'm hard coding for simplicity
//         await MainPage.clearAllFiltersButton.click()
//         await expect((await MainPage.filterTagCount).length).toEqual(0)
//         await MainPage.filterCase(null, "bob")
//         const rows = await $$('//div[@role="row"]')
//         const filter = await MainPage.firstFilterTag.getText()

//         await expect(rows.length).toEqual(1)
//         await expect(filter.includes("bob")).toBe(true)
//     })

//     it('Filters menu should close be able to be closed using both the close button and clicking out of it', async () => {
//         await MainPage.cases.click()
//         await expect(MainPage.filtersMenuOpen).not.toBeExisting()
//         await MainPage.mainFilterButton.click()
//         await expect(MainPage.filtersMenuOpen).toBeExisting()
//         await MainPage.closeFiltersBtn.click()
//         await expect(MainPage.filtersMenuOpen).not.toBeExisting()

//     })

    
    
// })

        