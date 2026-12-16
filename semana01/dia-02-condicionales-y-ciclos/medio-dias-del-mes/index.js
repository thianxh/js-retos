// 

function cuantosDiasTieneElMes(mes, anio){
    const mesInput = Number(mes)
    const anioInput = Number(anio)

    if (Number.isNaN(mesInput)) return "Entrada inválida: el mes debe ser un numero" 
    if (mesInput <= 0 || mesInput > 12) return "Entrada invalida: El mes debe estar entre 1 y 12"

    const esBisiesto = (anioInput % 4 === 0 && anioInput % 100 !== 0) || anioInput % 400 === 0;
    switch (mesInput){
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            return "31 dias"
        case 4:
        case 6:
        case 9:
        case 12:
            return "30 dias"
        default :
           return esBisiesto ? "29 (Bisiesto)" : "28"
    }

}

//CAsos de prueba Moodle
console.log(cuantosDiasTieneElMes(2, 2024))
console.log(cuantosDiasTieneElMes(2, 1900))
console.log(cuantosDiasTieneElMes(2, 2000))
console.log(cuantosDiasTieneElMes(11, 2026))
console.log(cuantosDiasTieneElMes(13, 2026))
console.log(cuantosDiasTieneElMes("abc", 2024))

//Casos propios
console.log(cuantosDiasTieneElMes(0, 1900));
console.log(cuantosDiasTieneElMes(-1, 2028));


