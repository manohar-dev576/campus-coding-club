const searchInput = document.getElementById("faqSearch");
const faqItems = document.querySelectorAll(".faq-item");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const clearSearch = document.getElementById("clearSearch");

function filterFAQs() {
    const searchText = searchInput.value.trim().toLowerCase();
    let matchCount = 0;

    faqItems.forEach(function (item) {
        // textContent includes the question and the answer, even when collapsed.
        const faqText = item.textContent.toLowerCase();
        const isMatch = faqText.includes(searchText);

        item.hidden = !isMatch;

        if (isMatch) {
            matchCount++;
        }
    });

    resultCount.textContent = `${matchCount} ${matchCount === 1 ? "question" : "questions"} shown`;
    resultCount.hidden = matchCount === 0;
    noResults.hidden = matchCount !== 0;
}

function resetSearch() {
    searchInput.value = "";
    filterFAQs();
    searchInput.focus();
}

// Both clearing actions reuse the same reset function.
searchInput.addEventListener("input", filterFAQs);
clearSearch.addEventListener("click", resetSearch);
searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        event.preventDefault();
        resetSearch();
    }
});
filterFAQs();
