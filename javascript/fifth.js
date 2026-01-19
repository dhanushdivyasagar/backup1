                           //FUNCTION
// function myfunction() {
//     console.log("Ladera Tech");
//     console.log("Learning JS");
//     console.log("I will buy a Defender");
// }
// myfunction();        
// function addition(Heading){
//     let a =23;
//     let b =45;
//     console.log(Heading);
//     console.log(a+b);
// }                                                      
// addition("The result is");

// function sum(x,y){
//     s=x+y;
//     return s;
// }
// let val = sum(3,4);
// console.log(val);

// function addi(a,b){
// result = a+b;
// return result;
// }
// let answer = addi(9,0);
// console.log(result);

// function multi(a,b){
//     mul = a*b;
//     return mul;
// }
// let answers = multi(45,57);
// console.log(answers);

// function scorpion(){
//     let state = "KA";
//     let RTO = 19;
//     let series = "MN";
//     let number = 2569;
//        console.log("Mahindra Scorpio N")
//     console.log(state,RTO,series,number);
  
// }

// scorpion();

                         //Arrow Functions
// const arrowsum = (a,b) => {
// sum = a+b;
// return sum;
// }
// let val = arrowsum(99,89);
// console.log(val);

// const arrowmul = (a,b) => {
//     console.log(a*b);
// }
// arrowmul(99,99);

// const arrowadd = (a,b) => {
//     console.log(a*b);
// }
// arrowadd(99,99);

// const printHello=() => {
// console.log("Hello");
// }
// printHello();



//Create a function using the function keyword that takes
//a string as an argument & returns the number of vowels in the string.
// function countvowels(str){
//     let count = 0;
//     for(const char of str){
//         console.log(char);
//         if(
//             char==="a" || 
//             char==="e" || 
//             char==="i" || 
//             char==="o" || 
//             char==="u");
//         count++;
//     }
//     console.log(count);
// }
// countvowels("Defender");

// function countvowels(str) {
// let count = 0;
// for(const char of str){
//     if(
//         char ==="a"||
//         char ==="e"||
//         char ==="i"||
//         char ==="o"||
//         char ==="u"
//     ){
//            count++;
//         }
       
//         }
//     console.log(count);

// }
// countvowels("Dhanush");



// function countvowels(str) {
//     let count=0;
//     for(const char of str){
//         if(
//             char==="a"||
//             char==="e"||
//             char==="i"||
//             char==="o"||
//             char==="u"
//         )
//         {
//             count++;
//         }
//     }
// console.log(count);
// }
// countvowels("ladera tech Bangalore");



//Create an arrow functoin to perform the above task

// const countvowels = (str) =>{
//     let count=0;
//     for(const char of str){
//         if(
//             char==="a"||
//             char==="e"||
//             char==="i"||
//             char==="o"||
//             char==="u"
//         )
//         {
//             count++;
//         }
//     }
// console.log(count);
// }
//  countvowels("ladera tech Bangalore");

                                     //forEach loops in Arrays

// let arr = [1,2,3,4,5];
// arr.forEach(function printVal(val)  {
//     console.log(val);
// });

// let arr = [1,2,3,4,5];
// arr.forEach((val) =>  {
//     console.log(val);
// });

// let arr = ["Bengaluru", "Mangaluru", "Shivamogga","Davanagere", "Belagavi", "Mysuru"];
// arr.forEach((val) =>  {
//     console.log(val);
// });

let arr = [23,45,63,1,100];
let largest = arr[0];
for(let i=1; i < arr.length; i++){
    if(arr[i] > largest)
    {
        largest=arr[i];
    }
}
console.log(largest);