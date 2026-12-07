// Function calls Before initialization

// console.log("Addition:", add(10, 20));
// console.log("Subtraction:", subtract(20, 10));
// console.log("Multiplication:", multiply(10, 20));
// console.log("Division:", divide(20, 10));

const add = function(a, b) {
    return a + b;
};

const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

const divide = function(a, b) {
    return a / b;
};

// Function calls after initialization

console.log("Addition:", add(10, 20));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(10, 20));
console.log("Division:", divide(20, 10));





/*
Explanation:

When we call a function expression before its initialization,
JavaScript throws a ReferenceError.

This happens because variables declared with const are hoisted
but remain uninitialized in the Temporal Dead Zone (TDZ).

When execution reaches the const declaration, the function
gets assigned to the variable.

After initialization, we can call the function successfully.

Unlike function declarations, function expressions cannot
be called before their initialization.
*/
