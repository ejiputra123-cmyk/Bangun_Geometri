const prompt = require('prompt-sync')({sigint:true});

const p = prompt('Masukkan panjang : ');
const l = prompt('Masukkan lebar : ');
const K = 2*(p * l);

console.log('Keliling persegi panjang adalah : '+ K);