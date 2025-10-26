//const tinderUser= new Object(); // Yeh ek Singleton Object hei
const tinderUser = {}; // Yeh ek Non-Singleton Object hei

tinderUser.id = "123abc"
tinderUser.name = "Saammy"
tinderUser.isLoggedIn = false

//console.log(tinderUser);

const regularUser = {
    email:"some@gmail.com",
    fullname:{
        userfullname:{
            firstname:"gyana",
            lastname:"prakash"
        }

    }
}

//console.log(regularUser.fullname.userfullname.firstname);

//Adding of two objects
const obj1  = {1:"a",2:"b"}
const obj2  = {3:"a",4:"b"}

//const obj3 = {obj1,obj2} // This will give error 
//const obj3 = Object.assign({},obj1,obj2) //{} is target and remainings are source this is a clean syntax to assign it  
//90% we will use this as we used in array
const obj3 = {...obj1, ...obj2}
// console.log(obj3);

console.log(Object.keys(tinderUser)); // Prints all keys of this object in array format
console.log(Object.values(tinderUser)); //Prints all values of this object in array format
console.log(Object.entries(tinderUser)); // Prints key value pair in different different array

//agar humhe check karne hei ki yeh key value pair property hei ki nahi 
console.log(tinderUser.hasOwnProperty('isLoggedIn'));

//++++++++++++ Destructuring of Objects +++++++++++++//

const course  = {
    coursname:"JS IN HINDI",
    price:"999",
    courseInstructor:"hitesh"
}

//course.courseInstructor //yeh bhi ek tarika hei key fetch karne ka 
// there is another way to fetch also 
//const {courseInstructor} = course // yeh ek tarika hei destructuring ka
//we can also change the key name by-
const {courseInstructor: instructor} = course
console.log(instructor);

// JSON structure of API 
// {
//     "name":"hitesh",
//     "coursename1":"js in hindi",
//     "price":"free"
// }

//Kabhi kabar API array ke format mein bhi hota hei 
[
    {},
    {},
    {}
]
