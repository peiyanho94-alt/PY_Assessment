const {expect} = require('@playwright/test');

exports.CustomerPage = class CustomerPage{
    
    constructor(page){
       this.page = page;
       this.customer_btn = page.getByRole('button', { name: 'Customer Login' });
       this.selectName = page.locator('#userSelect');
       this.login_btn = page.locator('button[type="submit"].btn-default');
       this.accountno = page.locator('#accountSelect');
       this.depositTab = page.getByRole('button', { name: 'Deposit' });
       this.withdrawlTab = page.getByRole('button', { name: 'Withdrawl' });
       //this.depositTab = page.locator('button[ng-click="deposit()"]');
       //this.withdrawlTab = page.locator('button[ng-click="withdrawl()"]');
       this.transactions_btn = page.getByRole('button', { name: 'Transactions' });
       this.amountInput = page.getByPlaceholder('amount');
       this.deposit_btn = page.locator('button[type="submit"]');
       this.withdrawl_btn = page.locator('button[type="submit"]');

    }

    async gotoCustomerPage(){
      await this.page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');
      await this.customer_btn.click();
      await this.selectName.selectOption({label:'Hermoine Granger'});
      await this.login_btn.click();
      await this.accountno.selectOption({label:'1003'})
    }

   async performtransaction(amount, type){

     const InitialBalance = Number((await this.page.locator('div.center strong').nth(1).textContent()).trim());

   let ExpectedBalance;

   if (type === 'credit') {   
     ExpectedBalance = InitialBalance + amount; 
     console.log('Transaction type:', 'Credit','ExpectedBalance:', ExpectedBalance);

     await this.depositTab.click();
     await this.amountInput.fill(String(amount));
     await this.deposit_btn.click();
     await expect(this.page.getByText('Deposit Successful')).toBeVisible();

   } else if (type === 'debit') {
     ExpectedBalance = InitialBalance - amount;
     console.log('Transaction type:', 'Debit','ExpectedBalance:', ExpectedBalance);

     await this.withdrawlTab.click();
     await this.page.waitForTimeout(1000);
     await this.amountInput.fill(String(amount));
     await this.withdrawl_btn.click();

   } else{
      throw new Error(`Invalid transactions type: ${type}`);
     
   }
     
      const ActualBalance = Number((await this.page.locator('div.center strong').nth(1).textContent()).trim());
      console.log('ActualBalance:', ActualBalance);
      expect(ActualBalance).toBe(ExpectedBalance);

      if(ActualBalance !== ExpectedBalance){
      throw new Error(`Balance mismatch. Expected: ${ExpectedBalance}, Actual: ${ActualBalance}`);
     }

   }
}   
