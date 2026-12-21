import { $, $$ } from '@wdio/globals'
import { browser } from '@wdio/globals'
import MainPage from '../pageobjects/main.js';

class MyTasks {
    //selectors for My Next Tasks test

    get taskBoxSelectors () {
        return {
            startTimeBtn: $$('//button[@data-testid="timerbar-start-timer-button"]'),
            stopTimeBtn: $('//button[@data-testid="timerbar-stop-timer-button"]'),
            activeTimer: $('//button[@data-testid="menu-active-time-entry-button"]'),
            taskActionsBtn: $$('//button[@data-testid="task-actions-menu-trigger"]'),
            taskActions: $$('//div[@role="menuitem"]'),
            addTimeInput: $('//input[@data-testid="add-timeentry-fortask-hours-input"]'),
            addTimeSubmitBtn: $('//button[@data-testid="add-timeentry-fortask-submit-button"]'),
            trackedTime: $$('//span[@data-testid="timerbar-total-time"]'),
            tasksElementList: $$('//div[contains(@class, "___xw8ayb0 f1e2251h")]/div'),
            addTimeErrorMessage: $('//div[@role="alert"]'),
            taskTitle: $$('//span[contains(@data-testid, "task-control-title")]'),
            cancelAddTime: $('//button[@data-testid="add-timeentry-fortask-cancel-button"]')
        }
    }

    get tasksCaseFilter () {
        return $('//button[@data-testid="tasks-card-case-filter-dropdown"]')
    }

    get sortButton () {
        return $('//button[@data-testid="tasks-card-sort-dropdown"]')
    }
    
