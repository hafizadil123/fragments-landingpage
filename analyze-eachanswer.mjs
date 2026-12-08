import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
  });
  
  const page = await context.newPage();
  
  console.log('Loading eachanswer.com...');
  await page.goto('https://www.eachanswer.com', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(3000);
  
  // Desktop full page
  await page.screenshot({ 
    path: '/workspace/artifacts/eachanswer-desktop-home.png',
    fullPage: true
  });
  console.log('✓ Desktop home screenshot saved');
  
  // Try to find detail links
  const links = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a[href]'));
    return anchors
      .map(a => a.href)
      .filter(h => h && h.includes('eachanswer.com') && !h.endsWith('.com/') && h !== window.location.href)
      .slice(0, 3);
  });
  
  if (links.length > 0) {
    console.log('Found detail links:', links);
    const detailUrl = links[0];
    await page.goto(detailUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);
    await page.screenshot({ 
      path: '/workspace/artifacts/eachanswer-desktop-detail.png',
      fullPage: true
    });
    console.log('✓ Desktop detail screenshot saved');
  }
  
  // Mobile viewport
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('https://www.eachanswer.com', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(3000);
  
  await page.screenshot({ 
    path: '/workspace/artifacts/eachanswer-mobile-home.png',
    fullPage: true
  });
  console.log('✓ Mobile home screenshot saved');
  
  await browser.close();
  console.log('✅ Done analyzing eachanswer.com');
})();
