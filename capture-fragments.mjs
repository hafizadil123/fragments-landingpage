import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
  });
  
  const page = await context.newPage();
  
  console.log('Loading Fragments page...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(3000);
  
  // Desktop full page
  await page.screenshot({ 
    path: '/workspace/artifacts/fragments-desktop-home-new.png',
    fullPage: true
  });
  console.log('✓ Desktop home screenshot saved');
  
  // Mobile viewport
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(3000);
  
  await page.screenshot({ 
    path: '/workspace/artifacts/fragments-mobile-home-new.png',
    fullPage: true
  });
  console.log('✓ Mobile home screenshot saved');
  
  await browser.close();
  console.log('✅ Done capturing Fragments page');
})();
