
export const encontrarPalabraMasLarga = (texto) => {
  
    const palabras = texto.split(' ');

    let longestWord = "";

    for (let i = 0; i < palabras.length; i++) {
        let palabraActual = palabras[i];

        if (palabraActual.length > longestWord.length) {
            longestWord = palabraActual; 
        }
    }


    return longestWord;
};

console.log("=== 📝 Buscador de Palabras ===");

const parrafo = "El desarrollo de software requiere perseverancia y dedicacion constante";
console.log(`Texto original: "${parrafo}"`);

const resultado = encontrarPalabraMasLarga(parrafo);
console.log(`✅ La palabra más larga es: "${resultado}" con ${resultado.length} letras.`);