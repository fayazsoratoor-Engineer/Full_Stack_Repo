let amount=prompt("Enter the amount in USD: ");
let currency=prompt("Enter the currency to convert to (EUR, GBP, JPY): ");

if (currency === "EUR") {
    let convertedAmount = amount * 0.85;
    alert("The converted amount is: " + convertedAmount.toFixed(2) + " EUR");
} else if (currency === "GBP") {
    let convertedAmount = amount * 0.73;
    alert("The converted amount is: " + convertedAmount.toFixed(2) + " GBP");
} else if (currency === "JPY") {
    let convertedAmount = amount * 110.0;
    alert("The converted amount is: " + convertedAmount.toFixed(2) + " JPY");
} else {
    alert("Invalid currency entered.");
}
