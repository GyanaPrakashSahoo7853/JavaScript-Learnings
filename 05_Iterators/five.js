const coding =["js","ruby","java","python","cpp"]

// coding.forEach(function (item) {   //iss function ka name nahi hei because its a callback function
//  console.log(item);
// })

//Arrow function

// coding.forEach((item)=>{
//     console.log(item);
// })

// function printMe(item){
//     console.log(item);
// }

//console.log(printMe);


// coding.forEach((item,index,arr)=>{
//     console.log(item,index,arr);
// })


const myCoding = [
    {
        languageName: "javascript",
        languageFileName:"js"
    },
    {
        languageName:"java",
        languageFileName:"java"
    },
    {
        languageName:"python",
        languageFileName:"py"
    }
]

myCoding.forEach((item)=>{   //item - it can be anyname 
    console.log(item.languageFileName);
})











