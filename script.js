
/* =========================================
   PORTFOLIO INTERACTIONS
========================================= */

// Enable JavaScript-specific styling.
document.documentElement.classList.add("js");


document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       SCROLL REVEAL ANIMATIONS
    ====================================== */

    const revealElements = document.querySelectorAll(
        ".reveal:not(.project-card)"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );


        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }


    /* =====================================
       PROJECT CATEGORY FILTERING
    ====================================== */

    const tabs = Array.from(
        document.querySelectorAll(".project-tab")
    );

    const cards = Array.from(
        document.querySelectorAll(".project-card")
    );

    const projectGrid = document.getElementById("project-grid");


    // Stop safely if the project elements are missing.

    if (!tabs.length || !cards.length || !projectGrid) {
        return;
    }


    // Activate a project category.

    function activateTab(selectedTab, moveFocus = false) {

        const category = selectedTab.dataset.filter;


        // Update tab states.

        tabs.forEach(tab => {

            const isSelected = tab === selectedTab;

            tab.setAttribute(
                "aria-selected",
                String(isSelected)
            );

            tab.tabIndex = isSelected ? 0 : -1;

        });


        // Display matching projects.

        cards.forEach(card => {

            const shouldShow = card.dataset.category === category;

            card.hidden = !shouldShow;

            if (shouldShow) {

                card.classList.remove("is-visible");

                // Restart the entrance animation.

                requestAnimationFrame(() => {

                    requestAnimationFrame(() => {

                        if (!card.hidden) {
                            card.classList.add("is-visible");
                        }

                    });

                });

            } else {

                card.classList.remove("is-visible");

            }

        });


        // Update the accessible panel label.

        projectGrid.setAttribute(
            "aria-labelledby",
            selectedTab.id
        );


        if (moveFocus) {
            selectedTab.focus();
        }

    }


    // Mouse and touch interaction.

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            activateTab(tab);

        });


        // Keyboard navigation between tabs.

        tab.addEventListener("keydown", event => {

            const currentIndex = tabs.indexOf(tab);

            let nextIndex = currentIndex;


            if (event.key === "ArrowRight") {

                nextIndex = (currentIndex + 1) % tabs.length;

            } else if (event.key === "ArrowLeft") {

                nextIndex = (
                    currentIndex - 1 + tabs.length
                ) % tabs.length;

            } else if (event.key === "Home") {

                nextIndex = 0;

            } else if (event.key === "End") {

                nextIndex = tabs.length - 1;

            } else {

                return;

            }


            event.preventDefault();

            activateTab(tabs[nextIndex], true);

        });

    });


    // Start with the Games category.

    const initialTab =
        tabs.find(tab =>
            tab.getAttribute("aria-selected") === "true"
        ) || tabs[0];

    activateTab(initialTab);

});
