// 1.1 Basandote en el array, crea una lista ul > li dinámicamente.
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ulCountries = document.createElement('ul');
countries.forEach(country => {
  const li = document.createElement('li');
  li.textContent = country;
  ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);

// 1.2 Elimina el elemento que tenga la clase .fn-remove-me.
const removeMeItem = document.querySelector('.fn-remove-me');
if (removeMeItem) removeMeItem.remove();

// 1.3 Crea dinamicamente una lista ul > li de elementos en el div con atributo data-function="printHere"
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const printHereDiv = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement('ul');
cars.forEach(car => {
  const li = document.createElement('li');
  li.textContent = car;
  ulCars.appendChild(li);
});
printHereDiv.appendChild(ulCars);

// 1.4 Crea dinamicamente una serie de divs que contenga un h4 y una img
const countriesData = [
  {title: 'Random title 1', imgUrl: 'https://picsum.photos/300/200?random=1'},
  {title: 'Random title 2', imgUrl: 'https://picsum.photos/300/200?random=2'},
  {title: 'Random title 3', imgUrl: 'https://picsum.photos/300/200?random=3'},
  {title: 'Random title 4', imgUrl: 'https://picsum.photos/300/200?random=4'},
  {title: 'Random title 5', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

countriesData.forEach(country => {
  const div = document.createElement('div');
  div.className = 'country-item';
  
  const h4 = document.createElement('h4');
  h4.textContent = country.title;
  
  const img = document.createElement('img');
  img.src = country.imgUrl;

  // 1.6 Crea un botón para cada uno de los divs que elimine ese mismo elemento
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Eliminar este elemento';
  deleteBtn.addEventListener('click', () => {
    div.remove();
  });

  div.appendChild(h4);
  div.appendChild(img);
  div.appendChild(deleteBtn);
  document.body.appendChild(div);
});

// 1.5 Crea un botón que elimine el último elemento de la serie de divs (1.4)
const deleteLastBtn = document.createElement('button');
deleteLastBtn.textContent = 'Eliminar ÚLTIMO elemento';
document.body.appendChild(deleteLastBtn);

deleteLastBtn.addEventListener('click', () => {
  const allCountryDivs = document.querySelectorAll('.country-item');
  if (allCountryDivs.length > 0) {
    allCountryDivs[allCountryDivs.length - 1].remove();
  }
});