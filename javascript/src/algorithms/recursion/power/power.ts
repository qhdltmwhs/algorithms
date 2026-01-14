/**
 * 재귀를 사용하여 x의 n제곱을 계산합니다.
 * 분할 정복(Divide and Conquer) 방식으로 O(log n) 시간에 계산
 *
 * @param x - 밑(base)
 * @param n - 지수(exponent), 0 이상의 정수
 * @returns x의 n제곱 값
 *
 * @example
 * power(2, 3) // 8 (2 × 2 × 2)
 * power(5, 0) // 1 (모든 수의 0제곱은 1)
 * power(17, 5) // 1419857
 */
export function power(x: number, n: number): number {
  // 베이스 케이스 1: x의 0제곱은 1
  if (n === 0) {
    return 1;
  }

  // 베이스 케이스 2: x의 1제곱은 x
  if (n === 1) {
    return x;
  }

  // 재귀 케이스: n을 반으로 나누어 계산
  const half = Math.floor(n / 2);
  const halfPower = power(x, half);

  // n이 짝수인 경우: x^n = x^(n/2) × x^(n/2)
  if (n % 2 === 0) {
    return halfPower * halfPower;
  }

  // n이 홀수인 경우: x^n = x × x^(n//2) × x^(n//2)
  return x * halfPower * halfPower;
}

// 직접 실행 시 테스트 (Python의 if __name__ == "__main__": 와 동일)
if (require.main === module) {
  console.log('=== 숫자의 거듭제곱 (재귀) ===');
  console.log(power(2, 3)); // 8
  console.log(power(5, 0)); // 1
  console.log(power(17, 5)); // 1419857
  console.log(power(3, 17)); // 129140163
  console.log(power(4, 18)); // 68719476736
}
