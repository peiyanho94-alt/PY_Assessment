//const{test, expect}= require('@playwright/test');
const {test, expect} = require('@playwright/test');
const {HomePage} = require('../pages/Q1');
const fs = require('fs');
const testdatapath = 'testdata/userdata.json';
const testData = JSON.parse(fs.readFileSync(testdatapath, 'utf8'))
const configpath = 'testdata/config.json';
const config = JSON.parse(fs.readFileSync(configpath, 'utf8'))

test(`Add and delete Customer from data file`,async({page})=>{
   const home = new HomePage(page);
   await home.gotoHomePage();

for (const user of testData){

   await test.step(`Add Customer : ${user.FirstName} ${user.SecondName}`,async()=>{
     await home.addcustomer(user.FirstName, user.SecondName, user.PostCode);
    });
     //Check if this specific customer is in config.json for deletion
     const shoulddelete = config.customertobedelete.some (c=> c.FirstName === user.FirstName && c.SecondName === user.SecondName);

     if (shoulddelete) {
      await test.step(`Delete Customer : ${user.FirstName} ${user.SecondName}`,async()=>{
       await home.deletecustomer(user.FirstName, user.SecondName);
      });
     }  
    }
});

