const searchInput = document.getElementById("faqSearch");
const categoryFilter = document.getElementById("categoryFilter");
const faqItems = document.querySelectorAll(".faq-item");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const clearSearch = document.getElementById("clearSearch");

const toggleAll = document.getElementById("toggleAll");

function getVisibleFAQs() {
    return Array.from(faqItems).filter(item => !item.hidden);
}

function updateToggleAll() {
    const visible = getVisibleFAQs();
    const openCount = visible.filter(item => item.open).length;

    toggleAll.textContent =
        formatToggleLabel(openCount, visible.length);

    toggleAll.disabled = visible.length === 0;
}

toggleAll.addEventListener("click", function () {
    const shouldOpen = toggleAll.textContent === "Expand all";

    getVisibleFAQs().forEach(item => {
        item.open = shouldOpen;
    });

    updateToggleAll();
});

faqItems.forEach(item => {
    item.addEventListener("toggle", updateToggleAll);
});

function filterFAQs() {
    const searchText = searchInput.value;
    const selectedCategory = categoryFilter.value;
    const categoryLabel = categoryFilter.options[categoryFilter.selectedIndex].text;
    let matchCount = 0;

    faqItems.forEach(function (item) {
        // textContent includes the question and the answer, even when collapsed.
        const isMatch = faqMatches(
            item.textContent,
            item.dataset.category,
            searchText,
            selectedCategory
        );

        item.hidden = !isMatch;

        if (isMatch) {
            matchCount++;
        }
    });

    resultCount.textContent = formatCount(matchCount);
    resultCount.hidden = matchCount === 0;
    noResults.textContent = formatNoResults(searchText, categoryLabel);
    noResults.hidden = matchCount !== 0;
    updateToggleAll();
}

function resetSearch() {
    searchInput.value = "";
    filterFAQs();
    searchInput.focus();
}

// Search and category changes use the same combined filter.
searchInput.addEventListener("input", filterFAQs);
categoryFilter.addEventListener("change", function () {
    localStorage.setItem("faqCategory", categoryFilter.value);
    filterFAQs();
});

// Both clearing actions reuse the same reset function and keep the category.
clearSearch.addEventListener("click", resetSearch);
searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        event.preventDefault();
        resetSearch();
    }
});

// Restore only a valid saved category; the search field starts empty.
const savedCategory = localStorage.getItem("faqCategory");
categoryFilter.value = isValidCategory(savedCategory) ? savedCategory : "all";
filterFAQs();
