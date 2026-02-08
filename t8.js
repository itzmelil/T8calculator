// Addition function
function addition() {
    var num1 = document.getElementById('num1').value;
    var num2 = document.getElementById('num2').value;
    var result = Number(num1) + Number(num2);
    document.getElementById('result').innerHTML = "Result: " + result;
}

// Subtraction function
function subtraction() {
    var num1 = document.getElementById('num1').value;
    var num2 = document.getElementById('num2').value;
    var result = Number(num1) - Number(num2);
    document.getElementById('result').innerHTML = "Result: " + result;
}

// Multiplication function
function multiplication() {
    var num1 = document.getElementById('num1').value;
    var num2 = document.getElementById('num2').value;
    var result = Number(num1) * Number(num2);
    document.getElementById('result').innerHTML = "Result: " + result;
}

// Division function
function division() {
    var num1 = document.getElementById('num1').value;
    var num2 = document.getElementById('num2').value;
    
    if (num2 == 0) {
        document.getElementById('result').innerHTML = "Cannot divide by zero!";
    } else {
        var result = Number(num1) / Number(num2);
        document.getElementById('result').innerHTML = "Result: " + result;
    }
}

// Clear function
function clearAll() {
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    document.getElementById('result').innerHTML = 'Result: 0';
}