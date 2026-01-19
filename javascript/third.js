                                           //Loops (Printing output multiple times)
// for (let i=1; i<=5; i++){
// console.log("Ladera Tech");
// }

// for (let i=1; i<=10; i++){
//     console.log("Error 404");
// }
// console.log("Try after some time");



//To calculate sum of 1 to n
//let sum=0;
// for (let i=1; i<=5; i++) {
//     sum=sum+i;
// }
// console.log("sum=", sum);

// for (let i=1; i<=10; i++) {
//     sum=sum+1;
// }
// console.log("sum=", sum);

// let sum=0;
// let n=7;
// for(let i=1; i<=n; i++){
//     sum=sum+i;
// }
// console.log("sum=", sum);

//Print 1 to 5
// for (let i=1; i<=5; i++){
//     console.log("i=",i);
// }

//Infifnite Loop NEVER RUN THE CODE
// for (let i=1; i<=0; i++ ){
// console.log("i=",i);
//} NEVER RUN THE CODE 

// While Loop 
// let i=1;
// while(i<=5) {
//     console.log("i=", i);
//     i++;
// }

//do-while loop
// let i =1;
// do{ 
//     console.log("Ladera Tech");
//     i++;
// } while(i<=7);



//for-of loop    
//for(let val of strVar){}

// let str = "Ladera Tech";

// for(let i of str) {
//     console.log("i=", i);
// }

// let str = "DHANUSH";
// for(let i of str){
//     console.log("i=", i);
// }

// let string = "MALUR";
// for(let i of string){
//     console.log("i=", i)
// }



//for-in loop
//for(let key in objVar){}

// let student ={
//     name : "Dhanush",
//     age : 25,
//     cgpa : 7.1,
//     isPass: true,
// };

// for(let key in student) {
//     //console.log("key = ",key);
//     console.log("key=",key, "value=", student[key]);
// }


//Print all the numbers 0 to 100
// for (let i=0; i<=100; i++) {
//     console.log("i=", i);
// }

//Print all even the numbers from 0 to 100
// for (let i=0; i<=100; i++){
//     if(i%2 === 0){
//         console.log("i=", i);
//     }
// }

// for (let num=0; num<=100; num++){
//     if(num%2 !== 0){
//         console.log("num=", num);
//     }
// }



//Create a game where you start with any random game 
//number. Ask the user to keep guessing the number until
//the user enters correct value.

// let gameNum = 25;
// let userNum = prompt("Guess the game number:");

// while(userNum != gameNum){
//     userNum = prompt("Oops Wrong Number. Try Again:");

// }
// console.log("Congratulations");



//STRINGS
//let str = "Ladera";
//console.log(str.length);
//console.log(str[0]);

//let str2 = 'Tech';
//console.log(str2.length);
//console.log(str2[3]);
//console.log(str2[5]);

//Template Literals
// let specialString = `This ia template literal`;
// console.log(typeof specialString);

// let obj ={
//     item : "pen",
//     price : 20,
//     colour: "blue"
// };
// let output = `the cost of ${obj.colour} colour ${obj.item}
// is Rs.${obj.price}`;
// console.log(output);

// let student ={
//     name : "Dhanush",
//     id : 405,
//     place : "Malur",
//     phoneno : 9972926833,
    
// };
// let output = `Name of the person is ${student.name} with 
// the id number ${student.id}. He is from a place called 
// ${student.place} and his phone number is ${student.phoneno}`;
// console.log(output);




//String methods

//str.toUpperCase()
//str.toLowerCase()
//str.trim()  (Removes whitespaces)
//str.slice(start,end)
//str1.concat(str2)
//str.replace(searchVal, newVal)
//str.charAt(idx)

// let str = "Ladera Tech";
// let newstr = str.toUpperCase();
// console.log(str);
// console.log(newstr);

// let str = "LADERA TECH";
// let newstr = str.toLowerCase();
// console.log(str);
// console.log(newstr);

// let str = "     LADERA TECH     ";
// let newstr = str.trim();
// console.log(str);
// console.log(newstr); 


//str.slice(start,end)
//let str = "0123456";
//console.log(str.slice(1,3));
//console.log(str.slice(1,5));
//console.log(str.slice(0,4));


//str1.concat(str2)
// let str1 = "Ladera";
// let str2 = "Tech";
// let result = str1.concat(str2); // (let result = str1+str2;)
// console.log(result);


//str.replace(searchVal, newVal)
// let str = "Hello";
// console.log(str.replace("H","Y"));


//str.charAt(idx)
//let str = "MynameisDhanush"
//console.log(str.charAt(9));


