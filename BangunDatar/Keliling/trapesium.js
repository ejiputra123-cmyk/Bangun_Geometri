const prompt = require('prompt-sync')({sigint:true});

const a = Number(prompt('Masukkan panjang sisi a: '));
const b = Number(prompt('Masukkan panjang sisi b: '));
const c = Number(prompt('Masukkan panjang sisi c: '));
const d = Number(prompt('Masukkan panjang sisi d: '));

const K = a + b + c + d;
console.log("Keliling trapesium adalah : "+ K)