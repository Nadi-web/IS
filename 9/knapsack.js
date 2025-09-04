const crypto = require('crypto');

// Генерация сверхвозрастающей последовательности
function generateSuperincreasingSequence(n) {
    const highBit = 100;
    let seq = [crypto.randomInt(1 << (highBit - 1), 1 << highBit)];
    while (seq.length < n) {
        const nextNum = seq.reduce((a, b) => a + b, 0) + 1;
        seq.push(nextNum);
    }
    return seq;
}

// Получение публичного ключа
function getPublicKey(seq, a, n) {
    return seq.map(num => (a * num) % n);
}

// Расширенный алгоритм Евклида
function extendedGcd(a, b) {
    if (b === 0) return [a, 1, 0];
    const [gcd, x1, y1] = extendedGcd(b, a % b);
    const x = y1;
    const y = x1 - Math.floor(a / b) * y1;
    return [gcd, x, y];
}

// Генерация взаимно простого числа
function generateCoprime(phi) {
    while (true) {
        const e = crypto.randomInt(2, phi);
        const [gcd, x, y] = extendedGcd(e, phi);
        if (gcd === 1) return e;
    }
}

// Генерация констант
function generateConstants(seq) {
    const n = seq.reduce((a, b) => a + b, 0) + 1;
    const a = generateCoprime(n);
    return [a, n];
}

// Кодирование сообщения
function encode(message, seq, a, n, z) {
    const publicKey = getPublicKey(seq, a, n);
    console.log('Публичный код:', publicKey);

    const binaryStr = Array.from(message).map(char => char.charCodeAt(0).toString(2).padStart(8, '0')).join('');
    const binaryList = [];
    for (let i = 0; i < binaryStr.length; i += z) {
        binaryList.push(binaryStr.slice(i, i + z));
    }

    return binaryList.map(bin => {
        return Array.from(bin).reduce((s, bit, i) => s + (bit === '1' ? publicKey[i] : 0), 0);
    });
}

// Получение набора рюкзака
function getKnapsackSet(value, seq) {
    let result = '';
    seq.sort((a, b) => b - a);
    for (const num of seq) {
        if (num <= value) {
            result = '1' + result;
            value -= num;
        } else {
            result = '0' + result;
        }
    }
    return result;
}

// Декодирование сообщения
function decode(encoded, seq, a, n) {
    const [_, a_r] = extendedGcd(a, n);
    const a_r_mod = (a_r < 0) ? n + a_r : a_r;
    const decodedSeq = encoded.map(c => (c * a_r_mod) % n);
    console.log('S:', decodedSeq);
    
    const decodedBin = decodedSeq.map(num => getKnapsackSet(num, seq));
    return decodedBin.map(bin => String.fromCharCode(parseInt(bin, 2))).join('');
}

// Функция для работы с рюкзаком
function knapsack(message, z) {
    const seq = generateSuperincreasingSequence(z);
    console.log('Сверхвозрастающая последовательность:', seq);
    const [a, n] = generateConstants(seq);
    console.log('a =', a, 'n =', n);

    const startTimeEncode = Date.now();
    const encoded = encode(message, seq, a, n, z);
    console.log(`Время зашифрования: ${(Date.now() - startTimeEncode) / 1000} секунд`);
    
    const startTimeDecode = Date.now();
    const decoded = decode(encoded, seq, a, n);
    console.log(`Время дешифрования: ${(Date.now() - startTimeDecode) / 1000} секунд`);
    console.log('Расшифрованное сообщение:', decoded);
}

module.exports = { knapsack };
