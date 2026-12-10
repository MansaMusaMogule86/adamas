// axe-core audit (WCAG 2.0/2.1/2.2 A + AA rules) at desktop and mobile widths against a running preview.
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.env.BASE_URL || 'http://localhost:4321';
mkdirSync('tests/output', { recursive: true });

const browser = await chromium.launch();
let total = 0; const report = [];
for (const [label, viewport, path, prep] of [
  ['desktop 1440', { width: 1440, height: 900 }, '/', null],
  ['mobile 390', { width: 390, height: 800 }, '/', null],
  ['mobile 390 + drawer open', { width: 390, height: 800 }, '/', async (p) => { await p.locator('[data-drawer-open]').click(); await p.waitForTimeout(600); }],
  ['desktop 1440 + mega open', { width: 1440, height: 900 }, '/', async (p) => { await p.locator('[data-mega] summary').click(); await p.waitForTimeout(400); }],
  ['about page', { width: 1440, height: 900 }, '/about', null],
  ['form page (closed)', { width: 1440, height: 900 }, '/apply', null],
  ['form page mobile', { width: 390, height: 844 }, '/contact', null],
  ['talent network (empty state)', { width: 1440, height: 900 }, '/talent', null],
  ['legal text', { width: 390, height: 844 }, '/legal/privacy', null],
  ['legal hub', { width: 1440, height: 900 }, '/legal', null],
  ['business page', { width: 1440, height: 900 }, '/businesses/talent', null],
  ['business page mobile', { width: 390, height: 844 }, '/businesses/intelligence', null],
  ['businesses hub', { width: 1440, height: 900 }, '/businesses', null],
  ['404 page', { width: 1440, height: 900 }, '/404', null],
]) {
  const page = await browser.newPage({ viewport });
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  // reveal all scroll-triggered content so contrast is measured on final state
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 100)); } scrollTo({ top: 0, behavior: 'instant' }); });
  await page.waitForTimeout(1600);
  if (prep) await prep(page);
  await page.addScriptTag({ content: axeSource });
  const res = await page.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }));
  const v = res.violations.map((x) => ({ id: x.id, impact: x.impact, nodes: x.nodes.length, sample: x.nodes[0]?.target?.join(' '), help: x.help }));
  total += v.length;
  report.push({ label, violations: v, passes: res.passes.length, incomplete: res.incomplete.map((x) => ({ id: x.id, nodes: x.nodes.length })) });
  console.log(`${v.length ? 'FAIL' : 'PASS'}  ${label}: ${v.length} violations, ${res.passes.length} rules passed, ${res.incomplete.length} need manual review`);
  v.forEach((x) => console.log('   -', x.id, `(${x.impact}, ${x.nodes} nodes)`, x.sample, '—', x.help));
  await page.close();
}
await browser.close();
writeFileSync('tests/output/a11y-results.json', JSON.stringify(report, null, 2));
process.exit(total ? 1 : 0);
