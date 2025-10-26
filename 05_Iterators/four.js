const myObject={
    js:"Javascript",
    cpp:"C++",
    rb: "ruby",
    swift:"Swift by Apple"

}
 //to iterate in object we will use for in loop

 for (const key in myObject) {
    // console.log(`${key} shortcut is for ${myObject[key]}`);
    
}

const programming =["js","rb","py","java","cpp"]

// for (const key in programming){    //so in for in the key gets printed but in for of both value and key gets printed 
//     console.log(key);
// }

//In array also there is key value 

// for (const key in programming) {
//     console.log(programming[key]);
// }

const map = new Map ()
map.set('IN',"India")
map.set('USA',"United States Of America")
map.set('Fr',"France")

for (const key in map) {
    console.log(key);      //Map ke upar iteration nahi kiya ja sakta 
    
}