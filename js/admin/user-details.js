const params =
    new URLSearchParams(
        window.location.search
    );


const userId =
    params.get("id");


const demoUser = {

    name: "Aziz",

    phone: "+998 90 *  **",

    coins: 120,

    hours: 5,

    tournaments: 2

};


document.getElementById(
    "userName"
).textContent =
    demoUser.name;


document.getElementById(
    "detailName"
).textContent =
    demoUser.name;


document.getElementById(
    "detailPhone"
).textContent =
    demoUser.phone;


document.getElementById(
    "detailCoins"
).textContent =
    demoUser.coins;


document.getElementById(
    "detailHours"
).textContent =
    demoUser.hours;


document.getElementById(
    "detailTournaments"
).textContent =
    demoUser.tournaments;


const amount =
    document.getElementById(
        "coinAmount"
    );


document.getElementById(
    "addCoins"
).addEventListener(
    "click",
    () => {

        const value =
            Number(amount.value);


        if (value <= 0) {

            alert(
                "Tanga miqdorini kiriting."
            );

            return;
        }


        demoUser.coins += value;

        document.getElementById(
            "detailCoins"
        ).textContent =
            demoUser.coins;

        amount.value = "";

    }
);


document.getElementById(
    "removeCoins"
).addEventListener(
    "click",
    () => {

        const value =
            Number(amount.value);


        if (
            value <= 0 ||
            value > demoUser.coins
        ) {

            alert(
                "Tanga miqdori noto‘g‘ri."
            );

            return;
        }


        demoUser.coins -= value;

        document.getElementById(
            "detailCoins"
        ).textContent =
            demoUser.coins;

        amount.value = "";

    }
);