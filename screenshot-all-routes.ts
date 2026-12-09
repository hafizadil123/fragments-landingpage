import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { join } from 'path';

const routes = [
  { path: '/', name: 'home' },
  { path: '/trending', name: 'trending' },
  { path: '/explore', name: 'explore' },
  { path: '/discover', name: 'discover' },
  { path: '/discussions', name: 'discussions' },
  { path: '/questions', name: 'questions' },
  { path: '/communities', name: 'communities' },
  { path: '/following', name: 'following' },
  { path: '/saved', name: 'saved' },
  { path: '/pricing', name: 'pricing' },
  { path: '/about', name: 'about' },
  { path: '/search', name: 'search' },
  { path: '/categories', name: 'categories' },
  { path: '/category/science', name: 'category-science' },
  { path: '/topic/global-climate-policy-negotiations', name: 'topic-climate' },
  { path: '/thread/example', name: 'thread' },
  { path: '/guide/example', name: 'guide' },
  { path: '/discussions/example', name: 'discussion-detail' },
  { path: '/questions/example', name: 'question-detail' },
  { path: '/communities/example', name: 'community-detail' },
  { path: '/profiles/example', name: 'profile' },
];

(async () => {
  const screenshotsDir = join(process.cwd(), 'screenshots');
  mkdirSync(screenshotsDir, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1024 }
  });
  const page = await context.newPage();

  console.log('Taking screenshots of all routes...\n');

  for (const route of routes) {
    try {
      console.log(`📸 ${route.path} -> ${route.name}.png`);
      await page.goto(`http://localhost:3000${route.path}`, { 
        waitUntil: 'networkidle',
        timeout: 10000 
      });
      await page.screenshot({ 
        path: join(screenshotsDir, `${route.name}.png`),
        fullPage: true 
      });
    } catch (error) {
      console.error(`❌ Failed ${route.path}:`, error.message);
    }
  }

  await browser.close();
  console.log(`\n✅ Screenshots saved to ${screenshotsDir}/`);
  console.log(`Total routes: ${routes.length}`);
})();
