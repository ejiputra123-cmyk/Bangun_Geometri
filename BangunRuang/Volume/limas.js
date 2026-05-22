const prompt = require('prompt-sync')({sigint:true});

let La = parseInt(prompt('Masukkan luas alas: '));
let t = parseInt(prompt('Masukkan tinggi: '));
const V = (1 / 3) * La * t ;

console.log('Volume limas adalah: '+V)