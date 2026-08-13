const select = document.querySelector('#character-list');
const img = document.querySelector('.character-image');

async function getGOTCharacters() {
  try {
    const response = await fetch('https://thronesapi.com/api/v2/Characters');
    const characters = await response.json();

    characters.forEach(character => {
      const option = document.createElement('option');
      option.value = character.imageUrl;
      option.textContent = character.fullName;
      select.appendChild(option);
    });

    // Muestra por defecto la imagen del primer personaje
    if (characters.length > 0) {
      img.src = characters[0].imageUrl;
    }
  } catch (error) {
    console.error('Error al obtener los datos:', error);
  }
}

select.addEventListener('change', (e) => {
  img.src = e.target.value;
});

getGOTCharacters();