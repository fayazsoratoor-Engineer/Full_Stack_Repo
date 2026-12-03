let amount=20;
let currency='JPY';

if (currency === "EUR") {
    let convertedAmount = amount * 0.85;
    console.log("The converted amount is: " + convertedAmount.toFixed(2) + " EUR");
} else if (currency === "GBP") {
    let convertedAmount = amount * 0.73;
    console.log("The converted amount is: " + convertedAmount.toFixed(2) + " GBP");
} else if (currency === "JPY") {
    let convertedAmount = amount * 110.0;
    console.log("The converted amount is: " + convertedAmount.toFixed(2) + " JPY");
} else {
    console.log("Invalid currency entered.");
}