    get addTaskButton () {
        return $('//button[@data-testid="tasks-card-add-task-button"]')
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

    get addTaskSelectors () {
        return {
            assignedToDropdown: $('//button[@data-testid="user-filter-menu"]'),
            caseFilterDropdown: $('//button[@data-testid="case-filter-menu"]'),
            description: $('//textarea[@data-testid="task-dialog-textarea"]'),
            title: $('//input[@data-testid="editable-label-title"]'),
            results: $('//textarea[@data-testid="task-dialog-results"]'),
            billable: $('//input[@name="billable"]'),
            deadline: $('//input[@data-testid="task-dialog-datepicker"]'),
            category: $('//input[@name="category"]'),
            effort: $('//input[@name="estimatedHours"]'),
            discussion: $('//button[@value="Discussion"]'),
            details: $('//button[@value="Details"]'),
            comment: $('//textarea[@data-testid="case-note-input"]'),
            submitBtn: $('//button[@data-testid="task-dialog-save-button"]'),
            editTitleBtn: $('//button[@data-testid="editable-label-edit-button-title"]'),
            cancelBtn: $('//button[@data-testid="task-dialog-cancel-button"]'),
            cancelConfirm: $('//button[@data-testid="confirmation-dialog-confirm-button"]')
        }
    }

    getDropdownContents = async (dropdownSelector) => {
        await dropdownSelector.click()
        const listboxId = await dropdownSelector.getAttribute('aria-controls')
        const listbox = await $(`#${listboxId}`)
        const options = await listbox.$$('[role="option"]')
        const contents = []
        
        for (let i = 0; i < options.length; i++) {

            const currentText = await options[i].getText();
            const name = currentText.split('\n').pop().trim();

            contents.push(name)
            }

        await dropdownSelector.click()
        return contents
    }

    getNameFromArray = async (name, array) => {
        let result = ""
        for (let i = 0; i < array.length; i++) {
            if (array[i] === name) {
                result = array[i]
            }
        }
        return result
    }

    addTask = async (task) => {
        const {
            title = "",
            assignedTo,
            description = "",
            results = "",
            billable = false,
            deadline = "",
            category = "",
            effort = 0,
            caseName,
            comment = ""
        } = task;
        //open add task window
        await MainPage.navBarButtonSelectors("/").click()
        await this.addTaskButton.click()

        //title
        await this.addTaskSelectors.title.setValue(title)
        
        //assignedTo
        const values = await this.getDropdownContents(this.addTaskSelectors.assignedToDropdown)
        const assignedUser = await this.getNameFromArray(assignedTo, values)

        await this.addTaskSelectors.assignedToDropdown.click();

        const listboxId = await this.addTaskSelectors.assignedToDropdown.getAttribute('aria-controls');
        const listbox = await $(`#${listboxId}`);
        const options = await listbox.$$('[role="option"]');
        
        if (!assignedUser) {
                throw new Error(`Could not find assigned user: ${assignedTo}`)
            }
        for (let i = 0; i < options.length; i++) {
            const optionText = await options[i].getText()
            
            if (optionText.includes(assignedUser)) {
                await options[i].click()
                break
            }
            }
        await expect(this.addTaskSelectors.assignedToDropdown).toHaveText(assignedTo)

        //description
        await this.addTaskSelectors.description.setValue(description)
        //results
        await this.addTaskSelectors.results.setValue(results)
        //billable
        if (billable) {
            await this.addTaskSelectors.billable.click()
            await expect(this.addTaskSelectors.billable).toBeSelected()
        }
        //deadline
        if (deadline) {
        await this.addTaskSelectors.deadline.click()
        }
        //category
        await this.addTaskSelectors.category.setValue(category)
        //effort
        await this.addTaskSelectors.effort.setValue(effort)
        //Case name
        // Case name
        if (caseName) {
            const values2 = await this.getDropdownContents(this.addTaskSelectors.caseFilterDropdown)
            const assignedCase = await this.getNameFromArray(caseName, values2)

            if (!assignedCase) {
                throw new Error(`Could not find case: ${caseName}`)
            }

        await this.addTaskSelectors.caseFilterDropdown.click()

        const listboxId2 = await this.addTaskSelectors.caseFilterDropdown.getAttribute('aria-controls');
        const listbox2 = await $(`#${listboxId2}`);
        const options2 = await listbox2.$$('[role="option"]');
        for (let i = 0; i < options2.length; i++) {
            const optionText2 = await options2[i].getText()
            
            if (optionText2.includes(assignedCase)){
                await options2[i].click()
                break
            }
            }
        
        await expect(this.addTaskSelectors.caseFilterDropdown).toHaveText(caseName)
        }
        
        //comment
        await this.addTaskSelectors.discussion.click()
        await this.addTaskSelectors.comment.setValue(comment)

        //submit and add task
        await this.addTaskSelectors.submitBtn.click()

        //verification
        await MainPage.navBarButtonSelectors("/cases").click()
        let caseCount = await $$('//div[@role="row"]')
        
        const elementCount = await $$('//div[contains(@class, "f1izfyrr f5pgtk9")]')
        for (let y = 1; y < caseCount.length; y++) {
            const name = await elementCount[0 + (6 * (y - 1))].getText()

            if (name === caseName) {
                await MainPage.caseRows(y + 1).doubleClick()
                await this.caseTasksBtn.click()
                const elementCount = await $$('//div[contains(@class, "f1izfyrr f5pgtk9")]')
                await expect(elementCount[0]).toHaveText(title)
                break
            }
        }
        return true
    }

    addTaskNegative = async (task) => {
        const {
            title = "",
            assignedTo,
            description = "",
            results = "",
            billable = false,
            deadline = "",
            category = "",
            effort = 0,
            caseName,
            comment = ""
        } = task;
        //open add task window
        await MainPage.navBarButtonSelectors("/").click()
        await this.addTaskButton.click()

        //title
        await this.addTaskSelectors.title.setValue(title)
        
        //assignedTo
        const values = await this.getDropdownContents(this.addTaskSelectors.assignedToDropdown)
        const assignedUser = await this.getNameFromArray(assignedTo, values)

        await this.addTaskSelectors.assignedToDropdown.click();

        const listboxId = await this.addTaskSelectors.assignedToDropdown.getAttribute('aria-controls');
        const listbox = await $(`#${listboxId}`);
        const options = await listbox.$$('[role="option"]');
        
        if (!assignedUser) {
                throw new Error(`Could not find assigned user: ${assignedTo}`)
            }
        for (let i = 0; i < options.length; i++) {
            const optionText = await options[i].getText()
            
            if (optionText.includes(assignedUser)) {
                await options[i].click()
                break
            }
            }
        await expect(this.addTaskSelectors.assignedToDropdown).toHaveText(assignedTo)

        //description
        await this.addTaskSelectors.description.setValue(description)
        //results
        await this.addTaskSelectors.results.setValue(results)
        //billable
        if (billable) {
            await this.addTaskSelectors.billable.click()
            await expect(this.addTaskSelectors.billable).toBeSelected()
        }
        //deadline
        if (deadline) {
        await this.addTaskSelectors.deadline.click()
        }
        //category
        await this.addTaskSelectors.category.setValue(category)
        //effort
        await this.addTaskSelectors.effort.setValue(effort)
        //Case name
        if (caseName) {
            const values2 = await this.getDropdownContents(this.addTaskSelectors.caseFilterDropdown)
            const assignedCase = await this.getNameFromArray(caseName, values2)

            if (!assignedCase) {
                throw new Error(`Could not find case: ${caseName}`)
            }

        
        await this.addTaskSelectors.caseFilterDropdown.click()

        const listboxId2 = await this.addTaskSelectors.caseFilterDropdown.getAttribute('aria-controls');
        const listbox2 = await $(`#${listboxId2}`);
        const options2 = await listbox2.$$('[role="option"]');
        for (let i = 0; i < options2.length; i++) {
            const optionText2 = await options2[i].getText()
            
            if (optionText2.includes(assignedCase)){
                await options2[i].click()
                break
            }
            }
        
        await expect(this.addTaskSelectors.caseFilterDropdown).toHaveText(caseName)
        }
        
        //comment
        await this.addTaskSelectors.discussion.click()
        await this.addTaskSelectors.comment.setValue(comment)

        //verification
        await this.addTaskSelectors.details.click()
        //Close add task box
        await this.addTaskSelectors.cancelBtn.click()
        await this.addTaskSelectors.cancelConfirm.click()

    }

    addTime = async (time) => {
        //this function only works with numbers as arguments
        await MainPage.navBarButtonSelectors("/cases").click()
        await MainPage.navBarButtonSelectors("/").click()
        await expect(this.myNextTasksBtn.toBeExisting())
        await this.taskBoxSelectors.taskActionsBtn[0].click()
        const currentTime = Number((await this.taskBoxSelectors.trackedTime[0].getText()).replace(" hrs", ""))
        await this.taskBoxSelectors.taskActions[2].click()
        await expect(this.taskBoxSelectors.addTimeInput).toBeExisting()
        await this.taskBoxSelectors.addTimeInput.setValue(time)
        await expect(this.taskBoxSelectors.addTimeSubmitBtn.toBeClickable())
        await this.taskBoxSelectors.addTimeSubmitBtn.click()
        await browser.pause(1000)// This browser pause is NECESSARY!!!! element does not load otherwise pls forgive me using it
        const rawNewTime = await this.taskBoxSelectors.trackedTime[0].getText()
        const newTime = Number(rawNewTime.replace(" hrs", ""))
        const matchedTime = Number(currentTime) + (time)
        await expect(matchedTime).toEqual(newTime)
        return true
    }

    addTimeNegative = async (invalidTime) => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await MainPage.navBarButtonSelectors("/").click()
        await expect(this.myNextTasksBtn.toBeExisting())
        await this.taskBoxSelectors.taskActionsBtn[0].click()
        await this.taskBoxSelectors.taskActions[2].click()
        await expect(this.taskBoxSelectors.addTimeInput).toBeExisting()
        await this.taskBoxSelectors.addTimeInput.setValue(invalidTime)
        await expect(this.taskBoxSelectors.addTimeErrorMessage).toBeExisting()
        await this.taskBoxSelectors.cancelAddTime.click()
        return true
    }
        

