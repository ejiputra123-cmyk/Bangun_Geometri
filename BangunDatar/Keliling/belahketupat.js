const prompt = require('prompt-sync')({sigint:true});

const s = Number(prompt('Masukkan panjang sisi: '));

const K = 4 * s;
console.log('Keliling belah ketupat adalah: '+K)