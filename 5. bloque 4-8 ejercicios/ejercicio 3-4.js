/*
bloque 4 - Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.

3. mayores de edad en un arreglo

bosquejo
entrada:
    edades(leer)=lista[entero]; arreglo=0; suma(calcular) = 0 ;i=0 
proceso:
    edades = [15,22,18,30,12]

    PARA i HASTA longitud(edades) HACER
        SI (edades[i] >= 18) ENTONCES
            ESCRIBIR "(edades[i]) es mayor de edad"
            suma = suma + 1
        SINO
            ESCRIBIR "(edades[i] es menor de edad"
        FIN SI
        i = i + 1
    FIN PARA
salida:
    ESCRIBIR "mayores de edad (suma)"
*/
function ejercicio3(edades){
    if (edades >= 18){
        console.log(edades+" es mayor de edad")
        suma = suma + 1
    }else{
        console.log(edades+" no es mayor de edad")
    }
}

function veses3(edades){
    console.log("Verificando si es mayor de edad o no:")
    suma = 0
    for (i=0; i < edades.length; i++){
        ejercicio3(edades[i])
    }
    console.log("mayores de edad = "+suma)
}

veses3([15,22,18,30,12])