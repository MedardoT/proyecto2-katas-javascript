const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' }
];

// Seleccionamos el input por su atributo data-function
const input = document.querySelector('input[data-function="toFilterStreamers"]');

// Escuchamos cada cambio de texto en tiempo real
input.addEventListener('input', (event) => {
  const searchTerm = event.target.value.toLowerCase();
  
  const matchingStreamers = streamers.filter(streamer =>
    streamer.name.toLowerCase().includes(searchTerm)
  );
  
  console.log('Resultados de búsqueda:', matchingStreamers);
});