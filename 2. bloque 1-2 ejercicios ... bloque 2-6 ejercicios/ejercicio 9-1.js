/*
Bloque 1 – Cadenas (1 dato) → Se procesan textos y palabras 
individualmente.

9. contar apariciones de un acarcter elegido

bosquejo
entrada:
    oracion(leer)=""; caracter(leer)=""; i=0; letra=0; suma(calcular)=0
proceso:
    LEER letra = oracion [separado por ("")]
    LEER caracter
    suma = 0

    PARA i HASTA longitud(letra) HACER
        SI (letra[i] === caracter) ENTONCES
            suma = suma + 1
        FIN SI
        i = i + 1
    FIN PARA
salida:
    si se encuentra un caracter:
        ESCRIBIR "la letra (caracter) aparece (suma) vez"
    si se encuentra mas de un caracter:
        ESCRIBIR "la letra (caracter) aparece (suma) veces"
    si es 0:
        ESCRIBIR "la letra (caracter) no aparece en el texto"

*/
function ejercicio9(oracion, caracter){
    letra = oracion.split("")
    suma=0
    for (i=0; i < letra.length; i++){
        if (letra[i] === caracter){
            suma=suma+1
        }
    }
    if (suma === 1){
        console.log("  la letra "+caracter+" aparece "+suma+" vez")
    }else if (suma > 1){
        console.log("  la letra "+caracter+" aparece "+suma+" veces")
    }else{
        console.log("  la letra "+caracter+" no aparece en el texto")
    }
}

function veses9(oracion, caracter){
    console.log("verificando si en el texto se encuentra el caracter elegido:")
    ejercicio9(oracion, caracter)
}

veses9("examen de programacion", "o")