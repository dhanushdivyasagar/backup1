                                      //Arrays 
//Array is collection of items in linear way(Single Line)

// let name = ["Dhanush", "Vikas", "Manvitha", "Yashvith"];
// let marks = [99, 98, 97, 96];
// let place = ["Malur", "Kolar", "Bangalore", "Hoskote"];

// console.log(name);
// console.log(typeof name);
//console.log(marks[0]);


//Array Indices

//let marks = [99, 98, 97, 96];
//console.log(marks[1]=100);
//console.log(marks[5]);
//console.log(marks[3]=99);



//Looping over an ARRAY
//for loop
// let name = ["Dhanush", "Vikas", "Manvitha", "Yashvith"];
// for(let i=0; i<name.length; i++){
// console.log(name[i]);
// };

//FOR of loop

// let cities = ["Bangalore", "Mysore","Mangalore","Belgaum","Hubli","Shivamogga"];
// for (let city of cities){
// console.log(city);
// }

// let names = ["Dhanush", "Nidhi","Surya","Nishanth", "Nishchal", "Karthik","Adithya"]; 
//     for (let name of names){
//       console.log(name);
// }

// let mobiles = ["Apple", "Samsung", "Redmi", "Vivo", "Oppo", "CAT", "IQ Neo", "Google Pixle", "Huwaei"];
// for(let mobile of mobiles){
//     console.log(mobiles);
// }



// For a given array with marks of students -> [85,97,44,37,76,60]
//Find the average marks of the entire class.

//let marks = [85,97,44,37,76,60];
//let sum=0;
// for (let val of marks){
//     console.log(val);
// };

// let marks = [85,97,44,37,76,60];
// let sum=0;
// for(let val of marks){
//     sum += val;
// }
// let avg = sum / marks.length;
// console.log(`Average marks of the class = ${avg}`);


//For a given array with the prices of 5 items ->[250,645,300,900,50].
//All items have an offer of 10% OFF on them. Change the array to store
//final price afyer applying offer

// let items = [250,645,300,900,50];
// for(let val of items){
// console.log(val);
// }

// let idx = 0;
// let items = [250,645,300,900,50];
// for(let val of items){
//console.log(`value at index ${idx} = ${val}`);   (//for tracking index)
// let offer = val/10;
// items[idx] = items[idx] - offer;
// console.log(`value after offer is ${items[idx]}`);
// idx++;
// }

// let items = [250,645,300,900,50];

// for(let i=0;i<items.length;i++) {
// let offer = items[i]/10;
// items[i]-=offer;
// }

// console.log(items);






//ARRAY METHODS

//Push():add to end
//Pop():delete from end & return
//toString:converts array to string

//push()
//let food = ["Tomato", "Potato", "Apple","Orange"];
//console.log(food);
// food.push("Banana","Papaya","Pear","Guava");
// console.log(food);

//pop()
// let food = ["Tomato", "Potato", "Apple","Orange",
// "Banana","Papaya","Pear","Guava"];
//food.pop();
// food.pop();
// console.log(food);
// let deletedfood=food.pop();
// console.log("deleted",deletedfood);

//toString

// let food = ["Tomato", "Potato", "Apple","Orange",
//     "Banana","Papaya","Pear","Guava"];
//     console.log(food);
//     console.log(food.toString());
//     console.log(food);

//     console.log(typeof(food));


//concat()

// let vegetables = ["Potato","Brinjal","Onion"];
// let fruits = ["Apple", "Orange"];
// let food = vegetables.concat(fruits);
// console.log(food);

// let boys = ["Dhanush", "Vikas", "Arun", "Kiran"];
// let girls = ["Nidhi", "Keerthana", "Likitha", "Manvitha"];
// let students = boys.concat(girls);
// console.log(students);

// let boys = ["Dhanush", "Vikas", "Arun", "Kiran"];
// let girls = ["Nidhi", "Keerthana", "Likitha", "Manvitha"];
// let students = girls.concat(boys);
// console.log(students);

//unshift()
// let vegetables = ["Potato","Brinjal","Onion"];
// console.log(vegetables);
// vegetables.unshift("Carrot");
// console.log(vegetables);

// let vegetables = ["Potato","Brinjal","Onion"];
// console.log(vegetables);
// let val=vegetables.shift();
// console.log(vegetables);
// console.log("deleted", val);



//Slice()
//let boys = ["Dhanush", "Vikas", "Arun", "Kiran"];
//console.log(boys);
//console.log(boys.slice(0,3));
//console.log(boys.slice(0,2));


//Splice() [splice(startidx,deleteidx,newEle)]
//let arr = [1,2,3,4,5,6,7,8];
//console.log(arr);
// arr.splice(4,0,90);
// console.log(arr);

// let arr = ["Dhanush", "Vikas", "Arun", "Kiran", "Rohith", "Manoj"];
// arr.splice(1,0,"Keerthana");
// console.log(arr);



//Create an array to store companies -> "Bloomberg","Microsoft", "Uber",
//      "Google","IBM","Netflix"
//Remove the first company from the array
//Remove Uber & Add Ola in it's place
//Add Amazon at the end

let arr = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
//console.log(arr);
// arr.shift();
// console.log(arr);

// arr.splice(2,1,"Ola");
// console.log(arr);

arr.push("Amazon");
console.log(arr);