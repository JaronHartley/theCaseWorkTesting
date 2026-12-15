import { expect } from '@wdio/globals';
import MainPage from '../pageobjects/main.js';
import MyTasks from '../pageobjects/myTasks.js';
import Credentials from '../pageobjects/credentials.js';

describe('My Next Tasks', () => {

    it('login', async () => {
        await MainPage.websiteURL();
        await MainPage.login(Credentials.user, Credentials.pass);

    })
    

    it('Should be able to open and close dropdowns', async () => {
        //Test dropdown menus open correctly
         await expect(await MyTasks.dropdownTestFunc()).toBe(true)
})

    it('Click on each filter option.', async () => {
        await expect(await MyTasks.filterFunc(MyTasks.tasksCaseFilter)).toBe(true)
    })

    it('Click on each sort option', async () => {
        await expect(await MyTasks.filterFunc(MyTasks.sortButton)).toBe(true)
    })

    it('Test the info button next to the Tasks tabs', async () => {
        await expect(await MyTasks.infoButtonFunc()).toBe(true)
    })

    // it('Count all tasks, and confirm that all task tab correctly displays them.', async () => {
        
    //     await expect(await MyTasks.countAllTasksFunc("Jaron Hartley")).toBe(true)

    // })

    // it('Count all "Next Tasks" and confirm that they are correctly displayed.', async () => {
        
    //     await expect(await MyTasks.countNextTasksFunc("Jaron Hartley")).toBe(true)

    // })

    it('Add Task Button positive test', async () => {
        //The expector is hardcoded, and needs to be changed to the argument you enter.
        
        
        await expect(await MyTasks.addTask({
            title: "Woobly Doobly3",
            assignedTo: "Luis Mosqueda",
            description: "Super Duper woobly",
            results: "Done so so well",
            billable: true,
            category: "Fancy Pancy",
            effort: 67,
            caseName: "Another new case",
            comment: "You did so so very well"
        })).toBe(true)
        
    })

    it('Add Task Button negative test', async () => {
        //Same function but leaving out the required fields to fail
        await MainPage.dashboard.click()
        await MainPage.addTaskButton.click()

        await MainPage.addTask({
            assignedTo: "Luis Mosqueda",
            results: "Done so so well",
            billable: true,
            category: "Fancy Pancy",
            effort: 67,
            comment: "Super duper"
        })
        await MainPage.addTaskSelectors.details.click()
        await expect($$('//div[@role="alert"]')).toBeElementsArrayOfSize(3)
        await expect(MainPage.addTaskSelectors.submitBtn).not.toBeClickable()
    })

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
        await MainPage.addTime(5)
        
        
    })

})