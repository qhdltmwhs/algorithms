/**
 * n의 각 자릿수의 합을 구합니다.
 *
 * @param n - 양의 정수
 * @returns 각 자릿수의 합
 *
 * @example
 * sumDigits(123) // 6 (1 + 2 + 3)
 * sumDigits(704) // 11 (7 + 0 + 4)
 */
export function sumDigits(n: number): number {
  // 숫자를 문자열로 변환 후 각 자릿수를 더함
  return String(n)
    .split('')
    .reduce((sum, digit) => sum + Number(digit), 0);
}

// 직접 실행 시 테스트 (Python의 if __name__ == "__main__": 와 동일)
if (require.main === module) {
  console.log('=== 자릿수의 합 ===');
  console.log(sumDigits(22541));
  console.log(sumDigits(92130));
  console.log(sumDigits(12634));
  console.log(sumDigits(704));
  console.log(sumDigits(3755));
}
