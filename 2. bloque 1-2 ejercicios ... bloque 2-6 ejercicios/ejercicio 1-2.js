/*
Bloque 2 – Cadenas con Arreglos (varios datos) → Se procesan 
varios textos/palabras almacenados en un arreglo.

1. contar caracteres de varias palabras

bosquejo
entrada:
    cadenas(leer)=lista[cadena]; palabra(leer)=""; suma(calcular)=0; i = 0; c=0
proceso:
    cadenas = ["manzana","pera","sandia"]
 
    PARA i HASTA longitud(cadena) HACER
        suma = 0
        palabra = cadenas[i] 
        palabra = palabra [separado por ("")]
        PARA c HASTA longitud(palabra) HACER
            suma = suma + 1
        FIN PARA
        ESCRIBIR "(palabra) tiene (suma) palabras"
    FIN PARA
salida:
    presentara la palabra y cuentas letras tiene la misma
*/
function ejercicio1(cadena){
    suma = 0
    palabra1 = cadena
    palabra2 = palabra1.split("")
    for(c=0; c < palabra2.length; c++){
        suma = suma + 1
    }
    if (suma === 1){
        console.log("-"+palabra1+" tiene "+suma+" letra")
    }else{
        console.log("-"+palabra1+" tiene "+suma+" letras")
    }
}

function veses1(cadena){
    console.log("verificando cuantas letras tiene cada palabra:")
    for(i=0; i < cadena.length; i++){
        ejercicio1(cadena[i])
    }
}

veses1(["Manzana", "Pera","Sandia"])