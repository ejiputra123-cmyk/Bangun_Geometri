const prompt = require('prompt-sync')({sigint:true});

let r = prompt('Masukkan jari-jari :');
let t = prompt('Masukkan tinggi :');
const V = Math.PI * (r ** 3) * t ;

console.log('Volume tabung adalah: '+V)