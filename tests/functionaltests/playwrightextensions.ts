import { Page, expect, Locator } from '@playwright/test';

import { env } from 'process';
import { faker } from '@faker-js/faker';
import { stat } from 'fs';
import { error } from 'console';
type AriaRole = Parameters<Page['getByRole']>[0];


export class PageExtensions {
    
      
  
    constructor(private page: Page) { } 

 async navigateToUrl(urlPath: string): Promise<void> {
    await this.page.context().clearCookies();
    if (!urlPath || urlPath.length === 0) {
      throw new Error('URL is empty');
    }
    await this.page.goto(urlPath);
  }

    async findElementbyRole(role: AriaRole, name: string, timeoutseconds: number = 10): Promise<Locator> {
    const locator = this.page.getByRole(role, { name });  
    const timeoutsec = 1000 * timeoutseconds;   
    await expect(locator).toBeVisible({timeout: timeoutsec})      
    return locator;
}

 async findElementbyPlaceholder(placeholder: string, timeoutseconds: number = 5): Promise<Locator> {
    const locator = this.page.getByPlaceholder(placeholder);  
    const timeoutsec = 1000 * timeoutseconds;    
    await expect(locator).toBeVisible({timeout: timeoutsec})     
    return locator;
}

   async findElementbySelector(selector: string, timeoutseconds: number = 5): Promise<Locator> {
    const locator = this.page.locator(selector); 
    const timeoutsec = 1000 * timeoutseconds;    
    await expect(locator).toBeVisible({timeout: timeoutsec})       
    return this.page.locator(selector);
  }

  async ClickElementWhenReady(role: AriaRole, name: string,timeoutseconds: number = 10)  {
    
    const locator = this.page.getByRole(role, { name }); 
    const timeoutsec = 1000 * timeoutseconds;       
    
    try {
            await expect(locator).toBeVisible({timeout: timeoutsec})  
            await locator.click();
        } catch {
            throw new Error(`Element: '${name}' was not found within timeout`);
        }  
   }

   static async ClickButtonWhenReady(page: Page, name: string,timeoutseconds: number = 10)  {
    let locator = page.getByRole('button', { name }).first(); 
    let timeoutsec = 1000 * timeoutseconds;       
    
    try {
            await expect(locator).toBeVisible({timeout: timeoutsec})  
            await locator.click();
        } catch {
            throw new Error('Element was not found within timeout');
        }  
   }

   async ElementbyRoleVisible(role: AriaRole, name: string, timeoutseconds: number = 10) 
    {
    const locator = this.page.getByRole(role, { name }).first();  
    const timeoutsec = 1000 * timeoutseconds;   
    await expect(locator).toBeVisible({timeout: timeoutsec})  
     
    }

    async ElementbyRoleNotVisible(role: AriaRole, name: string, timeoutseconds: number = 10) 
    {
    const locator = this.page.getByRole(role, { name }).first();  
    const timeoutsec = 1000 * timeoutseconds;   
    await expect(locator).not.toBeVisible({timeout: timeoutsec})   
     
    }

    async waitElementUntilReady(locator: Locator, timeoutseconds: number = 1): Promise<void> {
    await expect(locator).toBeVisible(({ timeout: 1000 * timeoutseconds }));
    await locator.waitFor({ state: 'visible', timeout: 1000 * timeoutseconds });
    await expect(locator).toBeEnabled();
    await locator.hover();
    }

    async VerifyPageheading(name: string, timeoutseconds: number = 5): Promise<void> {
    const heading = this.page.getByRole('heading', { name , level: 1 })
    .or(this.page.getByRole('heading', { name , level: 2 }))
    .or(this.page.locator('h3', { hasText: name }));
    await expect(heading).toBeVisible({ timeout: 1000 * timeoutseconds});
    }

    async clickLinkSwitchToNewTab(linkName: string, timeoutseconds: number = 10): Promise<Page> {
        const locator = this.page.getByRole('link', { name: linkName }).first();
        
        const timeoutMs = timeoutseconds * 1000;
        try {
            await expect(locator).toBeVisible({ timeout: timeoutMs });             
        } catch 
        {
            console.log(`Link element: '${linkName}' was not found within timeout`);
            throw new Error(`Link element: '${linkName}' was not found within timeout`);
        }  
       
        const [newTab] = await Promise.all([
             this.page.waitForEvent('popup'),           
            locator.click(),
        ]);  
        newTab.bringToFront();            
        await newTab.waitForLoadState('load', { timeout: timeoutMs });
        await expect(newTab.locator('h1, h2, h3')).toBeVisible();

        this.page.locator('iframe').first().waitFor({ state: 'visible', timeout: timeoutMs }).catch(() => {
            // Ignore if no iframe is present/visible on the page.
        });

        return newTab;
    }

 }

