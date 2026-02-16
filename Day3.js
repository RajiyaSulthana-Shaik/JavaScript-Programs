
// =====================Day3=============================

//sum of array elements using functions

const sumofarrayelements = (...arr) =>{
    let array = [...arr];
    let sum = 0;
    for (let i=0; i<array.length; i++){
        sum = sum+array[i];
    }
    return sum;
}
let a = document.querySelector(".sumArrayEle");
a.textContent = sumofarrayelements(1,2,3,4,2,10,77,11);

//count even numbers in array 

const evennums = (...arr) =>{
    let array = [...arr]
    let count = 0;
    for (let i =0; i<array.length; i++){
        if(array[i] % 2 == 0){
            count++
        }
    }
    return count;
}

let b = document.querySelector(".countEvenNums");
b.textContent = evennums(2,4,6,8,10,22,24,26)

//check palindrome madam = true

const palindrome = (str) =>{
    let input = str;
    let rev = str.split('').reverse().join('');
    if(rev == input){
        return "true"
    }
    return "false"

}
let c = document.querySelector(".Palindrome");
c.textContent = palindrome("madam")

//find smallest element in array

const large = (...arr) =>{
    let array = [...arr];
    let min = array[0];
    for (let i=0;i<array.length ;i++){
        if(array[i] < min){
            min = array[i]
        }
    }
    return min;
}
let d = document.querySelector(".FindSmallEle");
d.textContent = large(100,0,-2,7,8,900,6)