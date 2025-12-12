// Escribe un programa que le pida al usuario ingresar una frase. El programa debe imprimir la frase en la consola 10 veces.
//     NOTA: utiliza un ciclo para imprimir la frase las 10 veces.


const frase = prompt('ingresa una frase');

const repeticiones = 10;

// for(let i = 1; i <=10; i++){
//     console.log(frase);
// }

let i = 1;
while (i <=10) {
    console.log(frase);
    i++
}
    
