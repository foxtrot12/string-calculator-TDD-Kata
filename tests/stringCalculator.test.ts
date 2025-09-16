
import { StringCalculator } from '../src/stringCalculator';

describe('StringCalculator - Complete Implementation', () => {
  let calculator: StringCalculator;

  beforeEach(() => {
    calculator = new StringCalculator();
  });

  describe('Basic functionality', () => {
    test('should return 0 for empty string', () => {
      expect(calculator.add('')).toBe(0);
    });

    test('should return the number itself for single number', () => {
      expect(calculator.add('1')).toBe(1);
      expect(calculator.add('5')).toBe(5);
    });

    test('should return sum for two comma-separated numbers', () => {
      expect(calculator.add('1,5')).toBe(6);
      expect(calculator.add('2,3')).toBe(5);
    });

    test('should handle any amount of numbers', () => {
      expect(calculator.add('1,2,3,4,5')).toBe(15);
      expect(calculator.add('10,20,30,40')).toBe(100);
    });
  });
});
