const filterButtons =
    document.querySelectorAll(".filter-btn");

const historyItems =
    document.querySelectorAll(".history-item");

const emptyState =
    document.getElementById("emptyState");


// ==========================
// FILTER
// ==========================

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Active tugmani o'zgartirish

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        const filter =
            button.dataset.filter;

        let visibleCount = 0;


        historyItems.forEach((item) => {

            const type =
                item.dataset.type;


            if (
                filter === "all" ||
                type === filter
            ) {

                item.style.display = "flex";

                visibleCount++;

            } else {

                item.style.display = "none";

            }

        });


        // Hech narsa topilmasa

        if (visibleCount === 0) {

            emptyState.classList.add("show");

        } else {

            emptyState.classList.remove("show");

        }

    });

});