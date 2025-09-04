// Функция для шифрования текста шифром Цезаря с ключевым словом "лебедок"
function caesarEncrypt(text) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const keyword = "лебедок";
    const shift = keyword.length; // Длина ключевого слова

    let result = "";
    for (let char of text) {
        const isUpperCase = char === char.toUpperCase();
        char = char.toLowerCase();
        const index = alphabet.indexOf(char);
        if (index === -1) {
            result += char; // Если символ не из алфавита, оставляем его без изменений
        } else {
            let newIndex = (index + shift) % alphabet.length;
            if (isUpperCase) {
                result += alphabet[newIndex].toUpperCase();
            } else {
                result += alphabet[newIndex];
            }
        }
    }
    return result;
}

// Функция для расшифрования текста, зашифрованного шифром Цезаря с ключевым словом "лебедок"
function caesarDecrypt(text) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const keyword = "лебедок";
    const shift = keyword.length; // Длина ключевого слова

    let result = "";
    for (let char of text) {
        const isUpperCase = char === char.toUpperCase();
        char = char.toLowerCase();
        const index = alphabet.indexOf(char);
        if (index === -1) {
            result += char; // Если символ не из алфавита, оставляем его без изменений
        } else {
            let newIndex = (index - shift + alphabet.length) % alphabet.length;
            if (isUpperCase) {
                result += alphabet[newIndex].toUpperCase();
            } else {
                result += alphabet[newIndex];
            }
        }
    }
    return result;
}

// Функция для шифрования текста таблицей Трисемуса с ключевым словом "надя"
function trisemusEncrypt(text) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const keyword = "надя";
    const table = keyword + alphabet.replace(new RegExp(`[${keyword}]`, "g"), ""); // Формирование таблицы Трисемуса
    let result = "";
    for (let char of text) {
        const isUpperCase = char === char.toUpperCase();
        char = char.toLowerCase();
        const index = alphabet.indexOf(char);
        if (index === -1) {
            result += char; // Если символ не из алфавита, оставляем его без изменений
        } else {
            if (isUpperCase) {
                result += table[index].toUpperCase();
            } else {
                result += table[index];
            }
        }
    }
    return result;
}

// Функция для расшифрования текста, зашифрованного таблицей Трисемуса с ключевым словом "надя"
function trisemusDecrypt(text) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const keyword = "надя";
    const table = keyword + alphabet.replace(new RegExp(`[${keyword}]`, "g"), ""); // Формирование таблицы Трисемуса
    let result = "";
    for (let char of text) {
        const isUpperCase = char === char.toUpperCase();
        char = char.toLowerCase();
        const index = table.indexOf(char);
        if (index === -1) {
            result += char; // Если символ не из алфавита, оставляем его без изменений
        } else {
            if (isUpperCase) {
                result += alphabet[index].toUpperCase();
            } else {
                result += alphabet[index];
            }
        }
    }
    return result;
}





// гистограммы 

// Функция для построения гистограммы частот появления символов в тексте
function buildFrequencyHistogram(text) {
    const frequencyMap = {};
    for (let char of text) {
        if (char in frequencyMap) {
            frequencyMap[char]++;
        } else {
            frequencyMap[char] = 1;
        }
    }
    return frequencyMap;
}


// Функция для оценки времени выполнения операций
function measureExecutionTime(callback, ...args) {
    const startTime = process.hrtime();
    const result = callback(...args);
    const endTime = process.hrtime(startTime);
    console.log(`Время выполнения: ${endTime[0]} секунд, ${endTime[1] / 1000000} миллисекунд`);
    return result;
}
