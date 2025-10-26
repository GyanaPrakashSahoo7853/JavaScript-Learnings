const user ={
    username:"gyana",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`); // agar tum cureent context ko refer karna chahate ho then this keyword use karo jese yahan use hua hei {this.username}
        //console.log(this) //Yeh current values ko print karta hei objects and the functions
    }
}

// user.welcomeMessage() 
// user.username="sam"  //Yahan pe yeh to change ho jata hei toh koi bhi aake isko change kar dega so 
// user.welcomeMessage()

// console.log(this) //Aaab hum node ya global scope mein hei jo ki empty hei that why it returns {}
                  //Browser ke andar global scope Window hota hei


// function chai(){
//     console.log(this) //Isko jab hum function ke andar run karte hein toh global bhi ata hei aur bhi bahut kuch functions ata hei  
// }

// chai()

// function chai2(){
//     let username1 = "Hitesh"
//     console.log(this.username1) //Yeh undefined return karega because this keyword sirf objects mein kaam ata hei 
// }
// chai2()

// const chai = () =>{    // inside this () we pass parameters
//     let username = "Hitesh"
//     console.log(this);
// }

//Pure arrow function
const addTwo = (num1,num2) =>{
    return num1 +num2
}

console.log(addTwo(3,4))

// Implicit Return Function- iska matalab mein maan leta hun aapko return function likhne ki zaarurat nahi hei ek line pe aap declare kar doh

const addTwo1 = (num1,num2) => num1 + num2

//Simple way agar {} use kiya then return likhna padega agar () use kiya then return use nahi karna padega 

const add = (num1,num2) => (num1 + num2)

console.log(add(4,17))

const add1 = (num1,num2) => ({username:"hitesh"}) // Passing objects inside arrow function that returns username and value

console.log(add1(3,6)) //Chahe tum inputs 3, 6 pass karo, function ignore kar raha hai aur hamesha ek object return kar raha hai username and value



let val1 = 10
let val2 = 5 
function addNum(num1,num2){
    let total = num1 + num2
    return total
}
let result1 = addNum(val1,val2)
let result2 = addNum(10,2)

























