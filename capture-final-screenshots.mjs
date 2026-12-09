import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  
  // Desktop 1440x900
  console.log('Capturing desktop screenshots...');
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
  });
  const desktopPage = await desktopContext.newPage();
  
  await desktopPage.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 30000 });
  await desktopPage.waitForTimeout(3000);
  
  await desktopPage.screenshot({ 
    path: '/workspace/artifacts/fragments-final-desktop-full.png',
    fullPage: true
  });
  console.log('✓ Desktop full page saved');
  
  await desktopContext.close();
  
  // Mobile 390x844
  console.log('Capturing mobile screenshots...');
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15'
  });
  const mobilePage = await mobileContext.newPage();
  
  await mobilePage.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 30000 });
  await mobilePage.waitForTimeout(3000);
  
  await mobilePage.screenshot({ 
    path: '/workspace/artifacts/fragments-final-mobile-full.png',
    fullPage: true
  });
  console.log('✓ Mobile full page saved');
  
  await mobileContext.close();
  await browser.close();
  
  console.log('✅ All screenshots captured successfully!');
})();
