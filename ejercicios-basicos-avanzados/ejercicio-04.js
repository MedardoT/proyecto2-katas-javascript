const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];
// 4.1 Imprimir posición de Tendo
console.log(aldeanos[3]);

// 4.2 Añadir Cervasio al final
aldeanos.push("Cervasio");

// 4.3 Cambiar primer elemento por Bambina
aldeanos[0] = "Bambina";

// 4.4 Dar la vuelta al array
aldeanos.reverse();

// 4.5 Cambiar Narciso por Canela
const indiceNarciso = aldeanos.indexOf("Narciso");
if (indiceNarciso !== -1) {
  aldeanos.splice(indiceNarciso, 1, "Canela");
}

// 4.6 Imprimir el último elemento usando length
console.log(aldeanos[aldeanos.length - 1]);