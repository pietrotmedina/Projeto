const letra = prompt("Digite uma letra:").toLowerCase();

const ehVogal = letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u";

console.log(`A letra é uma vogal? ${ehVogal}`);