# 자릿수의 합 (Sum of Digits)

## 문제 설명

주어진 양의 정수의 각 자릿수를 모두 더한 값을 구합니다.

**예시:**
- 123 → 1 + 2 + 3 = 6
- 704 → 7 + 0 + 4 = 11
- 22541 → 2 + 2 + 5 + 4 + 1 = 14
- 92130 → 9 + 2 + 1 + 3 + 0 = 15

## 접근 방법

### 1. 문자열 변환 (현재 구현)

```typescript
export function sumDigits(n: number): number {
  return String(n)
    .split('')
    .reduce((sum, digit) => sum + Number(digit), 0);
}
```

**과정:**
1. 숫자를 문자열로 변환: `123` → `"123"`
2. 문자 배열로 분리: `"123"` → `["1", "2", "3"]`
3. 각 문자를 숫자로 변환하여 합산

**장점:**
- 간결하고 읽기 쉬움
- 함수형 프로그래밍 스타일

### 2. 수학 연산 사용

```typescript
function sumDigitsMath(n: number): number {
  let sum = 0;
  while (n > 0) {
    sum += n % 10;  // 마지막 자릿수 추출
    n = Math.floor(n / 10);  // 마지막 자릿수 제거
  }
  return sum;
}
```

**과정 (123 예시):**
```
1. sum = 0 + (123 % 10) = 3, n = 12
2. sum = 3 + (12 % 10) = 5, n = 1
3. sum = 5 + (1 % 10) = 6, n = 0
```

**장점:**
- 문자열 변환 없이 순수 수학 연산
- 메모리 효율적

### 3. 재귀 사용

```typescript
function sumDigitsRecursive(n: number): number {
  if (n < 10) return n;
  return (n % 10) + sumDigitsRecursive(Math.floor(n / 10));
}
```

**과정 (123 예시):**
```
sumDigitsRecursive(123)
= 3 + sumDigitsRecursive(12)
  = 3 + 2 + sumDigitsRecursive(1)
    = 3 + 2 + 1
= 6
```

## 복잡도 분석

### 문자열 변환 방식 (현재 구현)
- **시간 복잡도:** O(d)
  - d는 자릿수 개수
  - String(n): O(d)
  - split: O(d)
  - reduce: O(d)

- **공간 복잡도:** O(d)
  - 문자열 배열 생성

### 수학 연산 방식
- **시간 복잡도:** O(d)
  - d번의 나머지/나눗셈 연산

- **공간 복잡도:** O(1)
  - 변수 2개만 사용

### 재귀 방식
- **시간 복잡도:** O(d)
- **공간 복잡도:** O(d)
  - 재귀 호출 스택

여기서 d = log₁₀(n) (자릿수는 로그 스케일)

## 학습 포인트

1. **여러 접근법 존재**
   - 문자열 처리: 직관적
   - 수학 연산: 효율적
   - 재귀: 함수형

2. **모듈로 연산 활용**
   - `n % 10`: 마지막 자릿수 추출
   - `Math.floor(n / 10)`: 마지막 자릿수 제거

3. **함수형 프로그래밍**
   - `split().reduce()`: 배열 메서드 체이닝
   - 불변성 유지

4. **타입 변환**
   - Number ↔ String 상호 변환
   - `String(n)`, `Number(s)`

## 성능 비교

| 방법 | 시간 | 공간 | 가독성 |
|-----|------|------|--------|
| 문자열 | O(d) | O(d) | ⭐⭐⭐ |
| 수학 | O(d) | O(1) | ⭐⭐ |
| 재귀 | O(d) | O(d) | ⭐⭐ |

**추천:**
- 가독성 우선: 문자열 방식 (현재 구현)
- 성능 우선: 수학 연산 방식

## 응용

자릿수 합은 다음과 같은 곳에 활용됩니다:

- **디지털 루트 (Digital Root):** 한 자릿수가 될 때까지 반복
- **체크섬 (Checksum):** 신용카드 번호 검증
- **수학:** 9로 나눈 나머지와 관계 (합동식)
  - sumDigits(n) % 9 === n % 9
