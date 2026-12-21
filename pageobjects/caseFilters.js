import { $ } from '@wdio/globals'
import MainPage from '../pageobjects/main.js';

class CaseFilters {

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

    addAndRemoveFilters = async () => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await this.mainFilterButton.click()
    
        //Apply every filter confirm they are applied and that the filter overflow is displayed
        let appliedFilters = 0;
    
        for (let x = 1; x <= 4; x++) {
    
            await $(`(//div[@class="fui-Accordion"]/div[${x}])`).click()
        
            const buttons = await $$(`(//div[@class="fui-Accordion"]/div[${x}]//button)`)
            
                for (let i = buttons.length - 1; i >= 1; i--) {
                    await buttons[i].click()
                    appliedFilters++
            }    
        }
        await expect(await this.filterTagCount.length).toEqual(appliedFilters);
        await expect(this.filterTags).toBeExisting();
        await expect(this.filterOverflow).toBeExisting();
    
        //Clicking on the filter overflow displays the rest of the filters that are applied
        await this.filterOverflow.click();
        await expect(this.filterOverflowOpen).toBeExisting();
    
        //Clear all filters button test
        await this.mainFilterButton.click();
        await this.clearAllFiltersButton.click();
        await expect((await this.filterTagCount).length).toEqual(0);
    
        //Add filters again to check the other removal method of clicking each filter
        for (let x = 1; x <= 4; x++) {
    
            await $(`(//div[@class="fui-Accordion"]/div[${x}])`).click();
            
        
            const buttons = await $$(`(//div[@class="fui-Accordion"]/div[${x}]//button)`);
            
                for (let i = buttons.length - 1; i >= 1; i--) {
                    await buttons[i].click();       
                }
        } 
        //Remove filters by clicking each one
        while (await this.filterTagCount.length > 0) {
            await this.firstFilterTag.click()
        }
        await expect(await this.filterTagCount.length).toEqual(0)
        return true
    }

    openAndClose = async () => {

        await MainPage.navBarButtonSelectors("/cases").click()
        await this.mainFilterButton.click();
        for (let x = 4; x >= 1; x--) {
            await this.filterCategories(x).click();
            await expect(this.filterDropwdownOpen).toBeExisting();
            await this.filterCategories(x).click();
            await expect(await this.filterDropdownsClosed.length).toEqual(4);
        }
        return true
    }

    applyFilterCase = async () => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await this.mainFilterButton.click()
        await this.clearAllFiltersButton.click()
        const caseName = await this.filterCase("theCase(Doesn't)Work", "Eliana Healy", "Frodo Baggins", "Completed")
        const rows = await $$('//div[@role="row"]')
        const caseNameChecker = await rows[1].getText()
        await expect(rows.length).toEqual(2)
        await expect(caseNameChecker.includes(caseName)).toBe(true)
        return true
    }

    filterNoCase = async () => {
        //Apply filters to return no cases. I'm hard coding for simplicity
        await MainPage.navBarButtonSelectors("/cases").click()
        await this.mainFilterButton.click()
        await this.clearAllFiltersButton.click()
        await expect((await this.filterTagCount).length).toEqual(0)
        await this.filterCase(null, "bob")
        const rows = await $$('//div[@role="row"]')
        const filter = await this.firstFilterTag.getText()

        await expect(rows.length).toEqual(1)
        await expect(filter.includes("bob")).toBe(true)
        return true
    }

    closeFilterMenu = async () => {
        await MainPage.navBarButtonSelectors("/cases").click()
        await this.mainFilterButton.click()
        await expect(this.filtersMenuOpen).toBeExisting()
        await MainPage.navBarButtonSelectors("/cases").click()
        await expect(this.filtersMenuOpen).not.toBeExisting()
        await this.mainFilterButton.click()
        await expect(this.filtersMenuOpen).toBeExisting()
        await this.closeFiltersBtn.click()
        await expect(this.filtersMenuOpen).not.toBeExisting()
        return true
    }

}

export default new CaseFilters();