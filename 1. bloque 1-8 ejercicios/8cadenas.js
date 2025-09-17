/*
Definir frase1, frase2 Como Caracter
    Definir longitud1, longitud2 Como Entero

    Escribir "Escriba una frase"
    Leer frase1
    Escribir "Escriba otra frase"
    Leer frase2

    longitud1 <- Longitud(frase1)
    longitud2 <- Longitud(frase2)

    Si longitud1 > longitud2 Entonces
        Escribir "La frase '", frase1, "' es mas larga."
    SiNo
        Si longitud2 > longitud1 Entonces
            Escribir "La frase '", frase2, "' es mas larga."
        SiNo
            Escribir "Las frases son igual de largas."
        FinSi
    FinSi
*/
function ejercicio8(){
    let frase1 = prompt("Escriba una frase")
    let frase2 = prompt("Escriba otra frase")

    let longitud1 = frase1.length
    let longitud2 = frase2.length

    console.log(frase1 +" --> "+frase1.length+" letras")
    console.log(frase2 +" --> "+frase2.length+" letras")
    if (longitud1 > longitud2) {
        console.log("La frase '" + frase1 + "' es más larga")
    } else if (longitud2 > longitud1) {
        console.log("La frase '" + frase2 + "' es más larga")
    } else {
        console.log("Las frases son igual de largas")
}
}

ejercicio8()

