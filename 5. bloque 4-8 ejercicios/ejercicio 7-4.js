/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

7. tabla de multiplicar de elementos

bosquejo
entrada:
    numeros(leer)=lista[entero]; i = 0; multi = 1; suma = 0
proceso:
    numeros = [3,5]

    PARA i HASTA longitud(numeros) HACER

        ESCRiBIR "tabla del (numeros[i]):"
        PARA multi HASTA 10 HACER

            suma = suma + numeros[i]
            ESCRIBIR "1*(numeros[i])=(suma)"
            multi = multi + 1
            
        FIN PARA
        i = i + 1

    FIN PARA
salida:
    presenta cada multiplicacion del 1 al 10
*/

function ejercicio7(numeros){
    suma = suma + numeros
    console.log (multi+" * "+numeros+" = "+suma)
}

function veses7(numeros){
    console.log("Calculando la multiplicacion de cada numero del 1 al 10:")
    for (i=0; i < numeros.length;i++){
        console.log("tabla del "+numeros[i]+":")
        suma = 0
        for (multi=1; multi <= 10; multi++){
            ejercicio7(numeros[i])
        }
    }
}
veses7([3,5])