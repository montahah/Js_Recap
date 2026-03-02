document.querySelectorAll(".container .has-available h3");
if (isNaN("a")) {
  console.log("Great");
} else {
  console.log("not great");
}
const name = "Montaha";
const aboutMe = `My name is ${name}`;
console.log(aboutMe);
const giveMe = `${2 + 4}`;
console.log(giveMe);
function getCardDiv() {
  const div = `
  <div class="card">
    <h1>${name}</h1>
    <p>Description</p>
  </div>

  `;
  console.log(div);
}
getCardDiv();

function add(num1, num2) {
  return num1 + num2;
}

const add2 = function (num1, num2) {
  return num1 * num2;
};
// console.log(add2(19, 34));

const add3 = (a) => a * a;
// console.log(add3(10));
const subtract = (a, b) => a - b;
console.log(subtract(10, 5));
