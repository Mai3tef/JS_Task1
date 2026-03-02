let friends = ["Ahmed", "Mai", "Mariam", 1, 2, "Yasmeen", "Amany"];
let index = 0;
let counter = 0;

while (index < friends.length) {
  let current = friends[index];
  if (typeof current === "string" && !current.toLowerCase().startsWith("a")) {
    counter++;
    console.log(`${counter} => ${current}`);
  }
  index++;
}