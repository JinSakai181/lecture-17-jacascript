const add = (a, b) => a + b;
console.log(5 + 2);

(function (a, b) {
  return a - b;
})(8, 3);

const isEven = (num) => num % 2 === 0;

console.log(isEven(4));
console.log(isEven(7));

function calculate(a, b, callback) {
  return callback(a, b);
}

function multiply(x, y) {
  return x * y;
}
const isPositive = (num) => num > 0;
console.log(isPositive(5));
console.log(isPositive(2));
console.log(isPositive(7));

function processNumber(num, callback) {
  return callback(num);
}

function double(x) {
  return n * 2;
}
const isDivisibleByThree = (num) => num % 3 === 0;
console.log(isDivisibleByThree(9));
console.log(isDivisibleByThree(10));
console.log(isDivisibleByThree(12));

function checkNumber(num, callback) {
  return callback(num);
}

function isEven(x) {
  return x % 2 === 0;
}

const cube = (num) => num * num * num;
console.log(cube(2));
console.log(cube(7));
console.log(cube(10));

function calculate(a, b, callback) {
  return callback(a, b);
}
function multiply(x, y) {
  return x * y;
}

const result = calculate(x, y);
console.log(result);

const isGreaterThanZero = (num) => num > 0;
console.log(isGreaterThanZero(10));
console.log(isGreaterThanZero(2));

function calculate(a, b, callback) {
  return callback(a, b);
}

function sum(x, y) {
  return x + y;
}

const result2 = calculate;
x, y, callback, sum;
console.log(result2);
