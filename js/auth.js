const phoneForm = document.getElementById("phoneForm");

phoneForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const phoneInput = document.getElementById("phone");

    let phone = phoneInput.value.replace(/\D/g, "");

    if (phone.length !== 9) {
        alert("Telefon raqamini to‘liq kiriting.");
        return;
    }

    const fullPhone = "+998" + phone;

    console.log("Telefon:", fullPhone);

    // Hozircha faqat keyingi sahifaga o'tamiz.
    // SMS OTP funksiyasi Supabase ulangandan keyin qo'shiladi.

    window.location.href = "verify.html";
});