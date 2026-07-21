const {expect} = require('@playwright/test');

exports.HomePage = class HomePage{
    
    constructor(page){
       this.page = page;
       this.bankmanager_btn = page.getByRole('button', { name: 'Bank Manager Login' });
       this.addcustomer_btn = page.getByRole('button', { name: 'Add Customer' });
       this.firstnameInput = page.getByPlaceholder('First Name');
       this.lastnameInput = page.getByPlaceholder('Last Name');
       this.postCodeInput = page.getByPlaceholder('Post Code');
       this.submit_btn = page.locator('button[type="submit"].btn-default');
       this.customers = page.getByRole('button', { name: 'Customers' });
       this.searchcustomers = page.getByPlaceholder('Search Customer');
       this.delete_btn = page.getByRole('button', { name: 'Delete' });
       
    }

    async gotoHomePage(){
      await this.page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');
      await this.bankmanager_btn.click();
    }

    async addcustomer(FirstName, SecondName, PostCode){
      await this.addcustomer_btn.click();
      await this.firstnameInput.fill(FirstName);
      await this.lastnameInput.fill(SecondName);
      await this.postCodeInput.fill(PostCode);

      this.page.once('dialog', async dialog =>{
         expect(dialog.type()).toContain('alert');
         expect(dialog.message()).toContain('Customer added successfully with customer id');
         await dialog.accept();
      })
       await this.submit_btn.click();
   
       //verify customer added
       await this.customers.click();
       await this.searchcustomers.fill(FirstName);

      const row = this.page.getByRole('row',{name: new RegExp(`^${FirstName} ${SecondName}`)});
      await expect(row).toBeVisible();
      console.log('Add Customer:',row);
    }
    
    async deletecustomer(FirstName, SecondName){
       await this.customers.click();
       await this.searchcustomers.fill(FirstName);
       const row = this.page.getByRole('row',{name: new RegExp(`^${FirstName} ${SecondName}`)});
       await row.getByRole('button',{name : 'Delete'}).click();
       await expect(row).not.toBeVisible();
       console.log('Delete Customer:',row);
    }
    
  }

