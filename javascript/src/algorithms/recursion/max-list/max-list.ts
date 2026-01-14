/**
 * 리스트의 최댓값을 재귀로 찾습니다.
 * for문, while문, Math.max() 사용 금지!
 *
 * @param myList - 숫자 배열 (1개 이상의 요소)
 * @returns 리스트의 최댓값
 *
 * @example
 * maxList([1, 4, 3, 2, 5, 0, 2]) // 5
 * maxList([-1, -3, -10, -5, -9]) // -1
 */
export function maxList(myList: number[]): number {
  // 베이스 케이스: 요소가 1개면 그게 최댓값
  if (myList.length === 1) {
    return myList[0];
  }

  // 재귀 케이스: 첫 번째 요소 vs 나머지 리스트의 최댓값
  const restMax = maxList(myList.slice(1));

  // 둘 중 큰 값 리턴
  return myList[0] > restMax ? myList[0] : restMax;
}

// 직접 실행 시 테스트 (Python의 if __name__ == "__main__": 와 동일)
if (require.main === module) {
  console.log('=== 리스트의 최댓값 (재귀) ===');
  console.log(maxList([1, 4, 3, 2, 5, 0, 2]));
  console.log(maxList([-1, -3, -10, -5, -9]));
  console.log(maxList([3, 7, 3, 7, 7]));
  console.log(maxList([1, 2.7, -3, 2.8, 1.6]));
  console.log(maxList([32, 2, 3, 0, 1]));
}
