# Reto Medio - Odómetro del ciclista 
```bash
const by = "@Thianxh" -/Github.com 
```

## Semana 01 - dia 1

### Resolucion - [Reto Medio] 
- **Convertir kilometros a millas** : 1 km * 0.621371 mi
- **En Pseint** : millas <- rendon(km * 0.621371)

- **Convertir los miutos totales a horas y minutos con división entera y residuo** horas <- minutosTotales / 60 
    Sminutos <- minutos % 60

- **Calcular la velocidad promedio en km/h con 1 decimal** : velocidadPromedio <- kmTotales / minutosTotales  

```bash
# Funcion en JavaScript 
function odometroCiclista(km, tT){
    const millasTotales = km * 0.621371
    const horasTotales = Math.floor(tT / 60)
    const minutosTotales = tT % 60
    const velocidadPromedio = (km * 60) / tT

    return `Recorrido: ${km} Km (${millasTotales.toFixed(2)} mi) | Duración: ${horasTotales} h ${minutosTotales} min | Velocidad: ${velocidadPromedio.toFixed(1)} Km/h `
}
```

- **Casos de Prueba :** 
```bash
console.log(odometroCiclista(42.5, 125))
console.log(odometroCiclista(10, 60))
console.log(odometroCiclista(0, 45))
```
- **Resultado**

```
Recorrido: 42.5 Km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 Km/h 
Recorrido: 10 Km (6.21 mi) | Duración: 1 h 0 min | Velocidad: 10.0 Km/h 
Recorrido: 0 Km (0.00 mi) | Duración: 0 h 45 min | Velocidad: 0.0 Km/h 
```

Podemos observar que todos los casos han salido con su debida información al igual con los casos propios:

- Salida esperada:
```
Recorrido: 0 Km (0.00 mi) | Duración: 0 h 5 min | Velocidad: 0.0 Km/h 
Recorrido: 992 Km (616.40 mi) | Duración: 5 h 42 min | Velocidad: 174.0 Km/h 
```

- Salida Obtenida

```
…/dia-01-variables-y-tipos/medio-odometro-del-ciclista ❯ node index.js 
Recorrido: 42.5 Km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 Km/h 
Recorrido: 10 Km (6.21 mi) | Duración: 1 h 0 min | Velocidad: 10.0 Km/h 
Recorrido: 0 Km (0.00 mi) | Duración: 0 h 45 min | Velocidad: 0.0 Km/h 
Recorrido: 0 Km (0.00 mi) | Duración: 0 h 5 min | Velocidad: 0.0 Km/h 
Recorrido: 992 Km (616.40 mi) | Duración: 5 h 42 min | Velocidad: 174.0 Km/h 
```

### Complejidad temporal y espacial
- **odometroCiclista ()**

|Complejidad| Big O | razón ?|
|------|----|-----|
|Temporal (Tiempo)| O(1)| La funcion ejecuta operaciones aritmeticas, no contiene bucles, ni llamadas recursivas
|Espacial(Memoria)| O(1) | La funcion solo reserva en mejoria las 4 constantes y los dos parametros que son datos primitivos tipo  number en su totalidad 

- **Nota:** Hice un caso propio donde el tiempo era 0 pero al llegar a velocidadPromedio esta daba Nan al dividir un decimal por 0





