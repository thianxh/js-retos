# Reto Medio - Calendario: ¿Cuantos dias tiene el mes? 
```bash
const by = "@Thianxh" -/Github.com 
```
## Semana 01 - dia 2
### Resolución - [Reto Medio]

La funcion debe devolver el mes segun el dia ingresado y considerar si un año es bicisesto o no 

- **Restricciones:** Se debe mostrar un mensaje claro cuando es un numero fuera de rango o no cumple como numero. No usar arrays ni objetos

- **Entrada:** mes y anio como argumentos de la funcion. Enteros postivos 
- **Salida:** numero de dias del mes como string

```sh
# Funcion en JavaScript - mi solucion al reto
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
```


# Tabla de Verdad: Cálculo de Año Bisiesto

Expresión evaluada:
```javascript
(anioInput % 4 === 0 && anioInput % 100 !== 0) || anioInput % 400 === 0
```

**Proposiciones:**
* **A:** `anioInput % 4 === 0` *(Es divisible entre 4)*
* **B:** `anioInput % 100 !== 0` *(No es divisible entre 100)*
* **C:** `anioInput % 400 === 0` *(Es divisible entre 400)*

---

### Tabla de Verdad

| A (`% 4 === 0`) | B (`% 100 !== 0`) | `(A && B)` | C (`% 400 === 0`) | Resultado `(A && B) \|\| C` |
| :---: | :---: | :---: | :---: | :---: |
| `true` | `true` | **`true`** | `true` | **`true`** |
| `true` | `true` | **`true`** | `false` | **`true`** |
| `true` | `false` | **`false`** | `true` | **`true`** |
| `true` | `false` | **`false`** | `false` | **`false`** |
| `false` | `true` | **`false`** | `true` | **`true`** |
| `false` | `true` | **`false`** | `false` | **`false`** |
| `false` | `false` | **`false`** | `true` | **`true`** |
| `false` | `false` | **`false`** | `false` | **`false`** |

---

### Casos 

Debido a las reglas matemáticas de divisibilidad, estos son los únicos 4 escenarios que ocurren en la práctica:

| Año (`anio`) | A (`% 4 === 0`) | B (`% 100 !== 0`) | `(A && B)` | C (`% 400 === 0`) | Resultado Final | ¿Es bisiesto? |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **2023** | `false` | `true` | **`false`** | `false` | **`false`** | No |
| **2024** | `true` | `true` | **`true`** | `false` | **`true`** | **Sí** |
| **1900** | `true` | `false` | **`false`** | `false` | **`false`** | No |
| **2000** | `true` | `false` | **`false`** | `true` | **`true`** | **Sí** |

**Caso para 2024**

- Dentro del parentesis se evalua la condición, para `anioInput % 4 !== 0` el resultado es `true`, el residuio es igual acero, para `anioInput % 100 !== 0`, su residuo es diferente de cero por lo tanto `true`, el parentesis de cancela y queda solo true al lado izquierdo. Fuera del prentesis el residuo es diferente de cero, esta vez seria false, pero el operador `||` solo necesita con que el izquierdo sea `true` y ese valor retorna sin evaluar antes la preposicion del lado derecho del operador logico.

### Casos de Prueba Moodle

| Entrada (mes, año) | Resultado esperado | Resultado obtenido |
| :--- | :--- | :--- |
| `(2, 2024)` | `29 (Bisiesto)` | `29 (Bisiesto)` |
| `(2, 1900)` | `28` | `28` |
| `(2, 2000)` | `29 (Bisiesto)` | `29 (Bisiesto)` |
| `(11, 2026)` | `30 dias` | `30 dias` |
| `(13, 2026)` | `Entrada invalida: El mes debe estar entre 1 y 12` | `Entrada invalida: El mes debe estar entre 1 y 12` |
| `("abc", 2024)` | `Entrada inválida: el mes debe ser un numero` | `Entrada inválida: el mes debe ser un numero` |

### Casos Propios

| Entrada (mes, año) | Resultado esperado | Resultado obtenido |
| :--- | :--- | :--- |
| `(0, 1900)` | `Entrada invalida: El mes debe estar entre 1 y 12` | `Entrada invalida: El mes debe estar entre 1 y 12` |
| `(-1, 2028)` | `Entrada invalida: El mes debe estar entre 1 y 12` | `Entrada invalida: El mes debe estar entre 1 y 12` |

### Complejidad Temporal 

|Complejidad| Big O | razón ?|
|------|----|-----|
|Temporal (Tiempo)| O(1)| No hay ciclos, ni recursión y sus pasos para cada mes son los mismos y fijos siempre
|Espacial(Memoria)| O(1) | no creara nuevas variables en memoria mientras se ingrese algo distinto, ni se agregaran arraglos, objetos o estruturas de datos que puedan crecer


- **Nota:** Antes habia hecho en el `case` la siguiente estrutura `1, 3, 5 , ...` y no me funcionaba con enero o abril, al buscar y apoyarme de IA (Gemini - Hydrogen), he indicado el error; **JavaScript** con las comas, solo evalua el ultimo elemento.

