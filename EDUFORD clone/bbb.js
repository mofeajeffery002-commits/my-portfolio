// alert("hello world");
// confirm("are you sure you wnat this");
// console.log("go to the console");
// prompt("what is your name ")



let name = "amaka";
console.log(name);


name = "ebuka";
console.log(name)


name = "chidera"
console.log(name)

let randomNum = Math.floor(Math.random() * 20) + 1;
console.log("Random Number; " + randomNum);

name = "king";
console.log(name);




// let age = prompt("Enter your age");
// let hasID = true;

// if (age >=18 && hasID) {
//     console.log("Access granted")
// }



// let score = prompt("enter your score");

// if (score >= 90 ) {
//         console.log("Grade A");
// }


// else if  (score >=75)   {

//     console.group("Grade B")
// }


// else if  (score >=50)   {

//     console.group("Grade C")
// }

// else if (score >= 30) {
//     console.log("Grade D")
// }
// else{
//     console.log("Fail")
// }



let loggedIn = true;
let isAdmin = true;


if (loggedIn) {
    if (isAdmin) {
        console.log("Welcome Admin");
    }
    else {
        console.log("Welcome User")
    }
}

else {
    console.log("Please log in ")
}


// let age ="19";
// // let message = ( age >= 18 ) ? "Adult" : "Minor";
// console.log(typeof age);

// let score =50;
// (score >= 90) ? ("A")  :(score >= 75) ? ("B")  :(score >= 40) ? ("C")
// console.log(score);


// (age >= 60) ?  "Old "  :(age >= 18) ? " Adult" 
// :"Minor"

let firstNumber = 20;
let secondNumber = 50;
console.log(firstNumber + secondNumber);



let productPrice = 5000;
let quantity = 4;

let totalPrice = productPrice * quantity;
console.log(totalPrice);



let products = [
    "Trouser",
    "Shirt",
    "Wristwatch",
    "Bag",
    "Shoe"


];

console.log(products[3]);

// products.push("Belt");
// console.log(products)



let isLoggedIn = true;
if (isLoggedIn) {
    console.log("Welcome to your Dashboard ");
}

else {
    console.log("Please Log in");
}


console.log(20 < 10);


// let age = 16;
// if (age >= 18) {
    // console.log("You can vote");
// }

// else {
    // console.log(
        // "Not Eligible"
    // )
// }


// let fruit = ["apple","bannana","cherry"];

// fruit.push("mango");
// console.log(fruit);

// fruit.pop("mango");
// console.log(fruit);

// fruit.shift()
// console.log(fruit);

// fruit.unshift("avacado","pear","groundnut")
// console.log(fruit);

// let newfruit = fruit.slice(1);
// console.log(newfruit);

let lochtech = ["king", "david", "peace", "amaka", "ella", "evans"]
// lochtech.splice(1,3)
// console.log(lochtech);

lochtech.splice(2, 1, "chijoke")
console.log(lochtech);

let cars = ["pagani", "koneigsegg", "aston martin"]
console.log(cars[2]);

// let person = {name:"alicia",age:24,country:"spain"};

// let person = {name:"alicia",age:24}
// person.age = 26;

// person.city = puetorico;
// console.log(person);


// let car = {brand:"koneigsegg",model:"gamera"};
// console.log(car:brand);
// console.log(car:model);

// let car = [{name:john}]


// let i = 1
// while(i<=5,i++;)
// {console.log("count:",i);}

// {if(i===3)continue; skip 3
// if(i===5)break; stop loop at 3
// console.log(i);}

// for (let i=1;i<=3;i++)
// {for(let j=1;j<=2;j++)
// {console.log("i=",i,"j=",j);}}

// let fruit = ["apple","banana","cherry","coconut","dragonFruit"]
// for(let i = 0;i<fruit.length;i++)
// {console.log(fruit[i]);
// }

// let students = {name:"john",age:20,grade:a};
// for(let key in student){console.log(key +);
// }

function greet() { console.log("hello welcome to functions"); }


greet();

function calisthenics() {
    let x = 10;
    let y = 20;
    let sum = x + y
    console.log(sum);
}

calisthenics();

function greet(name) { console.log("hello " + name + " !"); }


greet("dan");
greet("skizy");
greet("king");
greet("christal");

// function add(a,b)
// {return a + b;}

// let result = add(5,7)
// console.log(result);


