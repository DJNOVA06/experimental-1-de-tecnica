/*
Bloque 2 – Cadenas con Arreglos (varios datos) → Se procesan 
varios textos/palabras almacenados en un arreglo.

3. invertir varios textos

bosquejo
entrada:
    texto(leer)=lista[cadena]; letras1(leer)="";letras2(leer)=""; i=0; c= longitud(letras2); suma = ""
proceso:
    texto = ["quito","lima"]
    letras1 = texto [i]
    letras2 = letras1 [separado por ("")]
    suma = ""
    PARA i HASTA longitud(texto) HACER
        PARA c HASTA 0 HACER
            suma = suma + letras2[i]
        FIN PARA
        ESCRIBIR "(letra1) --> (suma)"
    FIN PARA
salida:
    presentara cada palabra con su inversa
*/

function ejercicio3(texto){
    letras1 = texto
    letras2 = letras1.split("")
    suma = ""
    for (c=letras2.length-1; c >=0; c--){
        suma = suma + letras2[c]
    }
    console.log(letras1+" --> "+suma)
}
function veces3(texto){
    console.log("Invertir cada palabra del arreglo:")
    for(i=0; i < texto.length; i++){
        ejercicio3(texto[i])
    }
}
veces3(["Quito", "Lima"])