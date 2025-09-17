/*
Bloque 2 – Cadenas con Arreglos (varios datos) → Se procesan 
varios textos/palabras almacenados en un arreglo.

4. comparar longitudes de pares de palabras en arreglo

bosquejo
entrada:
    palabras(leer)=lista[cadena]; ele(leer)=""; conjunto1(leer)="";conjunto2(leer)=""; i =0; c=0
proceso:
     palabras = [("García","Pérez"), ("Lopez","Ramirez")]

    PARA i HASTA longitud(palabra) HACER
        ele = palabras[i]
        conjunto1 = ele[0]
        conjunto2 = ele[1]
        
        SI (longitud(conjunto1) > longitud(conjunto2)) ENTONCES
            ESCRIBIR "(conjunto1) tiene mas letras que (conjunto2)"
        SINO
            ESCRIBIR "(conjunto2) tiene mas letras que (conjunto1)"
        FIN SI
    FIN PARA
salida:
    presentar pantalla la comparacion entre palabras
*/
function ejercicio4(palabras){
    ele = palabras
    conjunto1 = ele[0]
    conjunto2 = ele[1]

    console.log(conjunto1+" = "+conjunto1.length+" letras")
    console.log(conjunto2+" = "+conjunto2.length+" letras")

    if (conjunto1.length > conjunto2.length){
        console.log(conjunto1+" tiene mas letras que "+ conjunto2)
    }else{
        console.log(conjunto2+" tiene mas letras que "+ conjunto1)
    }
    console.log("------------------------------------------------------------")
}

function veces4(palabras){
    console.log("Comparando los conjunto de palabras sus longitudes y verificando cual tiene mas letras:")
    for (i=0; i < palabras.length; i++){
        ejercicio4(palabras[i])
    }
}
veces4( [["García","Pérez"], ["Lopez","Ramirez"]])