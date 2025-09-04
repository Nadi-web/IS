// Функция для вычисления НОД двух чисел
function gcdTwoNumbers(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// Функция для вычисления НОД трех чисел
function gcdThreeNumbers(a, b, c) {
    return gcdTwoNumbers(a, gcdTwoNumbers(b, c));
}

// Функция для проверки, является ли число простым
function isPrime(number) {
    if (number <= 1) return false;
    if (number <= 3) return true;

    if (number % 2 === 0 || number % 3 === 0) return false;

    for (let i = 5; i * i <= number; i += 6) {
        if (number % i === 0 || number % (i + 2) === 0) return false;
    }

    return true;
}

// Функция для поиска простых чисел в заданном интервале
function findPrimesInRange(start, end) {
    const primes = [];
    for (let i = start; i <= end; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }
    }
    return primes;
}

// Функция для обработки введенных пользователем чисел и вывода результата в консоль
function calculateGCDAndPrimes() {
    const number1 = parseInt(prompt("первое число:"));
    const number2 = parseInt(prompt("второе число:"));
    const number3 = parseInt(prompt("третье число:"));

    // Проверка, что введены числа
    if (!isNaN(number1) && !isNaN(number2) && !isNaN(number3)) {
        // Вычисление НОД двух чисел
        const gcdTwo = gcdTwoNumbers(number1, number2);
        console.log(`НОД чисел ${number1} и ${number2} : ${gcdTwo}`);

        // Вычисление НОД трех чисел
        const gcdThree = gcdThreeNumbers(number1, number2, number3);
        console.log(`НОД чисел ${number1}, ${number2} и ${number3}: ${gcdThree}`);

        // Поиск простых чисел в интервале
        const start = Math.min(number1, number2);
        const end = Math.max(number1, number2);
        const primesInRange = findPrimesInRange(start, end);
        const primesCount = primesInRange.length;
        console.log(`простые числа в интервале [${start}, ${end}]: ${primesInRange.join(', ')}`);
        console.log(`кол-во простых чисел: ${primesCount}`);
    } else {
        console.log("введите числа");
    }
}

// Вызов функции для ввода чисел и вывода результатов
calculateGCDAndPrimes();
