/* تكليف 01 */

let num = 9; 
console.log(num < 10 ? "00" + num : num < 100 ? "0" + num : num);

num = 20; 
console.log(num < 10 ? "00" + num : num < 100 ? "0" + num : num);

num = 110; 
console.log(num < 10 ? "00" + num : num < 100 ? "0" + num : num);



/* تكليف 02 */

let num1 = 9;
let str = "9";
let str2 = "20";

console.log(`${num1} Is The Same Value As ${str}`);
console.log(`${num1} Is The Same Value As ${str} But Not The Same Type`);
console.log(`${num1} Is Not The Same Value Or The Same Type As ${str2}`);
console.log(`${str} Is The Same Type As ${str2} But Not The Same Value`);




/* تكليف 03 */

let n1 = 10;
let n2 = 30;
let n3 = "30";

if (true) {
  if (n3 > n1 && typeof n3 !== typeof n2) {
    console.log(`${n3} Is Larger Than ${n1} And Type ${typeof n3} Not The Same Type As ${typeof n2}`);
  }
  if (n3 > n1 && n3 == n2 && typeof n3 !== typeof n2) {
    console.log(`${n3} Is Larger Than ${n1} And Value Is The Same As ${n2} And Type ${typeof n3} Not The Same Type As ${typeof n2}`);
  }
  if (n3 != n1 && typeof n3 !== typeof n1 && typeof n3 !== typeof n2) {
    console.log(`${n3} Value And Type Is Not The Same As ${n1} And Type Is Not The Same As ${n2}`);
  }
}




/* تكليف 04 */

let num1_4 = 11;
let num2_4 = 10;
let num3_4 = 0;
let num4_4 = 21;

// Condition 1
if (num1_4 > num2_4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 2
if (num1_4 > num2_4 && num1_4 < num4_4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 3
if (num1_4 > num2_4 && num1_4 === num3_4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 4
if ((num1_4 + num2_4) < num4_4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 5
if ((num1_4 + num3_4) < num4_4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 6
if ((num1_4 + num2_4 + num3_4) < num4_4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 7
if (num4_4 - (num1_4 + num3_4) + num2_4 === 21) {
  console.log("True");
} else {
  console.log("False");
}