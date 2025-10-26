// let a = 300; //this is a global scope variable
// console.log(a); // 300

// if(true){   // block scope

//     let a = 600; // this is a block scope variable
//     console.log(a); // 600
// }

function one(){  //Parent function scope

    const username = "gyana"; // this is a function scope variable

    function two(){   // Child function scope
       const website = "Youtube";
       console.log(username); // we can access parent function variable in child function
    }
    console.log(website); // we cannot access child function variable in parent function
    two();
}

//one();


if(true){
    const username = "prakash";
    if(username === "prakash"){
        const website = "Youtube";
        console.log(username + website); // we can access parent block variable in child block
    }
    
    //console.log(website); // we cannot access child block variable in parent block
    
}

//console.log(username); // we cannot access block variable in global scope



 // +++++++++++++++++++++++++++++++ interesting +++++++++++++++++++++++++++++

//console.log(addone(5))
function addone(num){ // yeh bhi function declaration hei 
    return num + 1
}

//addone(5)


//addTwo(5) -this will give error because it is not defined from first 
const addTwo = function(num){   // Aur yeh bhi function declaration hei 
    return num + 2
}

//addTwo(5)





