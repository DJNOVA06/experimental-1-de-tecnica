/*
Definir nombreCompleto, iniciales Como Caracter
    Definir i Como Entero

    Escribir "Escriba un nombre Completo"
    Leer nombreCompleto

    nombreCompleto <- " " + nombreCompleto
    iniciales <- ""

    Para i <- 1 Hasta Longitud(nombreCompleto) Con Paso 1 Hacer
        Si Subcadena(nombreCompleto, i, i) = " " Entonces
            Si (i + 1) <= Longitud(nombreCompleto) Entonces
                iniciales <- iniciales + Mayusculas(Subcadena(nombreCompleto, i + 1, i + 1)) + "."
            FinSi
        FinSi
    FinPara
    
    Escribir iniciales
*/
function ejercicio5(){
    let nombreCompleto = prompt("Escriba un nombre Completo")
    let iniciales = nombreCompleto.split(" ")
    let palabrasArray = iniciales.map(iniciales => {
    return iniciales.charAt(0).toUpperCase() + "."
    })
    let inicialesFin = palabrasArray.join("")
    console.log(nombreCompleto+" --> "+inicialesFin)
}
ejercicio5()

