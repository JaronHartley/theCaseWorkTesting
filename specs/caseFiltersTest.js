// import { expect } from '@wdio/globals';
// import MainPage from '../pageobjects/main.js';
// import CaseFilters from '../pageobjects/caseFilters.js';
// import Credentials from '../pageobjects/credentials.js';


// describe('Case Filters Menu', () => {

//     it('login', async () => {
//         await MainPage.websiteURL();
//         await MainPage.login(Credentials.user, Credentials.pass);

//     })

//     it('Tests the application and removal of filters.', async () => {

//         await expect(await CaseFilters.addAndRemoveFilters()).toBe(true)

//     })

//     it('Should open and close the filter dropdowns', async () => {
        
//         await expect(await CaseFilters.openAndClose()).toBe(true)

//     })


//     it('Should correctly single out a case using the filters', async () => {
    
//         await expect(await CaseFilters.applyFilterCase()).toBe(true)
        
//     })
    
//     it('Should correctly display no matching cases when filters have no relevant cases.', async () => {
    
//             await expect(await CaseFilters.filterNoCase()).toBe(true)
        
//     })

//     it('Filters menu should close be able to be closed using both the close button and clicking out of it', async () => {
        
//         await expect(await CaseFilters.closeFilterMenu()).toBe(true)

//     })

    
    
// })