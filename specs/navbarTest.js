import { expect } from '@wdio/globals';
import Navbar from '../pageobjects/navbar.js';
import Credentials from '../pageobjects/credentials.js';

describe('NavBar', () => {

    it('Login', async () => {
        await Navbar.websiteURL();
        await Navbar.login(Credentials.user, Credentials.pass);
    })

    it('should correctly navigate through the quick nav bar', async () => {
        
        await expect(await Navbar.clickEachNavBarButton() && await Navbar.collapseExpandTest()).toBe(true)  

    })

    it('The 5 most recent cases should be shown in the recent cases dropdown', async () => {

        await expect(await Navbar.recentCasesDropdownTest()).toBe(true)

    })
})



        