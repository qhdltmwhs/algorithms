/**
 * 팰린드롬(회문) 여부를 재귀로 판단합니다.
 * for문, while문 사용 금지!
 *
 * @param word - 검사할 문자열
 * @returns 팰린드롬이면 true, 아니면 false
 *
 * @example
 * isPalindrome('기러기') // true
 * isPalindrome('토마토') // true
 * isPalindrome('스위스') // true
 * isPalindrome('12344321') // true
 * isPalindrome('hello') // false
 */
export function isPalindrome(word: string): boolean {
  // 베이스 케이스: 길이가 0 또는 1이면 팰린드롬
  if (word.length <= 1) {
    return true;
  }

  // 재귀 케이스: 첫 문자와 마지막 문자가 같은지 확인
  if (word[0] !== word[word.length - 1]) {
    return false;
  }

  // 양 끝을 제외한 가운데 부분을 재귀적으로 검사
  return isPalindrome(word.slice(1, -1));
}

// 직접 실행 시 테스트 (Python의 if __name__ == "__main__": 와 동일)
if (require.main === module) {
  console.log('=== 팰린드롬 판별 (재귀) ===');
  console.log(isPalindrome('기러기'));
  console.log(isPalindrome('토마토'));
  console.log(isPalindrome('알고리즘'));
  console.log(isPalindrome('스위스'));
  console.log(isPalindrome('123454321'));
  console.log(isPalindrome('Hello'));
  console.log(isPalindrome('12344321'));
}
