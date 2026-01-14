# 팰린드롬 (Palindrome)

## 문제 설명

팰린드롬(palindrome)이란 앞으로 읽는 것과 뒤로 읽는 것이 같은 문자열입니다.

**제약 조건:**
- `for` 문이나 `while` 문은 사용하지 말아 주세요!

**예시:**
- '기러기' → `true`
- '토마토' → `true`
- '알고리즘' → `false`
- '스위스' → `true`
- '123454321' → `true`
- 'Hello' → `false`
- '12344321' → `true`

## 접근 방법

### 재귀적 접근

팰린드롬의 특성을 재귀적으로 정의할 수 있습니다:

1. **베이스 케이스:**
   - 빈 문자열은 팰린드롬
   - 길이가 1인 문자열은 팰린드롬

2. **재귀 케이스:**
   - 첫 문자와 마지막 문자가 같으면서
   - 양 끝을 제외한 가운데 부분도 팰린드롬이면
   - 전체가 팰린드롬

### 구현 원리

```
isPalindrome("기러기")
→ '기' == '기' && isPalindrome("러")
  → '러' 하나만 남음 → true
→ true

isPalindrome("토마토")
→ '토' == '토' && isPalindrome("마")
  → '마' 하나만 남음 → true
→ true

isPalindrome("알고리즘")
→ '알' != '즘' → false
```

### 코드 구조

```typescript
export function isPalindrome(word: string): boolean {
  if (word.length <= 1) {
    return true;
  }

  if (word[0] !== word[word.length - 1]) {
    return false;
  }

  return isPalindrome(word.slice(1, -1));
}
```

## 복잡도 분석

- **시간 복잡도:** O(n)
  - n은 문자열의 길이
  - 재귀 호출마다 문자열 길이가 2씩 감소
  - 최대 n/2번의 재귀 호출

- **공간 복잡도:** O(n)
  - 재귀 호출 스택: O(n/2) = O(n)
  - `slice()` 메서드가 새 문자열 생성: O(n)

## 학습 포인트

1. **재귀의 자연스러운 활용**
   - 팰린드롬은 재귀적 성질을 가진 대표적인 문제
   - "양 끝이 같고 가운데도 팰린드롬이면 전체가 팰린드롬"

2. **베이스 케이스의 중요성**
   - `length <= 1`을 체크하여 무한 재귀 방지
   - 빈 문자열과 한 글자도 팰린드롬으로 처리

3. **문자열 슬라이싱**
   - `slice(1, -1)`: 첫 문자와 마지막 문자를 제외
   - JavaScript의 음수 인덱스 활용

## 반복문 버전과의 비교

만약 반복문을 사용한다면:

```typescript
// for 문 사용 (금지된 방식)
function isPalindromeIterative(word: string): boolean {
  for (let i = 0; i < word.length / 2; i++) {
    if (word[i] !== word[word.length - 1 - i]) {
      return false;
    }
  }
  return true;
}
```

- 반복문 버전이 공간 복잡도 측면에서 더 효율적 (O(1))
- 하지만 재귀 버전이 문제의 본질을 더 명확히 표현
