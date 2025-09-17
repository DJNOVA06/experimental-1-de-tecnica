/*
Definir texto1, texto2 Como Caracter
    Definir longitud1, longitud2 Como Entero

    Escribir "Escriba un texto"
    Leer texto1
    Escribir "Escriba otro texto"
    Leer texto2

    longitud1 <- Longitud(texto1)
    longitud2 <- Longitud(texto2)

    Si longitud1 > longitud2 Entonces
        Escribir "El primer texto '", texto1, "' tiene mas letras."
    SiNo
        Si longitud2 > longitud1 Entonces
            Escribir "El segundo texto '", texto2, "' tiene mas letras."
        SiNo
            Escribir "Ambos tienen la misma cantidad de letras."
        FinSi
    FinSi
*/
function ejercicio4(){
    let texto1 = prompt("Escriba un texto")
    let texto2 = prompt("Escriba otro texto")

    let longitud1 = texto1.length
    let longitud2 = texto2.length

    console.log(texto1+" --> "+ longitud1+" letras")
    console.log(texto2+" --> "+ longitud2+" letras")
    if (longitud1 > longitud2) {
        console.log("El primer texto " + texto1 + " tiene más letras")
    } else if (longitud2 > longitud1) {
        console.log("El segundo texto " + texto2 + " tiene más letras")
    } else {
        console.log("Ambos tienen la misma cantidad de letras")
    }
}
ejercicio4()





