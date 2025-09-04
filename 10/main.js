const { elgamal } = require('./elgamal');
const { rsa } = require('./rsa');
const { getPrime } = require('./utils');
const { randomInt } = require('crypto');
const { createPlot } = require('nodeplotlib');

(async function() {
    // -----------------------1-----------------------------
    const a = 5;
    const primeNums = getPrime(10 ** 3, 10 ** 5);
    const X = Array.from({ length: 5 }, () => primeNums[randomInt(0, primeNums.length)]);
    const n = randomInt(2 ** 1023, 2 ** 1024);
    const Y = [];
    let startTime = Date.now();
    for (const x of X) {
        const y = (BigInt(a) ** BigInt(x)) % BigInt(n);
        const calculationTime = (Date.now() - startTime) / 1000;
        Y.push(calculationTime);
        startTime = Date.now();
    }
    createPlot([{ x: X, y: Y, type: 'scatter', mode: 'lines+markers', marker: { color: 'red' } }]);
    
    // -----------------------2-----------------------------
    const message = 'palchastaya anna ruslanovna';

    console.log('\n--RSA--');
    rsa(message);
    console.log('\n--Эль-Гамаля--');
    elgamal(message);
})();
