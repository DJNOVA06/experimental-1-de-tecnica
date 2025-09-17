//bloque 3

//5. ejercicio 
// 21.Concatenar 3 palabras. 
//  Entrada: "Me", "gusta", "programar" 
//  Salida: "Me gusta programar" 
//--- Bosquejo ---
//1. Leer 3 palabras
//2. Unirlas con espacios
//3. Mostrar la frase completa


concatenar = function (p1,p2,p3) {

console.log("palabra 1 = "+p1)
console.log("palabra 2 = "+p2)
console.log("palabra 3 = "+p3)

console.log("frase completa: "+p1 + " " + p2 + "" + p3 ) 

}

// concatenar("hola","mundo"," tu")



//6. ejercicio
//22.Calcular el cubo de 3 números. 
//Entrada: 2, 3, 4 
//Salida: 8, 27, 64
//--- Bosquejo ---
//1. Leer 3 números
//2. Calcular el cubo de cada uno (n*n*n)
//3. Mostrar los resultados

calcularCubo = function (n1,n2,n3) {
    
    num1 = (n1*n1*n1)
    num2 = (n2*n2*n2)
    num3 = (n3*n3*n3)

    console.log(n1+"^3 = "+num1)
    console.log(n2+"^3 = "+num2)
    console.log(n3+"^3 = "+num3)

    console.log("numeros elevados al cubo: ("+num1 + " " + num2 + " " + num3+")" )
}

// calcularCubo(2,3,4)




//7.ejercicio 
// 23.Mostrar tabla de multiplicar de un número. 
// Entrada: 5 
// Salida: 5, 10, 15, …, 50
//--- Bosquejo ---
//1. Leer un número
//2. Repetir desde 1 hasta 10
//3. Multiplicar el número por el contador
//4. Mostrar cada resultado


tablaMultiplicar = function (num) {
    console.log("multiplicacion de "+num+" del 1 al 10")
    for (let c = 1; c <=10 ; c++) {
        console.log(num * c )
        
    }
}
// tablaMultiplicar(5)


//8.ejercicio 
//24.Calcular factorial de un número. 
//Entrada: 4 
//Salida: 24
//--- Bosquejo ---
//1. Leer un número
//2. Inicializar resultado en 1
//3. Multiplicar resultado por cada número de 1 a N
//4. Mostrar el resultado


factorial = function (num) {
    let resultado = 1
    for (let i = 1 ; i <=num ; i ++ ) {
        a = resultado
       resultado = resultado * i
       b = resultado

       console.log(a+" * "+i+" = "+b)
    }
    console.log("El factorial de : " + num + " es " + resultado  )
}
// factorial(4)

// 9. ejercicio 
// 25.Leer 4 números y mostrar los que sean pares. 
// Entrada: 3, 8, 11, 14 
// Salida: 8, 14 
//--- Bosquejo ---
//1. Leer 4 números
//2. Revisar cada uno → si es par mostrarlo

mostrarPar = function (n1,n2,n3,n4) {
    console.log("valores pares:")
    if (n1 %2 ==0) {
        console.log(n1)
    } 
    if (n2%2 ==0) {
        console.log(n2)
    }
    if (n3%2==0) {
        console.log(n3)
    }
    if (n4%2==0) {
        console.log(n4)
    }

}

// mostrarPar(3,8,11,14)

//10. ejercicio
//26.Sumar 2 grupos de 3 números. 
//Entrada: A=(2,4,6), B=(1,3,5) 
//Salida: C=(3,7,11)
//--- Bosquejo ---
//1. Leer 2 grupos de 3 números
//2. Sumar cada posición A[i] + B[i]
//3. Mostrar el nuevo grupo C


sumarGrupos = function (a1,a2,a3,b1,b2,b3) {
    let c1 = a1 + b1
    let c2 = a2 + b2
    let c3 = a3 + b3

    console.log(a1+" + "+b1+" = "+c1)
    console.log(a2+" + "+b2+" = "+c2)
    console.log(a3+" + "+b3+" = "+c3)

    console.log("C = (" + c1 +"  " + c2 + "  " + c3 + ")" )
}

// sumarGrupos(2,4,6,1,3,5)



////bloque 4 

// 1. ejercicio 
//17.Promedio de un arreglo 
//Entrada: [5, 7, 9, 3, 6] 
//Salida: "El promedio es 6" 
//--- Bosquejo ---
//1. Leer un arreglo de números
//2. Inicializar suma en 0
//3. Recorrer el arreglo y sumar cada número
//4. Dividir la suma entre la cantidad de elementos
//5. Mostrar el promedio


promedioArreglo = function (numeros) {
    let suma = 0

    for (let i = 0; i < numeros.length; i ++ ) {
        suma = suma + numeros[i] 
    }
    let promedio
    promedio = suma / numeros.length

    console.log("numeros ingresados: "+numeros)
    console.log("para sacar promedio: "+suma+"/"+numeros.length)
    console.log("El promedio es "  + promedio)
}


// promedioArreglo([5,7,9,3,6])


//2. ejercicio 
// 18.Contar impares en un arreglo 
// Entrada: [2, 5, 7, 8, 10] 
// Salida: "Cantidad de impares: 2" 
//--- Bosquejo ---
//1. Leer un arreglo de números
//2. Inicializar contador en 0
//3. Recorrer el arreglo
//4. Si el número es impar, aumentar contador
//5. Mostrar la cantidad de impares



contadorInpar = function (numeros) {
    let c = 0
    for (let i = 0;  i < numeros.length ; i ++) {
         if (numeros[i] %2!==0) {
        console.log(numeros[i])
        c = c+1
    } 
        
    }
    console.log("Cantidad de inpares "+ c)
}

contadorInpar([3,5,3,2,2,2])