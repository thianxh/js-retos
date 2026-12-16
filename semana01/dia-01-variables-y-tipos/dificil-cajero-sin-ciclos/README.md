# Reto Dificl -  Cajero sin ciclos: desgloce de billetes 
```bash
const by = "@Thianxh" -/Github.com 
```

## Semana 01 - dia 1

### Resolucion - [Reto Dificil]

El cajero debe devolver la menor cantidad de billetes posibles de mayor  a menor y decir cuantas piezas suman el monto total.

- **Restricciones**No se usan ciclos, ni condicionales y si el monto se cumple la denominacion debe devolver valor igual a cero (0)

- **Entradas:** numero entero >= 0, multiplo mil 
- **Salidas:** Total piezas y de cuanto para cada denominación 

```bash
# Solucion propuesta y funcion en JavaScript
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
```

### Como funciona ?

1. function miCajeroDeRiwi(monto){ -> Declara la función y recibe el valor a retirar en "monto".
2. let restante = monto -> Crea una variable con el dinero que falta por repartir.
3. let totalPiezas = 0 -> Inicia en 0 el contador total de billetes entregados.
4. const cienCop = Math.floor(restante/100_000) -> Calcula cuántos billetes de 100.000 caben completos en "restante".
5. restante %= 100_000 -> Guarda en "restante" el dinero que sobra después de dar los de 100.000.
6. totalPiezas += cienCop -> Suma los billetes de 100.000 al contador total.
7. const cincuentaCop = Math.floor(restante/50_000) -> Calcula cuántos billetes de 50.000 caben en lo que queda.
8. restante %= 50_000 -> Actualiza "restante" con el sobrante tras dar los de 50.000.
9. totalPiezas += cincuentaCop -> Suma los billetes de 50.000 al total.
10. const veinteCop = Math.floor(restante/20_000) -> Calcula cuántos billetes de 20.000 caben en el restante.
11. restante %= 20_000 -> Actualiza "restante" con el sobrante tras dar los de 20.000.
12. totalPiezas += veinteCop -> Suma los billetes de 20.000 al total.
13. const diezCop = Math.floor(restante/10_000) -> Calcula cuántos billetes de 10.000 caben en el restante.
14. restante %= 10_000 -> Actualiza "restante" con el sobrante tras dar los de 10.000.
15. totalPiezas += diezCop -> Suma los billetes de 10.000 al total.
16. const cincoCop = Math.floor(restante/5_000) -> Calcula cuántos billetes de 5.000 caben en el restante.
17. restante %= 5_000 -> Actualiza "restante" con el sobrante tras dar los de 5.000.
18. totalPiezas += cincoCop -> Suma los billetes de 5.000 al total.
19. const dosCop = Math.floor(restante/2_000) -> Calcula cuántos billetes de 2.000 caben en el restante.
20. restante %= 2_000 -> Actualiza "restante" con el sobrante tras dar los de 2.000.
21. totalPiezas += dosCop -> Suma los billetes de 2.000 al total.
22. const milCop = Math.floor(restante/1_000) -> Calcula cuántos billetes de 1.000 caben en el restante.
23. restante %= 1_000 -> Actualiza "restante" con el sobrante final tras dar los de 1.000.
24. totalPiezas += milCop -> Suma los billetes de 1.000 al total.
25. return `...` -> Devuelve el texto final con la cantidad de cada billete y el total de piezas.

**Ejemplo con `187.000` denominación de ejemplo**

| Denominación | Operación (`Math.floor`) | Billetes obtenidos | Nuevo `restante` (`%=`) | `totalPiezas` (`+=`) |
| :--- | :--- | :--- | :--- | :--- |
| `100_000` | `Math.floor(187000 / 100000)` | `cienCop = 1` | `87000` | `1` |
| `50_000` | `Math.floor(87000 / 50000)` | `cincuentaCop = 1` | `37000` | `2` |
| `20_000` | `Math.floor(37000 / 20000)` | `veinteCop = 1` | `17000` | `3` |
| `10_000` | `Math.floor(17000 / 10000)` | `diezCop = 1` | `7000` | `4` |
| `5_000` | `Math.floor(7000 / 5000)` | `cincoCop = 1` | `2000` | `5` |
| `2_000` | `Math.floor(2000 / 2000)` | `dosCop = 1` | `0` | `6` |
| `1_000` | `Math.floor(0 / 1000)` | `milCop = 0` | `0` | `6` |

### Ejemplos con casos de moodle y dos propios

| Denominación (Entrada) | Resultado esperado | Resultado obtenido |
| :--- | :--- | :--- |
| `miCajeroDeRiwi(187000)` | `100.000 x 1, 50.000 x 1, 20.000 x 1, 10.000 x 1, 5.000 x 1, 2.000 x 1, 1.000 x 0 \| Total Piezas: 6` | `100.000 x 1, 50.000 x 1, 20.000 x 1, 10.000 x 1, 5.000 x 1, 2.000 x 1, 1.000 x 0 \| Total Piezas: 6` |
| `miCajeroDeRiwi(9000)` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 1, 2.000 x 2, 1.000 x 0 \| Total Piezas: 3` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 1, 2.000 x 2, 1.000 x 0 \| Total Piezas: 3` |
| `miCajeroDeRiwi(0)` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 0 \| Total Piezas: 0` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 0 \| Total Piezas: 0` |
| `miCajeroDeRiwi(1000)` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 1 \| Total Piezas: 1` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 1 \| Total Piezas: 1` |
| `miCajeroDeRiwi(1_000_000)` | `100.000 x 10, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 0 \| Total Piezas: 10` | `100.000 x 10, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 0 \| Total Piezas: 10` |
| `miCajeroDeRiwi(2000)` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 1, 1.000 x 0 \| Total Piezas: 1` | `100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 1, 1.000 x 0 \| Total Piezas: 1` |

*Cada denominación responde correctamente a su caso esperado y su resultado obtenido.*

### Complejidad Temporal 

|Complejidad| Big O | razón ?|
|------|----|-----|
|Temporal (Tiempo)| O(1)| No hay ciclos, ni recursión
|Espacial(Memoria)| O(1) | Aunque declara varias constantes y variables locales, la cantidad de memoria reservada es siempre fija y no crece según el valor de entrada.

- **Nota:** Me parecio interesante el hecho de poder desarrollar elejercicio sin bucles y sin condicionales ya que me demuestra que no necesito usar siempre funciones definidas por el lenguaje para ser optimo.
