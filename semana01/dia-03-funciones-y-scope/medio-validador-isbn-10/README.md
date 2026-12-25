# Reto Medio - Validador ISBN-10
```bash
const by = "@Thianxh" -/Github.com 
```

## Semana 01 - dia 3

### Resolucion - [Reto Medio]

Un ISBN-10 se compone de 10 caracteres: 9 dígitos y un dígito de control que puede ser 0-9 o X (que vale 10). Es válido si la suma de cada dígito multiplicado por su peso (10, 9, 8 ... 1) es divisible entre 11.

- **Restricciones** Cada función debe realizar solo una tarea, no usar variables globales. SSin arreglos, metodos de string (Solo length, inidice [i], toUpperCase). 

- **Entradas:** ISBN como string, sin guiones. 
- **Salidas:** True o False, segun la validacion para el ISBN.

```bash
# solucion propuesta
/**
 * Compara el caracter con "0" y "9"
 * @param {string} caracter - "0", "1" , "2" ... , "9"
 * @returns {boolean} Si es digito o No lo es   
 */
const esDigito = (caracter) => {
    return caracter >= "0" && caracter <= "9"; 
}

/**
 * Convierte a "X" en "10" solo si esta la ultima posicion
 * @param {string} caracter - "0", "1" , "2" ... , "9"
 * @param {number} posicion - "0", "1" , "2" ... , "9"
 * @returns {number|null} - numero para digitos, null para otro caso
 */
function valorCaracter(caracter, posicion){
    if( caracter === "X" && posicion === 9 ) return "10";
    if (esDigito(caracter)) return Number(caracter)
    return null
}

/**
 * Valida la longitud del isbn
 * @param {string} isbn "12304435..."
 * @returns {boolean} - si es un isbn valido o no
 */
function esIsbn10Valido(isbn){
    if (isbn.length !== 10) return false
    let suma = 0;
    for (let i = 0; i < isbn.length; i++) {
        const valor = valorCaracter(isbn[i], i)
        if (valor === null) return false
        suma += valor * (10 - i)
    }
    return suma % 11 === 0
}

console.assert(esDigito("5") === true, "5 es dígito");
console.assert(esDigito(" ") === false, "espacio no es dígito");

console.assert(esIsbn10Valido("0306406152") === true, "ISBN válido");
console.assert(esIsbn10Valido("123456789X") === true, "X al final");
console.assert(esIsbn10Valido("0306406153") === false, "suma incorrecta");
console.assert(esIsbn10Valido("12345") === false, "longitud incorrecta");
console.assert(esIsbn10Valido("X123456789") === false, "X al inicio");
```

# Validador de ISBN-10 paso a paso

## Idea general

Un ISBN-10 tiene 10 caracteres. Cada uno se multiplica por un peso que baja de 10 a 1, y se suman los resultados. Si la suma es divisible entre 11, el ISBN es válido. El último carácter puede ser `X`, que vale 10.

El programa tiene tres funciones:

| Función | Responsabilidad | Retorna |
|---|---|---|
| `esDigito` | Saber si un carácter es un número | `boolean` |
| `valorCaracter` | Convertir un carácter en su valor | `number` o `null` |
| `esIsbn10Valido` | Validar el ISBN completo | `boolean` |

## Código completo

```javascript
/**
 * @param {string} caracter - un solo carácter
 * @returns {boolean} true si está entre "0" y "9"
 */
const esDigito = (caracter) => {
    return caracter >= "0" && caracter <= "9";
};

/**
 * @param {string} caracter - un solo carácter
 * @param {number} posicion - índice de 0 a 9
 * @returns {number|null} valor del carácter, o null si no es válido
 */
function valorCaracter(caracter, posicion) {
    if (caracter.toUpperCase() === "X" && posicion === 9) return 10;
    if (esDigito(caracter)) return Number(caracter);
    return null;
}

/**
 * @param {string} isbn - ISBN sin guiones
 * @returns {boolean} true si es válido
 */
function esIsbn10Valido(isbn) {
    if (isbn.length !== 10) return false;

    let suma = 0;
    for (let i = 0; i < isbn.length; i++) {
        const valor = valorCaracter(isbn[i], i);
        if (valor === null) return false;
        suma += valor * (10 - i);
    }
    return suma % 11 === 0;
}

console.assert(esDigito("5") === true, "5 es dígito");
console.assert(esDigito(" ") === false, "espacio no es dígito");

console.assert(valorCaracter("7", 0) === 7, "7 vale 7");
console.assert(valorCaracter("X", 9) === 10, "X al final vale 10");
console.assert(valorCaracter("X", 0) === null, "X al inicio no vale");

console.assert(esIsbn10Valido("0306406152") === true, "ISBN válido");
console.assert(esIsbn10Valido("123456789X") === true, "X al final");
console.assert(esIsbn10Valido("0306406153") === false, "suma incorrecta");
console.assert(esIsbn10Valido("12345") === false, "longitud incorrecta");
console.assert(esIsbn10Valido("X123456789") === false, "X al inicio");
```

