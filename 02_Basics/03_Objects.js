//Objects are declared in two ways - 
// Ek hei Objects ki taraha and literalls ki taraha

//Agar hum literalls ki tarah declare karte hein then singleton nahi banta

// Object Literals


// In interview - ek Symbol lo aur usko object ke key mein define karo aur print karke dikhado
const mySym = Symbol("key1")

const JsUser = {
    name:"Hitesh", //Key:value pair
    "full name": "HiteshChacah",
    //mySym:"mykey1",
    [mySym]:"mykey1" , // abhi aap iss(const mySym = Symbol("key1")) Symbol ko refer kar rahe ho
    age:12,
    location:"jaipur",
    email:"hitesh34@gmail.com",
    isLoggedIn:false,
    lastlogindays:["Monday","Tuesday"]

}

console.log(JsUser.email)
//console.log(JsUser[email]) = Ese karne se error ayega because backend mein email ko as a string samjha jata hei.. 
console.log(JsUser["email"])
console.log(JsUser["full name"]) //The only way to access string or "" key 
//console.log(typeof JsUser.mySym) //This will give string as an output but it should be Symbol
console.log(JsUser[mySym])

//Change the email or overwrite it
JsUser.email = "gyana34@gmail.com"
// Object.freeze(JsUser) // Iske aage hum object mein kuch change nahi kar sakte Object freez hogaya..
JsUser.email = "satya23@gmail.com"
console.log(JsUser)

JsUser.greeting = function (){
    console.log("Hello JS User");
}
console.log(JsUser.greeting());

JsUser.greetingTwo = function (){
    console.log(`Hello JS User,${this.name}`); //Jabhi humhe same object ko reference karna hei then we can write this
}
console.log(JsUser.greetingTwo())



