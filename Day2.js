// Data Types And Variables

/* تكليف 01 */

let numberOne = 10;
let numberTwo = 20;

console.log("" + numberOne + numberTwo);
console.log(typeof ("" + numberOne + numberTwo));
console.log(`${numberOne}${numberTwo}`);
console.log(typeof `${numberOne}${numberTwo}`);

console.log(numberTwo + "\n" + numberOne);

console.log(`${numberTwo}
${numberOne}`);



/* تكليف 03 */

console.log("I'm In\n\\\\\nLove \\\\ \"\"\" '''\n++ With ++\n\\\"\"\"\\\"\"\"\n\"\"JavaScript\"\"``");



/* تكليف 04 */

let a = 21;
let b = 20;

console.log("_" + a + "_" + b + a + "_" + b + a + "_" + b + a + "_" + b + "_");


// Operators


/* تكليف 01 */

console.log(10 * 20 / 15 * 3 - 190 + 10 * 400); // 0



/* تكليف 02 */

let num = 3;

console.log(num + num);
console.log(num * (true + true));
console.log(num - -num);
console.log(num / (true / (true + true)));
console.log(num * num - num);
console.log(num + num * true);



/* تكليف 03 */

let num2 = "10";

console.log(+num2 + +num2);
console.log(Number(num2) + Number(num2));
console.log(parseInt(num2) + parseInt(num2));
console.log(num2 * (true + true));


// Numbers


/* تكليف 01 */

console.log(10 ** 5);
console.log(1e5);
console.log(1000 * 100);
console.log(50000 + 50000);
console.log(200000 / 2);
console.log(100000.0);
console.log(100_000);
console.log(Number("100000"));
console.log(parseInt("100000"));
console.log(Math.pow(10, 5));



/* تكليف 02 */

console.log(Number.MAX_SAFE_INTEGER);



/* تكليف 03 */

console.log(Number.MAX_SAFE_INTEGER.toString().length);



/* تكليف 04 */

let myVar = "100.56789 Views";

console.log(parseInt(myVar));
console.log(+parseFloat(myVar).toFixed(2));



/* تكليف 05 */

let number = 10;

console.log(Number.isInteger(number) + Number.isInteger(number));



/* تكليف 06 */

let flt = 10.4;

console.log(Math.floor(flt));
console.log(Math.trunc(flt));
console.log(parseInt(flt));
console.log(+flt.toFixed());
console.log(Math.round(flt));



/* تكليف 07 */

console.log(Math.floor(Math.random() * 5));


// Strings And Methods


/* تكليف 01 */

let userName = "Elzero";

console.log(userName.slice(-6, -5).toLowerCase());
console.log([...userName][0].toLowerCase());
console.log(userName.split("")[0].toLowerCase());
console.log(userName.substring(userName.indexOf("E"), 1).toLowerCase());
console.log(userName.at(0).toLowerCase());
console.log(userName.toLowerCase().charAt().repeat(3));



/* تكليف 02 */

let word = "Elzero";
let letterZ = "z";
let letterE = "e";
let letterO = "O";

console.log(word.toUpperCase().includes(letterZ.toUpperCase()));
console.log(word[0] === letterE.toUpperCase());
console.log(word.slice(-1).toLowerCase() === letterO.toLowerCase());



//  Comparison & Logical Operators



/* تكليف 01 */

console.log(100 == "100");
console.log(100 < 1000);
console.log(110 > 100 && 100 > 10 && 10 < 20);
console.log(-10 == "-10");
console.log(-50 == -"-40");
console.log(10 <= -"-40");
console.log("10" == 10);
console.log(20 > false);


/* تكليف 02 */

let number1 = 10;
let number2 = 20;

console.log(number2 > number1);
console.log(number1 < number2);
console.log(number1 != number2);
console.log(number2 >= number1);
console.log(number1 <= number2);
console.log(!(number1 === number2));


/* تكليف 03 */

let A = 20;
let B = 30;
let C = 10;

console.log(A < B && A > C || B > C);
console.log(A < B && B > C && A > C);
console.log((A < B) && !(A > B) && (A > C) && !(A < C));




