/*
 Definir textoOriginal, textoInvertido Como Caracter
    Definir i Como Entero

    Escribir "Escriba un texto"
    Leer textoOriginal
    
    textoInvertido <- ""

    Para i <- Longitud(textoOriginal) Hasta 1 Con Paso -1 Hacer
        textoInvertido <- textoInvertido + Subcadena(textoOriginal, i, i)
    FinPara

    Escribir textoInvertido
*/
function ejercicio3(){
    let Texto = prompt("Escriba un texto")
    let textoInvertido = Texto.split("").reverse().join("")
    console.log(Texto+" --> "+textoInvertido)
}
ejercicio3()



