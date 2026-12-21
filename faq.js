const searchInput = document.getElementById("faqSearch");
const categoryFilter = document.getElementById("categoryFilter");
const faqItems = document.querySelectorAll(".faq-item");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const clearSearch = document.getElementById("clearSearch");

function filterFAQs() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    let matchCount = 0;

    faqItems.forEach(function (item) {
        // textContent includes the question and the answer, even when collapsed.
        const faqText = item.textContent.toLowerCase();
        const matchesSearch = faqText.includes(searchText);
        const matchesCategory = selectedCategory === "all" ||
            item.dataset.category === selectedCategory;
        const isMatch = matchesSearch && matchesCategory;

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

// Search and category changes use the same combined filter.
searchInput.addEventListener("input", filterFAQs);
categoryFilter.addEventListener("change", filterFAQs);

// Both clearing actions reuse the same reset function and keep the category.
clearSearch.addEventListener("click", resetSearch);
searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        event.preventDefault();
        resetSearch();
    }
});
filterFAQs();
