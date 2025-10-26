const marvel_heros = ["Iron Man", "Hulk", "Black Widow"];
const dc_heros = ["Superman", "Batman", "Wonder Woman"];

// marvel_heros.push(dc_heros); //Pura array hi push kardiya 
// console.log(marvel_heros);
// console.log(marvel_heros[3][1]); //Batman

// //This is another way to push add elements in one array...
// const all_heros= marvel_heros.concat(dc_heros);
// console.log(all_heros);

//This is another way to add elements in one array.. Spread operator
// const all_new_heros = [...marvel_heros,...dc_heros];// this ... just spread the elements present in array..
// console.log(all_new_heros);

// const another_array_2 = [1,2,3,[4,5,6],7,[8,9,[10,11]]]
// const real_array = another_array_2.flat(Infinity) // Flat aray ke andar ke array ke andar ko ek array mein convert kar deta hei.. Aur kitna depth tak jana hei woh flat(kitne depth).. Infinity se humhe depth mention karne ki jarurat nahi hei..
// console.log(real_array);

// console.log(Array.isArray("Gyana")); //Its just tells whether its an array or not 
// console.log(Array.from("Gyana")); //This creates a new array with elements "G","y","a","n","a" // 
// console.log(Array.from({name:"Gyana"})) // This will return empty array because it can't understand which one to make array do i have to create array of key or i have to create array of value.. 

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1,score2,score3)); // it create an new areay with set of elements 
