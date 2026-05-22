const prompt = require('prompt-sync')({sigint:true});

let r = prompt('Masukkan jari-jari: ');
let t = prompt('Masukkan tinggi: ');
const V = (1 / 3) * Math.PI * (r ** 2) * t ;

console.log('Volume kerucut adalah: '+V);