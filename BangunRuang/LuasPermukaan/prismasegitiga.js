const prompt = require('prompt-sync')({sigint:true});

const promptNum = (message) => parseFloat(prompt(message));

let La = promptNum('Masukkan Luas alas:');
let Ka = promptNum('Masukkan Keliling alas: ');
let t = promptNum('Masukkan tinggi: ');
const L = 2 * La + Ka * t ;

console.log('Luas permukaan prisma segitiga adalah: '+L)