import { browser, expect } from '@wdio/globals';
import Navbar from '../pageobjects/navbar.js';
import CaseFilters from '../pageobjects/caseFilters.js';
import Credentials from '../pageobjects/credentials.js';


describe('Case Filters Menu', () => {

    it('login', async () => {
        await Navbar.websiteURL();
        await Navbar.login(Credentials.user, Credentials.pass);

    })

    it('Tests the application and removal of filters.', async () => {

        //the +N overflow button does not reliably appear in a maximized (1920px) window
        await browser.setWindowSize(1280, 860)
        try {
            await expect(await CaseFilters.addAndRemoveFilters()).toBe(true)
        } finally {
            //put the window back so the other tests run maximized
            await browser.maximizeWindow()
        }

    })

    it('Should open and close the filter dropdowns', async () => {
        
        await expect(await CaseFilters.openAndClose()).toBe(true)

    })


    it('Should correctly single out a case using the filters', async () => {
    
        await expect(await CaseFilters.applyFilterCase()).toBe(true)
        
    })
    
    it('Should correctly display no matching cases when filters have no relevant cases.', async () => {
    
            await expect(await CaseFilters.filterNoCase()).toBe(true)
        
    })

    it('Filters menu should close be able to be closed using both the close button and clicking out of it', async () => {
        
        await expect(await CaseFilters.closeFilterMenu()).toBe(true)

    })

    
    
})