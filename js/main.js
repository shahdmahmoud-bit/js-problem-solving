//^ 1. Personalized Greeting

// var userName = window.prompt("what's your name?");

// var userAge = Number(window.prompt("How old are you?"));

// var birthYear = (2026 - userAge);

// console.log("Hello " + userName + " ! You are " + userAge + " years old and you were born around " + birthYear);

//^ 2. Currency Converter

// var egp = Number(window.prompt("Enter the amount in EGP...."));

// var usd = (egp / 47.22)
// var eur = (egp / 54.35)
// var gbp = (egp / 61.95)

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + "EUR, £" + gbp + " GBP")

//^ 3. Even or Odd Checker

// var num = Number(window.prompt("Enter any number...."));

// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }

//^ 4. Time of Day Greeting

// var hour = 23;

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");

// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");

// } else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");

// } else {
//     console.log("invalied hour");
// }

//^ 5. Average Score Calculator

// var score1 = Number(window.prompt("Enter the first subject score..."))
// var score2 = Number(window.prompt("Enter the second subject score..."))
// var score3 = Number(window.prompt("Enter the third subject score..."))

// var average = ((score1 + score2 + score3) / 3)

// if (average >= 50) {
//     console.log("Average: " + average + " , Status: Pass");

// } else {
//     console.log("Average: " + average + " , Status: fail");

// }

//^ 6. Simple Calculator

// var num1 = Number(window.prompt("Enter the first number....."))
// var num2 = Number(window.prompt("Enter the second number....."))
// var operator = window.prompt("Enter the operator (+ - * /).....")

// switch (operator) {
//     case "+":
//         console.log(num1 + " " + "+ " + num2 + " " + "= " + (num1 + num2));
//         break;

//     case "-":
//         console.log(num1 + " " + "- " + num2 + " " + "= " + (num1 - num2));
//         break;

//     case "*":
//         console.log(num1 + " " + "x " + num2 + " " + "= " + (num1 * num2));
//         break;

//     case "/":
//         console.log(num1 + " " + "/ " + num2 + " " + "= " + (num1 / num2));
//         break;

//     default:
//         break;
// }

//^ 7. Multiplication Table

// var num = Number(window.prompt("Enter any number....."))

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i))
// }

//^ 8. Even Numbers Printer

// for (var i = 2; i <= 10; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }

//^ 9. Factorial Calculator

// var result = 1
// for (var i = 5; i >= 1; i--) {
//     result = result * i
// }
// console.log(result)

//^ 10. Smallest Integer Finder

// var n = 1
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);

//^ 11. Value Swapper

// var num1 = Number(window.prompt("Enter the first number...."))
// var num2 = Number(window.prompt("Enter the second number...."))

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

//^ 12. Movie Access Checker

// var userAge = Number(window.prompt("Enter your age...."))
// var hasTicket = window.prompt("Do you have a ticket?....")

// if (userAge >= 18 || hasTicket == "yes") {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }

//^ 13. Largest Number Finder

// var a = Number(window.prompt("Enter the first number ......."));
// var b = Number(window.prompt("Enter the second number ......"));
// var c = Number(window.prompt("Enter the third number ......"));

// if (a > b) {
//     if (a > c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b > c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }

//^ 14. Salary Calculator

// var hours = Number(window.prompt("Enter hours worked"));
// var rate = Number(window.prompt("Enter hourly rate"));

// var regular = 0;
// var overtime = 0;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);

//^ 15. BMI Calculator

// var weight = Number(window.prompt("Enter your weight in kg"));
// var height = Number(window.prompt("Enter your height in meters"));

// var bmi = weight / (height * height);

// if (bmi < 18.5) {
//     console.log("BMI: " + bmi + " - Underweight");
// } else if (bmi < 25) {
//     console.log("BMI: " + bmi + " - Normal weight");
// } else if (bmi < 30) {
//     console.log("BMI: " + bmi + " - Overweight");
// } else {
//     console.log("BMI: " + bmi + " - Obese");
// }

//^ 16. Shopping Cart Total

// var amount = Number(window.prompt("Enter purchase amount"));

// var tax = amount * 0.10;

// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log(
//     "Subtotal: $" + amount +
//     ", Tax: $" + tax +
//     ", Discount: $" + discount +
//     ", Final: $" + finalPrice
// );

//^ 17. ATM Simulator

// var operation = Number(window.prompt(
//     "Choose operation:\n1: Balance\n2: Withdraw\n3: Deposit"
// ));

// var currentBalance = Number(window.prompt("Enter current balance"));

// if (operation == 2 || operation == 3) {
//     var amount = Number(window.prompt("Enter amount"));
// }

// switch (operation) {

//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         currentBalance = currentBalance - amount;
//         console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         break;

//     case 3:
//         currentBalance = currentBalance + amount;
//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation");
// }

//^ 18. FizzBuzz

// for (var i = 1; i <= 100; i++) {

//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");

//     } else if (i % 3 == 0) {
//         console.log("Fizz");

//     } else if (i % 5 == 0) {
//         console.log("Buzz");

//     } else {
//         console.log(i);
//     }

// }

//^ 19. Star Pattern Printer

// var rows = Number(window.prompt("Enter number of rows"));

// for (var i = 1; i <= rows; i++) {

//     var pattern = "";

//     for (var j = 1; j <= i; j++) {
//         pattern += "*";
//     }

//     console.log(pattern);
// }

//^ 20. Sum of Digits

// var num = window.prompt("Enter a number");

// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);

// ======================================

