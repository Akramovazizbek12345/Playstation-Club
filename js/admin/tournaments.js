const nameInput =
    document.getElementById(
        "tournamentName"
    );

const dateInput =
    document.getElementById(
        "tournamentDate"
    );

const prizeInput =
    document.getElementById(
        "tournamentPrize"
    );

const createButton =
    document.getElementById(
        "createTournament"
    );

const list =
    document.getElementById(
        "tournamentList"
    );


let tournaments = [];


createButton.addEventListener(
    "click",
    () => {

        const name =
            nameInput.value.trim();

        const date =
            dateInput.value;

        const prize =
            prizeInput.value.trim();


        if (
            !name ||
            !date ||
            !prize
        ) {

            alert(
                "Barcha maydonlarni to‘ldiring."
            );

            return;
        }


        tournaments.push({
            name,
            date,
            prize
        });


        nameInput.value = "";

        dateInput.value = "";

        prizeInput.value = "";


        renderTournaments();

    }
);


function renderTournaments() {

    if (tournaments.length === 0) {

        list.innerHTML = 
            <p class="empty">
                Hozircha turnir mavjud emas.
            </p>
        ;

        return;
    }


    list.innerHTML = "";


    tournaments.forEach(
        tournament => {

            const card =
                document.createElement("div");


            card.className =
                "game-admin-card";


            card.innerHTML = 

                <h2>
                    🏆 ${tournament.name}
                </h2>

                <p>
                    📅 ${tournament.date}
                </p>

                <p>
                    🎁 ${tournament.prize}
                </p>

            ;


            list.appendChild(card);

        }
    );

}


renderTournaments();