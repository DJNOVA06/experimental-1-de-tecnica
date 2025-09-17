/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

4. Buscar valor en un arreglo

bosquejo
entrada:
    numeros(leer)=lista[enteros]; valor(leer)=0; i=0; suma = 0
proceso:
    numeros = [4,8,15,23]
    leer valor

    PARA i HASTA longitud(numeros) HACER

        SI (numeros[i] = valor) ENTONCES
            ESCRIBIR "el valor (valor) si existe en el arreglo"
            suma = suma + 1
        FIN SI
        i = i + 1

    FIN PARA

    SI (suma = 0) ENTONCES
            ESCRIBIR "el valor (valor) no existe en el arreglo"
    FIN SI
salida:
    presentara si existe o no existe el valor ingresado
*/
function ejercicio4(numeros, valor){
    if (numeros === valor){
        console.log("El valor "+valor+" si existe en el arreglo")
        suma = suma + 1
    }
}

function veses4(numeros,valor){
    console.log("verificando si el valor ingresado se encuentra en el arreglo")
    suma = 0
    for (i=0; i < numeros.length; i++){
        ejercicio4(numeros[i], valor)
    }
    if (suma === 0){
        console.log ("el valor "+valor+" no se encuentra en el arreglo")
    }
}

veses4([4,8,15,23],4)