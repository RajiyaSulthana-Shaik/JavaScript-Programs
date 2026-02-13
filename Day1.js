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