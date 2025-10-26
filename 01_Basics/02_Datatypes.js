let Name = "Gyana" //Its a string data types
let age = 19 // Its a number data types
let isLoggedIn = false // Its a boolean data types

//Number => It has a range of -2^53 to 2^53 in the memory

//BigInt => It is used in situations where we need to represent integers larger than 2^53.

//Example of BigInt
let bigNumber = 1234567890123456789012345678901234567890n;

//String => It is a sequence of characters, Always written in double or single quotes...
let message = "Hello, World!";

//Boolean => It represents a logical entity and can have two values: true and false.
let isActive = true;

//Null => It is a special value that represents the absence of any object value. It is a standalone value.
let user = null;

//Undefined => It is a special value that represents the absence of a value for a variable.
let address;

//Symbol => It is a unique identifier that is not equal to any other value, even if they have the same description.

//Typeof => It is used to check the type of a variable or value.
console.log(typeof Name); // "string"

console.log(typeof null); // "object" Because null is considered an object in JavaScript..
console.log(typeof undefined); // "undefined"