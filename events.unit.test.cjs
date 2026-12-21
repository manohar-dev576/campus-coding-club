const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const script = fs.readFileSync(path.join(__dirname, "events.js"), "utf8");

function createElement() {
    const classes = new Set();
    const attributes = {};
    const listeners = {};

    return {
        hidden: false,
        value: "",
        textContent: "",
        classList: {
            toggle(name, enabled) {
                if (enabled) classes.add(name);
                else classes.delete(name);
            },
            contains(name) { return classes.has(name); }
        },
        setAttribute(name, value) { attributes[name] = String(value); },
        getAttribute(name) { return attributes[name]; },
        addEventListener(name, callback) { listeners[name] = callback; },
        click() { listeners.click(); },
        input(value) { this.value = value; listeners.input(); }
    };
}

function setup(dates, query = "") {
    const allBtn = createElement();
    const upcomingBtn = createElement();
    const emptyState = createElement();
    const eventSearch = createElement();
    const titles = ["HTML Workshop", "JavaScript Workshop", "Campus Hackathon"];
    const descriptions = ["Learn HTML basics.", "Learn JavaScript programming.", "Build creative coding projects."];
    const cards = dates.map((date, index) => {
        const label = createElement();
        return {
            ...createElement(),
            dataset: { date },
            querySelector: selector => ({
                ".event-status": label,
                "h2": { textContent: titles[index] },
                ".event-description": { textContent: descriptions[index] }
            })[selector]
        };
    });

    // Freezes the local calendar date, regardless of the real date.
    class FixedDate extends Date {
        constructor(...args) {
            super(...(args.length ? args : [2026, 11, 19, 0, 30]));
        }
    }

    const document = {
        getElementById: id => ({ allBtn, upcomingBtn, emptyState, eventSearch })[id],
        querySelectorAll: () => cards
    };

    let currentUrl = new URL("https://example.test/events.html" + query);
    const replacements = [];
    const window = {
        get location() { return currentUrl; },
        history: {
            state: null,
            replaceState(state, title, href) {
                currentUrl = new URL(href, currentUrl);
                replacements.push(currentUrl.href);
            }
        }
    };

    vm.runInNewContext(script, { document, Date: FixedDate, window, URL, URLSearchParams });

    return {
        allBtn, upcomingBtn, emptyState, eventSearch, cards,
        currentUrl: () => new URL(currentUrl.href), replacements,
        visible: () => cards.filter(card => !card.hidden),
        labels: () => cards.map(card => card.querySelector(".event-status").textContent)
    };
}

test("All shows yesterday, today and tomorrow with correct labels", () => {
    const ui = setup(["2026-12-18", "2026-12-19", "2026-12-20"]);
    assert.equal(ui.visible().length, 3);
    assert.deepEqual(ui.labels(), ["Past", "Upcoming", "Upcoming"]);
    assert.equal(ui.emptyState.hidden, true);
    assert.equal(ui.cards[0].querySelector(".event-status").classList.contains("past"), true);
    assert.equal(ui.cards[1].querySelector(".event-status").classList.contains("upcoming"), true);
});

test("Upcoming includes today and tomorrow, but not yesterday", () => {
    const ui = setup(["2026-12-18", "2026-12-19", "2026-12-20"]);
    ui.upcomingBtn.click();
    assert.equal(ui.visible().length, 2);
    assert.deepEqual(ui.visible().map(card => card.dataset.date), ["2026-12-19", "2026-12-20"]);
    assert.equal(ui.emptyState.hidden, true);
    assert.equal(ui.upcomingBtn.getAttribute("aria-pressed"), "true");
    assert.equal(ui.allBtn.getAttribute("aria-pressed"), "false");
});

test("All-past events show empty state under Upcoming; All restores all cards", () => {
    const ui = setup(["2026-12-16", "2026-12-17", "2026-12-18"]);
    ui.upcomingBtn.click();
    assert.equal(ui.visible().length, 0);
    assert.equal(ui.emptyState.hidden, false);
    ui.allBtn.click();
    assert.equal(ui.visible().length, 3);
    assert.equal(ui.emptyState.hidden, true);
    assert.deepEqual(ui.labels(), ["Past", "Past", "Past"]);
    assert.equal(ui.allBtn.getAttribute("aria-pressed"), "true");
});

