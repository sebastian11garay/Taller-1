// Escribe un programa que:
//     - Le pida al usuario un número y cree un arreglo de números empezando en el 1 hasta el número que el usuario ingrese (incluyéndolo)
//     - Elimine el segundo elemento.
//     - Recorra e imprima el arreglo.

//     Ejemplo:

//     ``` JavaScript
//         Ingresa un número> 5
//         1
//         3
//         4
//         5
//     ```

//     NOTA: los 3 pasos de este ejercicio se deben realizar con programación según lo visto en clase.

numero = Number(prompt( 'ingrese el numero hasta donde se estabelecera la interaccion'));
for(let i = 0; i <=  numero; i++){
    console.log(i);
    numeros.push(i);
}

console.log(numeros);

//delete numero i
numeros.splice();

// console.log(numeros);
for (let i = 1; i <= numeros; i++){
    console.log(numeros [i]);
}
//for of
for(let valor of 'juan,maria,luis'){
    console.log(valor);
}