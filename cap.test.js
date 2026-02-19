import { analyzeArray, caesarCipher, calculator, capitalize } from "./cap"
import { reverseString } from "./cap"


test('capitlizes the first letter of a string', () => {
    expect(capitalize("dejour")).toBe("Dejour")
})

test('capitlizes the first letter of a string', () => {
    expect(capitalize("de'jour")).toBe("De'jour")
})

test('capitlizes the first letter of a string', () => {
    expect(capitalize("test")).toBe("Test")
})

test('reverses the string', () => {
    expect(reverseString("deej")).toBe("jeed");
})

test('reverses the string', () => {
    expect(reverseString("sam")).toBe("mas")
})

test('perform a math operation', () => {
    expect(calculator.add(1, 3)).toBe(4)
})

test('perform a math operation', () => {
    expect(calculator.subtract(6, 3)).toBe(3)
})

test('perform a math operation', () => {
    expect(calculator.subtract(3, 6)).toBe(-3)
})

test('perform a math operation', () => {
    expect(calculator.multiply(6, 3)).toBe(18)
})

test('perform a math operation', () => {
    expect(calculator.divide(6, 3)).toBe(2)
})

test('should use caesar cipher', () => {
    expect(caesarCipher("xyz", 3)).toBe("abc")
})

test('should use caesar cipher', () => {
    expect(caesarCipher('HeLLo', 3)).toBe("KhOOr")
})

test('analyze array', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
})

test('analyze array', () => {
    expect(analyzeArray([])).toEqual({
        average: 0,
        min: 0,
        max: 0,
        length: 0
    })
})