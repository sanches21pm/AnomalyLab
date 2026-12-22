import {chromium} from 'playwright';import{mkdir}from'node:fs/promises';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{const response=await page.goto('http://127.0.0.1:3100',{waitUntil:'networkidle'});if(response?.status()!==200)throw Error('SSG page returned non-200 status');await page.getByRole('heading',{name:'Research analytics overview'}).waitFor();await page.getByRole('button',{name:'Show SSG details'}).click();await page.getByRole('status').waitFor();if(errors.length)throw Error('Hydration/runtime errors: '+errors.join('; '));await mkdir('../../artifacts/lighthouse',{recursive:true});await page.screenshot({path:'../../artifacts/lighthouse/ssg-hydrated.png',fullPage:true});console.log('Next SSG HTML and interactive hydration verified.')}finally{await browser.close()}
