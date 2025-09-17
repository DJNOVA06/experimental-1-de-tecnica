/*
Bloque 1 – Cadenas (1 dato) → Se procesan textos y palabras 
individualmente.

10. dividir oraciones en palabras

bosquejo
entrada:
    oracion(leer)=""; i=0; palabras=0
proceso:
    LEER palabras = oracion [separado por (" ")]
    
    PARA i HASTA longitud(palabras) HACER
        ESCRIBIR "(palabra[i])"
    FIN PARA
salida:
    presentara palabra por palabra que se encuentra en el texto
*/
function ejercicio10(palabra){
    console.log("   -"+palabra)
}

function veses10(oracion){
    console.log("Dividiendo el texto por palabras:")
    console.log("  oracion ingresada:")
    console.log("   "+ oracion)
    console.log("  dividido por palabras:")
    palabra = oracion.split(" ")
    for (i=0; i < palabra.length; i++){
        ejercicio10(palabra[i])
    }
}

veses10("Me gusta aprender programación")