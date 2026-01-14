import { triangleNumber } from './triangle-number';

describe('Triangle Number', () => {
  it('should calculate 1st triangle number', () => {
    expect(triangleNumber(1)).toBe(1);
  });

  it('should calculate 2nd triangle number', () => {
    expect(triangleNumber(2)).toBe(3);
  });

  it('should calculate 3rd triangle number', () => {
    expect(triangleNumber(3)).toBe(6);
  });

  it('should calculate 4th triangle number', () => {
    expect(triangleNumber(4)).toBe(10);
  });

  it('should calculate 5th triangle number', () => {
    expect(triangleNumber(5)).toBe(15);
  });

  it('should calculate all triangle numbers from 1 to 10', () => {
    const expected = [1, 3, 6, 10, 15, 21, 28, 36, 45, 55];

    expected.forEach((value, index) => {
      expect(triangleNumber(index + 1)).toBe(value);
    });
  });

  it('should handle large numbers', () => {
    expect(triangleNumber(100)).toBe(5050);
    expect(triangleNumber(1000)).toBe(500500);
  });
});
