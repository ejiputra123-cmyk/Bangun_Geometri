const prompt = require(prompt-sync)({sigint: true});

function LuasSegitiga() {
    const alas = parseFloat(prompt('Masukkan alas segitiga: '));
    const tinggi = parseFloat(prompt('Masukkan tinggi segitiga: '));
    const luas = 0.5 * alas * tinggi;
    console.log(`Luas segitiga dengan alas ${alas} dan tinggi ${tinggi} adalah: ${luas}`);
}

