// 1.1 Desestructuración de Objeto
const game = { title: 'The Last of Us 2', gender: ['action', 'zombie', 'survival'], year: 2020 };
const { title, gender, year } = game;

console.log(title);
console.log(gender);
console.log(year);

// 1.2 Desestructuración de Array
const fruits = ['Banana', 'Strawberry', 'Orange'];
const [fruit1, fruit2, fruit3] = fruits;

console.log(fruit1, fruit2, fruit3);

// 1.3 Desestructuración en Retorno de Función
const animalFunction = () => {
  return { name: 'Bengal Tiger', race: 'Tiger' };
};
const { name, race } = animalFunction();

console.log(name, race);

// 1.4 Desestructuración Anidada / Combinada
const car = { name: 'Mazda 6', itv: [2015, 2011, 2020] };

// Desestructuración del objeto
const { name: carName, itv } = car;
// Desestructuración del array itv
const [year1, year2, year3] = itv;

console.log(carName, itv);
console.log(year1, year2, year3);
