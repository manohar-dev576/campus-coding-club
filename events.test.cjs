const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

async function run() {
    const browser = await chromium.launch(
        process.env.CHROMIUM_PATH
            ? { executablePath: process.env.CHROMIUM_PATH }
            : {}
    );

    try {
        const page = await browser.newPage({
            viewport: { width: 375, height: 812 },
            timezoneId: "Asia/Kolkata"
        });

        // The tests always use December 19, 2026, in local time.
        await page.clock.install({
            time: new Date("2026-12-19T00:30:00+05:30")
        });

        await page.goto(pathToFileURL(path.join(__dirname, "events.html")).href);

        async function setDates(dates) {
            await page.locator(".event-card").evaluateAll((cards, dateList) => {
                cards.forEach((card, i) => {
                    card.dataset.date = dateList[i];
                    card.querySelector("p").textContent = "Date: " + dateList[i];
                });
            }, dates);
            await page.locator("#allBtn").click();
        }

        const visibleCards = page.locator(".event-card:visible");
        const empty = page.locator("#emptyState");

        await setDates(["2026-12-18", "2026-12-19", "2026-12-20"]);
        assert.equal(await visibleCards.count(), 3);
        assert.deepEqual(await visibleCards.locator(".event-status").allTextContents(),
            ["Past", "Upcoming", "Upcoming"]);
        assert.equal(await empty.isVisible(), false);
        console.log("PASS: All shows 3 cards with correct labels.");

        await page.locator("#upcomingBtn").click();
        assert.equal(await visibleCards.count(), 2);
        assert.deepEqual(await visibleCards.evaluateAll(cards => cards.map(c => c.dataset.date)),
            ["2026-12-19", "2026-12-20"]);
        assert.equal(await empty.isVisible(), false);
        console.log("PASS: Upcoming shows today and tomorrow (2 cards).");

        await setDates(["2026-12-16", "2026-12-17", "2026-12-18"]);
        assert.deepEqual(await visibleCards.locator(".event-status").allTextContents(),
            ["Past", "Past", "Past"]);
        await page.locator("#upcomingBtn").click();
        assert.equal(await visibleCards.count(), 0);
        assert.equal(await empty.isVisible(), true);
        assert.equal(await empty.textContent(), "No upcoming events");
        assert.equal(await page.evaluate(() =>
            document.documentElement.scrollWidth <= window.innerWidth), true);
        await page.screenshot({ path: path.join(__dirname, "events-empty-state.png"), fullPage: true });
        console.log("PASS: All-past fixture shows empty state at 375px.");

        await page.locator("#allBtn").click();
        assert.equal(await visibleCards.count(), 3);
        assert.equal(await empty.isVisible(), false);
        console.log("PASS: Switching back to All restores 3 cards and hides the message.");
    } finally {
        await browser.close();
    }
}

run().catch(error => {
    console.error(error);
    process.exitCode = 1;
});

