/**
 * n번째 삼각수를 계산합니다.
 * 삼각수는 1부터 n까지의 합입니다.
 *
 * @param n - 양의 정수
 * @returns n번째 삼각수
 *
 * @example
 * triangleNumber(1) // 1
 * triangleNumber(3) // 6
 * triangleNumber(10) // 55
 */
export function triangleNumber(n: number): number {
  // 삼각수 공식: n * (n + 1) / 2
  return (n * (n + 1)) / 2;
}

// 직접 실행 시 테스트 (Python의 if __name__ == "__main__": 와 동일)
if (require.main === module) {
  console.log('=== 삼각수 계산 결과 ===');
  for (let i = 1; i <= 10; i++) {
    console.log(triangleNumber(i));
  }
}
