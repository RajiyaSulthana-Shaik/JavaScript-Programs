// console.log(" -------------------even odd-------------------")
// const evenodd = (num) => {
//     if(num%2==0){
//         return "even"
//     }
//     return "odd"
// }
// let x = evenodd(8)
// console.log(x);

// console.log(" -------------------Square-------------------")

// const square = (y) => { return y**2; }
// let z = square(10)
// console.log(z)

// console.log(" -------------------find Large element-------------------")

// const largeele = (a,b,c) => {
//     if (a>b && a>c){
//         return a +" is greater"
//     }else if (b>a && b>c){
//         return b +"is greater"
//     }else 
//         return c+" is greater"
// }

// let q = largeele(100,7,999);
// console.log(q)


// const largest = (a,b,c,d) => {
//     let arr = [a,b,c,d];
//     let max = arr[0];
//     for (let i =0; i<arr.length; i++){
//         if (arr[i] > max){
//             max = arr[i]
//         }
//     }
//     return max;
// }

// let c = largest(10,999,500,10000000)
// console.log(c)

// console.log(" -------------------count vowels in string-------------------")

// let countvowels = (str) => {
//     let count = 0;
//     let vowels = 'aeiouAEIOU';
//     for (let char of str){
//         if (vowels.includes(char)){
//             count++;
//         }
//     }
//     return count;
// }
// let res = countvowels("soaeiouaenysoaeiouaeny")
// console.log(res)

// console.log(" -------------------count vowels in string-------------------")

// const stringrev = (str) => {
//     return str.split('').reverse().join('')
// }
// let result = stringrev("rajiya")
// console.log(result)

//=========================Day2=======================

//Evenodd
const evenodd = (num) => {
    if (num%2==0){
        return "even"
    }
    return "odd"
}
let checkevenodd = document.querySelector(".checkevenodd");
let num1 = 255;
checkevenodd.textContent = num1 + " is a "+ evenodd(num1);


//Square
const squarenum = (num2) => {
    return num2**2;
}
let square = document.querySelector(".square");
let num2 = 3;
square.textContent = num2 + " square is " + squarenum(num2);

//find large element in array Js
const largestele = (...arr) =>{
    let array = [...arr];
    let max = array[0];
    for ( let i=0;i<array.length;i++){
        if (array[i]> max){
            max = array[i];
        }
    }
    return max;
}
let large = document.querySelector(".large")
large.textContent = largestele(20000,90,800,3,400,10000,2,7);


//count vowels in string
const countvowels = (str) => {
    let count = 0;
    let vowels ='aeiouAEIOU';
    for (char of str){
        if (vowels.includes(char)){
            count++;
        }
    }
    return count;
}
let vowels= document.querySelector(".vowels");
let str = "rajiyasulthana"
vowels.textContent = str + " contains " + countvowels(str) + " vowels"

//reversestring
const reversestr = (str) =>{
    return str.split('').reverse().join('')
}
let reverse = document.querySelector(".reverse");
let str2="rajiya";
reverse.textContent = str2 + " reverse is " + reversestr(str2)









