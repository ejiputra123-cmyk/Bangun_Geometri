const prompt = require('prompt-sync')({sigint:true});

const r = Number(prompt('Masukkan panjang jari-jari: '))

const K = (2 * 3.14 * r);

console.log('Keliling lingkaran adalah: '+K);