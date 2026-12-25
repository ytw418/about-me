// 구조도 PNG 만들기: node diagrams.cjs
// diagrams.html 한 장을 PC용(가로)과 휴대폰용(세로, 이름 끝 -m)으로 찍어 assets/diagrams 에 둔다.
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const out = path.join(__dirname, '..', 'assets', 'diagrams');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(__dirname, 'diagrams.html'));
  await page.evaluate(() => document.fonts.ready);
  for (const suffix of ['', '-m']) {
    await page.evaluate((m) => document.body.classList.toggle('m', m), suffix === '-m');
    for (const el of await page.$$('.d')) await el.screenshot({ path: path.join(out, (await el.getAttribute('id')) + suffix + '.png') });
  }
  await browser.close();
})();
