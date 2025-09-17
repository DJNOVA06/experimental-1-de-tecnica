/*
 Definir texto, letra, caracter, textoReemplazo Como Caracter
    Definir i Como Entero

    Escribir "Escriba una Palabra"
    Leer texto
    Escribir "Escriba la letra a cambiar"
    Leer letra
    Escribir "Diga el caracter por la que quiere cambiar"
    Leer caracter
    
    textoReemplazo <- ""

    Para i <- 1 Hasta Longitud(texto) Con Paso 1 Hacer
        Si Subcadena(texto, i, i) = letra Entonces
            textoReemplazo <- textoReemplazo + caracter
        SiNo
            textoReemplazo <- textoReemplazo + Subcadena(texto, i, i)
        FinSi
    FinPara

    Escribir textoRee
*/

function ejercicio6(){
    let texto = prompt("Escriba una Palabra")
    let letra = prompt("Escriba la letra a cambiar")
    let caracter = prompt("Diga el caracter por la que quiera cambiar")
    let textoReemplazo = texto.replaceAll(letra, caracter)
    console.log(texto+" --> "+textoReemplazo)
}
ejercicio6()







