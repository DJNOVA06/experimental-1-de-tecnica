/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

8. Factorial de elementos en arreglo
bosquejo
entrada:
    numeros(leer)=lista[entero]; multi=0; i=0; c = 1; arreglo = []; a=0; b=0
proceso:
    numeros = [4,6]
    arreglo = []

    PARA i HASTA longitud(numeros) HACER
        PARA c HASTA numeros[i] HACER

            multi = numeros [i]
            multi = multi * c
            ESCRIBIR "(numero[i]) * (c) = multi"
            
            c = c + 1
        FIN PARA

        arreglo[i]=multi
        i = i + 1
    FIN PARA
salida:
    ESCRIBIR "el nuevo arreglo con su factorial:"
    ESCRIBIR "(arreglo)"
*/

function ejercicio8(numeros){
    a = multi
    multi = multi * c
    b = multi

    console.log(a+" * "+c+" = "+b) 
}

function veses8(numeros){
    console.log("calculando la factorial de cada numero:")
    arreglo=[]
    for(i=0; i<numeros.length; i++){
        multi=numeros[i]
        console.log("factorial de "+numeros[i]+":")
        for(c=1; c < numeros[i]; c++){
            ejercicio8(numeros[i])
        }
        arreglo[i]=multi
    }
    console.log("el nuevo arreglo con sus factoriales:")
    console.log(arreglo)
}
veses8([4,6])