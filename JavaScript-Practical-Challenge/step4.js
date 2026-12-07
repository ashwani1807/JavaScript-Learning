console.log(x);
var x = 100;


console.log(y);
let y = 200;


console.log(z);
const z = 300;



/*
Conclusion:

In JavaScript, var, let and const are all hoisted.

When we access a var variable before its assignment,
it returns undefined because var is initialized
with undefined during the creation phase.

However, let and const remain in the Temporal Dead Zone
(TDZ) until their declarations are executed.

If we try to access let or const before initialization,
JavaScript throws a ReferenceError.

Therefore, var behaves differently from let and const
when accessing variables before initialization.
*/
