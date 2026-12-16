// “el cajero no piensa en billetes, piensa en divisiones y residuos”

function miCajeroDeRiwi(monto){
    let restante = monto
    let totalPiezas = 0
    const cienCop = Math.floor(restante/100_000)
    restante %= 100_000
    totalPiezas += cienCop
    const cincuentaCop = Math.floor(restante/50_000)
    restante %= 50_000
    totalPiezas += cincuentaCop
    const veinteCop = Math.floor(restante/20_000)
    restante %= 20_000
    totalPiezas += veinteCop
    const diezCop = Math.floor(restante/10_000)
    restante %= 10_000
    totalPiezas += diezCop
    const cincoCop = Math.floor(restante/5_000)
    restante %= 5_000
    totalPiezas += cincoCop
    const dosCop = Math.floor(restante/2_000)
    restante %= 2_000
    totalPiezas += dosCop
    const milCop = Math.floor(restante/1_000)
    restante %= 1_000
    totalPiezas += milCop
    return `100.000 x ${cienCop}, 50.000 x ${cincuentaCop}, 20.000 x ${veinteCop}, 10.000 x ${diezCop}, 5.000 x ${cincoCop}, 2.000 x ${dosCop}, 1.000 x ${milCop} | Total Piezas: ${totalPiezas}`
}

// Casos de ejemplo de moodle 
console.log(miCajeroDeRiwi(187000))
console.log(miCajeroDeRiwi(9000))
console.log(miCajeroDeRiwi(0))
console.log(miCajeroDeRiwi(1000))
// Casos propios
console.log(miCajeroDeRiwi(1_000_000))
console.log(miCajeroDeRiwi(2000))