## Como funciona ?

### `esDigito`

- `const esDigito = (caracter) => {` crea una función flecha que recibe un carácter y la guarda en `esDigito`.
- `return caracter >= "0" && caracter <= "9";` devuelve `true` solo si se cumplen las dos comparaciones. Los textos se comparan por su código, y los dígitos van seguidos de `"0"` a `"9"`.
- `};` cierra la función.

### `valorCaracter`

- `function valorCaracter(caracter, posicion) {` declara la función con dos parámetros.
- `if (caracter.toUpperCase() === "X" && posicion === 9) return 10;` convierte a mayúscula, así acepta `x` y `X`. Devuelve 10 solo si está en el índice 9, que es la última posición.
- `if (esDigito(caracter)) return Number(caracter);` si es un dígito, lo convierte de texto a número.
- `return null;` cualquier otro carácter no es válido.
- `}` cierra la función.

### `esIsbn10Valido`

- `function esIsbn10Valido(isbn) {` declara la función principal.
- `if (isbn.length !== 10) return false;` descarta textos que no tengan 10 caracteres.
- `let suma = 0;` crea el acumulador. Usa `let` porque su valor cambia.
- `for (let i = 0; i < isbn.length; i++) {` recorre los índices del 0 al 9.
  - `let i = 0` es el inicio.
  - `i < isbn.length` es la condición para seguir.
  - `i++` suma 1 después de cada vuelta.
- `const valor = valorCaracter(isbn[i], i);` toma el carácter en la posición `i` y obtiene su valor.
- `if (valor === null) return false;` si el carácter no es válido, termina de inmediato.
- `suma += valor * (10 - i);` multiplica por el peso y lo acumula.
- `}` cierra el ciclo.
- `return suma % 11 === 0;` `%` da el residuo de la división. Si es 0, devuelve `true`.
- `}` cierra la función.

### Pruebas

`console.assert(condición, mensaje)` muestra el mensaje solo si la condición es falsa. Si no aparece nada, las pruebas pasaron.

## Traza 1: `"0306406152"`

La longitud es 10, así que continúa con `suma = 0`.

| `i` | `isbn[i]` | `valor` | Peso `10 - i` | Producto | `suma` |
|---|---|---|---|---|---|
| 0 | "0" | 0 | 10 | 0 | 0 |
| 1 | "3" | 3 | 9 | 27 | 27 |
| 2 | "0" | 0 | 8 | 0 | 27 |
| 3 | "6" | 6 | 7 | 42 | 69 |
| 4 | "4" | 4 | 6 | 24 | 93 |
| 5 | "0" | 0 | 5 | 0 | 93 |
| 6 | "6" | 6 | 4 | 24 | 117 |
| 7 | "1" | 1 | 3 | 3 | 120 |
| 8 | "5" | 5 | 2 | 10 | 130 |
| 9 | "2" | 2 | 1 | 2 | 132 |

Cuando `i` vale 10, la condición `10 < 10` es falsa y el ciclo termina. `132 % 11` es `0`, así que retorna **`true`**.

## Traza 2: `"X123456789"`

| `i` | `isbn[i]` | `valorCaracter` | Qué pasa |
|---|---|---|---|
| 0 | "X" | `null` | Es `X`, pero no está en la posición 9 y no es dígito |

Como `valor === null`, retorna **`false`** sin revisar el resto.

### Tabla de pruebas

| ISBN de prueba | Resultado esperado | Resultado obtenido |
|---|---|---|
| 0306406152 | true | true |
| 123456789X | true | true |
| 0306406153 | false | false |
| 12345 | false | false |
| X123456789 | false | false |
| 080442957X | true | true |
| 03064061520 | false | false |

### Complejidad Temporal 

|Complejidad| Función | Big O | razón ?|
|------|----|-----|-----|
|Temporal (Tiempo)| `esDigito()` | O(1)  | Hace como maximo dos comparaciones
|Espacial(Memoria)| `esDigito()` | O(1) | No usa memoria adicional que crezca con la entrada
| Temporal (Tiempo) | `valorCaracter()` | O(1) | Procesa un solo carácter con un número fijo de operaciones
| Espacial(Memoria) | `valorCaracter()` | O(1) | Solo genera valores temporales de tamaño fijo
| Temporal (Tiempo )| `esIsbn10Valido()` | O(1) | El ciclo hace máximo 10 vueltas; otras longitudes se rechazan antes
| Espacial(Memoria) | `esIsbn10Valido()` | O(1) | Solo usa `suma`, `i` y `valor` 