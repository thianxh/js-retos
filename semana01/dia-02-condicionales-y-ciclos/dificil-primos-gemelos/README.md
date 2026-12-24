# Reto Dificl - Primos gemelos hasta N
```bash
const by = "@Thianxh" -/Github.com 
```

## Semana 01 - dia 2

### Resolucion - [Reto Dificil]

Los numeros deben ir desde 2 hasta N, y verificar si es primo o no para P, y verificar si tiene un gemelo, se cumple si su diferencia es de 2 numeros, ejemplo (11, 13)

- **Restricciones**No se usan funciones, ni arreglos. Se verifica que N sea mayor 2

- **Entradas:** numero entero positivo mayor a 2 (N > 2)
- **Salidas:** Las parejas como string, la cantidad de parejas y la cantidad de operaciones.

```bash
# solucion propuesta 
let operaciones = 0
let parejas = ""
let cantidadParejas = 0
// const argsConsola = process.argv.slice(2)
// let N = Number(argsConsola[0])

//Para pruebas
const N = 100
// const N = 1000
// const N = 10000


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

```

### Como funciona ?

#### Paso a paso

1. **Variables:** `operaciones` cuenta las divisiones probadas, `parejas` guarda el texto de salida y `cantidadParejas` cuenta las parejas.
2. **Entrada:** se lee `N` desde la consola y se convierte a número con `Number()`.
3. **Validación:** si `N` no es entero o es menor que 2, se muestra un error.
4. **Ciclo externo:** `p` empieza en 3 y avanza mientras `p + 2 <= N`, para que los dos números quepan dentro del límite.
5. **Saltar pares:** si `p` es par, `continue` pasa al siguiente número.
6. **¿`p` es primo?** Se prueban divisores desde 2 mientras `d * d <= p`. Si alguno divide, no es primo y se sale con `break`.
7. **Descartar:** si `p` no es primo, `continue` pasa al siguiente.
8. **¿`p + 2` es primo?** Se repite la prueba con `suma = p + 2`.
9. **Guardar:** si ambos son primos, se agrega la pareja y se suma 1 al contador.
10. **Salida:** se muestran las parejas (o "Sin parejas"), la cantidad y las operaciones.

#### ¿Por qué solo hasta la raíz cuadrada?

Los divisores vienen en parejas y uno de los dos siempre es menor o igual a la raíz. Si hasta ahí no aparece ninguno, el número es primo.

### Traza con N = 20

| p | Divisores probados en p | Divisores probados en p + 2 | ¿Pareja? | Operaciones acumuladas |
|---|---|---|---|---|
| 3 | ninguno (primo) | 5: d = 2 (primo) | (3, 5) | 1 |
| 5 | d = 2 (primo) | 7: d = 2 (primo) | (5, 7) | 3 |
| 7 | d = 2 (primo) | 9: d = 2, 3 (divide 3) | No | 6 |
| 9 | d = 2, 3 (divide 3) | no se revisa | No | 8 |
| 11 | d = 2, 3 (primo) | 13: d = 2, 3 (primo) | (11, 13) | 12 |
| 13 | d = 2, 3 (primo) | 15: d = 2, 3 (divide 3) | No | 16 |
| 15 | d = 2, 3 (divide 3) | no se revisa | No | 18 |
| 17 | d = 2, 3, 4 (primo) | 19: d = 2, 3, 4 (primo) | (17, 19) | 24 |

Los números pares (4, 6, 8, ..., 18) se saltan con `continue`. El ciclo termina en `p = 19`, porque 21 es mayor que 20.

#### Resultado

```
(3, 5) (5, 7) (11, 13) (17, 19) | Parejas: 4 | Operaciones: 24
```

### Tabla de pruebas

| N | Tipo de caso | Resultado esperado | Resultado obtenido | Operaciones | ¿Cumple? |
|---|---|---|---|---|---|
| 20 | Ejemplo | (3, 5) (5, 7) (11, 13) (17, 19), Parejas: 4 | (3, 5) (5, 7) (11, 13) (17, 19), Parejas: 4 | 24 | ✅ |
| 6 | Ejemplo | (3, 5), Parejas: 1 | (3, 5), Parejas: 1 | 1 | ✅ |
| 4 | Caso borde | Sin parejas, Parejas: 0 | Sin parejas, Parejas: 0 | 0 | ✅ |
| 1 | Entrada inválida | Entrada inválida: N debe ser un entero mayor o igual a 2 | Entrada inválida: N debe ser un entero mayor o igual a 2 | No aplica | ✅ |
| 25 | Propio | (3, 5) (5, 7) (11, 13) (17, 19), Parejas: 4 | (3, 5) (5, 7) (11, 13) (17, 19), Parejas: 4 | 38 | ✅ |
| 53 | Propio | (3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43), Parejas: 6 | (3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43), Parejas: 6 | 111 | ✅ |

### Complejidad Temporal 

|Complejidad| Big O | razón ?|
|------|----|-----|
|Temporal (Tiempo)| O(n √n)  |  El ciclo externo recorre hasta N y cada prueba de primalidad hace como máximo cerca de √N divisiones.
|Espacial(Memoria)| O(1) | Las variables de cada vuelta no se acumulan.

### Tabla de N operaciones

| N | # operaciones |
|----|-----|
|100| 260|
|1000| 5.903 |
|10000| 131.323 |

### Depuración 

![Evidencia del watch en DevTools](evidencia-watcg.png)