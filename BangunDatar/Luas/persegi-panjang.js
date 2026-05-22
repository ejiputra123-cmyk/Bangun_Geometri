const prompt = require('prompt-sync')({sigint: true});

function LuasPersegiPanjang() {
    const panjang = parseFloat(prompt('Masukkan panjang persegi panjang:'));
    const lebar = parseFloat(prompt('Masukkan lebar persegi panjang: '));
    const luas = panjang * lebar;
    console.log(`Luas persegi panjang dengan panjang ${panjang} dan Lebar ${lebar} adalah: ${luas}`);
}

LuasPersegiPanjang();