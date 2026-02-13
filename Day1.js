console.log("--------------------Even Odd Check------------------------")

function checkEvenOdd(num) {
        if (num % 2 === 0) {
        return num + " is even.";
    } else {
        return num + " is odd.";
    }
}
console.log(checkEvenOdd(4));  
console.log(checkEvenOdd(7));  

console.log("--------------------Factorial------------------------")

function factorial(n) {
    if (n < 0) {
        return "Factorial is not defined for negative numbers.";
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
console.log(factorial(5)); 
console.log(factorial(0));  
console.log(factorial(-1)); 

console.log("--------------------Reverse String------------------------")

function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log(reverseString("hello"));

console.log("--------------------Is Prime------------------------")

function isPrime(num) {
    if (num <= 1) {
        return false;  // Numbers <= 1 are not prime
    }
    if (num === 2) {
        return true;   // 2 is the only even prime
    }
    if (num % 2 === 0) {
        return false;  // Even numbers > 2 are not prime
    }
    // Check divisibility from 3 to sqrt(num), skipping evens
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(isPrime(2));   
console.log(isPrime(17));

console.log("--------------------Simple Calculator------------------------")

function Calculator(){
    let n1 = parseInt(prompt("Enter n1:"));
    let n2 = parseInt(prompt("Enter n2:"));
    let operation = prompt("Select operation (+,-,*,/):");

    let result;

    switch(operation){
        case '+':
            result=n1+n2;
            break;
        case '-':
            result=n1-n2;
            break;
        case '*':
            result=n1*n2;
            break;
        case '/':
            if (n2==0){
                alert("n2 should not be 0");
            }
            result = n1/n2;
            break;
        default:
            alert("Invalid operation");
    }
    console.log(result);
}
Calculator();