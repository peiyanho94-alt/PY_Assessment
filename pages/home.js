import {expect} from '@playwright/test';

exports.HomePage = class HomePage{
    
    constructor(page){
       this.page = page;
       this.bankmanager_button = page.getByRole('button', { name: 'Bank Manager Login' });
       this.addcustomer_button = page.getByRole('button', { name: 'Add Customer' });
       this.firstnameInput = page.getByPlaceholder('First Name');
       this.lastnameInput = page.getByPlaceholder('Last Name');
       this.postCodeInput = page.getByPlaceholder('Post Code');
       this.submitButton = page.locator('button[type="submit"].btn-default');
       this.customers = page.getByRole('button', { name: 'Customers' });
       this.searchcustomers = page.getByPlaceholder('Search Customer');
       this.delete = page.getByRole('button', { name: 'Delete' });
       
    }

    async gotoHomePage(){
      await this.page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');
    }

    async addcustomer(FirstName, SecondName, PostCode){
      await this.bankmanager_button.click();
      await this.addcustomer_button.click();
      await this.firstnameInput.pressSequentially(FirstName);
      await this.lastnameInput.pressSequentially(SecondName);
      await this.postCodeInput.pressSequentially(PostCode);

      this.page.on('dialog', async dialog =>{
         expect(dialog.type()).toContain('alert');
         expect(dialog.message()).toContain('Customer added successfully with customer id');
         await dialog.accept();
      })
       await this.submitButton.click();
   
       //verify customer added
       await this.customers.click();
       await this.searchcustomers.pressSequentially(FirstName);
    //  await this.page.pause();
    }
    async deletecustomer(FirstName, SecondName){
       await this.customers.click();
       await this.searchcustomers.fill('');
       await this.searchcustomers.pressSequentially(FirstName);
       const row = this.page.locator('tr',{hasText : FirstName}).filter({hasText: SecondName});
       await row.getByRole('button',{name : 'Delete'}).click();

       await expect(row).not.toBeVisible();

    }
  }
    
   

