/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

9. copiar pares a otro arreglo
bosquejo
entrada:
    numeros(leer)=lista[enteros]; arreglo=[]; i=0
proceso:
    numeros = [3,8,11,14,25]
    arreglo=[]

    PARA i HASTA longitud(numeros) HACER
        SI (numeros[i] % 2 === 0) ENTONCES
            arreglo[i] = numeros[i]
        FIN SI
        i = i + 1
    FIN PARA
salida:
    ESCRIBIR "nuevo arreglo con numeros pares: (arreglo)"
*/
function ejercicio9(numero){
    if(numero % 2 === 0){
        console.log(numero+" es numero par")
        arreglo.push(numero)
    }else{
        console.log(numero+" no es numero par")
    }
}

function veses9(numero){
    console.log("verificando que numero es par, y ponerlos en un nuevo arreglo")
    arreglo=[]
    for(i=0; i < numero.length; i++){
        ejercicio9(numero[i])
    }
    console.log("nuevo arreglo con numeros pares:")
    console.log(arreglo)
}

veses9([3,8,11,14,25])