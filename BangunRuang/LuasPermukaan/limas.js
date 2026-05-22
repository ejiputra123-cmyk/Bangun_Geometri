const prompt = require('prompt-sync')({sigint:true});

const promptNum = (message) => parseFloat(prompt(message));

let La = promptNum('Masukkan Luas alas: ');
let Ls = promptNum('Masukkan Luas selubung: ');
const L = La + Ls ;

console.log('Luas permukaan limas adalah: '+L)