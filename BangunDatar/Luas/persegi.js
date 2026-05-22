const prompt = require('prompt-sync')({sigint: true});

function LuasPersegi() {
    const sisi = parseFloat(prompt('Masukkan panjang sisi persegi: '));
    const luas = sisi * sisi;
    console.log(`Luas persegi dengan sisi ${sisi} adalah: ${luas}`);
}

LuasPersegi();