/*
Bloque 2 – Cadenas con Arreglos (varios datos) → Se procesan 
varios textos/palabras almacenados en un arreglo.

2. contar apariciones de una letra en varias fraces

bosquejo
entrada:
    texto(leer)=lista[caracter]; oracion(leer)=""; i=0; c=0; suma(calcular)=0; letra(leer)=""
proceso:
    texto=["me encanta el cafe","estudio programacion"]
    oracion1 = texto[i]
    oracion2 = oracion1 [separado por ("")]
    PARA i HASTA longitud(oracion1) HACER
        suma = 0
        PARA c HASTA longitud(oracion2) HACER
            SI (oracion2[c] = letra ) ENTONCES
                suma = suma + 1
            FIN SI
        FIN PARA
        SI (suma = 1) ENTONCES
            ESCRIBIR "en la frase (i+1) , la "(letra)" aparece (suma) ves"
        SINO SI (suma > 1)
            ESCRIBIR "en la frase (i+1) , la "(letra)" aparece (suma) veces"
        SINO
            ESCRIBIR "en la frase (i+1) , la "(letra)" no aparece "
        FIN SI
    FIN PARA
salida:
    presentara la frase, la letra que queremos encuentrar y las veses que se encontro
*/

function ejercicio2(texto, letra){
    suma = 0
    oracion1 = texto
    oracion2 = oracion1.split("") 
    for(c=0; c < oracion2.length; c++){
        if(oracion2[c] === letra){
            suma = suma + 1
        }
    }
    console.log("frase = "+oracion1)
    if (suma === 1){
        console.log (" --En la frase, la "+letra+" aparece "+suma+" ves")
    }else if (suma > 1){
        console.log (" --En la frase, la "+letra+" aparece "+suma+" veces")
    }else{
        console.log (" --En la frase, la "+letra+" no aparece")
    }
    console.log("----------------------------------------------------------------")
}

function veces2(texto, letra){
    console.log("verificando cuantas veses se repite la letra "+letra+" en cada texto")
    for(i=0; i < texto.length; i++){
        ejercicio2(texto[i],letra)
    }
}
veces2( ["me encanta el cafe", "estudio programación"], "e")