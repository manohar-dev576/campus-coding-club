const searchInput = document.getElementById("faqSearch");
const faqItems = document.querySelectorAll(".faq-item");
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

    noResults.hidden = matchCount !== 0;
}

// Filter immediately as the user types or clears the field.
searchInput.addEventListener("input", filterFAQs);
clearSearch.addEventListener("click", function () {
    searchInput.value = "";
    filterFAQs();
    searchInput.focus();
});
filterFAQs();
