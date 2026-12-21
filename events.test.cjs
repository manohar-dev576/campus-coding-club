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

        const eventsUrl = pathToFileURL(path.join(__dirname, "events.html")).href;
        const pageErrors = [];
        const consoleErrors = [];
        page.on("pageerror", error => pageErrors.push(error.message));
        page.on("console", message => {
            if (message.type() === "error") consoleErrors.push(message.text());
        });
        await page.goto(eventsUrl);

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

        await setDates(["2026-12-18", "2026-12-19", "2026-12-20"]);
        const search = page.getByLabel("Search events");
        await search.fill("  WoRkShOp  ");
        assert.deepEqual(await visibleCards.locator("h2").allTextContents(),
            ["HTML Workshop", "JavaScript Workshop"]);
        await page.locator("#upcomingBtn").click();
        assert.deepEqual(await visibleCards.locator("h2").allTextContents(), ["JavaScript Workshop"]);
        assert.equal(await search.inputValue(), "  WoRkShOp  ");
        assert.equal(await page.locator("#upcomingBtn").getAttribute("aria-pressed"), "true");
        assert.equal(await page.evaluate(() =>
            document.documentElement.scrollWidth <= window.innerWidth), true);
        await page.screenshot({ path: path.join(__dirname, "events-search-375px.png"), fullPage: true });
        console.log("PASS: Search combines with Upcoming and ignores case/outer spaces.");

        await page.locator("#allBtn").click();
        assert.equal(await visibleCards.count(), 2);
        await page.locator("#upcomingBtn").click();
        await search.fill("PROGRAMMING");
        assert.deepEqual(await visibleCards.locator("h2").allTextContents(), ["JavaScript Workshop"]);
        console.log("PASS: Description-only search and filter switching work.");

        await search.fill("no-such-event");
        assert.equal(await visibleCards.count(), 0);
        assert.equal(await empty.textContent(), "No matching events");
        assert.equal(await empty.isVisible(), true);
        await search.fill("");
        assert.equal(await visibleCards.count(), 2);
        assert.equal(await empty.isVisible(), false);
        console.log("PASS: Empty search results and clearing preserve Upcoming.");

        await setDates(["2026-12-16", "2026-12-17", "2026-12-18"]);
        await page.locator("#upcomingBtn").click();
        await search.fill("workshop");
        assert.equal(await empty.textContent(), "No matching events");
        await search.fill("");
        assert.equal(await empty.textContent(), "No upcoming events");
        assert.equal(await empty.isVisible(), true);
        console.log("PASS: Clearing search restores the no-upcoming message.");

        // Navigate to fresh shared links: the HTML's original dates are
        // December 10, 22 and 28, all evaluated against December 19.
        await page.goto(eventsUrl + "?q=workshop&filter=upcoming");
        assert.equal(await search.inputValue(), "workshop");
        assert.equal(await page.locator("#upcomingBtn").getAttribute("aria-pressed"), "true");
        assert.deepEqual(await visibleCards.locator("h2").allTextContents(), ["JavaScript Workshop"]);
        assert.equal(await page.evaluate(() =>
            document.documentElement.scrollWidth <= window.innerWidth), true);
        await page.screenshot({ path: path.join(__dirname, "events-url-state-375px.png"), fullPage: true });
        console.log("PASS: Shared link restores Upcoming search at 375px without overflow.");

        await page.goto(eventsUrl + "?q=PROGRAMMING");
        assert.equal(await search.inputValue(), "PROGRAMMING");
        assert.deepEqual(await visibleCards.locator("h2").allTextContents(), ["JavaScript Workshop"]);
        assert.equal(await page.locator("#allBtn").getAttribute("aria-pressed"), "true");
        console.log("PASS: Shared URL matches description case-insensitively.");

        await page.goto(eventsUrl);
        await search.fill("Workshop");
        await page.locator("#upcomingBtn").click();
        assert.equal(new URL(page.url()).searchParams.get("q"), "Workshop");
        assert.equal(new URL(page.url()).searchParams.get("filter"), "upcoming");
        await page.reload();
        assert.equal(await search.inputValue(), "Workshop");
        assert.equal(await page.locator("#upcomingBtn").getAttribute("aria-pressed"), "true");
        assert.deepEqual(await visibleCards.locator("h2").allTextContents(), ["JavaScript Workshop"]);
        await search.fill("");
        assert.equal(new URL(page.url()).searchParams.has("q"), false);
        assert.equal(new URL(page.url()).searchParams.get("filter"), "upcoming");
        assert.deepEqual(await visibleCards.locator("h2").allTextContents(),
            ["JavaScript Workshop", "Campus Hackathon"]);
        await page.locator("#allBtn").click();
        assert.equal(new URL(page.url()).search, "");
        console.log("PASS: URL updates, refresh restores state, and clear keeps selected filter.");

        await page.goto(eventsUrl + "?filter=xyz");
        assert.equal(await page.locator("#allBtn").getAttribute("aria-pressed"), "true");
        assert.equal(await visibleCards.count(), 3);
        assert.equal(new URL(page.url()).search, "");
        assert.deepEqual(pageErrors, []);
        assert.deepEqual(consoleErrors, []);
        console.log("PASS: Unknown filter falls back to All without page errors.");

        // Previous page entry must still be a single Back press away.
        await page.goto(eventsUrl + "?source=previous");
        await page.goto(eventsUrl + "?q=workshop");
        const historyLength = await page.evaluate(() => history.length);
        await search.fill("");
        await search.pressSequentially("workshop");
        await page.locator("#upcomingBtn").click();
        assert.equal(await page.evaluate(() => history.length), historyLength);
        assert.equal(new URL(page.url()).searchParams.get("q"), "workshop");
        await page.goBack();
        assert.equal(new URL(page.url()).searchParams.get("source"), "previous");
        assert.equal(await search.inputValue(), "");
        assert.equal(await page.locator("#allBtn").getAttribute("aria-pressed"), "true");
        assert.deepEqual(pageErrors, []);
        assert.deepEqual(consoleErrors, []);
        console.log("PASS: Typing does not add history entries; Back returns to previous page.");
    } finally {
        await browser.close();
    }
}

run().catch(error => {
    console.error(error);
    process.exitCode = 1;
});

