/* تكليف 01 */

function getDetails(zName, zAge, zCountry) {

  function namePattern(zName) {
    let [first, second] = zName.split(" ");
    return `${first} ${second.charAt(0).toUpperCase()}.`;
  }

  function ageWithMessage(zAge) {
    let age = zAge.split(" ")[0];
    return `Your Age Is ${age}`;
  }

  function countryTwoLetters(zCountry) {
    return `You Live In ${zCountry.slice(0, 2).toUpperCase()}`;
  }

  function fullDetails() {
    return `Hello ${namePattern(zName)}, ${ageWithMessage(zAge)}, ${countryTwoLetters(zCountry)}`;
  }

  return fullDetails();
}

console.log(getDetails("Osama Mohamed", "38 Is My Age", "Egypt"));
console.log(getDetails("Ahmed ali", "32 Is The Age", "Syria"));

/* تكليف 02 */

const itsMe = () => `Iam A Normal Function`;
console.log(itsMe());

const urlCreate = (protocol, web, tld) => `${protocol}://www.${web}.${tld}`;
console.log(urlCreate("https", "elzero", "org"));