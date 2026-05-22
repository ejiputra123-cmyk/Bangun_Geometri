const prompt = require('prompt-sync')({sigint:true});

const jarijari = prompt('Masukkan jari-jari : ');
const luas = Math.PI * jarijari^2;
console.log(luas)