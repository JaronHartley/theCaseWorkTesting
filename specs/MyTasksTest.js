import { expect } from '@wdio/globals';
import MainPage from '../pageobjects/main.js';
import MyTasks from '../pageobjects/myTasks.js';
import Credentials from '../pageobjects/credentials.js';

describe('My Next Tasks', () => {

    it('login', async () => {
        await MainPage.websiteURL();
        await MainPage.login(Credentials.user, Credentials.pass);

    })
    

//     it('Should be able to open and close dropdowns', async () => {
//         //Test dropdown menus open correctly
//          await expect(await MyTasks.dropdownTestFunc()).toBe(true)
// })

//     it('Click on each filter option.', async () => {
//         await expect(await MyTasks.filterFunc(MyTasks.tasksCaseFilter)).toBe(true)
//     })

//     it('Click on each sort option', async () => {
//         await expect(await MyTasks.filterFunc(MyTasks.sortButton)).toBe(true)
//     })

//     it('Test the info button next to the Tasks tabs', async () => {
//         await expect(await MyTasks.infoButtonFunc()).toBe(true)
//     })

//     it('Count all tasks, and confirm that all task tab correctly displays them.', async () => {
        
//         await expect(await MyTasks.countAllTasksFunc("Jaron Hartley")).toBe(true)

//     })

//     it('Count all "Next Tasks" and confirm that they are correctly displayed.', async () => {
        
//         await expect(await MyTasks.countNextTasksFunc("Jaron Hartley")).toBe(true)

//     })

//     it('Add Task Button positive test', async () => {
        
        
//         await expect(await MyTasks.addTask({
//             title: "Woobly Doobly3",
//             assignedTo: "Luis Mosqueda",
//             description: "Super Duper woobly",
//             results: "Done so so well",
//             billable: true,
//             category: "Fancy Pancy",
//             effort: 67,
//             caseName: "Another new case",
//             comment: "You did so so very well"
//         })).toBe(true)
        
//     })

//     it('Add Task Button negative test', async () => {
//         //Same function but leaving out the required fields to fail

//         await MyTasks.addTaskNegative({
//             assignedTo: "Luis Mosqueda",
//             results: "Done so so well",
//             billable: true,
//             category: "Fancy Pancy",
//             effort: 67,
//             comment: "Super duper"
//         })
//         await expect($$('//div[@role="alert"]')).toBeElementsArrayOfSize(3)
//         await expect(MyTasks.addTaskSelectors.submitBtn).not.toBeClickable()
//     })

//     it('Start and stop the timer', async () => {
        
//         await expect(await MyTasks.timerStartStop()).toBe(true)

//     })

//     it('Add time positive test', async () => {
    
//         await expect(await MyTasks.addTime(5)).toBe(true)
          
//     })

//     it('Add time negative test', async () => {

//         await expect(await MyTasks.addTimeNegative("asdf")).toBe(true)

//     })

    // it('Edit task positive test', async () => {
    //     //doesnt work still need help

    //     await expect(await MyTasks.editTask({
    //         descritption: "Scoobly Doobly woobly boobly",
    //         results: "Found him",
    //         billable: true,
    //         category: "Fancy Pancy",
    //         effort: 67,
    //         comment: "Shaggy is really hungry"
    //     })).toBe(true)
    // })

    it('Complete and close tasks test', async () => {

        await expect(await MyTasks.completeTask()).toBe(true)
        await expect(await MyTasks.closeTask()).toBe(true)
        

    })







})