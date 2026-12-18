/* Run: node tests/navigation-check.cjs
   Install Playwright and Chromium first; CHROMIUM_PATH may point to an installed Chromium. */
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const pages = [
    ['index.html', 'Home'],
    ['team.html', 'Meet the Team'],
    ['events.html', 'Events']
];
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end(); }
    const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404); return res.end('Not found');
    }
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
});

let passed = 0;
async function check(name, fn) {
    await fn();
    ++passed;
    console.log('PASS | ' + name);
}
async function verifyCurrent(page, target) {
    assert.equal(new URL(page.url()).pathname, '/' + target);
    const current = page.locator('.site-nav a[aria-current="page"]');
    await current.waitFor({ state: 'attached' });
    assert.equal(await current.count(), 1);
    assert.equal(await current.getAttribute('href'), target);
}
async function focusLink(page, index) {
    for (let i = 0; i <= index; i++) await page.keyboard.press('Tab');
    const link = page.locator('.site-nav a').nth(index);
    assert.equal(await link.evaluate(el => document.activeElement === el), true);
    assert.equal(await link.evaluate(el => el.matches(':focus-visible')), true);
    assert.equal(await link.evaluate(el => {
        const style = getComputedStyle(el);
        return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 3 &&
            style.outlineColor !== 'transparent';
    }), true);
}

(async () => {
    let browser;
    try {
        await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
        const base = 'http://127.0.0.1:' + server.address().port + '/';
        const options = { headless: true };
        if (process.env.CHROMIUM_PATH) options.executablePath = process.env.CHROMIUM_PATH;
        browser = await chromium.launch(options);
        console.log('Browser: Chromium ' + browser.version());
        for (const width of [375, 1280]) {
            const page = await browser.newPage({ viewport: { width, height: 812 }, deviceScaleFactor: 1 });
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            const go = async (file) => {
                const response = await page.goto(base + file);
                assert.equal(response.status(), 200);
            };
            for (const [source, label] of pages) {
                await check(width + 'px | ' + label + ' navigation labels, active page and layout', async () => {
                    await go(source);
                    const links = page.locator('.site-nav a');
                    assert.deepEqual(await links.allTextContents(), pages.map(([, name]) => name));
                    assert.deepEqual(await links.evaluateAll(els => els.map(el => el.getAttribute('href'))), pages.map(([file]) => file));
                    await verifyCurrent(page, source);
                    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
                    for (const link of await links.all()) {
                        assert.equal(await link.isVisible(), true);
                        const box = await link.boundingBox();
                        assert.ok(box && box.x >= 0 && box.x + box.width <= width + 0.01);
                        assert.ok(box.height >= 44);
                    }
                });
                await check(width + 'px | ' + label + ' all three mouse links', async () => {
                    for (const [target] of pages) {
                        await go(source);
                        await page.locator('.site-nav a[href="' + target + '"]').click();
                        await verifyCurrent(page, target);
                    }
                });
                await check(width + 'px | ' + label + ' Tab order, visible focus and Enter on all three links', async () => {
                    for (let i = 0; i < pages.length; i++) {
                        await go(source);
                        await focusLink(page, i);
                        await Promise.all([
                            page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
                            page.keyboard.press('Enter')
                        ]);
                        await verifyCurrent(page, pages[i][0]);
                    }
                });
            }
            await check(width + 'px | Home CTA and Team/Events Back to Home links', async () => {
                await go('index.html');
                await page.locator('main a[href="team.html"]').click();
                await verifyCurrent(page, 'team.html');
                await page.locator('main a[href="index.html"]').click();
                await verifyCurrent(page, 'index.html');
                await go('events.html');
                await page.locator('main a[href="index.html"]').click();
                await verifyCurrent(page, 'index.html');
            });
            await check(width + 'px | Events All → Upcoming → All and pressed states', async () => {
                await go('events.html');
                const cards = page.locator('.event-card:visible');
                assert.equal(await cards.count(), 3);
                assert.equal(await page.locator('#allBtn').getAttribute('aria-pressed'), 'true');
                await page.locator('#upcomingBtn').click();
                assert.equal(await cards.count(), 2);
                assert.equal(await page.locator('.event-card[data-status="past"]').isVisible(), false);
                assert.equal(await page.locator('#upcomingBtn').getAttribute('aria-pressed'), 'true');
                assert.equal(await page.locator('#allBtn').getAttribute('aria-pressed'), 'false');
                await page.locator('#allBtn').click();
                assert.equal(await cards.count(), 3);
                assert.equal(await page.locator('#allBtn').getAttribute('aria-pressed'), 'true');
                assert.equal(await page.locator('#upcomingBtn').getAttribute('aria-pressed'), 'false');
            });
            await check(width + 'px | Team and Events responsive grids', async () => {
                await go('team.html');
                assert.equal(await page.locator('.team-card').count(), 2);
                assert.equal(await page.locator('.team').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), width === 375 ? 1 : 2);
                await go('events.html');
                assert.equal(await page.locator('.events').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), width === 375 ? 1 : 3);
            });
            await check(width + 'px | No uncaught page errors', async () => assert.deepEqual(errors, []));
            if (width === 375) {
                await go('index.html');
                await focusLink(page, 1);
                fs.mkdirSync(path.join(root, 'evidence'), { recursive: true });
                await page.screenshot({ path: path.join(root, 'evidence', 'navigation-375.png') });
            }
            await page.close();
        }
        console.log('RESULT: ' + passed + ' checks passed, 0 failed.');
    } finally {
        if (browser) await browser.close();
        server.close();
    }
})().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
