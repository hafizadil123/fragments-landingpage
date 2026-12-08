const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  
  // Desktop screenshot
  const desktopPage = await context.newPage();
  await desktopPage.setViewportSize({ width: 1920, height: 1080 });
  await desktopPage.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await desktopPage.waitForTimeout(2000);
  await desktopPage.screenshot({ path: '/opt/cursor/artifacts/desktop-hero.png', fullPage: false });
  console.log('✓ Desktop hero screenshot saved');
  
  // Scroll to trending section
  await desktopPage.evaluate(() => window.scrollTo(0, 1000));
  await desktopPage.waitForTimeout(1000);
  await desktopPage.screenshot({ path: '/opt/cursor/artifacts/desktop-trending.png', fullPage: false });
  console.log('✓ Desktop trending screenshot saved');
  
  // Scroll to subscribe section
  await desktopPage.evaluate(() => window.scrollTo(0, 2500));
  await desktopPage.waitForTimeout(1000);
  await desktopPage.screenshot({ path: '/opt/cursor/artifacts/desktop-subscribe.png', fullPage: false });
  console.log('✓ Desktop subscribe screenshot saved');
  
  await desktopPage.close();
  
  // Mobile screenshot
  const mobilePage = await context.newPage();
  await mobilePage.setViewportSize({ width: 375, height: 812 });
  await mobilePage.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(2000);
  await mobilePage.screenshot({ path: '/opt/cursor/artifacts/mobile-hero.png', fullPage: false });
  console.log('✓ Mobile hero screenshot saved');
  
  // Mobile trending
  await mobilePage.evaluate(() => window.scrollTo(0, 800));
  await mobilePage.waitForTimeout(1000);
  await mobilePage.screenshot({ path: '/opt/cursor/artifacts/mobile-trending.png', fullPage: false });
  console.log('✓ Mobile trending screenshot saved');
  
  await mobilePage.close();
  await browser.close();
  
  console.log('\n✅ All screenshots captured successfully!');
})();
