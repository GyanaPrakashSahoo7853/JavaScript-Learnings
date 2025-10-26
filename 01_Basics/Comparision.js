console.log(2>1);
console.log(2>=1);
console.log(2<1);
console.log(2==1);
console.log(2!=1);

// == dene se value conversion hoke check hota hei like console.log("2"==2);
// === dene se value aur datatype dono check hote hei like console.log("2"===2);

console.log(2===1); // Strict equality checks both value and type

console.log(2!==1); // Strict inequality checks both value and type

// Whenever you compare values of different types, JavaScript will attempt to convert them to a common type.
// When you try to compare anything try to compare with same datatypes..

console.log("2">1); // true because "2" is converted to a number for the comparison
console.log("02">1); // true because "02" is also converted to a number for the comparison

console.log(null>0); // false because null is converted to 0 for the comparison
console.log(null>=0); // true because null is converted to 0 for the comparison
console.log(null==0); // false because null is not equal to 0

console.log(undefined>0); // false because undefined is not a number
console.log(undefined>=0); // false because undefined is not a number
console.log(undefined<0); // false because undefined is not a number
console.log(undefined==0); // false because undefined is not equal to 0
console.log(undefined==null); // true because both are considered equal in loose equality comparison