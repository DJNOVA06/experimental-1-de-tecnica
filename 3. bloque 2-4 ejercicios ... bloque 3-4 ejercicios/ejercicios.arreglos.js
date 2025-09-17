// BLOQUE 2 - Primeros 4 ejercicios
console.log("Ejercicios del bloque 2")
//EJERCICIO 1
//PALINDROMO EN UN ARREGLO//
// 1. Definimos el arreglo de palabras.
const palabrasParaVerificar = ["radar", "oso", "casa"];

// 2. Recorremos cada palabra del arreglo.
for (let i = 0; i < palabrasParaVerificar.length; i++) {
    const palabra = palabrasParaVerificar[i];
    let palabraInvertida = "";

    // 3. Creamos la palabra invertida letra por letra, yendo del final al principio.
    for (let j = palabra.length - 1; j >= 0; j--) {
        palabraInvertida = palabraInvertida + palabra[j];
    }
    
    // 4. Comparamos la palabra original con su versión invertida.
    if (palabra === palabraInvertida) {
        console.log(`${palabra} -> es palíndromo`);
    } else {
        console.log(`${palabra} -> no es palíndromo`);
    }
}
console.log("--------------------------------------------------------------")

//EJERCICIO 2
//FRASE CON MAS CARACTERES EN VARIOS PARES//
// 1. Definimos el arreglo de pares de frases.
const paresDeFrases = [["Me gusta el fútbol", "Prefiero el baloncesto"], ["Hola", "Adiós"]];

// 2. Recorremos cada par de frases.
for (let i = 0; i < paresDeFrases.length; i++) {
    const frase1 = paresDeFrases[i][0];
    const frase2 = paresDeFrases[i][1];
    
    let fraseMasLarga;
    
    // 3. Comparamos la longitud de ambas frases para saber cuál es mayor.
    if (frase1.length > frase2.length) {
        fraseMasLarga = frase1;
    } else {
        fraseMasLarga = frase2;
    }
    
    // 4. Mostramos el resultado.
    console.log(`${fraseMasLarga} -> más caracteres`);
}

console.log("--------------------------------------------------------------")

//EJERCICIO 3
//CONTAR APARICIONES DE UN CARACTER EN VARIOS TEXTOS//
// 1. Definimos el arreglo que contiene pares de [texto, caracter].
const datos = [["Examen de programación", "m"], ["Hola mundo", "o"]];
const ordenTextos = ["primero", "segundo"];

// 2. Recorremos cada par de datos.
for (let i = 0; i < datos.length; i++) {
    const texto = datos[i][0];
    const caracter = datos[i][1];
    let contador = 0;
    
    // 3. Recorremos el texto letra por letra para contar las apariciones.
    for (let j = 0; j < texto.length; j++) {
        // Usamos toLowerCase() para que no distinga entre mayúsculas y minúsculas.
        if (texto[j].toLowerCase() === caracter) {
            contador = contador + 1;
        }
    }
    
    // 4. Mostramos el resultado con el formato pedido.
    console.log(`En el ${ordenTextos[i]}, ${caracter} aparece ${contador} veces.`);
}

console.log("--------------------------------------------------------------")

//EJERCICIO 4
//DIVIDIR VARIAS ORACIONES EN PALABRAS//
// 1. Definimos el arreglo de oraciones.
const oraciones = ["Me gusta aprender programación", "Hola mundo"];

// 2. Recorremos cada oración.
for (let i = 0; i < oraciones.length; i++) {
    const oracionActual = oraciones[i];
    
    // 3. El método .split(' ') es fundamental para separar una cadena en un arreglo de palabras.
    const palabras = oracionActual.split(' '); 
    
    // 4. El método .join(', ') une las palabras del arreglo con una coma y un espacio.
    const resultado = palabras.join(', '); 
    
    // 5. Mostramos la salida. El (i + 1) es para que empiece a contar desde "Oración 1".
    console.log(`Oración ${i + 1}: ${resultado}`);
}

console.log("===============================================================")
console.log("Ejercicios del bloque 3")

//BLOQUE 4 - SEGUNDOS 4 EJERCICIOS


//EJERCICIO 1
//PROMEDIO DE UN ARREGLO//
// 1. Definimos el arreglo de números.
const numeros = [5, 7, 9, 3, 6];
let suma = 0;

// 2. Usamos un bucle 'for' para recorrer el arreglo y sumar cada elemento.
for (let i = 0; i < numeros.length; i++) {
    suma = suma + numeros[i];
}

// 3. Calculamos el promedio dividiendo la suma por la cantidad de elementos.
const promedio = suma / numeros.length;

// 4. Mostramos el resultado.
console.log(`El promedio es ${promedio}`);

console.log("--------------------------------------------------------------")

//EJERCICIO 2
//CONTAR IMPARES EN UN ARREGLO//
// 1. Definimos el arreglo de números.
const listaDeNumeros = [2, 5, 7, 8, 10]; 
let contadorDeImpares = 0;

// 2. Recorremos cada número del arreglo.
for (let i = 0; i < listaDeNumeros.length; i++) {
    const numeroActual = listaDeNumeros[i];
    
    // 3. Si el residuo de la división entre 2 no es 0, es impar.
    if (numeroActual % 2 !== 0) {
        contadorDeImpares = contadorDeImpares + 1;
    }
}

// 4. Mostramos el total de números impares encontrados.
console.log(`Cantidad de impares: ${contadorDeImpares}`); 

console.log("--------------------------------------------------------------")

//EJERCICIO 3
//MAYORES DE EDAD EN UN ARREGLO//
// 1. Definimos el arreglo con las edades.
const edades = [15, 22, 18, 30, 12]; 
let contadorMayoresDeEdad = 0;

// 2. Recorremos el arreglo de edades.
for (let i = 0; i < edades.length; i++) {
    const edadActual = edades[i];
    
    // 3. Si la edad es 18 o más, incrementamos el contador.
    if (edadActual >= 18) {
        contadorMayoresDeEdad = contadorMayoresDeEdad + 1;
    }
}

// 4. Mostramos el resultado.
console.log(`Mayores de edad: ${contadorMayoresDeEdad}`); 

console.log("--------------------------------------------------------------")

//EJERCICIO 4
//BUSCAR VALOR EN UN ARREGLO//
// 1. Definimos el arreglo, el valor a buscar y una "bandera".
const arreglo = [4, 8, 15, 23]; 
const valorBuscado = 15; 
let fueEncontrado = false;

// 2. Recorremos el arreglo para buscar el valor.
for (let i = 0; i < arreglo.length; i++) {
    // 3. Si encontramos el valor, cambiamos la bandera a 'true' y detenemos el bucle.
    if (arreglo[i] === valorBuscado) {
        fueEncontrado = true;
        break; 
    }
}

// 4. Al final, revisamos el estado de la bandera para dar la respuesta.
if (fueEncontrado === true) {
    console.log(`El valor ${valorBuscado} sí existe en el arreglo.`); 
} else {
    console.log(`El valor ${valorBuscado} no existe en el arreglo.`);
}