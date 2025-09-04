const { gcd } = require('mathjs');
const random = require('crypto');

function getPrime(min, max) {
    const sieve = Array(max + 1).fill(true);
    sieve[0] = sieve[1] = false;
    for (let i = 2; i <= Math.sqrt(max); i++) {
        if (sieve[i]) {
            for (let j = i * i; j <= max; j += i) {
                sieve[j] = false;
            }
        }
    }
    return sieve.map((isPrime, num) => isPrime && num >= min ? num : null).filter(num => num !== null);
}

function extendedGcd(a, b) {
    if (b === 0) return [a, BigInt(1), BigInt(0)];
    const [gcd, x1, y1] = extendedGcd(b, a % b);
    const x = y1;
    const y = x1 - (a / b) * y1;
    return [gcd, x, y];
}

function generateCoprime(phi) {
    while (true) {
        const e = random.randomInt(2, phi);
        const [gcd] = extendedGcd(e, phi);
        if (gcd === 1) return e;
    }
}

module.exports = { getPrime, extendedGcd, generateCoprime };
