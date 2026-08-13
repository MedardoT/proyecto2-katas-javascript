const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];

function findArrayIndex(array, text) {
  return array.indexOf(text);
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

console.log("Índice de Han Solo:", findArrayIndex(mainCharacters, "Han Solo"));
console.log("Tras eliminar Chewbacca:", removeItem(mainCharacters, "Chewbacca"));