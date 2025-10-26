const score = 400;
console.log(score); // 400

const balance = new Number(100)
console.log(balance); // [Number: 100] - This will create a Number object wrapper around the primitive number value

console.log(balance.toString().length); // 3
console.log(balance.toFixed(2)); // 100.00 - This will convert the number to a string with 2 decimal places

const otherNum = 23.7484;
console.log(otherNum.toPrecision(3)); // 23.7 - This will convert the number to a string with 3 significant digits

const anothNum = 123.8966;
console.log(anothNum.toPrecision(3)); // 124 - This will convert the number to a string with 3 significant digits

const hundred = 1000000;
console.log(hundred.toLocaleString('en-IN')); // 10,00,000 - This will convert the number to a string with Indian numbering format
 

// +++++++++++++++++++++++++ Maths +++++++++++++++++++++++++

// console.log(Math); 
// // This will print the Math object which contains various mathematical constants and functions

// console.log(Math.abs(-5)); // 5 - This will return the absolute value of -5
// console.log(Math.abs(5)); // 5 - This will return the absolute value of 5
// console.log(Math.round(4.6)); // 5 - This will return the value of 4.6 rounded to the nearest integer

// // If let's say we want to control the rounding behavior, we can use Math.floor() or Math.ceil()
// console.log(Math.floor(4.6)); // 4 - This will return the largest integer less than or equal to 4.6
// console.log(Math.ceil(4.6)); // 5 - This will return the smallest integer greater than or equal to 4.6

// console.log(Math.min(4,5,7,9,1)); // 1 - This will return the minimum value from the list of numbers
// console.log(Math.max(4,5,7,9,1)); // 9 - This will return the maximum value from the list of numbers

// console.log(Math.random()); // A random number between 0 and 1 - This will return a random number between 0 (inclusive) and 1 (exclusive)

// console.log(Math.random() * 10); // A random number between 0 and 10 - This will return a random number between 0 (inclusive) and 10 (exclusive)

// //The reason we are doing this because we want to shift the range of the random number
// console.log((Math.random())*10 + 1); // A random number between 1 and 11 - This will return a random number between 1 (inclusive) and 11 (exclusive)
// console.log(Math.floor((Math.random() * 10) + 1)); // A random integer between 1 and 10 - This will return a random integer between 1 (inclusive) and 10 (inclusive)

// const min= 10;
// const max= 20;

// console.log(Math.random() * (max-min+1)+min) // This will return a random number between min (inclusive) and max (inclusive)
// // Example: Generate a random number between 10 and 20
// console.log(Math.floor(Math.random() * (max-min+1)+min)); // This will return a random integer between 10 and 20 (inclusive)
