import { expect } from '@wdio/globals';
import MainPage from '../pageobjects/main.js';
import CaseFilters from '../pageobjects/myTasks.js';
import Credentials from '../pageobjects/credentials.js';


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