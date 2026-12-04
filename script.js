
// SELECT HTML ELEMENTS
const searchInput = document.getElementById("episodeSearch");
const episodeCards = document.querySelectorAll(".episode-card");
const noResults = document.getElementById("noResults");
const resultsCount = document.getElementById("resultsCount");
const clearSearch = document.getElementById("clearSearch");


// EPISODE SEARCH FUNCTION
function searchEpisodes() {
    const searchValue = searchInput.value.toLowerCase().trim();

    let matchingEpisodes = 0;

    episodeCards.forEach(function(card) {
        const title = card.dataset.title.toLowerCase();
        const topic = card.dataset.topic.toLowerCase();

        if (title.includes(searchValue) || topic.includes(searchValue)) {
            card.style.display = "block";
            matchingEpisodes++;
        } else {
            card.style.display = "none";
        }
    });

    // UPDATE SEARCH RESULTS
    resultsCount.textContent =
        matchingEpisodes + (matchingEpisodes === 1 ? " episode found" : " episodes found");

    // SHOW MESSAGE IF NOTHING MATCHES
    noResults.hidden = matchingEpisodes !== 0;
}


// LISTEN FOR USER INPUT
searchInput.addEventListener("input", searchEpisodes);


// CLEAR SEARCH
clearSearch.addEventListener("click", function() {
    searchInput.value = "";
    searchEpisodes();
    searchInput.focus();
});


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// DISPLAY CURRENT YEAR IN FOOTER
document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// DISPLAY INITIAL EPISODE COUNT
searchEpisodes();
