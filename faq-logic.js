// Pure FAQ helpers: no DOM access, so the same functions can be tested independently.
function formatCount(count) {
    return `${count} ${count === 1 ? "question" : "questions"} shown`;
}

function faqMatches(faqText, itemCategory, searchText, selectedCategory) {
    const query = searchText.trim().toLowerCase();
    const matchesText = faqText.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || itemCategory === selectedCategory;

    return matchesText && matchesCategory;
}

function formatNoResults(searchText) {
    const trimmed = searchText.trim();
    return trimmed
        ? `No matching questions for "${trimmed}"`
        : "No matching questions";
}
