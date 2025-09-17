/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

4. Concatenar palabras de un arreglo

bosquejo
entrada:
    palabras(leer)=lista[cadena]; resultado=0; unir = 0
proceso:
    palabras = ["Me","gusta", "programar","javascript"]

    ESCRIBIR "Unir las palabras para crear la oracion deseada..."
    unir = palabras (elementos de palabras con espacios)
    retornar unir

    resultado = unir
salida:
    ESCRIBIR "parrafo creado por los arreglos:"
    ESCRIBIR "(resultado)"
*/

function ejercicio5(palabras){
    const unir = palabras.join(" ")
    return unir
}

function veses5(palabras){
    console.log("Unir las palabras para crear la oracion deseada...")

    resultado = ejercicio5(palabras)

    console.log("parrafo creado por los arreglos:")
    console.log (resultado)
}


veses5(["Me","gusta", "programar","javascript"])