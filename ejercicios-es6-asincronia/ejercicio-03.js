// 3.1 Obtener Array de Nombres
const users = [
  { id: 1, name: 'Abel' },
  { id: 2, name: 'Julia' },
  { id: 3, name: 'Pedro' },
  { id: 4, name: 'Amanda' }
];

const userNames = users.map(user => user.name);
console.log('3.1 Nombres:', userNames);

// 3.2 Modificar Nombre Condicionalmente (si empieza por 'A' pasa a 'Anacleto')
const updatedUsers = users.map(user => {
  if (user.name.startsWith('A')) {
    return 'Anacleto';
  }
  return user.name;
});
console.log('3.2 Nombres modificados:', updatedUsers);

// 3.3 Añadir Etiqueta a Ciudades Visitadas
const cities = [
  { isVisited: true, name: 'Tokyo' },
  { isVisited: false, name: 'Madagascar' },
  { isVisited: true, name: 'Amsterdam' },
  { isVisited: false, name: 'Seul' }
];

const visitedCities = cities.map(city => {
  return city.isVisited ? `${city.name} (Visitado)` : city.name;
});
console.log('3.3 Ciudades:', visitedCities);