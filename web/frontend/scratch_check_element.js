const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1192, height: 712 });
  await page.goto('http://localhost:5174/landingPageP', { waitUntil: 'networkidle0' });
  
  const elementData = await page.evaluate(() => {
    // Check what is at the center of the screen
    const elCenter = document.elementFromPoint(600, 350);
    const elLogo = document.elementFromPoint(180, 73);
    const elEntrar = document.elementFromPoint(205, 711); // where subagent tried to click
    
    function getDetails(el) {
        if (!el) return 'null';
        return {
            tagName: el.tagName,
            className: el.className,
            id: el.id,
            outerHTML: el.outerHTML.substring(0, 150)
        };
    }
    
    return {
        center: getDetails(elCenter),
        logo: getDetails(elLogo),
        entrar: getDetails(elEntrar)
    };
  });
  
  console.log(JSON.stringify(elementData, null, 2));
  await browser.close();
})();
