/*
Bloque 2 – Cadenas con Arreglos (varios datos) → Se procesan 
varios textos/palabras almacenados en un arreglo.

6. reemplazo de caracteres en varios textos

bosquejo
entrada:
    textos(leer)= lista[cadena]; palabra(leer)="";palabra2(leer)=""; i=0; remplazo(leer)=""; c=0
proceso:
    textos =  ["Programador", "Motor"]
    leer remplazo

    PARA i HASTA longitud(textos) HACER
        palabra = textos[i]
        palabra2 = palabra [separado por ("")]
        PARA c HASTA longitud(palabra2) HACER
            SI (palabra2[c] = remplazo) ENTONCES
                palabra2[c] = "#"
            FIN SI
        FIN PARA
        ESCRIBIR "(palabra2)"
    FIN PARA
 */
function ejercicio6(textos, remplazo){
    palabra = textos
    palabra2 = palabra.split("")
    arreglo = ""
    for(c=0; c < palabra2.length; c++){
        if(palabra2[c] === remplazo){
            palabra2[c] = "#"
        }
        arreglo = arreglo + palabra2[c] + " "
    }
    console.log(palabra+ " --> "+arreglo)
}

function veces6(textos, remplazo){
    console.log("verificando si se encuentra la letra y remplazarla con #:")
    for(i=0; i < textos.length; i++){
        ejercicio6(textos[i], remplazo)
    }
}
veces6(["Programador", "Motor"], "o")