let globalVar = "im global";
function testScope() { let localVar = "im local"; console.log(globalVar); console.log(localVar); }
testScope()


function outer() { function inner() { console.log("im inside the outer function"); } inner() }

outer()
const great = () => {
    console.log("you are welcome");
}

// const add = (a,b) => a+b;
// console.log(add(4+6));

// function countdown(n) { if (n <= 0) return; console.log(n); countdown(n - 1); }

let person = {
    name: "alice", grade: function () {
        console.log(hi + im + person.name);
    }
};

// const fruit = ["mango", "bannana", "cherry", "guava"];
// fruit.forEach{function(item) 
    // { console.log(item); 
//  } }

const nums = [3,4,5,6,7,8,9]
const result = nums.find((nums) => nums> 5);
console.log(result);

const digit = [4,5,7,8,48,]
const final = digit.map((king)=>king *2);
console.log(final);

const scores = [45,74,12,39];
console.log(scores.some(score => score >74));
console.log(scores.every(score => score <12));

const numbers = [10,20,30,40];
const total = numbers.reduce((acc,num) => acc + num,0);
console.log(total);

const age = [18,25,12,30];
const adult = ages.filter(age => age >= 18);
console.log(adults);

// classwork/assignment 

// 1. Online Shopping Discount System

// You are developing an online shopping application.

// A customer receives:
// - 20% discount if their purchase is above ₦100,000.
// - 10% discount if their purchase is between ₦50,000 and ₦100,000.
// - 5% discount if their purchase is between ₦20,000 and ₦49,999.
// - No discount if their purchase is below ₦20,000.
// Write a program that:
// - Stores the customer's purchase amount.
// - Uses conditional statements to determine the discount.
// - Calculates the final amount the customer should pay.
// - Displays the original amount, discount and final amount.




// 2. Bank Withdrawal System

// You are building a simple ATM application.

// A customer has a bank balance of ₦150,000.
// The withdrawal system should:
// - Reject withdrawals above the available balance.
// - Reject withdrawals below ₦1,000.
// - Reject withdrawals that are not multiples of ₦500.
// - Allow withdrawals that satisfy all conditions.
// - Deduct the withdrawal amount from the account balance.
// Use conditional statements and logical operators to implement this system.

let balance = 150000;

function withdraw(amount) {
  const isTooLow = amount < 1000;
  const notMultipleOf500 = amount % 500 !== 0;
  const exceedsBalance = amount > balance;

  if (isTooLow || notMultipleOf500 || exceedsBalance) {
    if (isTooLow) return "Rejected: minimum withdrawal is ₦1,000.";
    if (notMultipleOf500) return "Rejected: amount must be a multiple of ₦500.";
    return "Rejected: insufficient funds.";
  }

  balance -= amount;
  return `Approved: ₦${amount.toLocaleString()} withdrawn. New balance: ₦${balance.toLocaleString()}.`;
}

// Or, as a single positive check using &&:
function canWithdraw(amount) {
  return amount >= 1000 && amount % 500 === 0 && amount <= balance;
}



// 3. University Admission Checker

// A university uses the following admission requirements:
// - Applicant must score at least 180 in JAMB.
// - Applicant must have at least five credits in relevant O'Level subjects.
// - Applicant must have a credit in Mathematics and English.
// Write a program that checks whether an applicant qualifies for admission.

// Use logical operators to ensure all the necessary requirements are met.

// Also, display an appropriate message explaining why an applicant was rejected.



function checkAdmission(applicant) {
  const { name, jambScore, credits, hasMathCredit, hasEnglishCredit } = applicant;

  const jambOk = jambScore >= 180;
  const creditsOk = credits >= 5;
  const coreSubjectsOk = hasMathCredit && hasEnglishCredit;

  // Qualifies only if ALL requirements are met
  if (jambOk && creditsOk && coreSubjectsOk) {
    return `${name}: Admission granted. All requirements met.`;
  }

  // Otherwise, explain every reason for rejection
  const reasons = [];

  if (!jambOk) {
    reasons.push(`JAMB score of ${jambScore} is below the minimum of 180`);
  }
  if (!creditsOk) {
    reasons.push(`only ${credits} relevant O'Level credit(s), at least 5 required`);
  }
  if (!hasMathCredit && !hasEnglishCredit) {
    reasons.push("no credit in both Mathematics and English");
  } else if (!hasMathCredit) {
    reasons.push("no credit in Mathematics");
  } else if (!hasEnglishCredit) {
    reasons.push("no credit in English");
  }

  return `${name}: Admission denied. Reasons: ${reasons.join("; ")}.`;
}


