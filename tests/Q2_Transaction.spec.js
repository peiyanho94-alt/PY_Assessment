const {test, expect} = require('@playwright/test');
const {CustomerPage} = require('../pages/Q2');
const fs = require('fs');

const amountdatapath = 'testdata/amountdata.json';
const amountData = JSON.parse(fs.readFileSync(amountdatapath, 'utf8'))

test(`Verify current balance of account`,async({page})=>{
    const Customer = new CustomerPage(page);
    await Customer.gotoCustomerPage();

 for (const entry of amountData){
  await test.step(`Transaction : ${entry.amount} ${entry.type}`,async()=>{
    await Customer.performtransaction(entry.amount, entry.type);
       });   
  }
});


