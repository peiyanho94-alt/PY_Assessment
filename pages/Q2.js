const {expect} = require('@playwright/test');

exports.CustomerPage = class CustomerPage{
    
    constructor(page){
       this.page = page;
       this.customer_btn = page.getByRole('button', { name: 'Customer Login' });
       this.selectName = page.locator('#userSelect');
       this.login_btn = page.locator('button[type="submit"].btn-default');
       this.accountno = page.locator('#accountSelect');
       this.depositTab = page.getByRole('button', { name: 'Deposit' }).first();
       this.withdrawl = page.getByRole('button', { name: 'Withdrawl' });
       this.transactions_btn = page.getByRole('button', { name: 'Transactions' });
       this.amountInput = page.getByPlaceholder('amount');
       this.deposit_btn = page.locator('button[type="submit"]');
       this.withdrawl_btn = page.locator('button[type="submit"].btn-default');
    }

    async gotoCustomerPage(){
      await this.page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');
      await this.customer_btn.click();
      await this.selectName.selectOption({label:'Hermoine Granger'});
      await this.login_btn.click();
      await this.accountno.selectOption({label:'1003'})
    }

   async performtransaction(amount, type){

   if (type === 'Credit') {

     const InitialBalance = Number((await this.page.locator('div.center strong').nth(1).textContent()).trim());

     await this.depositTab.click();
     await this.amountInput.fill(String(amount));
     await this.deposit_btn.click();
   
     const expectedValue = InitialBalance + amount; 

     const balanceValue = Number((await this.page.locator('div.center strong').nth(1).textContent()).trim());
     console.log(balanceValue); 

     if(balanceValue !== expectedValue){
      throw new Error(`Balance mismatch. Expected: ${expectedValue}, Actual: ${balanceValue}`);
     }
     
   } else if (type === 'Debit') {

     const InitialBalance = Number((await this.page.locator('div.center strong').nth(1).textContent()).trim());

     await this.withdrawl.click();
     await this.amountInput.fill(String(amount));
     await this.withdrawl_btn.click();
     
     const expectedValue = InitialBalance - amount;

     const balanceValue = Number((await this.page.locator('div.center strong').nth(1).textContent()).trim());
     console.log(balanceValue); 

     if(balanceValue !== expectedValue){
      throw new Error(`Balance mismatch. Expected: ${expectedValue}, Actual: ${balanceValue}`);
     }

   } else{
      throw new Error('Invalid data: ${type}');
      console.log('Invalid data: ${type}');
   }
}
}
    
   

