const show = document.getElementById("result");

// function sum(arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
//   let total = 0;
//   for (let i = 0; i < arr.length; i++) {
   
//     total += arr[i];
//     console.log(typeof sum);
//   }
 
//   return total;
// }

//show.textContent = sum();


// function reverseArray(arr = [1, 2, 3]) {
//     let array = [];
//     for (let i = 0; i < arr.length; i++){
//         array.unshift(arr[i]);
//     }
//     return array;
// }



// function reverseInPlace(arr = [1, 2, 3, 4, 5, 6]) {
//     for (let i = 0; i <= arr.length / 2; i++){
//         let partner = arr.length - 1 - i;
//         let temp = arr[i];
//         arr[i] = arr[partner];
//         arr[partner] = temp;
//     }
//     return arr;
// }


// show.textContent = reverseInPlace();
// function reverseArray(arr = [1,2,3,5,6,7,8]) {
//     let array = [];
//     for (let i = 0; i < arr.length; i++){
//         array.unshift(arr[i]);
//     }
//     return array;

// }




// function reverseInPlace(arr = [1, 2, 3, 4, 5, 6, 7, 8]) {
//     for (let i = 0; i < Math.floor(arr.length / 2); i++){
//         let current = arr[i];
//         let oppositeSide = arr.length - 1 - i;
//         arr[i] = arr[oppositeSide];
//         arr[oppositeSide] = current;
//     }
//     return arr;
// }
// let arr = [1, 2, 3, 4];

//lists

function arrayToList(arr = [1, 2, 3]) {
    let list = null;
    for (let i = arr.length - 1; i >= 0; i--){
        list = { value: arr[i], rest: list };
    }
    return list;
    
}

// function arrayToList(arr = [1, 2, 3]) {
//     if (arr.length === 0) return null;
//     return {rest: arrayToList(arr.slice(1)),value: arr[0]}
// }

console.log(arrayToList([1,2,3,4]));


// function listToArray(list) {
//   if (list === null) return [];
//   return [list.value, ...listToArray(list.rest)];
// }



function listToArray(list) {
  let arr = [];
  for (let node = list; node !== null; node = node.rest){
    arr.push(node.value);
  }
  return arr;
}

function prepend(elem, list) {
  return { value: elem, rest: list };
}

function nth(l, p) {
  for (let node = l, i = 0; i < p; node = node.rest, i++) {
  
    if (i === p) {
      return node.value;
    }
    return undefined;
  }
}


function nth( list, pos) {
  if (list === null) return undefined;
  if (pos === 0) return list.value;
  return nth(list.rest, pos - 1);

}



//console.log(listToArray(arrayToList()));




// PRACTICE MY MISTAKES
// for (let i = 10; i > 0; i--){
//   console.log(i);
// }


for (let i = 1; i < 1000; i = i * 2){
  console.log(i);
}

function multiplyN(n) {
  let  sum =  null;
  for (let num = n, digit =  n % 10;  num !== 0; num = Math.floor( num / 10), digit = num % 10){
    sum = sum + digit;
  }
  return sum;

}

console.log(multiplyN(1234));

// console.log(Math.floor(1234 / 10));
// console.log(1234 % 10)
console.log("wewe".length)

function isPalindrome(str) {
  for (let right = str.length - 1, left = 0;  left < right; right--, left++){
    if (str[left] !== str[right]) return false;
  }
  return true;
}

console.log(isPalindrome("maa"));


function halving(n) {
  let count = 0; 
  for (let i = n; i > 1; i = Math.floor(i / 2)){
    count += 1;
  }
  return count;
}


console.log(halving(10));


function includes(l, x) {
  for (let node = l; node !== null; node = node.rest){
    if (node.value === x) return true;
  }
  return false;
}

//console.log(includes(arrayToList(), 4));

function sum(list) {
  if (list === null) return 0;

  return list.value + sum(list.rest);
}

//why value and rest is undefined?
//console.log(arrayToList());
console.log(sum(arrayToList()));
console.log(sum)


//HOMEWORK  chapter 1
function sumUpTo(n) {
  let sum = 0;
  for (let num = 0; num <= n; num++){
    sum += num;
  }
  return sum;
}

console.log(sumUpTo(4));


//recursive method
function factorial(n) {
  

}


//loop method
function factorial(n = 5) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log(factorial())