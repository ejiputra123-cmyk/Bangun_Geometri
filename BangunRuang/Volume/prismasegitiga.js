const prompt = require('prompt-sync')({sigint:true});

let La = prompt('Masukkan luas alas: ');
let t = prompt('Masukkan tinggi: ');
const V = La * t;

console.log('Volume prisma segitiga adalah: '+ V);