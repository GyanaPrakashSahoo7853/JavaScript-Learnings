// //1st Syntax
// const name = "Gyana"
// const repoCount = 42

// console.log(name + " has " + repoCount + " repositories.")

// // 2nd Syntax
// console.log(`${name} has ${repoCount} repositories.`) //using of backticks  // Always follow this syntax

const getName = new String("Gyana") //creating a String object- This will create a String object wrapper around the primitive string value

// console.log(getName[0]) // G- This will print the first character of the string
 console.log(getName.__proto__) // String.prototype- This means getName is an instance of String

// console.log(getName.length) // 5- This will print the length of the string

// console.log(getName.toUpperCase()) // GYANA- This will convert the string to uppercase Note: The original string is not affected
console.log(getName.charAt(0)) // G- This will print the first character of the string //Kis index pe konsa character hai woh check kar sakte hei
// console.log(getName.indexOf("y")) // 1- This will print the index of the first occurrence of "y" in the string

const newName = new String("Gyana-Dev-Com")

// const newString = getName.substring(0, 3) // This will create a new string from the original string starting from index 0 to index 3 (exclusive).. Syntax of Substring (start, end) //Last ka jo string hei woh include nahi ho raha hei for here its 3 so 0,1,2 position
// console.log(newString) // Gya
// const anotherString = getName.slice(-8,4) // This will create a new string from the original string starting from index -8 to index 4 (exclusive).. Syntax of Slice (start, end) 
// if negative start index then use length of string + start index(negative value)=if negative then starts with 0 and if postive then start with the number you obtained
// console.log(anotherString) // Gyan will be printed
// // Note: The original string is not affected by substring or slice methods

// const newString1 = "    Gyana    "
// console.log(newString1.trim()) // Gyana- This will print the new string without spaces
// // Note: The trim method removes spaces from both ends of the string

// const url = "https://hitesh.com/hitesh%20choudhary"
// console.log(url.replace("%20", "-")) // https://hitesh.com/hitesh-choudhary- This will replace the first occurrence of "%20" with a space

// console.log(url.includes("hitesh")) // true- This will check if the string "hitesh" is present in the URL

console.log(newName.split("-")) // This will split the string into an array using "-" as the separator with an array format

//blink 
//bold
//endswith
//fixed