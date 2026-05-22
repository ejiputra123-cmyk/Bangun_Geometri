const prompt = require('prompt-sync')({sigint: true});

let panjang = parseFloat(prompt("Masukkan panjang jajargenjang: "));
let tinggi = parseFloat(prompt("Masukkan tinggi jajargenjang: "));
let luas = panjang * tinggi;
console.log("Luas jajargenjang adalah: " + luas);