const demoUsers = [

    {
        name: "Aziz",
        phone: "+998 90 *  **",
        coins: 120,
        active: true
    },

    {
        name: "Ali",
        phone: "+998 91 *  **",
        coins: 80,
        active: false
    }

];


const usersCount =
    document.getElementById("usersCount");

const activeUsers =
    document.getElementById("activeUsers");

const coinsCount =
    document.getElementById("coinsCount");

const recentUsers =
    document.getElementById("recentUsers");


function loadDashboard() {

    usersCount.textContent =
        demoUsers.length;


    activeUsers.textContent =
        demoUsers.filter(
            user => user.active
        ).length;


    coinsCount.textContent =
        demoUsers.reduce(
            (total, user) =>
                total + user.coins,
            0
        );


    recentUsers.innerHTML =
        "";


    demoUsers.forEach(
        user => {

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
            ;


            recentUsers.appendChild(row);

        }
    );

}


loadDashboard();

async function loadDashboard() {

    const admin = await checkAdmin();

    if (!admin) return;

    console.log(
        "Admin:",
        admin.full_name
    );

    console.log(
        "Super admin:",
        admin.is_super_admin
    );
}

loadDashboard();