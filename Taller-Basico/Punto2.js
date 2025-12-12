// Escribe un programa que pida al usuario su año de nacimiento y nombre e imprime su edad actual 
// en la consola con la frase `Hola X, grandioso! Tienes X años`. Asume que el año actual es 2020 y 
// el usuario ingresa 2000, el programa debe imprimir en la consola:
//  `Hola Juan, grandioso! Tienes 20 años`

const nombre = prompt('ingrese su nombre');
const anoNacimiento =   Number(prompt[nombre + 'ingrese su año de nacimiento']);
const anoActual = 2000;

const edad = anoActual - anoNacimiento;

console.log('Hola Juan,' + nombre + 'grandioso! Tienes' + edad + 'años');
