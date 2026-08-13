function rollDice(caras) {
  return Math.floor(Math.random() * caras) + 1;
}

console.log("Tirada dado de 6 caras:", rollDice(6));
console.log("Tirada dado de 20 caras:", rollDice(20));