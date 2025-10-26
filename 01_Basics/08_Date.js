//Dates

    let myDate = new Date();
 //   console.log(myDate.toString()); // Current date and time
  //  console.log(myDate.toISOString()); // Current date and time in ISO format
   // console.log(myDate.toLocaleString()); // Current date and time in local format
    // console.log(myDate.toJSON()); // Current date and time in JSON format 

    // let myCreatedDate = new Date(2025,0,23); // January 23, 2025
    // console.log(myCreatedDate.toDateString()); // Sun Jan 23 2025

// let myCreatedDate2 = new Date(2025,0,23,5,30);
// console.log(myCreatedDate2.toLocaleString()); // Sun Jan 23 2025 05:30:00 GMT+0000 (Coordinated Universal Time)

let myCreatedDate3 = new Date("01-14-2025");
//  console.log(myCreatedDate3.toLocaleString()); // Tue Jan 14 2025 00:00:00 GMT+0000 (Coordinated Universal Time)

// let myTimeStamp = Date.now();
// console.log(myTimeStamp); // Current timestamp in milliseconds

//console.log(myCreatedDate3.getTime()); // Timestamp for myCreatedDate3 in milliseconds
console.log(Math.floor(Date.now()/1000)); // Current timestamp in seconds

// newDate.toLocaleString('default',{
//     weekday:'long',
//     year:'numeric'
// })