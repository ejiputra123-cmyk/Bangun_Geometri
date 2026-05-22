const prompt = require('prompt-sync')({sigint : true});

const luas = 0.5 * parseFloat(prompt('Masukkan panjang diagonal 1: ')) * parseFloat(prompt('Masukkan panjang diagonal 2: '));

console.log('Luas belah ketupat adalah: ' + luas);