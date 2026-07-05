let sentence = "My name is Nekesa Martha";
let pattern = /Martha/g;
let searchResult = pattern.test(sentence);
console.log(searchResult);

let email = "nkmartha54@gmail.com";
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let testResult = emailPattern.test(email);
console.log(testResult);
