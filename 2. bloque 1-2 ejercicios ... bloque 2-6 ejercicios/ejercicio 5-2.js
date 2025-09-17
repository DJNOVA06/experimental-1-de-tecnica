/*
Bloque 2 – Cadenas con Arreglos (varios datos) → Se procesan 
varios textos/palabras almacenados en un arreglo.

5. iniciales de varios nombres completos

bosquejo
entrada:
    nombres(leer)= lista[cadena]; letras(leer)="";letras2(leer)=""; i=0; suma(calcular)=""; c=0; n=0
proceso:
    nombres =  ["Ana María Torres", "Juan Carlos Pérez"]

    PARA i HASTA longitud(nombres) HACER
        letras = nombres[i]
        letras2 = letras [separado por (" ")]
        PARA c HASTA longitud(letra2) HACER
            N = letras2 [c]
            PARA d HASTA longitud(n) HACER
                SI (d = 0) ENTONCES
                    suma = suma + n[d] + "."
                FIN SI
            FIN PARA
        FIN PARA
        ESCRIBIR "(nombres) --> (suma)"
    FIN PARA
salida:
    presentar pantalla el nombre completa y las iniciales de sus nombres y apellidos
*/
function ejercicio5(nombres){
    letras = nombres
    letras2 = letras.split(" ")
    suma = ""
    for(c=0; c < letras2.length; c++){
        n = letras2[c]
        for(d=0; d < n.length; d++){
            if(d === 0){
                suma = suma + n[d] + "."
            }
        }
        
    }
    console.log(nombres+" --> "+suma)

}
function veces5(nombres){
    console.log("verificando las iniciales de los nombres y apellidos:")
    for(i=0; i < nombres.length; i++){
        ejercicio5(nombres[i])
    }
}
veces5( ["Ana María Torres", "Juan Carlos Pérez"])