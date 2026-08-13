const users = [

    {
        id: 1,
        name: "Aziz",
        phone: "+998 90 *  **",
        coins: 120,
        active: true
    },

    {
        id: 2,
        name: "Ali",
        phone: "+998 91 *  **",
        coins: 80,
        active: false
    }

];


const table =
    document.getElementById("usersTable");

const search =
    document.getElementById("userSearch");


function renderUsers(list) {

    table.innerHTML = "";


    if (list.length === 0) {

        table.innerHTML = 
            <tr>
                <td colspan="5">
                    Foydalanuvchi topilmadi.
                </td>
            </tr>
        ;

        return;
    }


    list.forEach(user => {

        const row =
            document.createElement("tr");


        row.innerHTML = 

            <td>${user.name}</td>

            <td>${user.phone}</td>

            <td>🪙 ${user.coins}</td>

            <td>
                <span class="status ${
                    user.active
                        ? "online"
                        : ""
                }">
                    ● ${
                        user.active
                            ? "Faol"
                            : "Offline"
                    }
                </span>
            </td>

            <td>
                <a
                    href="user-details.html?id=${user.id}"
                    class="table-action"
                >
                    Ko‘rish
                </a>
            </td>

        ;


        table.appendChild(row);

    });

}


search.addEventListener(
    "input",
    () => {

        const value =
            search.value
                .toLowerCase()
                .trim();


        const filtered =
            users.filter(
                user =>
                    user.name
                        .toLowerCase()
                        .includes(value) ||
                    user.phone
                        .toLowerCase()
                        .includes(value)
            );


        renderUsers(filtered);

    }
);


renderUsers(users);