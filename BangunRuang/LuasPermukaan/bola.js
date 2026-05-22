const prompt = require('prompt-sync')({sigint:true});

const promptNum = (message) => parseFloat(prompt(message));

const r = prompt('Masukkan jari-jari: ');
const L = 4 * Math.PI * (r ** 2);

console.log('Luas permukaan bola adalah: '+L)