const promoCode =
    document.getElementById("promoCode");

const promoCoins =
    document.getElementById("promoCoins");

const createPromo =
    document.getElementById("createPromo");

const promoTable =
    document.getElementById("promoTable");


let promos = [];


function renderPromos() {

    promoTable.innerHTML = "";


    if (promos.length === 0) {

        promoTable.innerHTML = 
            <tr>
                <td colspan="4">
                    Hozircha promo-kod yo‘q
                </td>
            </tr>
        ;

        return;
    }


    promos.forEach(
        (promo, index) => {

            const row =
                document.createElement("tr");


            row.innerHTML = 

                <td>
                    <strong>
                        ${promo.code}
                    </strong>
                </td>

                <td>
                    🪙 ${promo.coins}
                </td>

                <td>
                    <span class="status online">
                        ● Faol
                    </span>
                </td>

                <td>
                    <button
                        onclick="deletePromo(${index})"
                    >
                        O‘chirish
                    </button>
                </td>

            ;


            promoTable.appendChild(row);

        }
    );

}


createPromo.addEventListener(
    "click",
    () => {

        const code =
            promoCode.value
                .trim()
                .toUpperCase();


        const coins =
            Number(promoCoins.value);


        if (!code) {

            alert(
                "Promo-kod kiriting."
            );

            return;
        }


        if (coins <= 0) {

            alert(
                "Tanga miqdorini kiriting."
            );

            return;
        }


        promos.push({
            code,
            coins
        });


        promoCode.value = "";

        renderPromos();

    }
);


function deletePromo(index) {

    promos.splice(index, 1);

    renderPromos();

}


renderPromos();