    dropdownTestFunc = async () => {
        await browser.maximizeWindow()
        await MainPage.navBarButtonSelectors("/").click()
        await expect(MainPage.myNextTasks).toBeExisting()
        await this.tasksCaseFilter.click()
        await expect(this.tasksDropdownOpen).toBeExisting()
        await this.sortButton.click()
        await expect(this.tasksDropdownOpen).toBeExisting()
        return true
            }     

    filterFunc = async (filterSelector) => {
        await filterSelector.click()
        const listboxId = await filterSelector.getAttribute('aria-controls')
        const listbox = await $(`#${listboxId}`)
        const options = await listbox.$$('[role="option"]')
        await filterSelector.click()
            
        for (let i = 0; i < options.length; i++) {
            await filterSelector.click()
            const listboxId = await filterSelector.getAttribute('aria-controls')
            const listbox = await $(`#${listboxId}`)
            const currentOptions = await listbox.$$('[role="option"]')
            await currentOptions[i].click()
            await expect(currentOptions[i]).toHaveAttribute('aria-selected', 'true')
            }
        return true
    }

    infoButtonFunc = async () => {
        await MainPage.navBarButtonSelectors("/").click()
        await this.infoButton.click()
        await expect(this.infoButtonPopup.toBeExisting())
        return true
    }

