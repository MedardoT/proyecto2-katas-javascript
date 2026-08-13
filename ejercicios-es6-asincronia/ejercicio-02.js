// 2.1 Copia de Array
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopy = [...pointsList];
console.log('2.1 Copia de array:', pointsListCopy);

// 2.2 Copia de Objeto
const toy = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' };
const toyCopy = { ...toy };
console.log('2.2 Copia de objeto:', toyCopy);

// 2.3 Unir dos Arrays
const pointsList1 = [32, 54, 21, 64, 75, 43];
const pointsList2 = [54, 87, 99, 65, 32];
const combinedPoints = [...pointsList1, ...pointsList2];
console.log('2.3 Arrays unidos:', combinedPoints);

// 2.4 Fusionar Objetos
const toyUpdate = { lights: 'rgb', power: ['Volar like a dragon', 'Moon Walk'] };
const mergedToy = { ...toy, ...toyUpdate };
console.log('2.4 Objetos fusionados:', mergedToy);

// 2.5 Eliminar Elemento por Índice (índice 2) sin Mutar el Original
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
// Cortamos los elementos antes del índice 2 y los elementos después del índice 2
const updatedColors = [...colors.slice(0, 2), ...colors.slice(3)];
console.log('2.5 Eliminar "amarillo" sin mutar:', updatedColors);