const prompt = require('prompt-sync')({sigint:true});

let pl = Number(prompt('Masukkan panjang lebar: '));
let pt = Number(prompt('Masukkan panjang tinggi: '));
let lt = Number(prompt('Masukkan panjang lebar: '));
const L = 2 * (pl + pt + lt);

console.log('Luas permukaan balok adalah: '+L)