// 4. Employee Attendance and Salary System

// A company pays employees based on their attendance.

// An employee earns ₦5,000 per day.

// The company has these rules:
// - Employees who attend 20 days or more receive their full monthly salary.
// - Employees who attend between 15 and 19 days receive a warning.
// - Employees who attend fewer than 15 days receive a salary deduction of 10%.
// Write a program that accepts the number of days an employee attended and calculates their salary.


const DAILY_RATE = 5000;

function calculateSalary(days) {
  // Validate input: must be a whole number between 0 and 31
  if (typeof days !== "number" || !Number.isInteger(days) || days < 0 || days > 31) {
    return "Invalid input: days attended must be a whole number from 0 to 31.";
  }

  const grossPay = days * DAILY_RATE;
  let salary = grossPay;
  let message;

  if (days >= 20) {
    message = "Full salary. No deductions.";
  } else if (days >= 15 && days <= 19) {
    message = "Warning: your attendance is low. Please improve.";
  } else {
    const deduction = grossPay * 0.1;
    salary = grossPay - deduction;
    message = `Salary deduction of 10% applied (-₦${deduction.toLocaleString()}).`;
  }

  return `Days attended: ${days}
Gross pay: ₦${grossPay.toLocaleString()}
Final salary: ₦${salary.toLocaleString()}
Status: ${message}`;
}



// 5. Movie Ticket Booking System

// A cinema charges:
// - Adults: ₦5,000.
// - Children below 12: ₦2,500.
// - Senior citizens aged 60 and above: ₦3,000.
// Additional rules:
// - Children below 5 enter free.
// - Customers must be at least 18 to book an R-rated movie independently.
// - Customers below 18 must be accompanied by an adult for an R-rated movie.
// Write a program that accepts a customer's age and movie rating, then determines the ticket price and whether the customer can book the movie.


