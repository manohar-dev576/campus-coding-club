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

function setup(dates) {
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

    vm.runInNewContext(script, { document, Date: FixedDate });

    return {
        allBtn, upcomingBtn, emptyState, eventSearch, cards,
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
