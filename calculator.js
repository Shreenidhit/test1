let display = document.getElementById('display');
let currentValue = '0';

function appendChar(char) {
    if (currentValue === '0' && char !== '.') {
        currentValue = char;
    } else if (char === '.' && currentValue.includes('.')) {
        // Prevent multiple decimal points
        return;
    } else {
        currentValue += char;
    }
    updateDisplay();
}

function updateDisplay() {
    display.value = currentValue;
}

function clearDisplay() {
    currentValue = '0';
    updateDisplay();
}

function deleteChar() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        // Replace × and − with * and - for evaluation
        let expression = currentValue.replace(/×/g, '*').replace(/−/g, '-');
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;
        
        currentValue = result.toString();
        updateDisplay();
    } catch (error) {
        currentValue = 'Error';
        updateDisplay();
        setTimeout(() => {
            currentValue = '0';
            updateDisplay();
        }, 1500);
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendChar(key);
    } else if (key === '.') {
        appendChar('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendChar(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteChar();
    }
});