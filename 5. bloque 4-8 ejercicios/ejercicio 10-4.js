/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

10. suma de dos arreglos
bosquejo
entrada:
    A(leer)=lista[entero]; B(leer)= lista[entero]; i=0; arreglo=[]
proseso:
    A = [2,4,6]
    B = [1,3,5]

    SI (longitud(A) = longitud(B)) ENTONCES
        PARA i HASTA longitud(A) HACER
            arreglo "agregar al ultimo" (A[i]+B[i])
            i = i + 1
        FIN PARA
    SINO
        alerta "Ingrese bien los datos, misma longutud de numeros"
    FIN SI
salida:
    ESCRIBIR "nuevo arreglo con el resultado de las sumas:"
    ESCRIBIR "(arreglo)"
*/
function ejercicio10(a,b){
    arreglo.push(a+b)
    console.log(a+" + "+b+" = "+arreglo[i])
}

function veses10(a,b){
    console.log("Calculando la suma de cada uno de los numeros de los 2 arreglos")
    arreglo=[]
    if (a.length === b.length){
        for(i=0; i<a.length;i++){
            ejercicio10(a[i], b[i])
        }
    }else{
        alert("Ingrese bien los datos, misma longutud de numeros")
    }
    console.log("nuevo arreglo con el resultado de las sumas:")
    console.log(arreglo)
}
veses10([2,4,6],[1,3,5])