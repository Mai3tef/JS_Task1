/* تكليف 01 */

function sayHello(theName, theGender) {
  if (theGender === "Male") {
    console.log(`Hello Mr ${theName}`);
  } else if (theGender === "Female") {
    console.log(`Hello Miss ${theName}`);
  } else {
    console.log(`Hello ${theName}`);
  }
}

sayHello("Mai", "Female");    
sayHello("Mai");               



/* تكليف 02 */

function calculate(firstNum, secondNum, operation) {
  if (secondNum === undefined) {
    console.log("Second Number Not Found");
    return;
  }

  if (operation === "add" || operation === undefined) {
    console.log(firstNum + secondNum);
  } else if (operation === "subtract") {
    console.log(firstNum - secondNum);
  } else if (operation === "multiply") {
    console.log(firstNum * secondNum);
  }
}


calculate(20);                  
calculate(20, 30);             
calculate(20, 30, "add");       
calculate(20, 30, "subtract"); 
calculate(20, 30, "multiply");  


/* تكليف 03 */

function ageInTime(theAge) {
  if (theAge <= 10 || theAge >= 100) {
    console.log("Age Out Of Range");
    return;
  }

  let months = theAge * 12;
  let weeks = Math.floor(months * 4.345);
  let days = weeks * 7;
  let hours = days * 24;
  let minutes = hours * 60;
  let seconds = minutes * 60;

  console.log(`${months} Months`);
  console.log(`${weeks} Weeks`);
  console.log(`${days} Days`);
  console.log(`${hours} Hours`);
  console.log(`${minutes} Minutes`);
  console.log(`${seconds} Seconds`);
}


ageInTime(19); 


/* تكليف 04 */

function checkStatus(a, b, c) {
  let name, age, status;

  [a, b, c].forEach(item => {
    if (typeof item === "string") name = item;
    else if (typeof item === "number") age = item;
    else if (typeof item === "boolean") status = item;
  });

  let availability = status ? "Available For Hire" : "Not Available For Hire";

  console.log(`Hello ${name}, Your Age Is ${age}, You Are ${availability}`);
}


checkStatus("Mai", 19, true);  
checkStatus(19, "Mai", true);  
checkStatus(true, 19, "Mai");  
checkStatus(false, "Mai", 19);  