const allBtn = document.getElementById("allBtn");
const upcomingBtn = document.getElementById("upcomingBtn");
const events = document.querySelectorAll(".event-card");

function filterEvents(filter) {
    events.forEach(function (event) {
        event.hidden =
            filter === "upcoming" &&
            event.dataset.status !== "upcoming";
    });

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