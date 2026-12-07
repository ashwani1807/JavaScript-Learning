const calculatorName = "Smart Calculator";

// Taking two input numbers
let firstNumber = 20;
let secondNumber = 10;

// Calling addition before its declaration
var additionResult = add(firstNumber, secondNumber);

// Function Declaration for addition
function add(a, b) {
    return a + b;
}

// Function Expressions for other operations
const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

const divide = function(a, b) {
    return a / b;
};

// Calling functions after initialization
let subtractionResult = subtract(firstNumber, secondNumber);
let multiplicationResult = multiply(firstNumber, secondNumber);

// Handle division by zero
let divisionResult;

if (secondNumber === 0) {
    divisionResult = "Cannot divide by zero";
} else {
    divisionResult = divide(firstNumber, secondNumber);
}

// Display calculator results
console.log("Calculator:", calculatorName);

console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);

console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);
