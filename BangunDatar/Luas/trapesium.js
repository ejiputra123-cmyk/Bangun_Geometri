const prompt = require('prompt-sync')({sigint : true});

const a = parseFloat(prompt('Masukkan panjang sisi sejajar pertama (a): '));
const b = parseFloat(prompt('Masukkan panjang sisi sejajar kedua (b): '));
const tinggi = parseFloat(prompt('Masukkan tinggi trapesium: '));
const luas = 0.5 * (a + b) * tinggi;

console.log(luas)