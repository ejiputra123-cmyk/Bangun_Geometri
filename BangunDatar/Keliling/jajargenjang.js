const prompt = require('prompt-sync')({sigint:true});

const a = Number(prompt('Masukkan panjang sisi a: '));
const b = Number(prompt('Masukkan panjang sisi b: '));

const K = 2 * (a + b);
console.log('Keliling jajargenjang adalah: '+K)