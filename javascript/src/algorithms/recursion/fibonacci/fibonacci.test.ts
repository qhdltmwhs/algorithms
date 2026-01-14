import { fibonacci } from './fibonacci';

describe('Fibonacci', () => {
  it('should return 1 for first number', () => {
    expect(fibonacci(1)).toBe(1);
  });

  it('should return 1 for second number', () => {
    expect(fibonacci(2)).toBe(1);
  });

  it('should return 2 for third number', () => {
    expect(fibonacci(3)).toBe(2);
  });

  it('should return 3 for fourth number', () => {
    expect(fibonacci(4)).toBe(3);
  });

  it('should return 5 for fifth number', () => {
    expect(fibonacci(5)).toBe(5);
  });

  it('should return 8 for sixth number', () => {
    expect(fibonacci(6)).toBe(8);
  });

  it('should calculate fibonacci numbers from 1 to 10', () => {
    const expected = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55];

    expected.forEach((value, index) => {
      expect(fibonacci(index + 1)).toBe(value);
    });
  });

  it('should handle larger numbers', () => {
    expect(fibonacci(15)).toBe(610);
    expect(fibonacci(20)).toBe(6765);
  });
});
