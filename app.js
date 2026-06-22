const amountInput = document.getElementById('amount-input');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const swapBtn = document.getElementById('swap-btn');
const rateText = document.getElementById('rate-text');
const totalResult = document.getElementById('total-result');

// Async calculation pipeline
async function calculateExchange() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (amount === '' || amount <= 0) return;

    rateText.innerText = "Updating rates...";

    try {
        // Using open-access exchange data endpoint
        const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
        if (!res.ok) throw new Error('Failed to fetch data');

        const data = await res.json();
        const conversionRate = data.rates[to];
        const finalResult = (amount * conversionRate).toFixed(2);

        // Update UI displays
        rateText.innerText = `1 ${from} = ${conversionRate.toFixed(4)} ${to}`;
        totalResult.innerText = `${parseFloat(finalResult).toLocaleString()} ${to}`;
    } catch (err) {
        rateText.innerText = "Error pulling data pipelines.";
        totalResult.innerText = "--.--";
        console.error(err);
    }
}

// Interactive UI Element Event Listeners
amountInput.addEventListener('input', calculateExchange);
fromCurrency.addEventListener('change', calculateExchange);
toCurrency.addEventListener('change', calculateExchange);

// Quick Swap Event Handler
swapBtn.addEventListener('click', () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    calculateExchange();
});

// Run immediate calculations upon screen render
calculateExchange();