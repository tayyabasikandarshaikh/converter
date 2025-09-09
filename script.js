// Length conversion rates to meter
const lengthRates = {
    meter: 1,
    kilometer: 1000,
    mile: 1609.34
};

function convertLength() {
    const value = parseFloat(document.getElementById('lenghtInput').value);
    const from = document.getElementById('lengthfrom').value;
    const to = document.getElementById('lengthTo').value;
    const resultBox = document.getElementById('lengthResult');
    if (isNaN(value)) {
        resultBox.innerHTML = "<span style='color:red;'>Please enter a valid number.</span>";
        return;
    }
    const meters = value * lengthRates[from];
    const result = meters / lengthRates[to];
    resultBox.innerHTML = `<span>${value} ${from} = <strong>${result.toFixed(4)} ${to}</strong></span>`;
}

// Weight conversion rates to kg
const weightRates = {
    kggg: 1,
    lb: 0.453592,
    g: 0.001
};

function convertWeight() {
    const value = parseFloat(document.getElementById('weightInput').value);
    const from = document.getElementById('weightFrom').value;
    const to = document.getElementById('weightTo').value;
    const resultBox = document.getElementById('weightResult');
    if (isNaN(value)) {
        resultBox.innerHTML = "<span style='color:red;'>Please enter a valid number.</span>";
        return;
    }
    const kgs = value * weightRates[from];
    const result = kgs / weightRates[to];
    resultBox.innerHTML = `<span>${value} ${from} = <strong>${result.toFixed(4)} ${to}</strong></span>`;
}

// Temperature conversion
function convertTemp() {
    const value = parseFloat(document.getElementById('tempInput').value);
    const from = document.getElementById('tempFrom').value;
    const to = document.getElementById('tempTo').value;
    const resultBox = document.getElementById('tempResult');
    if (isNaN(value)) {
        resultBox.innerHTML = "<span style='color:red;'>Please enter a valid number.</span>";
        return;
    }
    let tempC;
    // Convert to Celsius first
    if (from === 'c') tempC = value;
    else if (from === 'f') tempC = (value - 32) * 5/9;
    else if (from === 'k') tempC = value - 273.15;

    let result;
    if (to === 'c') result = tempC;
    else if (to === 'f') result = tempC * 9/5 + 32;
    else if (to === 'k') result = tempC + 273.15;

    resultBox.innerHTML = `<span>${value} ${from.toUpperCase()} = <strong>${result.toFixed(2)} ${to.toUpperCase()}</strong></span>`;
}

// Currency conversion (static rates)
const currencyRates = {
    USD: 83.0,   // 1 USD = 83 INR
    CHF: 94.0,   // 1 CHF = 94 INR
    EURO: 89.0   // 1 EURO = 89 INR
};

function convertCurrency() {
    const value = parseFloat(document.getElementById('currencyInput').value);
    const from = document.getElementById('currencyFrom').value;
    const resultBox = document.getElementById('currencyResult');
    if (isNaN(value)) {
        resultBox.innerHTML = "<span style='color:red;'>Please enter a valid number.</span>";
        return;
    }
    const rate = currencyRates[from];
    const result = value * rate;
    resultBox.innerHTML = `<span>${value} ${from} = <strong>₹${result.toFixed(2)} INR</strong></span>`;
}