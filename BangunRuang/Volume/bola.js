const prompt = require('prompt-sync')({sigint:true});

let r = prompt('Masukkan jari-jari: ');
const V = (4 / 3) * Math.PI * (r ** 3);

console.log('Volume bola adalah: '+V)