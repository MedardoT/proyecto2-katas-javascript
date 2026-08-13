const numbers = [12, 21, 38, 5, 45, 37, 6];

function sumNumbers(numberList) {
  return numberList.reduce((acc, curr) => acc + curr, 0);
}

function average(numberList) {
  return sumNumbers(numberList) / numberList.length;
}

console.log(average(numbers));