    countAllTasksFunc = async (username) => {
        // You can only the user that you are logged in as as a parameter otherwise this will not work
        let myOpenTasks = 0
        await MainPage.navBarButtonSelectors("/cases").click()
        const caseCount = await $$('//div[@role="row"]')

        for (let i = 2; i < caseCount.length; i++) {
            await MainPage.navBarButtonSelectors("/cases").click();
            await MainPage.caseRows(i).doubleClick();
            await this.caseTasksBtn.click();
            let previousCount = -1;
            let currentCount = 0;
            await browser.waitUntil(async () => {
                currentCount = (await $$('//div[@role="row"]')).length;
                if (currentCount === previousCount) {
                    return true;
                }
                previousCount = currentCount;
                return false;
            }, {
                timeout: 5000,
                interval: 1500,
                timeoutMsg: 'Task list did not stabilize'
            });

            let taskCount = await $$('//div[@role="row"]')

            if (taskCount.length > 1) {
                const elementCount = await $$('//div[contains(@class, "f1izfyrr f5pgtk9")]');

                for (let y = 1; y < taskCount.length; y++) {
                    const status = await elementCount[2 + (8 * (y - 1))].getText()
                    const name = await elementCount[5 + (8 * (y - 1))].getText()

                    if (status === "Open" && name === username) {
                        myOpenTasks += 1
                    }
                }
            }
        }
        await MainPage.navBarButtonSelectors("/").click()
        await this.allMyTasksBtn.click()
        const first = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
        await first[0].waitForExist({timeout: 5000})
        const allMyTasks = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
        await expect(myOpenTasks).toEqual(allMyTasks.length)
        return true
    }

    countNextTasksFunc = async (username) => {
        // You can only the user that you are logged in as as a parameter otherwise this will not work
        let myOpenTasks = 0
        await MainPage.navBarButtonSelectors("/cases").click()
        const caseCount = await $$('//div[@role="row"]')

        for (let i = 2; i < caseCount.length; i++) {
            await MainPage.navBarButtonSelectors("/cases").click();
            await MainPage.caseRows(i).doubleClick();
            await this.caseTasksBtn.click();
            let previousCount = -1;
            let currentCount = 0;
            await browser.waitUntil(async () => {
                currentCount = (await $$('//div[@role="row"]')).length;
                if (currentCount === previousCount) {
                    return true;
                }
                previousCount = currentCount;
                return false;
            }, {
                timeout: 5000,
                interval: 1500,
                timeoutMsg: 'Task list did not stabilize'
            });

            let taskCount = await $$('//div[@role="row"]')

            if (taskCount.length > 1) {
                const elementCount = await $$('//div[contains(@class, "f1izfyrr f5pgtk9")]');

                for (let y = 1; y < taskCount.length; y++) {
                    const status = await elementCount[2 + (8 * (y - 1))].getText()
                    const name = await elementCount[5 + (8 * (y - 1))].getText()
                    const milestone = await elementCount[4 + (8 * (y - 1))].getText()

                    if (status === "Open" && name === username && milestone !== "") {
                        myOpenTasks += 1
                    }
                }
            }
        }
        await MainPage.navBarButtonSelectors("/").click()
        await this.myNextTasksBtn.click()
        const tasksElements = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
        await tasksElements[0].waitForExist({timeout: 5000})
        const allMyTasks = await $$('//div[contains(@class, "___17ziir3 f17msyar f22iagw")]')
        await expect(myOpenTasks).toEqual(allMyTasks.length)
        return true
    }

