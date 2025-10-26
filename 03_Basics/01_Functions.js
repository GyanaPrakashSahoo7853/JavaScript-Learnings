function SayMyName(){
    console.log("G");
    console.log("Y");
    console.log("A");
    console.log("N");
    console.log("A");
    
}

// SayMyName - Yeh likhne se sirf exceute nahi hota sirf reference show karta hei 
SayMyName() // Yeh likhne se function execute hota hei 

function addTwoNum(num1,num2){
    console.log(num1+num2);
}
addTwoNum(2,3); 

function addTwoNum1(num1,num2){
    console.log(num1+num2);    
}
const result = addTwoNum1(2,3);   //The reason of undefined gets printed because the fuction is not returing anything 
console.log(result);

function addTwoNum2(num1,num2){
    let result = num1+num2;   // also be written as return num1+num2;
    return result ;   
}

const res = addTwoNum2(5,3)
console.log("reuslt:" ,res);

function LoggedInUser(userName){
    return `${userName} just logged in`
}

console.log(LoggedInUser("gyana"))

function LoggedInUser1(userName){  // agar humhe default value set karna hei toh then userName = "sam" iss hum undefined kabhi hoga hi nahi
    if(!userName){                   //!userName can also be written as userName ===undefined
        console.log("Enter Your Username"); 
        return 
    }
    return `${userName} just logged in`
}

console.log(LoggedInUser1("")) //agar hum empty string pass karein then undefined print hoga

function calculatecartprice(...num1){ // ...num1 is a rest operator in which we can store as many as number in a array format
    return num1
}
console.log(calculatecartprice(200,400,500))

function calculateCart(val1,val2,...num2){
    return num2
}
console.log(calculateCart(200,400,500,600,700,800)) //200 and 400 will be stored in val1 and val2 and rest will be stored in num2 as an array)

const user = {
username:"hitesh",
price:109

}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username}and price is ${anyobject.price}`);
}
// handleObject(user)
handleObject({            //This is another way to call the function by passing the values 
    username:"Gyana",
    price:399
})

const myNewArray = [200,400,500,600]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myNewArray))

console.log(returnSecondValue([200,800,900,100,2000])); //Another way to call the function by passing Array


