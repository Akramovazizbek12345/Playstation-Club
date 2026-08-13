const adminName =
    document.getElementById(
        "adminName"
    );

const adminPhone =
    document.getElementById(
        "adminPhone"
    );

const adminRole =
    document.getElementById(
        "adminRole"
    );

const addAdmin =
    document.getElementById(
        "addAdmin"
    );

const adminsTable =
    document.getElementById(
        "adminsTable"
    );


addAdmin.addEventListener(
    "click",
    () => {

        const name =
            adminName.value.trim();

        const phone =
            adminPhone.value.trim();

        const role =
            adminRole.value;


        if (!name || !phone) {

            alert(
                "Ism va telefon raqamini kiriting."
            );

            return;
        }


        const row =
            document.createElement("tr");


        row.innerHTML = 

            <td>
                ${name}
            </td>

            <td>
                ${phone}
            </td>

            <td>
                ${role}
            </td>

            <td>
                <span class="status online">
                    ● Faol
                </span>
            </td>

        ;


        adminsTable.appendChild(row);


        adminName.value = "";

        adminPhone.value = "";

    }
);