import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { copyPage } from '../theme.mjs';
const modes=process.argv[2]?[process.argv[2]]:['compiled','runtime'];
const base=process.env.URL||'http://localhost:4182/';
const entries=JSON.parse(fs.readFileSync('docs/.vitepress/theme/data.json')).filter(x=>x.kind);
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
let failures=0;
async function test(item,mode){
const p=await browser.newPage({viewport:{width:286,height:670}});p.setDefaultTimeout(2200);
const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,130))});p.on('dialog',d=>d.dismiss());
const id=item.id;const q=s=>p.locator(s).first(), press=k=>p.keyboard.press(k),click=async(s='button')=>q(s).click(),text=()=>q('body').innerText(),named=(role,name)=>p.getByRole(role,{name,exact:true}).first();
try{
if(mode==='runtime'){
 await p.route('https://cdn.jsdelivr.net/**',r=>{const name=r.request().url().split('/').pop();const file=name.endsWith('js')?name:name==='index.css'?'inter.css':name==='latin-600.css'?'poppins.css':'files/'+name;return r.fulfill({path:'docs/public/'+file,headers:{'access-control-allow-origin':'*'}})});
 await p.route('https://raw.githubusercontent.com/**',r=>r.fulfill({path:'media/'+r.request().url().split('/').pop()}));await p.setContent(copyPage(item.formattedMatch));
}else await p.goto(base+'visual-'+id+'.html');
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(100);
for(const width of [286,800]){await p.setViewportSize({width,height:670});await p.waitForTimeout(40);const metrics=await p.evaluate(()=>[document.documentElement.scrollWidth,document.body.getBoundingClientRect().height,[...document.images].filter(e=>!e.naturalWidth).length]);assert(metrics[0]<=width+1&&metrics[1]>32&&!metrics[2],metrics+' @ '+width);}
switch(id){
case 'accordion':assert.equal(await p.locator('h3 button').count(),3);await p.locator('h3 button').last().click();assert.equal(await p.locator('[role=region]:visible').count(),1);break;
case 'alert-dialog':case 'dialog':await click();await q('dialog').waitFor();if(id==='alert-dialog')assert.equal(await q('dialog').getAttribute('role'),'alertdialog');await named('button','Primary Action').click();assert(!await q('dialog').isVisible());break;
case 'breadcrumb':assert.match(await text(),/Your Page/);break;
case 'button':await click();break;
case 'checkbox':assert(await q('input').isChecked());await click('input');assert(!await q('input').isChecked());break;
case 'cookies-banner':await click();await named('button','Customise').click();assert.equal(await p.locator('input:visible').count(),3);await click('input:enabled');await named('button','Save preferences').click();assert(!await q('dialog').isVisible());break;
case 'date-field':await q('input[type=date]').fill('2026-03-02');assert.equal(await q('input').inputValue(),'2026-03-02');break;
case 'date-picker':case 'daterange-picker':await click();await named('combobox','Year').selectOption('2025');await named('combobox','Month').selectOption('1');await q('button[aria-label="2025-02-12"]').click();await press('Escape');await p.waitForTimeout(80);assert((await text()).includes('12 Feb 2025'),await text());if(id==='daterange-picker'){await named('button','End date').click();assert(await q('button[aria-label="2025-02-11"]').isDisabled());await q('button[aria-label="2025-02-14"]').click();await press('Escape');assert((await text()).includes('14 Feb 2025'))}break;
case 'dropdown':await click();assert.equal(await p.locator('[role=menuitem]:visible').count(),4);await press('t');assert.equal(await q(':focus').innerText(),'Team');await press('End');assert.equal(await q(':focus').innerText(),'Subscription');await press('Escape');break;
case 'input':case 'textarea':await q('input,textarea').fill('Demo');assert.equal(await q('input,textarea').inputValue(),'Demo');break;
case 'input-otp':await q('input').fill('1234');assert((await text()).replace(/\s/g,'').includes('1234'));break;
case 'label':await click('label');assert(await q('input').isChecked());break;
case 'navbar':await named('button','Menu Dropdown').click();await named('link','Submenu 4').click();assert((await text()).includes('Submenu 4'));break;
case 'radio':assert.equal(await p.locator('input[type=radio]').count(),5);assert(await q('[value=postal_mail]').isDisabled());await click('[value=text_message]');assert(await q('[value=text_message]').isChecked());break;
case 'search-bar':await q('input').fill('Yeoh');assert((await text()).includes('Michelle Yeoh'));await named('button','Clear search').click();assert.equal(await q('input').inputValue(),'');break;
case 'select':await click();assert.equal(await p.locator('[role=option]:visible').count(),5);await press('g');assert.equal(await q(':focus').innerText(),'Grapes');await press('End');assert.equal(await q(':focus').innerText(),'Pineapple1');await press('Enter');assert((await text()).includes('Pineapple1')); break;
case 'tabs':await named('tab','Drama').click();assert((await text()).includes('stage performance'));break;
case 'toast':await click();await p.getByText('Hello, world!').first().waitFor();await named('button','Dismiss').click();break;
case 'toggle':await press('Tab');await press('Space');assert(await q('input').isChecked());break;
case 'tooltip':await q('button').focus();await q('[role=tooltip]').waitFor();assert((await q('[role=tooltip]').boundingBox()).y>=0,'tooltip cropped');await press('Escape');break;
case 'footer-logo':assert.equal(await p.locator('img').count(),7);break;
case 'footer':assert.match(await text(),/Putrajaya/);break;
case 'masthead':await click();assert.match(await text(),/HTTPS/);break;
case 'pagination':await named('button','next page').click();assert(await named('button','previous page').isEnabled());break;
case 'password-input':await q('input').fill('sample');await click();assert.equal(await q('input').getAttribute('type'),'text');break;
case 'file-upload':await q('input').setInputFiles({name:'example.pdf',mimeType:'application/pdf',buffer:Buffer.from('demo')});await named('button','Remove example.pdf').click();assert(!(await text()).includes('example.pdf'));break;
case 'carousel':await click('button');await q('dialog').waitFor();await press('Escape');break;
case 'data-table':assert.equal(await p.locator('tbody tr').count(),5);await click('[title="Position of the employee"]');break;
case 'summary-list':assert.equal(await p.locator('tr').count(),7);break;
case 'skiplink':await press('Tab');await press('Enter');assert.equal(await q(':focus').getAttribute('id'),'main-content');break;
case 'theme-switch':await click();assert.equal(await q('button').getAttribute('aria-pressed'),'true');break;
case 'details':await click('summary');assert.equal(await q('details').getAttribute('open'),null);break;
case 'character-count':await q('textarea').fill('a'.repeat(201));assert((await text()).includes('-1 characters over'));break;
}
assert.deepEqual(errors,[]);console.log('PASS',mode,id);
}catch(e){failures++;console.log('FAIL',mode,id,e.message.slice(0,185).replaceAll('\n',' '),errors.slice(0,3))}finally{await p.close()}}
const jobs=modes.flatMap(mode=>entries.map(item=>[item,mode]));while(jobs.length)await Promise.all(jobs.splice(0,4).map(x=>test(...x)));await browser.close();if(failures)process.exitCode=1;
