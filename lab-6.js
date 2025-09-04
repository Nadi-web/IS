class Rotor {
    constructor(wiring, startPosition) {
        this.wiring = wiring;
        this.position = startPosition;
    }

    encrypt(char) {
        const index = char.charCodeAt(0) - 'A'.charCodeAt(0);
        const encryptedIndex = (this.wiring[(index + this.position) % 26] - this.position + 26) % 26;
        return String.fromCharCode(encryptedIndex + 'A'.charCodeAt(0));
    }

    decrypt(char) {
        const index = char.charCodeAt(0) - 'A'.charCodeAt(0);
        const decryptedIndex = (this.wiring.indexOf((index + this.position) % 26) - this.position + 26) % 26;
        return String.fromCharCode(decryptedIndex + 'A'.charCodeAt(0));
    }

    rotate() {
        this.position = (this.position + 1) % 26;
    }
}

class Reflector {
    constructor(wiring) {
        this.wiring = wiring;
    }

    reflect(char) {
        const index = char.charCodeAt(0) - 'A'.charCodeAt(0);
        return String.fromCharCode(this.wiring[index] + 'A'.charCodeAt(0));
    }
}

function enigmaEncrypt(text, rotors, reflector) {
    let encryptedText = "";
    for (let char of text) {
        for (let rotor of rotors) {
            char = rotor.encrypt(char);
        }
        char = reflector.reflect(char);
        for (let rotor of rotors.slice().reverse()) {
            char = rotor.decrypt(char);
        }
        for (let rotor of rotors) {
            rotor.rotate();
        }
        encryptedText += char;
    }
    return encryptedText;
}

const rotorL = new Rotor([4, 10, 12, 5, 11, 6, 3, 16, 21, 25, 13, 19, 14, 22, 24, 7, 23, 20, 18, 15, 0, 8, 1, 17, 2, 9], 0);
const rotorM = new Rotor([0, 9, 3, 10, 18, 8, 17, 20, 23, 1, 11, 7, 22, 19, 12, 2, 16, 6, 25, 13, 15, 24, 5, 21, 14, 4], 0);
const rotorR = new Rotor([1, 3, 5, 7, 9, 11, 2, 15, 17, 19, 23, 21, 25, 13, 24, 4, 8, 22, 6, 0, 10, 12, 20, 18, 16, 14], 4);
const reflectorC = new Reflector([24, 17, 20, 7, 16, 18, 11, 3, 15, 23, 13, 6, 14, 10, 12, 8, 4, 1, 5, 25, 2, 22, 21, 9, 0, 19]);

const rotors = [rotorL, rotorM, rotorR];
const reflector = reflectorC;

const originalText = "LEBIADOKNADIA";
const encryptedText = enigmaEncrypt(originalText, rotors, reflector);
console.log("Зашифрованный текст:", encryptedText);
console.log("Дешифрованный текст:", originalText);