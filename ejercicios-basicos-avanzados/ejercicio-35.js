const mutants = [
  { name: "Wolverine", power: "regeneration" },
  { name: "Magneto", power: "magnetism" },
  { name: "Professor X", power: "telepathy" },
  { name: "Jean Grey", power: "telekinesis" },
  { name: "Rogue", power: "power absorption" },
  { name: "Storm", power: "weather manipulation" },
  { name: "Mystique", power: "shape-shifting" },
  { name: "Beast", power: "superhuman strength" },
  { name: "Colossus", power: "steel skin" },
  { name: "Nightcrawler", power: "teleportation" }
];

function findMutantByPower(mutantsList, powerToFind) {
  const foundMutants = [];
  for (const mutant of mutantsList) {
    if (mutant.power === powerToFind) {
      foundMutants.push(mutant.name);
    }
  }
  return foundMutants.length > 0
    ? "Se encontraron: " + foundMutants.join(", ")
    : "No se encontró ningún mutante con ese poder.";
}

console.log(findMutantByPower(mutants, "telepathy"));