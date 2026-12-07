// var result1 = add(10, 20);
// let result2 = subtract(20, 10);
// const result3 = multiply(10, 20);

// console.log("Result 1:", result1);
// console.log("Result 2:", result2);
// console.log("Result 3:", result3);

// function add(a, b) {
//     return a + b;
// }

// function subtract(a, b) {
//     return a - b;
// }

// function multiply(a, b) {
//     return a * b;
// }



// Redeclaration 

// var a = 10;
// var a = 20;
// console.log(a);

// let b = 10;
// let b = 20;
// console.log(b);

// const c = 10;
// const c = 20;
// console.log(c);


// Reassignment 

// var a = 10;
// a = 20;
// console.log(a);

// let b = 10;
// b = 20;
// console.log(b);

// const c = 10;
// c = 20;
// console.log(c);



/*
Conclusion:

1. var allows both redeclaration and reassignment.
2. let allows reassignment but not redeclaration
   in the same scope.
3. const does not allow redeclaration or reassignment.
4. var is function-scoped, whereas let and const
   are block-scoped.
5. let and const have a Temporal Dead Zone (TDZ),
   while var is initialized with undefined.
*/
