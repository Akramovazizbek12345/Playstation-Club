const oneHourPrice =
    document.getElementById(
        "oneHourPrice"
    );

const twoHourPrice =
    document.getElementById(
        "twoHourPrice"
    );

const promoBonus =
    document.getElementById(
        "promoBonus"
    );

const winnerHours =
    document.getElementById(
        "winnerHours"
    );


document.getElementById(
    "savePrices"
).addEventListener(
    "click",
    () => {

        localStorage.setItem(
            "oneHourPrice",
            oneHourPrice.value
        );

        localStorage.setItem(
            "twoHourPrice",
            twoHourPrice.value
        );

        alert(
            "O‘yin narxlari saqlandi."
        );

    }
);


document.getElementById(
    "savePromo"
).addEventListener(
    "click",
    () => {

        localStorage.setItem(
            "promoBonus",
            promoBonus.value
        );

        alert(
            "Promo sozlamalari saqlandi."
        );

    }
);


document.getElementById(
    "saveTournament"
).addEventListener(
    "click",
    () => {

        localStorage.setItem(
            "winnerHours",
            winnerHours.value
        );

        alert(
            "Turnir sozlamalari saqlandi."
        );

    }
);