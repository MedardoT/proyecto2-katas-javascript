// 4.1 Filtrar valores mayores que 18
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adults = ages.filter(age => age > 18);
console.log('4.1 Mayores de 18:', adults);

// 4.2 Filtrar valores pares
const evenAges = ages.filter(age => age % 2 === 0);
console.log('4.2 Números pares:', evenAges);

// Array de streamers para los puntos 4.3, 4.4 y 4.5
const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' }
];

// 4.3 Streamers cuyo juego principal sea 'League of Legends'
const lolStreamers = streamers.filter(s => s.gameMorePlayed === 'League of Legends');
console.log('4.3 Streamers de LoL:', lolStreamers);

// 4.4 Streamers que incluyan la letra 'u' en su nombre
const streamersWithU = streamers.filter(s => s.name.toLowerCase().includes('u'));
console.log('4.4 Streamers con "u":', streamersWithU);

// 4.5 Streamers cuyo juego incluya 'Legends' y MAYÚSCULAS en el juego si su edad > 35
const filteredStreamers = streamers
  .filter(s => s.gameMorePlayed.includes('Legends'))
  .map(s => {
    if (s.age > 35) {
      return { ...s, gameMorePlayed: s.gameMorePlayed.toUpperCase() };
    }
    return s;
  });
console.log('4.5 Streamers filtrados y modificados:', filteredStreamers);