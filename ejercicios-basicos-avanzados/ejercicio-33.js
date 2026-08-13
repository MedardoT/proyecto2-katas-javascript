const capitals = {
  Spain: "Madrid",
  France: "Paris",
  Italy: "Rome",
  Germany: "Berlin",
  Portugal: "Lisbon",
  Poland: "Warsaw",
  Greece: "Athens",
  Austria: "Vienna",
  Hungary: "Budapest",
  Ireland: "Dublin"
};

function getCapital(country) {
  return capitals[country] ? capitals[country] : "El país no se encuentra en la lista.";
}

console.log(getCapital("Spain"));
console.log(getCapital("Colombia"));