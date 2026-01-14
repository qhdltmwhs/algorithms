import { isPalindrome } from './palindrome';

describe('Palindrome (Recursion)', () => {
  it('should return true for 기러기', () => {
    expect(isPalindrome('기러기')).toBe(true);
  });

  it('should return true for 토마토', () => {
    expect(isPalindrome('토마토')).toBe(true);
  });

  it('should return false for 알고리즘', () => {
    expect(isPalindrome('알고리즘')).toBe(false);
  });

  it('should return true for 스위스', () => {
    expect(isPalindrome('스위스')).toBe(true);
  });

  it('should return true for numeric palindrome 123454321', () => {
    expect(isPalindrome('123454321')).toBe(true);
  });

  it('should return false for Hello', () => {
    expect(isPalindrome('Hello')).toBe(false);
  });

  it('should return true for numeric palindrome 12344321', () => {
    expect(isPalindrome('12344321')).toBe(true);
  });

  it('should handle single character', () => {
    expect(isPalindrome('a')).toBe(true);
    expect(isPalindrome('가')).toBe(true);
  });

  it('should handle empty string', () => {
    expect(isPalindrome('')).toBe(true);
  });

  it('should handle two character palindrome', () => {
    expect(isPalindrome('aa')).toBe(true);
    expect(isPalindrome('ab')).toBe(false);
  });

  it('should handle longer palindromes', () => {
    expect(isPalindrome('racecar')).toBe(true);
    expect(isPalindrome('level')).toBe(true);
    expect(isPalindrome('algorithm')).toBe(false);
  });
});