test("Search combines with dates and preserves text when switching filters", () => {
    const ui = setup(["2026-12-18", "2026-12-19", "2026-12-20"]);
    ui.eventSearch.input("  WoRkShOp  ");
    assert.deepEqual(ui.visible().map(card => card.dataset.date), ["2026-12-18", "2026-12-19"]);
    ui.upcomingBtn.click();
    assert.deepEqual(ui.visible().map(card => card.dataset.date), ["2026-12-19"]);
    assert.equal(ui.eventSearch.value, "  WoRkShOp  ");
    ui.allBtn.click();
    assert.equal(ui.visible().length, 2);
});

test("Search matches descriptions and clearing restores the selected filter", () => {
    const ui = setup(["2026-12-18", "2026-12-19", "2026-12-20"]);
    ui.upcomingBtn.click();
    ui.eventSearch.input("PROGRAMMING");
    assert.deepEqual(ui.visible().map(card => card.dataset.date), ["2026-12-19"]);
    ui.eventSearch.input("not-found");
    assert.equal(ui.visible().length, 0);
    assert.equal(ui.emptyState.textContent, "No matching events");
    assert.equal(ui.emptyState.hidden, false);
    ui.eventSearch.input("   ");
    assert.equal(ui.visible().length, 2);
    assert.equal(ui.emptyState.hidden, true);
    assert.equal(ui.upcomingBtn.getAttribute("aria-pressed"), "true");
});

test("Blank Upcoming search preserves no-upcoming message on all-past dates", () => {
    const ui = setup(["2026-12-16", "2026-12-17", "2026-12-18"]);
    ui.upcomingBtn.click();
    ui.eventSearch.input("workshop");
    assert.equal(ui.emptyState.textContent, "No matching events");
    ui.eventSearch.input("");
    assert.equal(ui.emptyState.textContent, "No upcoming events");
    assert.equal(ui.emptyState.hidden, false);
    ui.allBtn.click();
    assert.equal(ui.visible().length, 3);
    assert.equal(ui.emptyState.hidden, true);
});

// URL-state tests use the same fixed December 19, 2026 date.
const mixedDates = ["2026-12-18", "2026-12-19", "2026-12-20"];

test("Shared URL restores search, Upcoming, and matching card", () => {
    const ui = setup(mixedDates, "?q=workshop&filter=upcoming");
    assert.equal(ui.eventSearch.value, "workshop");
    assert.equal(ui.upcomingBtn.getAttribute("aria-pressed"), "true");
    assert.deepEqual(ui.visible().map(card => card.dataset.date), ["2026-12-19"]);
    assert.equal(ui.replacements.length, 0);
});

test("URL search matches descriptions without changing case in the input", () => {
    const ui = setup(mixedDates, "?q=PROGRAMMING");
    assert.equal(ui.eventSearch.value, "PROGRAMMING");
    assert.deepEqual(ui.visible().map(card => card.dataset.date), ["2026-12-19"]);
    assert.equal(ui.allBtn.getAttribute("aria-pressed"), "true");
});

test("Typing and selecting filters update URL; clearing trims blank parameters", () => {
    const ui = setup(mixedDates);
    ui.eventSearch.input("  WoRkShOp  ");
    assert.equal(ui.currentUrl().searchParams.get("q"), "  WoRkShOp  ");
    ui.upcomingBtn.click();
    assert.equal(ui.currentUrl().searchParams.get("filter"), "upcoming");
    ui.eventSearch.input("   ");
    assert.equal(ui.currentUrl().searchParams.has("q"), false);
    assert.equal(ui.currentUrl().searchParams.get("filter"), "upcoming");
    assert.equal(ui.visible().length, 2);
    ui.allBtn.click();
    assert.equal(ui.currentUrl().search, "");
    assert.equal(ui.replacements.length, 4);
});

test("Missing, unknown and explicit All filters use clean All state", () => {
    for (const query of ["", "?filter=xyz", "?filter=all", "?q=&filter=xyz"]) {
        const ui = setup(mixedDates, query);
        assert.equal(ui.allBtn.getAttribute("aria-pressed"), "true");
        assert.equal(ui.visible().length, 3);
        assert.equal(ui.currentUrl().search, "");
    }
});

test("Special characters are encoded and unrelated URL parameters are preserved", () => {
    const ui = setup(mixedDates, "?source=shared");
    ui.eventSearch.input("C++ & JS");
    assert.equal(ui.currentUrl().searchParams.get("q"), "C++ & JS");
    assert.equal(ui.currentUrl().searchParams.get("source"), "shared");
    const restored = setup(mixedDates, ui.currentUrl().search);
    assert.equal(restored.eventSearch.value, "C++ & JS");
});
