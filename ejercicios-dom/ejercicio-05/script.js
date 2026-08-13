const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist"
];

// Creamos un contenedor principal para darle apariencia
const mainContainer = document.createElement('div');
mainContainer.style.fontFamily = 'Arial, sans-serif';
mainContainer.style.maxWidth = '600px';
mainContainer.style.margin = '2rem auto';
mainContainer.style.padding = '1rem';
mainContainer.style.backgroundColor = '#222';
mainContainer.style.color = '#fff';
mainContainer.style.borderRadius = '8px';

// Añadimos un título
const mainTitle = document.createElement('h1');
mainTitle.textContent = 'Lista de Álbumes Metaleros';
mainTitle.style.textAlign = 'center';
mainTitle.style.color = '#ff4500';
mainContainer.appendChild(mainTitle);

// Creamos la lista y añadimos los álbumes
const ulAlbums = document.createElement('ul');
ulAlbums.style.listStyleType = 'none';
ulAlbums.style.padding = '0';

albums.forEach(album => {
  const li = document.createElement('li');
  li.textContent = album;
  li.style.padding = '10px';
  li.style.margin = '5px 0';
  li.style.backgroundColor = '#444';
  li.style.borderLeft = '5px solid #ff4500';
  ulAlbums.appendChild(li);
});

mainContainer.appendChild(ulAlbums);
document.body.appendChild(mainContainer);