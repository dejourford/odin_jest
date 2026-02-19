export function capitalize(string) {
    return `${string.charAt(0).toUpperCase() + string.slice(1)}`
}

export function reverseString(string) {
    return string.split("").reverse().join("");
}

export const calculator = {
    add(a, b) {
        console.log("add");
        return a + b;
    },
    subtract(a, b) {
        return a - b;
    },
    multiply(a, b) {
        return a * b;
    },
    divide(a, b) {
        return a / b
    }
}

export function caesarCipher(string, shift) {
    let result = "";

    for (let i = 0; i < string.length; i++) {
        const char = string[i];
        const code = char.charCodeAt(0);

        // Handle lowercase letters (a–z)
        if (code >= 97 && code <= 122) {
            const normalized = code - 97;
            const shifted = (normalized + shift) % 26;
            const wrapped = shifted < 0 ? shifted + 26 : shifted;
            result += String.fromCharCode(wrapped + 97);
        }

        // Handle uppercase letters (A–Z)
        else if (code >= 65 && code <= 90) {
            const normalized = code - 65;
            const shifted = (normalized + shift) % 26;
            const wrapped = shifted < 0 ? shifted + 26 : shifted;
            result += String.fromCharCode(wrapped + 65);
        }

        // Leave everything else unchanged
        else {
            result += char;
        }
    }

    return result;
}

export function analyzeArray(array) {

    // get average
    let total = 0;
    for (let i = 0; i < array.length; i++) {
        total += array[i];
    }

    const calculatedAverage = array.length === 0 ? 0 : total / array.length

    // get min value in array
    const sortedArray = array.sort();
    const calculatedMin = array.length === 0 ? 0 : sortedArray[0];

    // get max value in array
    const calculatedMax = array.length === 0 ? 0 : sortedArray[array.length - 1]

    // get array length
    const calculatedLength = array.length === 0 ? 0 : array.length;

    return {
        average: calculatedAverage,
        min: calculatedMin,
        max: calculatedMax,
        length: calculatedLength,
    }
};