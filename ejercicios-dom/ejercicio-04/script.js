// 1.1 Añade un botón con el id btnToClick y un evento click que ejecute un console log
const btnToClick = document.createElement('button');
btnToClick.id = 'btnToClick';
btnToClick.textContent = 'Haz Click Aquí';
document.body.appendChild(btnToClick);

btnToClick.addEventListener('click', (event) => {
  console.log('Información del evento click:', event);
});

// 1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
const focusInput = document.querySelector('.focus');
focusInput.addEventListener('focus', (event) => {
  console.log('Valor del input en focus:', event.target.value);
});

// 1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
const valueInput = document.querySelector('.value');
valueInput.addEventListener('input', (event) => {
  console.log('Valor actual:', event.target.value);
});