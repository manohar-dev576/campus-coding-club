const allBtn = document.getElementById("allBtn");
const upcomingBtn = document.getElementById("upcomingBtn");
const events = document.querySelectorAll(".event-card");
const emptyState = document.getElementById("emptyState");
const eventSearch = document.getElementById("eventSearch");
// Restore the search and filter before the first render.
const initialParams = new URLSearchParams(window.location.search);
let activeFilter = initialParams.get("filter") === "upcoming" ? "upcoming" : "all";
eventSearch.value = initialParams.get("q") ?? "";

function updateUrl() {
    const url = new URL(window.location.href);

    // Keep the original search text, including case, but omit blank searches.
    if (eventSearch.value.trim()) {
        url.searchParams.set("q", eventSearch.value);
    } else {
        url.searchParams.delete("q");
    }

    if (activeFilter === "upcoming") {
        url.searchParams.set("filter", "upcoming");
    } else {
        url.searchParams.delete("filter");
    }

    // Replace the current history entry, rather than creating one per keystroke.
    if (url.href !== window.location.href) {
        window.history.replaceState(window.history.state, "", url.href);
    }
}

function getLocalDate(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function filterEvents(filter = activeFilter) {
    activeFilter = filter;
    const keyword = eventSearch.value.trim().toLowerCase();
    const today = getLocalDate();
    let visibleCount = 0;

    events.forEach(function (event) {
        const isUpcoming = event.dataset.date >= today;
        const label = event.querySelector(".event-status");

        label.textContent = isUpcoming ? "Upcoming" : "Past";
        label.classList.toggle("upcoming", isUpcoming);
        label.classList.toggle("past", !isUpcoming);

        const title = event.querySelector("h2").textContent.toLowerCase();
        const description = event.querySelector(".event-description").textContent.toLowerCase();
        const matchesSearch = title.includes(keyword) || description.includes(keyword);
        const matchesDate = filter === "all" || isUpcoming;

        event.hidden = !(matchesSearch && matchesDate);

        if (!event.hidden) {
            visibleCount++;
        }
    });

    emptyState.textContent = keyword ? "No matching events" : "No upcoming events";
    emptyState.hidden = visibleCount !== 0 || (!keyword && filter !== "upcoming");

    allBtn.classList.toggle("active", filter === "all");
    upcomingBtn.classList.toggle("active", filter === "upcoming");

    allBtn.setAttribute("aria-pressed", filter === "all");
    upcomingBtn.setAttribute("aria-pressed", filter === "upcoming");

    updateUrl();
}

allBtn.addEventListener("click", function () {
    filterEvents("all");
});

upcomingBtn.addEventListener("click", function () {
    filterEvents("upcoming");
});

eventSearch.addEventListener("input", () => filterEvents());

filterEvents();

