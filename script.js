//Use a for loop to iterate from 1 to 10.

for (let i = 1; i <= 10; i++) {
    console.log(i);
}
//WAP to print the odd numbers less than 100.

for (let i = 1; i < 100; i += 2) {
    console.log(i);
}


//WAP to print the multiplication table with 7.

const number = 7;
for (let i = 1; i <= 10; i++) {
    console.log(`${number} * ${i} = ${number * i}`);
}

//WAP to print the multiplication tables with numbers from 1 to 10 which given by the user.

function printMultiplicationTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} * ${i} = ${num * i}`);
    }
}

// WAP to calculate the sum of numbers from 1 to 10.

let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log(`Sum of numbers from 1 to 10: ${sum}`);

//WAP that reverses a number. Example: x = 32243/Expected Output: 34223.

function reverseNumber(num) {
    return parseInt(String(num).split('').reverse().join(''));
}

const x = 32243;
const reversedX = reverseNumber(x);
console.log(`Original: ${x}, Reversed: ${reversedX}`);

//WAP to calculate multiplication and division of two number which is given by the user.

function calculateOperations(num1, num2) {
    console.log(`Multiplication: ${num1 * num2}`);
    if (num2 !== 0) {
        console.log(`Division: ${num1 / num2}`);
    } else {
        console.log("Division by zero is not allowed.");
    }
}

//WAP to join all elements of the following array into a string with "+" sign. Input: ["Red"," Green"," Blue"] Output: Red + Green + Blue

const inputArray = ["Red", " Green", " Blue"];
const outputString = inputArray.join(" + ");
console.log(outputString);

//WAP to sort the items of an array. Input: arr1 = [-3,8,7,6,5, -4,3,2,1]; Output: -4, -3,1,2,3,5,6,7,8

const arr1 = [-3, 8, 7, 6, 5, -4, 3, 2, 1];
arr1.sort((a, b) => a - b); 
console.log(arr1.join(","));

//WAP to sum of odd numbers greater than 10 and less or equal than 30.


let sumOfOdds = 0;
for (let i = 11; i <= 30; i += 2) {
    sumOfOdds += i;
}
console.log(`Sum of odd numbers between 10 and 30: ${sumOfOdds}`);

//WAP that will convert from Celsius to Fahrenheit and vice versa.


function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

const tempC = 25;
const tempF = 77;
console.log(`${tempC}°C is ${celsiusToFahrenheit(tempC)}°F`);
console.log(`${tempF}°F is ${fahrenheitToCelsius(tempF)}°C`);

//WAP to sum of the numbers in an array of numbers.

const numbersArray = [10, 20, 30, 40, 50];
const sumArray = numbersArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(`Sum of array elements: ${sumArray}`);

//WAP to average of the numbers in an array of numbers.

const arrForAverage = [1, 2, 3, 4, 5];
const sumForAverage = arrForAverage.reduce((acc, val) => acc + val, 0);
const average = sumForAverage / arrForAverage.length;
console.log(`Average of array elements: ${average}`);

//WAP that receives an array of numbers as argument and returns an array containing only the positive numbers.

function getPositiveNumbers(arr) {
    return arr.filter(num => num > 0);
}

const mixedNumbers = [-5, 10, -3, 0, 8, -1];
const positiveNumbers = getPositiveNumbers(mixedNumbers);
console.log(`Original array: ${mixedNumbers}`);
console.log(`Positive numbers: ${positiveNumbers}`);

//WAP to find the maximum number in an array of numbers.

const numbersForMax = [12, 45, 6, 78, 23, 90, 1];
const maxNumber = Math.max(...numbersForMax);
console.log(`Maximum number in the array: ${maxNumber}`);

