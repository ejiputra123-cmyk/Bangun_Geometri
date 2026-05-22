const prompt = require('prompt-sync')({sigint:true});

const p = Number(prompt('Masukkan panjang: '));
const l = Number(prompt('Masukkan lebar: '));
const t = Number(prompt('Masukkan tinggi: '));

const V = p * l * t;
console.log('Volume balok adalah: '+V);