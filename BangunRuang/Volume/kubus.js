const prompt = require('prompt-sync')({sigint:true});

const s = Number(prompt('Masukkan sisi panjang: '));

const V = s*s*s;
console.log('Volume kubus adalah: '+V);