const promoForm =
    document.getElementById("promoForm");

const promoInput =
    document.getElementById("promoInput");

const promoMessage =
    document.getElementById("promoMessage");

const successOverlay =
    document.getElementById("successOverlay");

const successClose =
    document.getElementById("successClose");

const userCoins =
    document.getElementById("headerCoins");


// Demo balans
let coins = 120;


// Demo promokod
// Keyinchalik bu qiymat Supabase'dan keladi.
const demoPromoCode = "PLAY20";


// ==========================
// FORM
// ==========================

promoForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        const code =
            promoInput.value
                .trim()
                .toUpperCase();


        promoMessage.className =
            "promo-message";


        // Bo'sh kod

        if (!code) {

            showError(
                "Promokodni kiriting."
            );

            return;
        }


        // Demo tekshiruv

        if (code !== demoPromoCode) {

            showError(
                "❌ Promokod noto‘g‘ri yoki mavjud emas."
            );

            return;
        }


        // Demo muvaffaqiyat

        coins += 20;

        userCoins.textContent =
            coins;


        showSuccess();


        promoInput.value = "";

    }
);


// ==========================
// ERROR
// ==========================

function showError(message) {

    promoMessage.textContent =
        message;

    promoMessage.classList.add(
        "show",
        "error"
    );

}


// ==========================
// SUCCESS
// ==========================

function showSuccess() {

    promoMessage.textContent =
        "✓ Promokod muvaffaqiyatli faollashtirildi.";

    promoMessage.classList.add(
        "show",
        "success"
    );


    setTimeout(() => {

        successOverlay.classList.add(
            "show"
        );

    }, 300);

}


// ==========================
// CLOSE SUCCESS
// ==========================

successClose.addEventListener(
    "click",
    () => {

        successOverlay.classList.remove(
            "show"
        );

    }
);