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

const screenshotsDir = '/opt/cursor/artifacts/screenshots';
mkdirSync(screenshotsDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 1024 }
});
const page = await context.newPage();

console.log('Taking screenshots...\n');

for (const route of routes) {
  try {
    console.log(`📸 ${route.path}`);
    await page.goto(`http://localhost:3000${route.path}`, { 
      waitUntil: 'domcontentloaded',
      timeout: 8000 
    });
    await page.waitForTimeout(500);
    await page.screenshot({ 
      path: join(screenshotsDir, `${route.name}.png`)
    });
  } catch (error) {
    console.error(`❌ ${route.path}: ${error.message}`);
  }
}

await browser.close();
console.log(`\n✅ Done: ${screenshotsDir}`);
