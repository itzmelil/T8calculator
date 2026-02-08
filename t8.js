var currentValue = '0';
var previousValue = null;
var operation = null;
var shouldResetDisplay = false;

function getDisplay() {
    return document.getElementById('result');
}


function updateDisplay() {
    var display = getDisplay();
    display.textContent = currentValue;
}


function appendNumber(num) {
    if (shouldResetDisplay) {
        currentValue = num;
        shouldResetDisplay = false;
    } else {
        if (currentValue === '0' && num !== '.') {
            currentValue = num;
        } else if (num === '.' && currentValue.includes('.')) {
            return;
        } else {
            if (currentValue.length < 15) {
                currentValue += num;
            }
        }
    }
    updateDisplay();
}

function backspace() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}


function clearAll() {
    currentValue = '0';
    previousValue = null;
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function setOperation(op) {
    if (previousValue !== null && operation !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousValue = currentValue;
    operation = op;
    shouldResetDisplay = true;
}


function calculate() {
    if (operation === null || previousValue === null) {
        return;
    }

    var prev = parseFloat(previousValue);
    var current = parseFloat(currentValue);
    var result;

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentValue = 'Error';
                updateDisplay();
                previousValue = null;
                operation = null;
                shouldResetDisplay = true;
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    currentValue = String(result);

    previousValue = null;
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
}


document.addEventListener('keydown', function(event) {
    var key = event.key;

    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+') {
        setOperation('+');
    } else if (key === '-') {
        setOperation('-');
    } else if (key === '*') {
        setOperation('*');
    } else if (key === '/') {
        event.preventDefault();
        setOperation('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    }
});