import { expect } from '@wdio/globals';
import MainPage from '../pageobjects/main.js';
import Credentials from '../pageobjects/credentials.js';

describe('NavBar', () => {
    it('should correctly navigate through the quick nav bar', async () => {
        //login
        await MainPage.websiteURL();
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

    it('Click on each filter option.', async () => {

        await MainPage.tasksCaseFilter.click()
        const listboxId = await MainPage.tasksCaseFilter.getAttribute('aria-controls')
        const listbox = await $(`#${listboxId}`)
        const options = await listbox.$$('[role="option"]')
        await MainPage.tasksCaseFilter.click()
        
        for (let i = 0; i < options.length; i++) {
            await MainPage.tasksCaseFilter.click()
            const listboxId = await MainPage.tasksCaseFilter.getAttribute('aria-controls')
            const listbox = await $(`#${listboxId}`)
            const currentOptions = await listbox.$$('[role="option"]')
            await currentOptions[i].click()
            await expect(currentOptions[i]).toHaveAttribute('aria-selected', 'true')
            }
    })

    it('Click on each sort option', async () => {
        await MainPage.sortButton.click()
        const listboxId = await MainPage.sortButton.getAttribute('aria-controls')
        const listbox = await $(`#${listboxId}`)
        const options = await listbox.$$('[role="option"]')
        await MainPage.sortButton.click()
        
        for (let i = 0; i < options.length; i++) {
            await MainPage.sortButton.click()
            const listboxId = await MainPage.sortButton.getAttribute('aria-controls')
            const listbox = await $(`#${listboxId}`)
            const currentOptions = await listbox.$$('[role="option"]')
            await currentOptions[i].click()
            await expect(currentOptions[i]).toHaveAttribute('aria-selected', 'true')
            }
    })

    // it('Count all tasks, and confirm that all task tab correctly displays them.', async () => {
    //     // This is hard coded to check for tasks under Jaron Hartley
    //     let myOpenTasks = 0
    //     await MainPage.cases.click()
    //     const caseCount = await $$('//div[@role="row"]')

    //     for (let i = 2; i < caseCount.length; i++) {
    //         await MainPage.cases.click();
    //         await MainPage.caseRows(i).doubleClick();
    //         await MainPage.caseTasksBtn.click();
    //         let previousCount = -1;
    //         let currentCount = 0;
    //         await browser.waitUntil(async () => {
    //             currentCount = (await $$('//div[@role="row"]')).length;
    //             if (currentCount === previousCount) {
    //                 return true;
    //             }
    //             previousCount = currentCount;
    //             return false;
    //         }, {
    //             timeout: 5000,
    //             interval: 1500,
    //             timeoutMsg: 'Task list did not stabilize'
    //         });

    //         let taskCount = await $$('//div[@role="row"]')

    //         if (taskCount.length > 1) {
    //             const elementCount = await $$('//div[contains(@class, "f1izfyrr f5pgtk9")]');

    //             for (let y = 1; y < taskCount.length; y++) {
    //                 const status = await elementCount[2 + (8 * (y - 1))].getText()
    //                 const name = await elementCount[5 + (8 * (y - 1))].getText()

    //                 if (status === "Open" && name === "Jaron Hartley") {
    //                     myOpenTasks += 1
    //                 }
    //             }
    //         }
    //     }
    //     await MainPage.dashboard.click()
    //     await MainPage.allMyTasksBtn.click()
    //     const first = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
    //     await first[0].waitForExist({timeout: 5000})
    //     const allMyTasks = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
    //     await expect(myOpenTasks).toEqual(allMyTasks.length)

    // }).timeout(80000)

    // it('Count all "Next Tasks" and confirm that they are correctly displayed.', async () => {
    //     // This is hard coded to check for tasks under Jaron Hartley
    //     let myOpenTasks = 0
    //     await MainPage.cases.click()
    //     const caseCount = await $$('//div[@role="row"]')

    //     for (let i = 2; i < caseCount.length; i++) {
    //         await MainPage.cases.click();
    //         await MainPage.caseRows(i).doubleClick();
    //         await MainPage.caseTasksBtn.click();
    //         let previousCount = -1;
    //         let currentCount = 0;
    //         await browser.waitUntil(async () => {
    //             currentCount = (await $$('//div[@role="row"]')).length;
    //             if (currentCount === previousCount) {
    //                 return true;
    //             }
    //             previousCount = currentCount;
    //             return false;
    //         }, {
    //             timeout: 5000,
    //             interval: 1500,
    //             timeoutMsg: 'Task list did not stabilize'
    //         });

    //         let taskCount = await $$('//div[@role="row"]')

    //         if (taskCount.length > 1) {
    //             const elementCount = await $$('//div[contains(@class, "f1izfyrr f5pgtk9")]');

    //             for (let y = 1; y < taskCount.length; y++) {
    //                 const status = await elementCount[2 + (8 * (y - 1))].getText()
    //                 const name = await elementCount[5 + (8 * (y - 1))].getText()
    //                 const milestone = await elementCount[4 + (8 * (y - 1))].getText()
    //                 console.log(`Milestone text: ${milestone}`)

    //                 if (status === "Open" && name === "Jaron Hartley" && milestone !== "") {
    //                     myOpenTasks += 1
    //                 }
    //             }
    //         }
    //     }
    //     await MainPage.dashboard.click()
    //     await MainPage.myNextTasksBtn.click()
    //     const tasksElements = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
    //     await tasksElements[0].waitForExist({timeout: 5000})
    //     const allMyTasks = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
    //     await expect(myOpenTasks).toEqual(allMyTasks.length)

    // })

    it('Test the info button next to the Tasks tabs', async () => {
        await MainPage.dashboard.click()
        await MainPage.infoButton.click()
        await expect(MainPage.infoButtonPopup.toBeExisting())
    })

    // it('Add Task Button positive test', async () => {
    //     //The expector is hardcoded, and needs to be changed to the argument you enter.
    //     await MainPage.dashboard.click()
    //     await MainPage.addTaskButton.click()
        
    //     await MainPage.addTask({
    //         title: "Woobly Doobly3",
    //         assignedTo: "Luis Mosqueda",
    //         description: "Super Duper woobly",
    //         results: "Done so so well",
    //         billable: true,
    //         category: "Fancy Pancy",
    //         effort: 67,
    //         caseName: "Another new case",
    //         comment: "You did so so very well"
    //     })
    //     await MainPage.cases.click()
    //     await MainPage.caseRows(3).doubleClick()
    //     await MainPage.caseTasksBtn.click()
    //     const elementCount = await $$('//div[contains(@class, "f1izfyrr f5pgtk9")]')
    //     await expect(elementCount[0]).toHaveText("Woobly Doobly3")
    // })

    // it('Add Task Button negative test', async () => {
    //     //Same function but leaving out the required fields to fail
    //     await MainPage.dashboard.click()
    //     await MainPage.addTaskButton.click()

    //     await MainPage.addTask({
    //         assignedTo: "Luis Mosqueda",
    //         results: "Done so so well",
    //         billable: true,
    //         category: "Fancy Pancy",
    //         effort: 67,
    //         comment: "Super duper"
    //     })
    //     await MainPage.addTaskSelectors.details.click()
    //     await expect($$('//div[@role="alert"]')).toBeElementsArrayOfSize(3)
    //     await expect(MainPage.addTaskSelectors.submitBtn).not.toBeClickable()
    // })

    // it('Start and stop the timer', async () => {
    //     await MainPage.cases.click()
    //     await MainPage.dashboard.click()
    //     await expect(MainPage.myNextTasksBtn.toBeExisting())
    //     await MainPage.taskBoxSelectors.startTimeBtn.click()
    //     await expect(MainPage.taskBoxSelectors.activeTimer.toBeExisting())
    //     await MainPage.taskBoxSelectors.stopTimeBtn.click()
    //     await expect(MainPage.taskBoxSelectors.activeTimer).not.toBeExisting()
    // })

    it('Add time positive test', async () => {
        //Hard coding 5 hours :)
        await MainPage.cases.click()
        await MainPage.dashboard.click()
        await expect(MainPage.myNextTasksBtn.toBeExisting())
        await MainPage.taskBoxSelectors.taskActionsBtn.click()
        const currentTime = await MainPage.taskBoxSelectors.trackedTime.getText()
        await MainPage.taskBoxSelectors.taskActions[2].click()
        await expect(MainPage.taskBoxSelectors.addTimeInput).toBeExisting()
        await MainPage.taskBoxSelectors.addTimeInput.setValue(5)
        await expect(MainPage.taskBoxSelectors.addTimeSubmitBtn.toBeClickable())
        await MainPage.taskBoxSelectors.addTimeSubmitBtn.click()
        console.log("boon", await MainPage.taskBoxSelectors.trackedTime.getText())
        const newTime = await MainPage.taskBoxSelectors.trackedTime.getText()
        const matchedTime = currentTime + 5
        await expect(matchedTime.toEqual(newTime))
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

        