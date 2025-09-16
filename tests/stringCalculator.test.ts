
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

  describe('Newline delimiter support', () => {
    test('should handle newlines between numbers', () => {
      expect(calculator.add('1\n2,3')).toBe(6);
      expect(calculator.add('1\n2\n3')).toBe(6);
    });

    test('should handle mix of newlines and commas', () => {
      expect(calculator.add('1,2\n3,4\n5')).toBe(15);
    });
  });

  describe('Custom delimiter support', () => {
    test('should support single custom delimiter', () => {
      expect(calculator.add('//;\n1;2')).toBe(3);
      expect(calculator.add('//*\n1*2*3')).toBe(6);
      expect(calculator.add('//|\n1|2|3|4')).toBe(10);
    });

    test('should support delimiters of any length', () => {
      expect(calculator.add('//[***]\n1***2***3')).toBe(6);
      expect(calculator.add('//[##]\n5##10##15')).toBe(30);
    });

    test('should support multiple delimiters', () => {
      expect(calculator.add('//[*][%]\n1*2%3')).toBe(6);
      expect(calculator.add('//[;][|]\n1;2|3')).toBe(6);
    });

    test('should support multiple delimiters with length > 1 char', () => {
      expect(calculator.add('//[***][%%%]\n1***2%%%3')).toBe(6);
      expect(calculator.add('//[abc][xyz]\n10abc20xyz30')).toBe(60);
    });
  });

  describe('Negative number handling', () => {
    test('should throw exception for single negative number', () => {
      expect(() => calculator.add('-1')).toThrow('negatives not allowed -1');
      expect(() => calculator.add('1,-2')).toThrow('negatives not allowed -2');
    });

    test('should throw exception for multiple negative numbers', () => {
      expect(() => calculator.add('-1,-2')).toThrow('negatives not allowed -1,-2');
      expect(() => calculator.add('1,-2,3,-4')).toThrow('negatives not allowed -2,-4');
    });

    test('should throw exception with custom delimiter and negative numbers', () => {
      expect(() => calculator.add('//;\n1;-2;3')).toThrow('negatives not allowed -2');
      expect(() => calculator.add('//[*][%]\n1*-2%-3')).toThrow('negatives not allowed -2,-3');
    });
  });

    describe('Numbers bigger than 1000 should be ignored', () => {
    test('should ignore numbers bigger than 1000', () => {
      expect(calculator.add('2,1001')).toBe(2);
      expect(calculator.add('1000,1001,2')).toBe(1002);
      expect(calculator.add('999,1000,1001')).toBe(1999);
    });

    test('should ignore numbers > 1000 with custom delimiters', () => {
      expect(calculator.add('//;\n2;1001')).toBe(2);
      expect(calculator.add('//[***]\n1***1001***3')).toBe(4);
    });

    test('should ignore numbers > 1000 with multiple delimiters', () => {
      expect(calculator.add('//[*][%]\n1*1001%3')).toBe(4);
      expect(calculator.add('//[abc][xyz]\n10abc2000xyz30')).toBe(40);
    });
  });

  describe('Edge cases', () => {
    test('should handle whitespace gracefully', () => {
      expect(calculator.add(' 1 , 2 ')).toBe(3);
      expect(calculator.add('1, 2, 3')).toBe(6);
    });

    test('should ignore invalid numbers', () => {
      expect(calculator.add('1,a,2')).toBe(3);
      expect(calculator.add('1,,2')).toBe(3);
    });

    test('should handle complex scenarios', () => {
      // Multiple delimiters + numbers > 1000 + valid numbers
      expect(calculator.add('//[***][%%%]\n1***1001%%%2***3')).toBe(6);

      // All features combined (except negatives which throw)
      expect(calculator.add('//[abc][xyz]\n100abc200xyz1001abc300')).toBe(600);
    });
  });
});
