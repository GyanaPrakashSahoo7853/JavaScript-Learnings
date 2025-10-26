//DataTypes

// 1. Primitive Data Types

//    - Number , String , Boolean , Null , Undefined , BigInt , Symbol
        //Numbers
        let num1 = 5; // Integer
        let num2 = 10.5; // Float
        let bigInt = 1234567890123456789012345678901234567890n; // BigInt
        let str = "Hello, World!"; // String
        let isTrue = true; // Boolean
        let emptyValue = null; // Null
        let notDefined; // Undefined
        let sym = Symbol("unique"); // Symbol its mean unique identifier
        let sym1 = Symbol("unique"); // Symbol its mean unique identifier
        console.log(sym === sym1); // false because symbols are unique 


// 2. Reference Data Types (Non-Primitive)

//    - Object , Array , Function

     //Array
     let fruits = ["apple", "banana", "orange"]; // Array
     console.log(fruits[0]); // "apple"

     //Object
     let person = {
         name: "John",
         age: 30,
         isStudent: false
     };
     console.log(person.name); // "John"

     //Function
     const myFunction = function greet() {
         console.log("Hello, World!");
     }
     myFunction(); // "Hello, World!"


     console.log(typeof num1); // "number"
     console.log(typeof str); // "string"
     console.log(typeof isTrue); // "boolean"
     console.log(typeof emptyValue); // "object"
     console.log(typeof notDefined); // "undefined"
     console.log(typeof sym); // "symbol"
     console.log(typeof fruits); // "object"
     console.log(typeof person); // "object"
     console.log(typeof myFunction); // "function"

    // The below notes describe JavaScript's dynamic typed nature--
    // In JavaScript, you don't need to say what kind of data (like number or word) a variable will have. JavaScript figures it out by itself when you give the variable a value.
