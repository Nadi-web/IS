const crypto = require('crypto');
const { extendedGcd, generateCoprime } = require('./utils');

function generateKey(bitNum) {
    const p = crypto.createDiffieHellman(bitNum).getPrime('hex');
    const q = crypto.createDiffieHellman(bitNum).getPrime('hex');
    console.log('p:', p);
    console.log('q:', q);

    const n = BigInt(p) * BigInt(q);
    console.log('n:', n);

    const phi = (BigInt(p) - BigInt(1)) * (BigInt(q) - BigInt(1));
    const e = generateCoprime(phi);
    console.log('e:', e);

    let [_, d] = extendedGcd(e, phi);
    if (d < 0) d = phi + d;
    console.log('d:', d);
    return [[e, n.toString()], [d.toString(), n.toString()]];
}

function encode(message, [e, n]) {
    e = BigInt(e);
    n = BigInt(n);
    return message.split('').map(c => (BigInt(c.charCodeAt(0)) ** e % n).toString());
}

function decode(ciphertext, [d, n]) {
    d = BigInt(d);
    n = BigInt(n);
    return ciphertext.map(c => String.fromCharCode((BigInt(c) ** d % n).toString())).join('');
}

function rsa(message) {
    const [publicKey, privateKey] = generateKey(8);
    console.log('Public key:', publicKey);
    console.log('Private key:', privateKey);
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

    const lenEnc = encoded.reduce((acc, c) => acc + c.toString().length, 0);
    console.log('Длина шифротекста:', lenEnc);
}

module.exports = { rsa };
