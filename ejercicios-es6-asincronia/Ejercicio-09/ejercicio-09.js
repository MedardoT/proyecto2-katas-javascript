async function getRandomPokemon() {
  // Genera un ID aleatorio del 1 al 151 (Primera generación)
  const randomId = Math.floor(Math.random() * 151) + 1;
  const img = document.querySelector('.random-image');

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const data = await response.json();

    // Se asigna la ilustración oficial o el sprite por defecto
    img.src = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
    img.alt = data.name;
  } catch (error) {
    console.error('Error al cargar el Pokémon:', error);
  }
}

getRandomPokemon();