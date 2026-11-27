
/* ==========================================
   PROJECT FILTERS
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all filter buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate the selected filter
        button.classList.add("active");

        const filter = button.dataset.filter;

        // Show or hide projects based on category
        projectCards.forEach(card => {

            const categories = card.dataset.category.split(" ");

            if (filter === "all" || categories.includes(filter)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


/* ==========================================
   DARK / LIGHT THEME
========================================== */

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeToggle.textContent = "☀️";
            themeToggle.setAttribute("aria-label", "Switch to light theme");
        } else {
            themeToggle.textContent = "🌙";
            themeToggle.setAttribute("aria-label", "Switch to dark theme");
        }

    });

}
