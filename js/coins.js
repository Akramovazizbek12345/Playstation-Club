let userCoins = 0;


function getCoins() {

    return userCoins;

}


function setCoins(amount) {

    if (amount < 0) {
        amount = 0;
    }

    userCoins = amount;

    updateCoinElements();

}


function addCoins(amount) {

    amount = Number(amount);

    if (amount <= 0) {
        return false;
    }

    userCoins += amount;

    updateCoinElements();

    return true;

}


function removeCoins(amount) {

    amount = Number(amount);

    if (
        amount <= 0 ||
        userCoins < amount
    ) {

        return false;
    }

    userCoins -= amount;

    updateCoinElements();

    return true;

}


function updateCoinElements() {

    const elements =
        document.querySelectorAll(
            "[data-coins]"
        );


    elements.forEach(
        (element) => {

            element.textContent =
                userCoins;

        }
    );

}