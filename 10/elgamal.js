const crypto = require('crypto');
const { extendedGcd } = require('./utils');
const { primitiveRoot } = require('number-theory');

function generateKey(bitNum) {
    const p = crypto.createDiffieHellman(bitNum).getPrime('hex');
    console.log('p:', p);

    const g = primitiveRoot(p);
    console.log('g:', g);

    const x = crypto.randomInt(1, p - 1);
    console.log('x:', x);

    const y = BigInt(g) ** BigInt(x) % BigInt(p);
    console.log('y:', y);

    return [[p, g, y.toString()], [p, g, x]];
}

function encode(message, package) {
    const [p, g, y] = package.map(BigInt);
    const a = [];
    const b = [];
    for (const m of message) {
        const k = crypto.randomInt(1, p - 1);
        a.push(BigInt(g) ** BigInt(k) % p);
        b.push((BigInt(y) ** BigInt(k) * BigInt(m.charCodeAt(0))) % p);
    }
    return a.map((ai, i) => [ai, b[i]]);
}

function decode(ciphertext, package) {
    const [p, g, x] = package.map(BigInt);
    const plaintext = [];
    for (const [a, b] of ciphertext) {
        const a_x = a ** x;
        let [_, a_r] = extendedGcd(a_x, p);
        if (a_r < 0) a_r = p + a_r;
        plaintext.push(String.fromCharCode((b * a_r) % p));
    }
    return plaintext.join('');
}

function elgamal(message) {
    console.log('Генерация ключевой информации');
    const [publicKey, privateKey] = generateKey(8);
    const startTimeEncode = Date.now();
    const encoded = encode(message, publicKey);
    const encodingTime = (Date.now() - startTimeEncode) / 1000;
    console.log('Зашифрованное сообщение:', encoded);

    const startTimeDecode = Date.now();
    const decoded = decode(encoded, privateKey);
    const decodingTime = (Date.now() - startTimeDecode) / 1000;
    console.log('Расшифрованное сообщение:', decoded);
    console.log('Время зашифрования:', encodingTime);
    console.log('Время расшифрования:', decodingTime);

    const lenEnc = encoded.reduce((acc, [ai, bi]) => acc + ai.toString().length + bi.toString().length, 0);
    console.log('Длина шифротекста:', lenEnc);
}

module.exports = { elgamal };
