//Dos números primos son gemelos si su diferencia es 2, como (11, 13). Un laboratorio de matemáticas quiere listar todas las parejas de primos gemelos hasta un límite N y saber cuántas operaciones hizo el programa.

let operaciones = 0
let parejas = ""
let cantidadParejas = 0
// const argsConsola = process.argv.slice(2)
// let N = Number(argsConsola[0])

//Para pruebas
// const N = 100
// const N = 1000
const N = 10000


if (!Number.isInteger(N) || N < 2) {
    console.log("Entrada inválida: N debe ser un entero mayor o igual a 2")
}else{
    for (let p = 3; p + 2 <= N; p++) {
        if(p % 2 == 0) continue;
        
        let esPrimo = true
        for (let d = 2; d * d <= p; d++) {
            operaciones++
            if(p % d == 0){
                esPrimo = false
                break
            }
        }

        if(!esPrimo) continue

        let esPrimo2 = true
        let suma = p + 2
        for (let d = 2; d * d <= suma; d++) {
            operaciones++
            if (suma % d == 0) {
                esPrimo2 = false
                break;
            }
        }

        if (esPrimo2) {
            parejas += `(${p}, ${suma})`
            cantidadParejas++;
        }

    }
    console.log(`${parejas.length ? parejas : "Sin parejas"} | Parejas: ${cantidadParejas} | Operaciones: ${operaciones}`)
}






