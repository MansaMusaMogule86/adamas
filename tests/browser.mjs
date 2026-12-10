// Responsive + behaviour checks against a running preview (default http://localhost:4321).
// Usage: npm run build && npm run preview &  then  npm run test:browser
import { createRequire } from 'node:module';
// Playwright is resolved from the environment (globally pre-installed here); add it as a devDependency for CI.
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.env.BASE_URL || 'http://localhost:4321';
const OUT = 'tests/output';
mkdirSync(OUT, { recursive: true });
const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const results = { widths: [], checks: [] };
const check = (name, pass, detail = '') => { results.checks.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); };

const browser = await chromium.launch();

// 1. Every width: no horizontal overflow, hero CTAs visible in first viewport, no clipped text.
for (const w of WIDTHS) {
  const h = w < 768 ? 800 : w < 1100 ? 1024 : 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);
  const m = await page.evaluate(() => {
    const de = document.documentElement;
    const offenders = [...document.querySelectorAll('body *')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > de.clientWidth + 1 || r.left < -1) && !el.closest('[data-gallery], .art, .field, .frame, .closing, .bleed, dialog, .visually-hidden');
    }).slice(0, 5).map((el) => el.tagName + '.' + el.className);
    const ctas = [...document.querySelectorAll('.hero .btn')].map((b) => { const r = b.getBoundingClientRect(); return r.bottom <= innerHeight && r.right <= innerWidth && r.left >= 0 && r.width > 0; });
    const clipped = [...document.querySelectorAll('h1,h2,h3,.btn')].filter((el) => !el.classList.contains('visually-hidden')).filter((el) => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible').map((el) => el.textContent.trim().slice(0, 30));
    return { scrollW: de.scrollWidth, clientW: de.clientWidth, offenders, ctas, clipped };
  });
  const ok = m.scrollW <= m.clientW && m.offenders.length === 0 && m.ctas.every(Boolean) && m.clipped.length === 0 && errors.length === 0;
  results.widths.push({ width: w, ...m, errors });
  check(`width ${w}`, ok, ok ? '' : JSON.stringify({ ...m, errors }));
  await page.screenshot({ path: `${OUT}/hero-${w}.png` });
  if (w === 390 || w === 1440) {
    // reveal everything, then capture the whole page
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${OUT}/full-${w}.png`, fullPage: true });
  }
  await ctx.close();
}

// 2. Desktop keyboard: skip link first, mega menu opens with Enter and closes with Escape returning focus.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  check('keyboard: skip link is first stop', await page.evaluate(() => document.activeElement?.classList.contains('skip-link')));
  await page.locator('[data-mega] summary').focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(400);
  check('keyboard: mega menu opens', await page.evaluate(() => document.querySelector('[data-mega]').open));
  await page.screenshot({ path: `${OUT}/mega-1440.png` });
  await page.keyboard.press('Tab');
  check('keyboard: focus moves into mega panel', await page.evaluate(() => !!document.activeElement?.closest('.mega-panel')));
  await page.keyboard.press('Escape');
  check('keyboard: Escape closes mega and restores focus', await page.evaluate(() => !document.querySelector('[data-mega]').open && document.activeElement?.tagName === 'SUMMARY'));
  // header transition
  await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' })); await page.waitForTimeout(500);
  check('header gains solid state on scroll', await page.evaluate(() => document.querySelector('[data-header]').classList.contains('is-scrolled')));
  // ecosystem scroll storytelling
  await page.locator('[data-eco-item="3"]').scrollIntoViewIfNeeded();
  await page.evaluate(() => { const el = document.querySelector('[data-eco-item="3"]'); scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight / 2 + 60, behavior: 'instant' }); });
  await page.waitForTimeout(900);
  check('ecosystem: 4th business active at viewport centre', await page.evaluate(() => document.querySelector('[data-eco-item="3"]').classList.contains('is-active') && document.querySelector('[data-eco-count]').textContent === '04'));
  await page.screenshot({ path: `${OUT}/ecosystem-1440.png` });
  // shader
  await page.locator('#technology').scrollIntoViewIfNeeded(); await page.waitForTimeout(1800);
  const live = await page.evaluate(() => document.querySelector('[data-shader]').classList.contains('is-live'));
  check('shader: renders when WebGL is available', live, live ? '' : 'WebGL unavailable in this headless browser — fallback shown');
  await page.screenshot({ path: `${OUT}/technology-1440.png` });
  await ctx.close();
}

// 3. Mobile drawer: opens as modal, traps focus, Escape closes and returns focus.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.locator('[data-drawer-open]').click(); await page.waitForTimeout(700);
  check('drawer: opens as modal dialog', await page.evaluate(() => document.querySelector('#drawer').matches(':modal')));
  await page.screenshot({ path: `${OUT}/drawer-390.png` });
  for (let i = 0; i < 25; i++) await page.keyboard.press('Tab');
  check('drawer: focus stays inside', await page.evaluate(() => !!document.activeElement?.closest('#drawer')));
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  check('drawer: Escape closes and restores focus', await page.evaluate(() => !document.querySelector('#drawer').open && document.activeElement?.hasAttribute('data-drawer-open')));
  await ctx.close();
}

// 4. Reduced motion: content visible immediately, no running animations of note.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' }); await page.waitForTimeout(300);
  const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity !== '1').length);
  check('reduced motion: all reveal content visible', hidden === 0, `${hidden} hidden`);
  await page.screenshot({ path: `${OUT}/reduced-motion-1440.png` });
  await ctx.close();
}

// 5. WebGL disabled: page works, static fallback shown, no errors.
{
  const b2 = await chromium.launch({ args: ['--disable-gpu', '--disable-webgl', '--disable-3d-apis'] });
  const page = await b2.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.locator('#technology').scrollIntoViewIfNeeded(); await page.waitForTimeout(1500);
  const s = await page.evaluate(() => ({ gl: !!document.createElement('canvas').getContext('webgl2'), live: document.querySelector('[data-shader]').classList.contains('is-live'), heading: !!document.querySelector('#tech-title')?.offsetHeight }));
  check('WebGL disabled: fallback shown, content intact, no errors', !s.gl && !s.live && s.heading && errors.length === 0, JSON.stringify({ ...s, errors }));
  await page.screenshot({ path: `${OUT}/technology-no-webgl-1440.png` });
  await b2.close();
}

// 6. JavaScript disabled: all content readable, nav reachable.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'load' });
  const s = await page.evaluate(() => ({ hidden: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity !== '1').length, fallback: !!document.querySelector('.menu-fallback')?.offsetHeight }));
  check('no JS: content visible and menu fallback present', s.hidden === 0 && s.fallback, JSON.stringify(s));
  await ctx.close();
}

await browser.close();
writeFileSync(`${OUT}/browser-results.json`, JSON.stringify(results, null, 2));
const failed = results.checks.filter((c) => !c.pass);
console.log(`\n${results.checks.length - failed.length}/${results.checks.length} checks passed`);
process.exit(failed.length ? 1 : 0);
