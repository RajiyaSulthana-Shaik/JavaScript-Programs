function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return num + " is even.";
    } else {
        return num + " is odd.";
    }
}

console.log(checkEvenOdd(4));  
console.log(checkEvenOdd(7));  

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


function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("hello"));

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