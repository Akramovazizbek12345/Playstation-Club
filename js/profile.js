const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");


// ==========================
// MOBILE MENU
// ==========================

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("show");

});


// Menyudan tashqariga bosilganda yopish

document.addEventListener("click", (event) => {

    if (
        !mobileMenu.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {
        mobileMenu.classList.remove("show");
    }

});


// ==========================
// DEMO BUY
// ==========================

const buyButtons =
    document.querySelectorAll(".buy-btn");

buyButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const hours =
            button.dataset.hours;

        const price =
            hours === "1" ? 100 : 160;

        alert(
            ${hours} soatlik o‘yin uchun ${price} tanga kerak.
        );

        // Haqiqiy tanga tekshirish
        // Supabase ulangandan keyin amalga oshiriladi.

    });

});