    timerStartStop = async () => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await MainPage.navBarButtonSelectors("/").click()
        await expect(this.myNextTasksBtn.toBeExisting())
        await this.taskBoxSelectors.startTimeBtn[0].click()
        await expect(this.taskBoxSelectors.activeTimer.toBeExisting())
        await this.taskBoxSelectors.stopTimeBtn.click()
        await expect(this.taskBoxSelectors.activeTimer).not.toBeExisting()
        return true
    }

    editTask = async (task) => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await MainPage.navBarButtonSelectors("/").click()
        await expect(this.myNextTasksBtn).toBeExisting()
        await this.taskBoxSelectors.taskActionsBtn[0].click()
        await this.taskBoxSelectors.taskActions[3].click()
        const {
            title,
            description,
            results,
            billable,
            deadline,
            category,
            effort,
            comment
        } = task;

        //title
        if (title !== undefined) {await this.addTaskSelectors.title.setValue(title)}
        //description
        if (description !== undefined) {
            await this.addTaskSelectors.description.clearValue()
            await this.addTaskSelectors.description.setValue(description)
        }
        //results
        if (results !== undefined) {await this.addTaskSelectors.results.setValue(results)}
        //billable
        if (billable) {
            if (!await this.addTaskSelectors.billable.isSelected()) {
            await this.addTaskSelectors.billable.click()
            await expect(this.addTaskSelectors.billable).toBeSelected()
            }
        }
        //deadline
        if (deadline) {
        await this.addTaskSelectors.deadline.click()
        }
        //category
        if (category !== undefined) {await this.addTaskSelectors.category.setValue(category)}
        //effort
        if (effort !== undefined) {await this.addTaskSelectors.effort.setValue(effort)}       
        //comment
        if (comment !== undefined) {
            await this.addTaskSelectors.discussion.click()
            await this.addTaskSelectors.comment.setValue(comment)
        }
        //submit 
        await expect(this.addTaskSelectors.submitBtn.isClickable())
        await this.addTaskSelectors.submitBtn.click()
        //verification 
        await MainPage.navBarButtonSelectors("/").click()
        for (let i = 0; i < 2; i++) {
            if (i = 0) { await this.myNextTasksBtn.click()}
            if (i = 1) {await this.allMyTasksBtn.click()}
            let taskCount = await this.taskBoxSelectors.tasksElementList
            
            const elementCount = await this.taskBoxSelectors.taskTitle
            for (let y = 0; y < taskCount.length; y++) {
                await expect(elementCount[y]).toHaveText(title)
            }
        }
        return true
    }

    completeTask = async () => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await MainPage.navBarButtonSelectors("/").click()
        await browser.pause(1000)
        const taskCount = await this.taskBoxSelectors.tasksElementList.length
            //This pause is also essential tasks just do not load immediately
        if (taskCount >= 1) {
            await this.taskBoxSelectors.taskActionsBtn[0].click()
            await this.taskBoxSelectors.taskActions[4].click()
            const newTaskCount = await this.taskBoxSelectors.tasksElementList.length
            await expect(newTaskCount).toEqual(taskCount - 1)
            return true
        } else {
            return "No tasks to complete"
        }
    }

    closeTask = async () => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await MainPage.navBarButtonSelectors("/").click()
        await browser.pause(1000)
        const taskCount = await this.taskBoxSelectors.tasksElementList.length
            //This pause is also essential tasks just do not load immediately
        if (taskCount >= 1) {
            await this.taskBoxSelectors.taskActionsBtn[0].click()
            await this.taskBoxSelectors.taskActions[5].click()
            const newTaskCount = await this.taskBoxSelectors.tasksElementList.length
            await expect(newTaskCount).toEqual(taskCount - 1)
            return true
        } else {
            return "No tasks to close"
        }
    }



}

export default new MyTasks();