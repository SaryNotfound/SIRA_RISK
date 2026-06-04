const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('PAGE ERROR LOG:', msg.text(), msg.location());
      }
    });
    
    page.on('pageerror', err => {
      console.error('PAGE UNCAUGHT EXCEPTION STACK:', err.stack || err.message);
    });
    
    console.log('Navigating...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle2', timeout: 10000 });
    
    const rootHtml = await page.evaluate(() => {
      const root = document.querySelector('#root');
      return root ? root.innerHTML.substring(0, 500) : 'No root found';
    });
    
    console.log('ROOT HTML:', rootHtml);
    await browser.close();
  } catch (err) {
    console.error('Script Error:', err);
    process.exit(1);
  }
})();
