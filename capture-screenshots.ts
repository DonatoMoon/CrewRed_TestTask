import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const STORYBOOK_URL = 'http://localhost:6006';

const stories = [
  { name: 'input-default', path: '/story/components-input--default' },
  { name: 'input-with-label', path: '/story/components-input--with-label' },
  { name: 'input-password', path: '/story/components-input--password' },
  { name: 'input-clearable', path: '/story/components-input--clearable' },
  { name: 'input-with-error', path: '/story/components-input--with-error' },
  { name: 'input-disabled', path: '/story/components-input--disabled' },
  { name: 'sidebar-closed', path: '/story/components-sidebarmenu--closed' },
  { name: 'sidebar-open', path: '/story/components-sidebarmenu--open' },
  { name: 'sidebar-nested', path: '/story/components-sidebarmenu--nested-menu' },
  { name: 'toast-success', path: '/story/components-toast--success' },
  { name: 'toast-error', path: '/story/components-toast--error' },
  { name: 'toast-warning', path: '/story/components-toast--warning' },
  { name: 'toast-info', path: '/story/components-toast--info' },
];

async function captureScreenshots() {
  const screenshotsDir = path.join(process.cwd(), 'screenshots');

  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();

  console.log('📸 Starting screenshot capture...\n');

  for (const story of stories) {
    const url = `${STORYBOOK_URL}/iframe.html?viewMode=story&id=${story.path.replace('/story/', '')}`;

    try {
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);

      const filePath = path.join(screenshotsDir, `${story.name}.png`);
      await page.screenshot({ path: filePath, fullPage: false });

      console.log(`✅ ${story.name}.png`);
    } catch (error) {
      console.log(`❌ ${story.name} - Error: ${error}`);
    }
  }

  console.log('\n📸 Capturing Storybook overview...');
  await page.goto(STORYBOOK_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: path.join(screenshotsDir, 'storybook-overview.png'),
    fullPage: false
  });
  console.log('✅ storybook-overview.png');

  await browser.close();
  console.log('\n🎉 All screenshots saved to /screenshots folder!');
}

captureScreenshots().catch(console.error);

