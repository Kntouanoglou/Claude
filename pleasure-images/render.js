const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 1250 }, deviceScaleFactor: 2 });
  for (const f of fs.readdirSync('.').filter(f => f.endsWith('.svg'))) {
    await p.setContent(`<html><body style="margin:0">${fs.readFileSync(f,'utf8')}</body></html>`);
    await p.screenshot({ path: f.replace('.svg', '.png'), clip: { x:0, y:0, width:1000, height:1250 } });
  }
  await b.close();
})();
