// BASICS  1-10

// Q1) What is javascript? How is it different from java ?

// ANS) JS is a scripting language(means code run in another program like browser or software)
// used to make web pages interactive and dynamic.
// java is a programming language used in big apps and js is a SL used in web pages?

// Q2) Write a code to print hello word ?

document.write("Hello world")

// Q3) What are variables? Explain var,let & const ?

// ANS) Variables are used to store data value in a program.
// Var- old technique and can change the value of it.
// Let- modern technique and also can change the value of it.
// const- constant value cant change it. 

// Q4) Write a program to add two numbers ?

// 1st method 
let num1 = 6;
let num2 = 13;
console.log(num1 + num2)

// 2nd method 
let number1 = parseInt(prompt("enter any one number"));
let number2 = parseInt(prompt("enter another number"));

console.log(number1 + number2)

// Q5) Write a program to check whether number is even or odd ?

let EOnum = parseInt(prompt("Enter any number"));

if(EOnum % 2 === 0){
    console.log(`${EOnum} is even`)
}else if (EOnum % 2 !== 0){
    console.log(`${EOnum} is odd`)
}

// Q6) Write a program find largest number ?

let gnum1 = parseInt(prompt("Enter number 1 to find the greatest number between 3 num"));
let gnum2 = parseInt(prompt("Enter number 2 to find the greatest number between 3 num"));
let gnum3 = parseInt(prompt("Enter number 3 to find the greatest number between 3 num"));

if (gnum1 > gnum2 && gnum1 > gnum3) {
    console.log(`${gnum1} num1 is a greatest number among them`)
} else if (gnum2 > gnum1 && gnum2 > gnum3) {
    console.log(`${gnum2} num2 is a greatest number among them`)
} else(
    console.log(`${gnum3} num3 is a greatest number among them`)
)

// Q7) Write a program using if-else to find if a number is positive, negative or zero ?

let Anynum = parseInt(prompt("Enter any number to find whether number is positive, neagtive or zero"));

if (Anynum % 2 > 0 && Anynum % 2 !== 0) {
    console.log(`${Anynum} is positive`)
} else if (Anynum === 0) {
    console.log(`${Anynum} is zero`)
} else if (Anynum % 2 < 0) {
    console.log(`${Anynum} is negative`)
}

// Q8) Write a program to calculate the area of a circle ?

let length = parseInt(prompt("Enter length of the circle"));
let breadth = parseInt(prompt("Enter the breadth of the circle"));

let area = length * breadth;

console.log(`${area} of a circle`);