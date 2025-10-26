const myArr = [0,1,2,3,4,5,true,"Gyana"] 

// console.log(myArr[3]); // Output: 3

const myHeros = ["Superman", "Batman", "Wonder Woman"];

// const myArr2 = new Array(1,2,3,4)
// console.log(myArr2[0]); // Output: 1

// myArr.push(6) //This adds 6 to the end of myArr
// console.log(myArr); // Output: [0, 1, 2, 3, 4, 5, true, "Gyana", 6]
// myArr.push(7)
// console.log(myArr); // Output: [0, 1, 2, 3, 4, 5, true, "Gyana", 6, 7]
// myArr.pop() //This removes the last element from myArr
// console.log(myArr); // Output: [0, 1, 2, 3, 4, 5, true, "Gyana", 6]
// myArr.unshift(9) // This adds 9 to the beginning of myArr
// console.log(myArr)
// myArr.shift() // This removes the first element from myArr
// console.log(myArr); // Output: [ 1, 2, 3, 4, 5, true, "Gyana"]

// Questionable Methods

// console.log(myArr.includes(3)); // Output: true
// console.log(myArr.includes(10)); // Output: false

// console.log(myArr.indexOf(3)); // Output: 3
// console.log(myArr.indexOf(7)); // Output: -1 // -1 means not found

// const newArr = myArr.join()
// console.log(myArr);
// console.log(newArr); // Output: "9,0,1,2,3,4,5,true,Gyana,6" - These all get converted to strings
// console.log(typeof newArr); // Output: string

// Slice, Splice

// console.log("A ",myArr);
// const myn1 = myArr.slice(0, 4); // This creates a new array from index 1 to 4 (not including 4)
// console.log(myn1); 
// console.log("B ",myArr);

const myn2 = myArr.splice(1, 4); // This removes elements from index 1 to 4 (not including 4)
console.log("C ",myArr);
console.log(myn2);