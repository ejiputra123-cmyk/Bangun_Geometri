const prompt = require('prompt-sync')({sigint:true});

const promptNum = (message) => parseFloat(prompt(message));

const r = prompt('Masukkan jari-jari: ');
const t = prompt('Masukkan tinggi: ');
const L = 2 * Math.PI * r * (r + t);

console.log('Luas permukaan tabung adalah '+L)