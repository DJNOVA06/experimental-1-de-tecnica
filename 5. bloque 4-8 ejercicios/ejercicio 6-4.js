/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

5. Cubo de elementos en arreglo

bosquejo
entrada:
    numeros(leer) = lista[entero];arreglo=[] ; i=0; resultado=0; cubo(calcular) = 0
proceso:
    numeros = [2,3,4]
    arreglo = []
    PARA i HASTA longitud(numeros) HACER
        cubo = numeros[i]**3
        arreglo[i]=cubo

        ESCRIBIR "(numeros[i])^3 = (cubo)"

        i = i + 1
    FIN PARA
salida:
    ESCRIBIR "nuevo arreglo elevado al cubo:"
    ESCRIBIR "(arreglo)"
*/

function ejercicio6(numeros){
    cubo = numeros**3
    arreglo[i]=cubo

    console.log(numeros+"^3 = "+cubo)
}

function veses6(numeros){
    console.log("calculando todos los numeros del arreglo al cubo (^3)")
    arreglo = []
    for(i=0; i<numeros.length;i++){
        ejercicio6(numeros[i])
    }
    console.log("nuevo arreglo elevado al cubo:")
    console.log(arreglo)
}
veses6([2,3,4])