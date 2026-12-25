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
    if( caracter.toUpperCase() === "X" && posicion === 9 ) return "10";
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

// console.log(esIsbn10Valido("080442957X"))
// console.log(esIsbn10Valido("03064061520"))

console.assert(esDigito("5") === true, "5 es dígito");
console.assert(esDigito(" ") === false, "espacio no es dígito");

console.assert(esIsbn10Valido("0306406152") === true, "ISBN válido");
console.assert(esIsbn10Valido("123456789X") === true, "X al final");
console.assert(esIsbn10Valido("0306406153") === false, "suma incorrecta");
console.assert(esIsbn10Valido("12345") === false, "longitud incorrecta");
console.assert(esIsbn10Valido("X123456789") === false, "X al inicio");