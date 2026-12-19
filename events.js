const allBtn = document.getElementById("allBtn");
const upcomingBtn = document.getElementById("upcomingBtn");
const events = document.querySelectorAll(".event-card");
const emptyState = document.getElementById("emptyState");

function getLocalDate(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function filterEvents(filter) {
    const today = getLocalDate();
    let visibleCount = 0;

    events.forEach(function (event) {
        const isUpcoming = event.dataset.date >= today;
        const label = event.querySelector(".event-status");

        label.textContent = isUpcoming ? "Upcoming" : "Past";
        label.classList.toggle("upcoming", isUpcoming);
        label.classList.toggle("past", !isUpcoming);

        event.hidden = filter === "upcoming" && !isUpcoming;

        if (!event.hidden) {
            visibleCount++;
        }
    });

    emptyState.hidden = filter !== "upcoming" || visibleCount !== 0;

    allBtn.classList.toggle("active", filter === "all");
    upcomingBtn.classList.toggle("active", filter === "upcoming");

    allBtn.setAttribute("aria-pressed", filter === "all");
    upcomingBtn.setAttribute("aria-pressed", filter === "upcoming");
}

allBtn.addEventListener("click", function () {
    filterEvents("all");
});

upcomingBtn.addEventListener("click", function () {
    filterEvents("upcoming");
});

filterEvents("all");

