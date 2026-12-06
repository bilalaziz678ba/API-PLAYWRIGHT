import { test, expect, request } from '@playwright/test';
import { PageExtensions } from './playwrightextensions';

test('multiple windows flow', async ({ page }) => {
  const pageHelper = new PageExtensions(page);

  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', { name: 'Multiple Windows' }).click();

  await expect(page).toHaveURL(/\/windows$/);
  await expect(page.locator('h3')).toHaveText('Opening a new window');

  const newTab = await pageHelper.clickLinkSwitchToNewTab('Click Here', 10);  
  await newTab.bringToFront();
  
  await newTab.getByRole('heading', { name: 'New Window' }).waitFor({ state: 'visible', timeout: 10000 });

  await expect(page.locator('h3')).toHaveText('Opening a new window');  
 
});

test('verify contact linked to correct account via FetchXML', async ({ page }) => {
  // UI action
  await page.goto('/contacts/new');
  await page.fill('#fullname', 'Jane Doe');
  await page.selectOption('#parentcustomerid', { label: 'Contoso' });
  await page.click('#save');

  // Backend verification via FetchXML join query
  const token = await getDataverseToken();
  const fetchXml = `
    <fetch>
      <entity name="contact">
        <attribute name="fullname" />
        <link-entity name="account" from="accountid" to="parentcustomerid" alias="acc">
          <attribute name="name" />
        </link-entity>
        <filter>
          <condition attribute="fullname" operator="eq" value="Jane Doe" />
        </filter>
      </entity>
    </fetch>
  `;

  const results = await queryWithFetchXml(token, 'contacts', fetchXml);
  expect(results[0]['acc.name']).toBe('Contoso');
});
function getDataverseToken() {
  throw new Error('Function not implemented.');
}

async function queryWithFetchXml(token: string, entitySetName: string, fetchXml: string) {
  const context = await request.newContext({
    baseURL: process.env.DATAVERSE_URL!,
    extraHTTPHeaders: {
      'Authorization': `Bearer ${token}`,
      'OData-MaxVersion': '4.0',
      'OData-Version': '4.0',
      'Accept': 'application/json',
    },
  });

  const encodedFetchXml = encodeURIComponent(fetchXml);
  const response = await context.get(
    `/api/data/v9.2/${entitySetName}?fetchXml=${encodedFetchXml}`
  );

  const data = await response.json();
  return data.value;
}

