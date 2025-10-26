//In this we will explore different types of conversions in JavaScript.


// String to Number Conversion

// let score  = "33";

// console.log(typeof score); // "string" This basically means that the variable 'score' is of type string.
// console.log(typeof(score)); // "string" Another way to check the type and its called method invocation.

// let valueInNumber = Number(score); // Explicitly converting 'score' to a number
// console.log(typeof valueInNumber); // "number" This confirms that 'valueInNumber' is also of type number.

// // String to Number Conversion
// let score1  = "33abc"; // This string contains non-numeric characters, so conversion will yield NaN (Not a Number).
// console.log(typeof score1); // "string"
// console.log(typeof(score1)); // "string"

// let valueInNumber1 = Number(score1);
// console.log(typeof valueInNumber1); // "number" This confirms that 'valueInNumber1' is also of type number.
// console.log(valueInNumber1); // NaN because the string contains non-numeric characters. 

// // Null to Number Conversion

// let score2 = null;
// console.log(typeof score2); // "object" This is a known quirk in JavaScript.
// console.log(typeof(score2)); // "object"

// let valueInNumber2 = Number(score2);
// console.log(typeof valueInNumber2); // "number" This confirms that 'valueInNumber2' is also of type number.
// console.log(valueInNumber2); // 0 because null is converted to 0 when using Number().

// // Undefined to Number Conversion

// let score3 = undefined;
// console.log(typeof score3); // "undefined" This is the expected type for an uninitialized variable.
// console.log(typeof(score3)); // "undefined"

// let valueInNumber3 = Number(score3);
// console.log(typeof valueInNumber3); // "number" This confirms that 'valueInNumber3' is also of type number.
// console.log(valueInNumber3); // 0 because undefined is converted to 0 when using Number().

// // Boolean to Number Conversion

// let score4 = true;
// console.log(typeof score4); // "boolean"
// console.log(typeof(score4)); // "boolean"

// let valueInNumber4 = Number(score4);
// console.log(typeof valueInNumber4); // "number" This confirms that 'valueInNumber4' is also of type number.
// console.log(valueInNumber4); // 1 because true is converted to 1 when using Number().


// // String to Number Conversion
// let score5  = "Gyana";
// console.log(typeof score5); // "string"
// console.log(typeof(score5)); // "string"

// let valueInNumber5 = Number(score5);
// console.log(typeof valueInNumber5); // "number" This confirms that 'valueInNumber5' is also of type number.
// console.log(valueInNumber5); // NaN because the string contains non-numeric characters which cannot be converted to a number.

// // Number to Boolean Conversion

// let isLoggedIn = 1; // Number to Boolean Conversion

// let booleanIsLoggedIn = Boolean(isLoggedIn); // Explicitly converting 'isLoggedIn' to a boolean
// console.log(typeof booleanIsLoggedIn); // "boolean"
// console.log(booleanIsLoggedIn); // true because 1 is truthy in JavaScript.


// // Empty String to Boolean Conversion

// let isLoggedIn1 = ""; // Empty string to Boolean Conversion
// let booleanIsLoggedIn1 = Boolean(isLoggedIn1); // Explicitly converting 'isLoggedIn1' to a boolean
// console.log(typeof booleanIsLoggedIn1); // "boolean"
// console.log(booleanIsLoggedIn1); // false because an empty string is falsy in JavaScript.


// // Non-empty string to Boolean Conversion

// let isLoggedIn2 = "Gyana"; // Non-empty string to Boolean Conversion
// let booleanIsLoggedIn2 = Boolean(isLoggedIn2); // Explicitly converting 'isLoggedIn2' to a boolean
// console.log(typeof booleanIsLoggedIn2); // "boolean"
// console.log(booleanIsLoggedIn2); // true because a non-empty string is truthy in JavaScript.

// // Number to String Conversion
// let someNumber = 33;
// let stringNumber = String(someNumber); // Explicitly converting 'someNumber' to a string
// console.log(stringNumber); // "33" 
// console.log(typeof stringNumber); // "string"

// ------------------------------------Operations---------------------------
  
// let value = 3;
// let negvalue = -value;
// console.log(negvalue); // -3

// // Addition
// let sum = value + 5;
// console.log(sum); // 8  or console.log(5+3);

// // Subtraction
// let difference = value - 1;
// console.log(difference); // 2  or console.log(3-1);

// // Multiplication
// let product = value * 2;
// console.log(product); // 6  or console.log(3*2);

// // Division
// let quotient = value / 3;
// console.log(quotient); // 1  or console.log(3/3);

// //To the Power
// let power = value ** 2;
// console.log(power); // 9  or console.log(3**2);

// //Remainder
// let remainder = value % 2;
// console.log(remainder); // 1  or console.log(3%2);


// let str1 = "Hello"
// let str2 = " World" 
// let str3 = str1 + str2;
// console.log(str3); // "Hello World" This concatenates the two strings.

console.log("1"+2); 
console.log(1+"2"); 

console.log("1"+2+2); // "122" because the addition is performed from left to right, and the first operation converts the number 2 to a string, resulting in "1" + "2" + 2, which is "12" + 2, and finally "122".
console.log(1+2+"2"); // "32" because the addition is performed from left to right, and the first operation adds 1 and 2 to get 3, then converts it to a string when concatenating with "2", resulting in "32".

console.log(+true); // 1 because the unary plus operator converts the boolean true to the number 1.
console.log(+""); // 0 because the unary plus operator converts the empty string to the number 0.
console.log(+false); // 0 because the unary plus operator converts the boolean false to the number 0.

let gamecounter=100;
gamecounter++;
console.log(gamecounter); // 101 

let gamecounter1=100;
++gamecounter1;
console.log(gamecounter1); // 101 

//The main difference between post-increment (gamecounter++) and pre-increment (++gamecounter) is when the increment happens.
// In post-increment, the current value is used first, and then it is incremented.
// In pre-increment, the value is incremented first, and then the new value is used.