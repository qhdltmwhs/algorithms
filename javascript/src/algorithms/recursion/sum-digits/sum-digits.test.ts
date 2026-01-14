import { sumDigits } from './sum-digits';

describe('Sum Digits', () => {
  it('should calculate sum for simple number', () => {
    expect(sumDigits(123)).toBe(6); // 1 + 2 + 3
  });

  it('should calculate sum for number 22541', () => {
    expect(sumDigits(22541)).toBe(14); // 2 + 2 + 5 + 4 + 1
  });

  it('should calculate sum for number 92130', () => {
    expect(sumDigits(92130)).toBe(15); // 9 + 2 + 1 + 3 + 0
  });

  it('should calculate sum for number 12634', () => {
    expect(sumDigits(12634)).toBe(16); // 1 + 2 + 6 + 3 + 4
  });

  it('should calculate sum for number 704', () => {
    expect(sumDigits(704)).toBe(11); // 7 + 0 + 4
  });

  it('should calculate sum for number 3755', () => {
    expect(sumDigits(3755)).toBe(20); // 3 + 7 + 5 + 5
  });

  it('should handle single digit numbers', () => {
    expect(sumDigits(5)).toBe(5);
    expect(sumDigits(9)).toBe(9);
  });

  it('should handle zero', () => {
    expect(sumDigits(0)).toBe(0);
  });

  it('should handle numbers with zeros in middle', () => {
    expect(sumDigits(1001)).toBe(2); // 1 + 0 + 0 + 1
    expect(sumDigits(10203)).toBe(6); // 1 + 0 + 2 + 0 + 3
  });
});
