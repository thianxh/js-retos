// Dia 01 JavaScript


// covertur kilometros a millas 
function odometroCiclista(km, tT){
    const millasTotales = km * 0.621371
    const horasTotales = Math.floor(tT / 60)
    const minutosTotales = tT % 60
    const velocidadPromedio = (km * 60) / tT

    return `Recorrido: ${km} Km (${millasTotales.toFixed(2)} mi) | Duración: ${horasTotales} h ${minutosTotales} min | Velocidad: ${velocidadPromedio.toFixed(1)} Km/h `
}

// covertur kilometros a millas 
// Datos de ejemplo segun moodle:
console.log(odometroCiclista(42.5, 125))
console.log(odometroCiclista(10, 60))
console.log(odometroCiclista(0, 45))
// Propios
console.log(odometroCiclista(0, 5))
console.log(odometroCiclista(992, 342))
