/* تكليف 01 */

let start1 = 10;
let end1 = 100;
let exclude1 = 40;

for (let i = start1; i <= end1; i += start1) {
  if (i === exclude1) continue;
  console.log(i);
}



/* تكليف 02 */

let start2 = 10;
let end2 = 0;
let stop2 = 3;

for (let i = start2; i >= stop2; i--) {
  console.log(i < 10 ? "0" + i : i);
}



/* تكليف 03 */

let start3 = 1;
let end3 = 6;
let breaker3 = 2;

for (let i = start3; i <= end3; i++) {
  console.log(i);
  for (let j = breaker3; j <= end3 - 2; j += breaker3) {
    console.log("--", j);
  }
}



/* تكليف 04 */

let index = 10;
let jump = 2;

for (; index > 0; index -= jump) {
  console.log(index);
}



/* تكليف 05 */

let friends = ["Ahmed", "Mai", "Eman", "Mahmoud", "Yasmeen", "Osama", "Mariam"];
let letter = "a";
let count = 1;

for (let i = 0; i < friends.length; i++) {
  if (friends[i].toLowerCase().startsWith(letter)) continue;
  console.log(`${count} => ${friends[i]}`);
  count++;
}



/* تكليف 06 */

let swappedName = "Mai";
let output = "";

for (let i = 0; i < swappedName.length; i++) {
  let char = swappedName[i];
  output += char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
}
console.log(output);



/* تكليف 07 */

let mix = [1, 2, 3, "A", "B", "C", 4];

for (let i = 1; i < mix.length; i++) {
  if (typeof mix[i] === "number") {
    console.log(mix[i]);
  }
}