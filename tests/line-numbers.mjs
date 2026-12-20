import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
try {
  const context = await browser.newContext({permissions:['clipboard-read','clipboard-write']});
  const p = await context.newPage();
  const urls = [process.env.URL || 'http://localhost:4182/navbar.html'];
  for (const url of urls) {
    await p.setViewportSize({width:1200,height:850});
    await p.goto(url);
    const panel = p.getByLabel('Example HTML source');
    const code = panel.locator('code');
    const numbers = p.getByRole('button',{name:'Line numbers',exact:true});
    const wrap = p.getByRole('button',{name:'Wrap long lines'});
    assert.equal(await numbers.getAttribute('aria-pressed'), 'false');
    assert.equal(await code.locator('[data-line]').count(), 0);
    await numbers.click();
    assert.equal(await numbers.getAttribute('aria-pressed'), 'true');
    for (const mode of ['Snippet','Full HTML']) {
      await p.getByRole('button',{name:mode,exact:true}).click();
      const text = await code.textContent();
      const markers = await code.locator('[data-line]').evaluateAll(nodes=>nodes.map(el=>({number:Number(el.dataset.line),visible:getComputedStyle(el,'::before').content,y:el.getBoundingClientRect().y,hidden:el.getAttribute('aria-hidden')})));
      assert.equal(markers.length,text.split('\n').length);
      assert(markers.every((m,i)=>m.hidden==='true'&&m.number===i+1&&m.visible!=='none'&&(!i||m.y>markers[i-1].y)));
      assert.equal(await code.evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);return sel.toString()}),text);
      if(url.startsWith('http')) {
        await p.keyboard.press('Control+c');
        assert.equal(await p.evaluate(()=>navigator.clipboard.readText()).then(t=>t.replace(/\r\n/g,'\n')),text);
        await p.getByRole('button',{name:/^(Copy code|Copied!)$/}).click();
        assert.equal(await p.evaluate(()=>navigator.clipboard.readText()).then(t=>t.replace(/\r\n/g,'\n')),text);
      }
      await p.setViewportSize({width:320,height:840});
      assert(await panel.evaluate(x=>x.scrollWidth<=x.clientWidth+1));
      await wrap.click();
      assert(await panel.evaluate(x=>x.scrollWidth>x.clientWidth));
      assert.equal(await code.textContent(),text);
      await wrap.click();
      await p.setViewportSize({width:1200,height:850});
    }
    await p.getByRole('button',{name:'Snippet',exact:true}).click();
    await p.evaluate(()=>window.getSelection().removeAllRanges());
    if(process.env.SCREENSHOT) await panel.screenshot({path:process.env.SCREENSHOT});
    const source = await code.textContent();
    await numbers.click();
    assert.equal(await code.locator('[data-line]').count(),0);
    assert.equal(await code.textContent(),source);
    console.log('Line numbers verified:',url);
  }
} finally { await browser.close(); }
