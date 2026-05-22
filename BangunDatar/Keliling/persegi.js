const prompt = require('prompt-sync')({sigint:true});

const sisi = prompt('Masukkan panjang sisi: ');
const k = 4 * sisi;

console.log(`Keliling persegi adalah : ${k}`);