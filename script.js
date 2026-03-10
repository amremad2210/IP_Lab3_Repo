let currentValue = '0';
let previousValue = '';
let operator = '';

const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

function updateDisplay() {
    display.textContent = currentValue;
}

function appendNumber(num) {
    if (currentValue === '0' && num !== '.') {
        currentValue = num;
    } else if (num === '.' && currentValue.includes('.')) {
        return;
    } else {
        currentValue += num;
    }
    updateDisplay();
}

function setOperator(op) {
    if (previousValue !== '' && operator !== '') {
        calculate();
    }
    operator = op;
    previousValue = currentValue;
    currentValue = '0';
}

function calculate() {
    if (operator === '' || previousValue === '') return;
    
    let prev = parseFloat(previousValue);
    let current = parseFloat(currentValue);
    let result = 0;
    
    switch(operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            result = current !== 0 ? prev / current : 'Error';
            break;
    }
    
    currentValue = result.toString();
    operator = '';
    previousValue = '';
    updateDisplay();
}

function clearDisplay() {
    currentValue = '0';
    previousValue = '';
    operator = '';
    updateDisplay();
}

function percentage() {
    currentValue = (parseFloat(currentValue) / 100).toString();
    updateDisplay();
}

buttons.addEventListener('click', (e) => {
    if (!e.target.matches('button')) return;
    
    const btn = e.target;
    
    if (btn.dataset.number) {
        appendNumber(btn.dataset.number);
    } else if (btn.dataset.operator) {
        setOperator(btn.dataset.operator);
    } else if (btn.dataset.action === 'clear') {
        clearDisplay();
    } else if (btn.dataset.action === 'percent') {
        percentage();
    } else if (btn.dataset.action === 'equals') {
        calculate();
    }
});
