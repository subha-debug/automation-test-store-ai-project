import{test,expect} from "@playwright/test";
test('form automation',async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form');
    await page.locator('#firstName').fill('samhitha');
    await page.getByPlaceholder('Last Name').fill('reshma');
    await page.locator('#userEmail').fill('samhitha@example.com');
    await page.getByLabel('Female').check();
    await page.getByPlaceholder('Mobile Number').fill('1234567890');
    await page.locator('#dateOfBirthInput').click();
    //should not delete or erase the current date the page becomes blank
    await page.locator('.react-datepicker__year-select').selectOption('2025');
    await page.locator('.react-datepicker__month-select').selectOption('December');
    await page.locator("//div[text() ='22']").click();
    await page.locator('#subjectsInput').fill('maths')
    await page.locator('#subjectsInput').press('Enter');
    await page.locator('#subjectsInput').fill('english')
    await page.locator('#subjectsInput').press('Enter');
    await page.locator('#hobbies-checkbox-2').check();
    await page.locator('#uploadPicture').setInputFiles('/home/subha/Documents/day1/final project-assignment 6 copy.xlsx')
    await page.locator('#currentAddress').fill('surakusi,karaikal');
    await page.locator('#state').click();
    await page.getByText('Uttar Pradesh').click();
    await page.locator('#city').click();
    await page.getByText('Agra').click();
    await page.locator('#submit').click();
      await expect(page.locator('#example-modal-sizes-title-lg')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#example-modal-sizes-title-lg')).not.toBeVisible();
})