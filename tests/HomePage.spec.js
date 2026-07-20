//const{test, expect}= require('@playwright/test');
import {test, expect} from '@playwright/test';
import {HomePage} from '../pages/home'
import fs from 'fs';
const testdatapath = 'testdata/data.json';
const testData = JSON.parse(fs.readFileSync(testdatapath, 'utf8'))
const configpath = 'testdata/config.json';
const config = JSON.parse(fs.readFileSync(configpath, 'utf8'))

// test('test', async ({page})=>{

for (const user of testData){

  test(`Add Customer from data file : ${user.FirstName}${user.SecondName}`,async({page})=>{
     const home = new HomePage(page);
     await home.gotoHomePage();
     await home.addcustomer(user.FirstName, user.SecondName, user.PostCode);

     //Check if this specific customer is in config.json for deletion
     const shoulddelete = config.customertobedelete.some (c=> c.FirstName === user.FirstName && c.SecondName === user.SecondName);

     if (shoulddelete) {
       await home.deletecustomer(user.FirstName, user.SecondName);
     }
     
      });
}
