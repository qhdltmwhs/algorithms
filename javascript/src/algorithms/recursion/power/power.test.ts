import { power } from './power';

describe('Power (Recursion)', () => {
  it('should calculate 2^3', () => {
    expect(power(2, 3)).toBe(8);
  });

  it('should return 1 for any number to the power of 0', () => {
    expect(power(5, 0)).toBe(1);
    expect(power(17, 0)).toBe(1);
    expect(power(100, 0)).toBe(1);
  });

  it('should calculate 17^5', () => {
    expect(power(17, 5)).toBe(1419857);
  });

  it('should calculate 3^17', () => {
    expect(power(3, 17)).toBe(129140163);
  });

  it('should calculate 4^18', () => {
    expect(power(4, 18)).toBe(68719476736);
  });

  it('should return the number itself for power of 1', () => {
    expect(power(7, 1)).toBe(7);
    expect(power(42, 1)).toBe(42);
  });

  it('should handle small powers', () => {
    expect(power(2, 2)).toBe(4);
    expect(power(3, 2)).toBe(9);
    expect(power(5, 2)).toBe(25);
  });

  it('should handle power of 2 calculations', () => {
    expect(power(2, 5)).toBe(32); // 2^5 = 32
    expect(power(2, 10)).toBe(1024); // 2^10 = 1024
  });

  it('should handle power of 5 calculations', () => {
    expect(power(5, 2)).toBe(25);
    expect(power(5, 4)).toBe(625);
    expect(power(5, 8)).toBe(390625);
  });

  it('should calculate large exponents efficiently', () => {
    expect(power(2, 20)).toBe(1048576);
    expect(power(3, 10)).toBe(59049);
  });
});