function bookTicket(age, rating, accompaniedByAdult = false) {
  // Validate input
  if (typeof age !== "number" || !Number.isInteger(age) || age < 0 || age > 120) {
    return "Invalid input: please enter a valid age.";
  }
  if (typeof rating !== "string") {
    return "Invalid input: please enter a movie rating.";
  }

  const isRRated = rating.trim().toUpperCase() === "R";

  // Work out the ticket price from the age bracket
  let price;
  let category;

  if (age < 5) {
    price = 0;
    category = "Child (under 5)";
  } else if (age < 12) {
    price = 2500;
    category = "Child (5 to 11)";
  } else if (age >= 60) {
    price = 3000;
    category = "Senior citizen";
  } else {
    price = 5000;
    category = "Adult";
  }


// 6. Supermarket Shopping Cart

// A customer adds the following items to their shopping cart:
// let cart = ["Rice", "Beans", "Milk", "Bread"];


// Perform the following operations:
// - Add "Sugar" and "Eggs" to the end of the cart.
// - Remove the last item added.
// - Remove the first item in the cart.
// - Add "Garri" and "Yam" to the beginning of the cart.
// - Display the final shopping cart.
// Use push(), pop(), shift() and unshift().


let cart = ["Rice", "Beans", "Milk", "Bread"];

// 1. Add "Sugar" and "Eggs" to the end of the cart
cart.push("Sugar", "Eggs");
console.log("After push:", cart);
// ["Rice", "Beans", "Milk", "Bread", "Sugar", "Eggs"]

// 2. Remove the last item added
const removedLast = cart.pop();
console.log("Removed with pop:", removedLast);
console.log("After pop:", cart);
// Removed: "Eggs"
// ["Rice", "Beans", "Milk", "Bread", "Sugar"]

// 3. Remove the first item in the cart
const removedFirst = cart.shift();
console.log("Removed with shift:", removedFirst);
console.log("After shift:", cart);
// Removed: "Rice"
// ["Beans", "Milk", "Bread", "Sugar"]

// 4. Add "Garri" and "Yam" to the beginning of the cart
cart.unshift("Garri", "Yam");
console.log("After unshift:", cart);
// ["Garri", "Yam", "Beans", "Milk", "Bread", "Sugar"]

// 5. Display the final shopping cart
console.log("Final cart:", cart);
// ["Garri", "Yam", "Beans", "Milk", "Bread", "Sugar"]



// 7. Student Attendance Management

// A teacher records student attendance:
// let students = [
//     "John",
//     "Mary",
//     "Peter",
//     "Grace",
//     "David",
//     "Sarah"
// ];


// Perform the following:
// - Use a loop to display every student.
// - Remove "Peter" from the attendance list.
// - Add "Michael" to the list.
// - Check whether "Grace" is present.
// - Display the total number of students present.


let students = ["John", "Mary", "Peter", "Grace", "David", "Sarah"];

// 1. Use a loop to display every student
console.log("Students present:");
for (let i = 0; i < students.length; i++) {
  console.log(`${i + 1}. ${students[i]}`);
}
// 1. John
// 2. Mary
// 3. Peter
// 4. Grace
// 5. David
// 6. Sarah

// 2. Remove "Peter" from the attendance list
const peterIndex = students.indexOf("Peter");
if (peterIndex !== -1) {
  students.splice(peterIndex, 1);
}
console.log("After removing Peter:", students);
// ["John", "Mary", "Grace", "David", "Sarah"]

// 3. Add "Michael" to the list
students.push("Michael");
console.log("After adding Michael:", students);
// ["John", "Mary", "Grace", "David", "Sarah", "Michael"]

// 4. Check whether "Grace" is present
if (students.includes("Grace")) {
  console.log("Grace is present.");
} else {
  console.log("Grace is absent.");
}
// Grace is present.

// 5. Display the total number of students present
console.log("Total students present:", students.length);
// Total students present: 6



// 8. Hospital Patient Queue

// A hospital manages patients using a queue:
// let patients = ["Patient A", "Patient B", "Patient C"];


// Implement the following operations:
// - Add two new patients to the queue.
// - Remove the first patient because they have been attended to.
// - Add an emergency patient to the front of the queue.
// - Display the updated queue.
// - Display the next patient to be attended to.
// Use appropriate array methods and explain why the methods you selected are suitable.


let patients = ["Patient A", "Patient B", "Patient C"];

// 1. Add two new patients to the queue (they join at the back)
patients.push("Patient D", "Patient E");
console.log("After new arrivals:", patients);
// ["Patient A", "Patient B", "Patient C", "Patient D", "Patient E"]

// 2. Remove the first patient because they have been attended to
const attended = patients.shift();
console.log("Attended to:", attended);
console.log("Queue now:", patients);
// Attended to: Patient A
// ["Patient B", "Patient C", "Patient D", "Patient E"]

// 3. Add an emergency patient to the front of the queue
patients.unshift("Emergency Patient");
console.log("After emergency arrival:", patients);
// ["Emergency Patient", "Patient B", "Patient C", "Patient D", "Patient E"]

// 4. Display the updated queue
console.log("Updated queue:");
patients.forEach((patient, index) => {
  console.log(`${index + 1}. ${patient}`);
});
// 1. Emergency Patient
// 2. Patient B
// 3. Patient C
// 4. Patient D
// 5. Patient E

// 5. Display the next patient to be attended to
console.log("Next patient:", patients[0]);
// Next patient: Emergency Patient



// 9. Employee Department Management

// A company has the following employees:
// let employees = [
//     "Charles",
//     "David",
//     "Mary",
//     "John",
//     "Peter",
//     "Grace",
//     "Daniel"
// ];


// The company wants to create a new department containing employees from index 2 to index 5.
// - Extract those employees without modifying the original array.
// - Display the new department.
// - Display the original employee list to prove it was not modified.
// - Replace "Mary" and "John" in the original array with "Sarah" and "Michael".
// Use slice() and splice().

let employees = ["Charles", "David", "Mary", "John", "Peter", "Grace", "Daniel"];

// 1. Extract employees from index 2 to index 5 without modifying the original
const department = employees.slice(2, 6);

// 2. Display the new department
console.log("New department:", department);
// ["Mary", "John", "Peter", "Grace"]

// 3. Display the original list to prove it was not modified
console.log("Original list:", employees);
// ["Charles", "David", "Mary", "John", "Peter", "Grace", "Daniel"]

// 4. Replace "Mary" and "John" with "Sarah" and "Michael"
const removed = employees.splice(2, 2, "Sarah", "Michael");
console.log("Replaced:", removed);
// ["Mary", "John"]

console.log("Updated original list:", employees);
// ["Charles", "David", "Sarah", "Michael", "Peter", "Grace", "Daniel"]

console.log("Department (unchanged):", department);
// ["Mary", "John", "Peter", "Grace"]




// 10. Restaurant Order Management

// A restaurant receives the following orders:
// let orders = [
//     "Jollof Rice",
//     "Fried Rice",
//     "Chicken",
//     "Pizza",
//     "Burger"
// ];


// The restaurant wants to:
// - Remove "Chicken" from the order list.
// - Insert "Fish" and "Turkey" at the same position.
// - Remove the last two orders.
// - Add "Shawarma" to the beginning.
// - Display the updated orders.

let orders = ["Jollof Rice", "Fried Rice", "Chicken", "Pizza", "Burger"];

// 1. Remove "Chicken" from the order list
const chickenIndex = orders.indexOf("Chicken");
if (chickenIndex !== -1) {
  orders.splice(chickenIndex, 1);
}
console.log("After removing Chicken:", orders);
// ["Jollof Rice", "Fried Rice", "Pizza", "Burger"]

// 2. Insert "Fish" and "Turkey" at the same position
orders.splice(chickenIndex, 0, "Fish", "Turkey");
console.log("After inserting Fish and Turkey:", orders);
// ["Jollof Rice", "Fried Rice", "Fish", "Turkey", "Pizza", "Burger"]

// 3. Remove the last two orders
orders.pop();
orders.pop();
console.log("After removing the last two orders:", orders);
// ["Jollof Rice", "Fried Rice", "Fish", "Turkey"]

// 4. Add "Shawarma" to the beginning
orders.unshift("Shawarma");

// 5. Display the updated orders
console.log("Updated orders:", orders);
// ["Shawarma", "Jollof Rice", "Fried Rice", "Fish", "Turkey"]



// 11. Student Result Processing

// A teacher has the following student scores:
// let scores = [45, 78, 90, 32, 65, 88, 50];


// Write a program that:
// - Uses forEach() to display every score.
// - Uses map() to add 5 bonus marks to every student.
// - Uses filter() to create a new array containing students who scored 50 and above after the bonus.
// - Uses a loop to display the final scores.

let scores = [45, 78, 90, 32, 65, 88, 50];

// 1. Use forEach() to display every score
console.log("Original scores:");
scores.forEach((score, index) => {
  console.log(`Student ${index + 1}: ${score}`);
});
// Student 1: 45
// Student 2: 78
// Student 3: 90
// Student 4: 32
// Student 5: 65
// Student 6: 88
// Student 7: 50

// 2. Use map() to add 5 bonus marks to every student
const bonusScores = scores.map(score => score + 5);
console.log("Scores after bonus:", bonusScores);
// [50, 83, 95, 37, 70, 93, 55]

// 3. Use filter() to keep scores of 50 and above after the bonus
const passed = bonusScores.filter(score => score >= 50);
console.log("Scores 50 and above:", passed);
// [50, 83, 95, 70, 93, 55]

// 4. Use a loop to display the final scores
console.log("Final scores:");
for (let i = 0; i < passed.length; i++) {
  console.log(`${i + 1}. ${passed[i]}`);
}
// 1. 50
// 2. 83
// 3. 95
// 4. 70
// 5. 93
// 6. 55


// 12. E-commerce Price Update

// An online store has the following products:
// let products = [
//     { name: "Laptop", price: 500000 },
//     { name: "Phone", price: 250000 },
//     { name: "Headphones", price: 30000 },
//     { name: "Keyboard", price: 20000 },
//     { name: "Mouse", price: 10000 }
// ];


// The store wants to increase the price of every product by 10%.
// - Use map() to generate a new array containing the updated product prices.
// - Display each product's name and updated price using forEach().
// - Ensure the original product array remains unchanged.




// 13. Employee Search System

// A company stores employee information:
// let employees = [
//     { id: 1, name: "John", department: "IT", salary: 150000 },
//     { id: 2, name: "Mary", department: "HR", salary: 120000 },
//     { id: 3, name: "David", department: "IT", salary: 200000 },
//     { id: 4, name: "Grace", department: "Finance", salary: 180000 },
//     { id: 5, name: "Peter", department: "IT", salary: 100000 }
// ];


// Implement the following:
// - Find the employee whose ID is 3.
// - Find all employees working in the IT department.
// - Find all employees earning more than ₦150,000.
// - Display the results separately.
// Use find() and filter().




// 14. Monthly Sales Calculator

// A business records its daily sales:
// let sales = [15000, 25000, 10000, 40000, 30000, 20000];


// The business owner wants to know:
// - The total amount generated from all sales.
// - The average daily sales.
// - The highest daily sale.
// - The lowest daily sale.
// Use reduce() to calculate the total sales. You can use other appropriate array methods for the remaining calculations.




// 15. School Performance Checker

// A school has the following student scores:
// let scores = [75, 80, 45, 90, 65, 30, 88];


// The school wants to determine:
// - Whether at least one student scored below 40.
// - Whether every student scored above 20.
// - Whether every student passed (50 and above).
// - Whether at least one student scored 90 or above.



// 16. Online Banking Transaction History

// You are developing a banking application.
// let transactions = [
//     { type: "deposit", amount: 50000 },
//     { type: "withdrawal", amount: 10000 },
//     { type: "deposit", amount: 25000 },
//     { type: "withdrawal", amount: 5000 },
//     { type: "deposit", amount: 15000 }
// ];


// Your task is to:
// - Calculate the total deposits.
// - Calculate the total withdrawals.
// - Calculate the current balance.
// - Display only transactions above ₦10,000.
// - Check whether there was any withdrawal above ₦20,000.



// 17. Hotel Room Booking System

// A hotel has the following room records:
// let rooms = [
//     { roomNumber: 101, price: 25000, available: true },
//     { roomNumber: 102, price: 35000, available: false },
//     { roomNumber: 103, price: 20000, available: true },
//     { roomNumber: 104, price: 50000, available: true },
//     { roomNumber: 105, price: 30000, available: false }
// ];


// Build a program that:
// - Displays all available rooms.
// - Finds a room using its room number.
// - Displays rooms costing less than ₦30,000.
// - Calculates the total price of all available rooms.
// - Checks whether every room is available.




// 18. Inventory Management System

// A supermarket maintains its inventory:
// let inventory = [
//     { name: "Rice", quantity: 10, price: 80000 },
//     { name: "Beans", quantity: 5, price: 60000 },
//     { name: "Milk", quantity: 0, price: 5000 },
//     { name: "Sugar", quantity: 15, price: 4000 },
//     { name: "Bread", quantity: 2, price: 2000 }
// ];


// Implement the following:
// - Display products that are out of stock.
// - Display products with a quantity below 5.
// - Calculate the total value of the entire inventory.
// - Check whether any product is out of stock.
// - Create a new array containing only products with available stock.
// - Increase the quantity of Sugar by 10 without directly changing the original array.




// 19. Food Delivery Application

// A food delivery application stores customer orders:
// let orders = [
//     { id: 1, customer: "John", amount: 15000, status: "delivered" },
//     { id: 2, customer: "Mary", amount: 25000, status: "pending" },
//     { id: 3, customer: "David", amount: 10000, status: "cancelled" },
//     { id: 4, customer: "Grace", amount: 30000, status: "delivered" },
//     { id: 5, customer: "Peter", amount: 20000, status: "pending" }
// ];


// Build a program that:
// - Displays all pending orders.
// - Calculates the total revenue from delivered orders only.
// - Finds an order using its ID.
// - Checks whether there are any cancelled orders.
// - Changes the status of all pending orders to "processing" without modifying the original array.
// - Displays the updated order list.




// 20. Complete Student Management System
// Final Challenge
// You have been hired to build a student management system for a school.

// Start with this data:
// let students = [
//     { id: 1, name: "John", age: 17, score: 75 },
//     { id: 2, name: "Mary", age: 19, score: 45 },
//     { id: 3, name: "David", age: 16, score: 90 },
//     { id: 4, name: "Grace", age: 18, score: 35 },
//     { id: 5, name: "Peter", age: 20, score: 85 }
// ];


// Your task is to build a program that can:
// 1. Display all registered students using a loop.
// 2. Add a new student to the system.
// 3. Remove a student using their ID.
// 4. Find a particular student using their ID.
// 5. Display all students who scored 50 and above.
// 6. Display students who are 18 years and above.
// 7. Calculate the average score of all students.
// 8. Check whether every student scored at least 30.
// 9. Check whether any student scored 90 or above.
// 10. Generate a new array where every student's score is increased by 5 marks.
// 11. Display each student's name and grade using conditional statements:
//     - 70–100: A
//     - 60–69: B
//     - 50–59: C
//     - 45–49: D
//     - Below 45: F
// Important: Ensure that adding, removing and updating students does not accidentally produce incorrect results in the original data.