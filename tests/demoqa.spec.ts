import{test,expect} from "@playwright/test";
test.skip('text box',async({page})=>{
    await page.goto('https://demoqa.com/text-box');
    await page.fill('input[id="userName"]',"sumathi");
    await page.getByPlaceholder('name@example.com').fill('sumathi@gmail.com');
    await page.locator('#currentAddress').fill('loona street,moon.');
    await page.locator('#permanentAddress').fill('loona street 2,moon.');
    await page.getByRole('button',{name:"Submit"}).click();}


)
test.skip('checkbox',async({page})=>{
    await page.goto('https://demoqa.com/checkbox');
    await page.locator('span').and(page.locator('.rc-tree-switcher.rc-tree-switcher_close')).click();
   await expect(page.getByText('Desktop')).toBeVisible();
   await page.locator('span').and(page.locator('.rc-tree-switcher.rc-tree-switcher_close')).nth(1).click();
   await expect(page.locator('span').and(page.getByText('WorkSpace'))).toBeVisible();
   await page.locator('span').and(page.locator('.rc-tree-switcher.rc-tree-switcher_close')).nth(1).click();
   await expect(page.getByText('React')).toBeVisible();
   await page.getByRole('checkbox').and(page.locator('.rc-tree-checkbox')).nth(4).check();
   await expect(page.getByText('You have selected :react')).toBeVisible();
})
//if you could see space in between class without - use . and fill the gap 
//even though it is taken from dom (without the dot test get fails)
//rc-tree-switcher rc-tree-switcher_close  (changed to) rc-tree-switcher.rc-tree-switcher_close

test.skip('radio button',async({page})=>{
    await page.goto('https://demoqa.com/radio-button');
    await page.getByLabel('Yes').check();
    await expect(page.getByText('You have selected Yes')).toBeVisible();
    await page.getByText('Impressive').check();
    await expect(page.getByText('You have selected Impressive')).toBeVisible();
    await expect(page.getByLabel('Yes')).not.toBeChecked();
    await expect(page.getByLabel('No')).toBeDisabled();
})

//if uncheck doesn't work use not to be checked
test.skip('web table',async({page})=>{
    await page.goto('https://demoqa.com/webtables');

    await page.getByRole('button',{name:'Add'}).click();
    await page.getByPlaceholder('First Name').fill('subha');
    await page.locator('#lastName').fill('luna');
    await page.locator('#userEmail').fill('luna@gmail.com');
    await page.locator('#age').fill('25');
    await page.locator('#salary').fill('30000');
    await page.locator('#department').fill('qa');
    await page.locator('#submit').click();
    
    //add entry in the table by using add button
    const row = page.getByRole('row').filter({ hasText: 'subha' });
    await expect(row).toHaveCount(1);

})



//search in web table -for row
test.skip('search particular row in the web table',async({page})=>{
    await page.goto('https://demoqa.com/webtables');
    await page.locator('#searchBox').fill('Cierra');
    await page.locator('#basic-addon2').click();
   const cellFiltered = page.getByRole('row').filter({ hasText: 'Cierra' });
await expect(cellFiltered.getByRole('cell').nth(2)).toHaveText('39');
})
// take the matched row specify the cell and its position to get the value of that cell in the row


test.skip('buttons',async({page})=>{
    await page.goto('https://demoqa.com/buttons');
    await page.locator('#doubleClickBtn').dblclick();
    await expect(page.locator('#doubleClickMessage')).toContainText('You have done a double click');
    await expect(page.locator('#rightClickBtn')).toBeEnabled();
    await page.locator('#rightClickBtn').click({ button: 'right' });
    
    await expect(page.locator('#rightClickMessage')).toContainText('You have done a right click');
    const dynamicClickButton = page.getByRole('button', { name: 'Click Me', exact: true });
    await expect(dynamicClickButton).toBeEnabled();
    await dynamicClickButton.click();
    await expect(page.locator('#dynamicClickMessage')).toContainText('You have done a dynamic click');
})
//nth -from dom position of the element ,not from ctrl+f shown order

test.skip('links-new tab',async({page,context})=>{
    await page.goto('https://demoqa.com/links');
    const [newPage]=await Promise.all([context.waitForEvent('page'),page.locator('#simpleLink').click()]);
     await newPage.waitForLoadState();
     await expect(newPage).toHaveURL('https://demoqa.com/');

//context for catching new tab
//use await before promise.all
//waitforevent(page)-wait for new tab to open-url navigation
//waitforloadstate()-wait for new tab to load contents
})

test.skip('links giving https response code with direct ui click',async({page})=>{
    await page.goto('https://demoqa.com/links');
    await page.locator('#created').click();
    await expect(page.locator('#linkResponse')).toContainText('201');
//to contain text is for partial match

})
test('links, broken,image',async({page})=>{
    await page.goto('https://demoqa.com/broken');
    const images=page.locator('img');
    const naturalWidths=await images.evaluateAll((imgs)=>imgs.map(img=>(img as HTMLImageElement).naturalWidth))
    console.log(naturalWidths);
    const completeImage=await images.evaluateAll(imgs=>imgs.map(img=>(img as HTMLImageElement).complete))
    console.log(completeImage);
    //take care of the brackets(within map bracket)complete,naturalWidth works on a single element only
    //not on array/more than one element 
    


})
