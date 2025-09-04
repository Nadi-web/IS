// энтропия
function calculateEntropy(text) {
    const frequencyMap = {};

    // частота появления
    for (let char of text) {
        if (char in frequencyMap) {
            frequencyMap[char]++;
        } else {
            frequencyMap[char] = 1;
        }
    }

    // част-вер
    const totalChars = text.length;
    const probabilities = Object.values(frequencyMap).map(count => count / totalChars);

    // энтропия
    const entropy = probabilities.reduce((acc, prob) => acc - prob * Math.log2(prob), 0);

    console.log("Частота символов:");
    for (let char in frequencyMap) {
        console.log(`${char}: ${frequencyMap[char]}`);
    }

    return entropy;
}

// латиница
const latinText = "Hello, World!";
const latinEntropy = calculateEntropy(latinText);
console.log("Энтропия латиницы:", latinEntropy);

// кириллица
const cyrillicText = "Гран При Формулы 1 это самое зрелищное спортивное событие в мире автоспорта, Льюис Хэмильтон - лох";
const cyrillicEntropy = calculateEntropy(cyrillicText);
console.log("Энтропия кириллицы:", cyrillicEntropy);

//бин
const binaryText = "110101010101001";
const binaryEntropy = calculateEntropy(binaryText);
console.log("Энтропия бинарного текста:", binaryEntropy);

// кол-во инф
const lastName = "Lebedok"; 
const firstName = "Nadia"; 
const patronymic = "Vitalievna"; 

// ASCII
const asciiEntropy = 8 * (lastName.length + firstName.length + patronymic.length);
console.log("Энтропия ASCII:", asciiEntropy);

// с вер ошибки
function calculateInformation(entropy, probability) {
    const information = entropy + Math.log2(probability);
    return information;
}

// разные вер
const probabilities = [0.1, 0.5, 1.0];
probabilities.forEach(prob => {
    const informationWithProbability = calculateInformation(asciiEntropy, prob);
    console.log(`С вероятностью ошибочной передачи ${prob}:`, informationWithProbability);
});





