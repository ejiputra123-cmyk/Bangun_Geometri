const prompt = require('prompt-sync')({sigint:true});

let s = prompt('Masukkan panjang sisi: ');
const L = 6 * (s ** 2);

console.log('Luas permukaan kubus adalah: '+L)