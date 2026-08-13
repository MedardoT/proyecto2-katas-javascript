// 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
const showmeBtn = document.querySelector('.showme');
console.log(showmeBtn);

// 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
const pilladoH1 = document.querySelector('#pillado');
console.log(pilladoH1);

// 1.3 Usa querySelector para mostrar por consola todos los p
const allPs = document.querySelectorAll('p');
console.log(allPs);

// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase .pokemon
const pokemons = document.querySelectorAll('.pokemon');
console.log(pokemons);

// 1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe"
const testMeElements = document.querySelectorAll('[data-function="testMe"]');
console.log(testMeElements);

// 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe"
// Recordamos que los arrays/NodeLists empiezan en el índice 0, por lo que el 3er personaje es el índice 2.
console.log(testMeElements[2]);