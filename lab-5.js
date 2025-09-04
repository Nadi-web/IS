const originalText = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since";
const columns = 10;
const keyword = "Лебедок Надежда"; 

// Функция для зашифрования текста методом маршрутной перестановки
function encryptByRoutePermutation(text, columns) {
    const rows = Math.ceil(text.length / columns);
    let encryptedText = "";

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            const index = i + j * rows;
            if (index < text.length) {
                encryptedText += text[index];
            }
        }
    }

    return encryptedText;
}

/// Функция для расшифрования текста методом маршрутной перестановки
function decryptByRoutePermutation(encryptedText, columns) {
    const rows = Math.ceil(encryptedText.length / columns);
    const lastRowChars = encryptedText.length % rows;
    let decryptedText = "";

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            let index = (j * rows) + i;
            if (index >= encryptedText.length) {
                break;
            }
            if (i < lastRowChars) {
                index += j;
            } else {
                index += lastRowChars;
            }

            if (index < encryptedText.length) {
                decryptedText += encryptedText[index];
            }
        }
    }

    return decryptedText;
}




// Зашифровываем и расшифровываем текст методом маршрутной перестановки
const encryptedRoutePermutation = encryptByRoutePermutation(originalText, columns);
console.log("Зашифрованный текст методом маршрутной перестановки:", encryptedRoutePermutation);

const decryptedRoutePermutation = decryptByRoutePermutation(encryptedRoutePermutation, columns);
console.log("Расшифрованный текст методом маршрутной перестановки:", decryptedRoutePermutation);



// Функция для зашифровки текста методом множественной перестановки
function encryptByMultiplePermutation(text, keyword) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    let encryptedText = "";
    const keyLength = keyword.length;
    const sortedKeyword = keyword.toLowerCase().split('').sort().join('');
    const sortedUniqueChars = Array.from(new Set(sortedKeyword)).join('');

    // Сортировка алфавита
    const sortedAlphabet = sortedUniqueChars + alphabet.split('').filter(char => !sortedUniqueChars.includes(char)).join('');

    // Шифрование
    for (let char of text) {
        const index = alphabet.indexOf(char.toLowerCase());
        if (index !== -1) {
            const newIndex = (index + keyLength) % alphabet.length;
            encryptedText += char === char.toUpperCase() ? sortedAlphabet[newIndex].toUpperCase() : sortedAlphabet[newIndex];
        } else {
            encryptedText += char; 
        }
    }

    return encryptedText;
}


// Функция для расшифрования текста методом множественной перестановки
function decryptByMultiplePermutation(encryptedText, keyword) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    let decryptedText = "";
    const keyLength = keyword.length;
    const sortedKeyword = keyword.toLowerCase().split('').sort().join('');
    const sortedUniqueChars = Array.from(new Set(sortedKeyword)).join('');

    const sortedAlphabet = sortedUniqueChars + alphabet.split('').filter(char => !sortedUniqueChars.includes(char)).join('');

    // Расшифрование
    for (let char of encryptedText) {
        const index = sortedAlphabet.indexOf(char.toLowerCase());
        if (index !== -1) {
            let newIndex = index - keyLength;
            while (newIndex < 0) {
                newIndex += alphabet.length; // Обеспечиваем цикличность вычитания
            }
            decryptedText += char === char.toUpperCase() ? alphabet[newIndex].toUpperCase() : alphabet[newIndex];
        } else {
            decryptedText += char; // Для символов, не принадлежащих алфавиту, сохраняем без изменений
        }
    }

    return decryptedText;
}


// Зашифрованный текст методом множественной перестановки
const encryptedMultiplePermutation = encryptByMultiplePermutation(originalText, keyword);
console.log("Зашифрованный текст методом множественной перестановки:", encryptedMultiplePermutation);

// Расшифрованный текст методом множественной перестановки
const decryptedMultiplePermutation = decryptByMultiplePermutation(encryptedMultiplePermutation, keyword);
console.log("Расшифрованный текст методом множественной перестановки:", decryptedMultiplePermutation);
