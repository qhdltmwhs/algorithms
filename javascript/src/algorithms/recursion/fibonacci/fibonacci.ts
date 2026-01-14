/**
 * n번째 피보나치 수를 계산합니다.
 * 피보나치 수열: 1, 1, 2, 3, 5, 8, 13, 21, ...
 *
 * @param n - 양의 정수 (1 이상)
 * @returns n번째 피보나치 수
 *
 * @example
 * fibonacci(1) // 1
 * fibonacci(2) // 1
 * fibonacci(3) // 2
 * fibonacci(10) // 55
 */
export function fibonacci(n: number): number {
  if (n <= 2) {
    return 1;
  }

  let prev = 1;  // (n-2)번째 수
  let curr = 1;  // (n-1)번째 수

  for (let i = 3; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }

  return curr;
}

// 직접 실행 시 테스트 (Python의 if __name__ == "__main__": 와 동일)
if (require.main === module) {
  console.log('=== 피보나치 수열 ===');
  for (let i = 1; i <= 16; i++) {
    console.log(fibonacci(i));
  }
}
