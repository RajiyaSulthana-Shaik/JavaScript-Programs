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



//Evenodd
const evenodd = (num) => {
    if (num%2==0){
        return "even"
    }
    return "odd"
}
let a = evenodd(8);
console.log(a)
let b = evenodd(253);
console.log(b)

//Square
const squarenum = (num2) => {
    return num2**2;
}
let c = squarenum(8);
console.log(c)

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
let res = largestele(20000,90,800,3,400,10000,2,7);
console.log(res);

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
let countofvowels = countvowels("rajiyasulthana");
console.log(countofvowels);

//reversestring
const reversestr = (str) =>{
    return str.split('').reverse().join('')
}
let stringreverse = reversestr("rajiya")
console.log(stringreverse);









