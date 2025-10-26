// for of

const arr = [1, 2, 3, 4, 5];

// for (const num  of arr) {        
//     console.log(num);
    
// }

// const greet = "Hello"
// for (const i of greet) {
//     console.log(`Each char is ${i}`)
// }

// Maps 

const map = new Map ()
map.set('IN',"India")
map.set('USA',"United States Of America")
map.set('Fr',"France")

//console.log(map);

// for (const key of map) {
//     console.log(key);        //Yeh toh both key values sab print kar raha hei 
    
// }

// for (const [key] of map){
//     console.log(key);    //It juct print the key only 
// }

for (const [key,value] of map) {
    console.log(key, ':-' ,value);
}

const myObject = {
    Game1:'NFS',
    Game2:'Spiderman'
}

for (const [j] of myObject) {
    console.log(key);     //So the objects is not iterable in for of loop
}

















