const otpInputs = document.querySelectorAll(".otp-input");
const verifyForm = document.getElementById("verifyForm");


// ==========================
// OTP INPUT
// ==========================

otpInputs.forEach((input, index) => {

    input.addEventListener("input", () => {

        input.value = input.value.replace(/\D/g, "");

        if (input.value && index < otpInputs.length - 1) {
            otpInputs[index + 1].focus();
        }

    });


    input.addEventListener("keydown", (event) => {

        if (
            event.key === "Backspace" &&
            !input.value &&
            index > 0
        ) {
            otpInputs[index - 1].focus();
        }

    });

});


// ==========================
// VERIFY
// ==========================

verifyForm.addEventListener("submit", (event) => {

    event.preventDefault();

    let code = "";

    otpInputs.forEach((input) => {
        code += input.value;
    });


    if (code.length !== 6) {
        alert("6 xonali kodni to‘liq kiriting.");
        return;
    }


    console.log("Kiritilgan kod:", code);


    // Supabase ulangandan keyin:
    // SMS kodi server orqali tekshiriladi.


    alert("Hozircha demo rejim. Supabase ulangandan keyin SMS kodi tekshiriladi.");

});


// ==========================
// RESEND TIMER
// ==========================

const resendBtn = document.getElementById("resendBtn");
const timerElement = document.getElementById("timer");

let seconds = 60;

const countdown = setInterval(() => {

    seconds--;

    timerElement.textContent = seconds;

    if (seconds <= 0) {

        clearInterval(countdown);

        resendBtn.disabled = false;

        timerElement.textContent = "";

    }

}, 1000);


resendBtn.addEventListener("click", () => {

    alert("SMS qayta yuborish Supabase ulangandan keyin ishlaydi.");

});