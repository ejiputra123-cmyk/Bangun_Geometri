const prompt = require('prompt-sync')({sigint:true});

const promptNum = (message) => parseFloat(prompt(message))

const r = prompt('Masukkan jari-jari: ');
const t = prompt('Masukkan tinggi: ');

const s = Math.sqrt((r ** 2 + t ** 2));
const L = Math.PI * r * (r + s);

console.log('Luas permukaan kerucut adalah: '+L)