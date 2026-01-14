import { maxList } from './max-list';

describe('Max List (Recursion)', () => {
  it('should find max in mixed positive numbers', () => {
    expect(maxList([1, 4, 3, 2, 5, 0, 2])).toBe(5);
  });

  it('should find max in negative numbers', () => {
    expect(maxList([-1, -3, -10, -5, -9])).toBe(-1);
  });

  it('should find max when all same', () => {
    expect(maxList([3, 7, 3, 7, 7])).toBe(7);
  });

  it('should find max with decimals', () => {
    expect(maxList([1, 2.7, -3, 2.8, 1.6])).toBeCloseTo(2.8);
  });

  it('should find max with large first element', () => {
    expect(maxList([32, 2, 3, 0, 1])).toBe(32);
  });

  it('should handle single element', () => {
    expect(maxList([42])).toBe(42);
    expect(maxList([-5])).toBe(-5);
  });

  it('should find max when first is maximum', () => {
    expect(maxList([10, 5, 3, 1])).toBe(10);
  });

  it('should find max when last is maximum', () => {
    expect(maxList([1, 3, 5, 10])).toBe(10);
  });

  it('should handle all same values', () => {
    expect(maxList([5, 5, 5, 5])).toBe(5);
  });

  it('should handle zero in list', () => {
    expect(maxList([0, -1, -2])).toBe(0);
  });
});
