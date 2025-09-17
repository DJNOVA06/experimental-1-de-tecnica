/*
  Definir texto, textoInvertido Como Caracter
    Definir i Como Entero

    Escribir "Escriba una palabra"
    Leer texto

    textoInvertido <- ""

    Para i <- Longitud(texto) Hasta 1 Con Paso -1 Hacer
        textoInvertido <- textoInvertido + Subcadena(texto, i, i)
    FinPara

    Si texto = textoInvertido Entonces
        Escribir "Su palabra es un palindromo"
    SiNo
        Escribir "Su palabra no es un palindromo"
    FinSi
*/
function ejercicio7(){
    let texto = prompt("Escriba una palabra")
    let textoInvertido = texto.split("").reverse().join("")
    if (texto == textoInvertido) {
        console.log(texto+" es un palíndromo")
    } else {
        console.log(texto+" no es un palíndromo")
    }
}
ejercicio7()


