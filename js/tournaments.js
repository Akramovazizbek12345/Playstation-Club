const registerBtn =
    document.getElementById("registerBtn");

const registerModal =
    document.getElementById("registerModal");

const closeModal =
    document.getElementById("closeModal");

const cancelRegister =
    document.getElementById("cancelRegister");

const confirmRegister =
    document.getElementById("confirmRegister");

const participantCount =
    document.getElementById("participantCount");


// Demo holat

let registered = false;

let participants = 8;


// ==========================
// OPEN MODAL
// ==========================

registerBtn.addEventListener(
    "click",
    () => {

        if (registered) {

            alert(
                "Siz allaqachon turnirga ro‘yxatdan o‘tgansiz."
            );

            return;
        }

        registerModal.classList.add("show");

    }
);


// ==========================
// CLOSE
// ==========================

function closeRegisterModal() {

    registerModal.classList.remove("show");

}

closeModal.addEventListener(
    "click",
    closeRegisterModal
);

cancelRegister.addEventListener(
    "click",
    closeRegisterModal
);


registerModal.addEventListener(
    "click",
    (event) => {

        if (
            event.target === registerModal
        ) {
            closeRegisterModal();
        }

    }
);


// ==========================
// REGISTER
// ==========================

confirmRegister.addEventListener(
    "click",
    () => {

        if (registered) {
            return;
        }


        registered = true;

        participants++;

        participantCount.textContent =
            participants;


        registerBtn.textContent =
            "✓ Ro‘yxatdan o‘tdingiz";


        registerBtn.style.background =
            "#159957";


        closeRegisterModal();


        alert(
            "🏆 Turnirga muvaffaqiyatli ro‘yxatdan o‘tdingiz!"
        );

    }
);