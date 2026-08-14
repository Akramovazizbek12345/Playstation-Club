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
async function checkAdmin() {

    const {
        data: { user },
        error: authError
    } = await supabaseClient.auth.getUser();

    if (authError || !user) {
        window.location.href = "../login.html";
        return null;
    }

    const { data: admin, error } =
        await supabaseClient
            .from("admins")
            .select("id, full_name, phone, is_super_admin")
            .eq("id", user.id)
            .maybeSingle();

    if (error) {
        console.error(error);
        window.location.href = "../index.html";
        return null;
    }

    if (!admin) {
        window.location.href = "../index.html";
        return null;
    }

    return admin;
}