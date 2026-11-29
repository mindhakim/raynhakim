// Render carousel.html jadi PDF (untuk LinkedIn) dan PNG per slide (untuk dicek).
// Jalankan: node render.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const dir = __dirname;
  const out = path.join(dir, 'out');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await page.goto('file://' + path.join(dir, 'carousel.html'));
  await page.evaluate(() => document.fonts.ready);

  await page.pdf({
    path: path.join(out, 'TuaTuaTau-Portofolio-LinkedIn.pdf'),
    width: '1080px', height: '1350px', printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  const slides = await page.$$('section.slide');
  for (let i = 0; i < slides.length; i++) {
    await slides[i].screenshot({ path: path.join(out, `slide-${String(i + 1).padStart(2, '0')}.png`) });
  }
  console.log(`OK: ${slides.length} slide`);
  await browser.close();
})();
