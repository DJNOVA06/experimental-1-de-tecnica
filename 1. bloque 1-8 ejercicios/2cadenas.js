 /* Definir texto, letraBusqueda Como Caracter
    Definir contador, i Como Entero

    Escribir "Ingrese el texto:"
    Leer texto
    Escribir "Ingrese la letra a contar:"
    Leer letraBusqueda

    contador <- 0
    
    Para i <- 1 Hasta Longitud(texto) Con Paso 1 Hacer
        Si Minusculas(Subcadena(texto, i, i)) = Minusculas(letraBusqueda) Entonces
            contador <- contador + 1
        FinSi
    FinPara

    Escribir "La letra '", letraBusqueda, "' aparece ", contador, " veces."
*/
function ejercicio2(){
    let texto = prompt("Escriba una palabra")
    let letra_Buscada = prompt("Escriba el caracter a buscar")
    let contador = 0
    for(let i=0; i < texto.length; i++){
        if(texto[i].toLowerCase() == letra_Buscada){
            contador++
        }
    }
    console.log("palabra ingresada: "+texto)

    if(contador === 1){
        console.log("La letra: " + letra_Buscada + " aparece " + contador + " vez")
    }else{
        console.log("La letra: " + letra_Buscada + " aparece " + contador + " veces")
    }
}
ejercicio2()
