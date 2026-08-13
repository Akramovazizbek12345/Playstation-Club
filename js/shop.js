const gameCards =
    document.querySelectorAll(".game-card");

const modal =
    document.getElementById("purchaseModal");

const closeModal =
    document.getElementById("closeModal");

const cancelPurchase =
    document.getElementById("cancelPurchase");

const confirmPurchase =
    document.getElementById("confirmPurchase");

const selectedTime =
    document.getElementById("selectedTime");

const selectedPrice =
    document.getElementById("selectedPrice");

const modalBalance =
    document.getElementById("modalBalance");

const userCoins =
    document.getElementById("userCoins");

const headerCoins =
    document.getElementById("headerCoins");


// Demo balans
let coins = 120;

let selectedHours = 0;
let selectedCoins = 0;


// ==========================
// OPEN MODAL
// ==========================

gameCards.forEach((card) => {

    const button =
        card.querySelector(".buy-btn");

    button.addEventListener("click", () => {

        selectedHours =
            Number(card.dataset.hours);

        selectedCoins =
            Number(card.dataset.price);


        selectedTime.textContent =
            selectedHours === 1
                ? "1 soat"
                : "2 soat";

        selectedPrice.textContent =
            selectedCoins;

        modalBalance.textContent =
            coins;


        modal.classList.add("show");

    });

});


// ==========================
// CLOSE MODAL
// ==========================

function closePurchaseModal() {

    modal.classList.remove("show");

}

closeModal.addEventListener(
    "click",
    closePurchaseModal
);

cancelPurchase.addEventListener(
    "click",
    closePurchaseModal
);


// Modal tashqarisiga bosish

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closePurchaseModal();
    }

});


// ==========================
// CONFIRM PURCHASE
// ==========================

confirmPurchase.addEventListener(
    "click",
    () => {

        if (coins < selectedCoins) {

            alert(
                "❌ Tangalaringiz yetarli emas."
            );

            return;
        }


        coins -= selectedCoins;


        userCoins.textContent =
            coins;

        headerCoins.textContent =
            coins;


        closePurchaseModal();


        alert(
            ✅ ${selectedHours} soatlik o‘yin xarid qilindi!
        );


        /*
            SUPABASE ULANGANDA:

            1. Balans database'dan tekshiriladi.
            2. Coinlar server/database orqali yechiladi.
            3. O'yin uchun noyob kod yaratiladi.
            4. Kod foydalanuvchiga ko'rsatiladi.
            5. Xarid history jadvaliga yoziladi.
        */

    }
);