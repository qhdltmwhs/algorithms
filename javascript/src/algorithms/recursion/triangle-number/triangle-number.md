# 삼각수 (Triangle Number)

## 문제 설명

똑같은 숫자를 여러 번 곱한 것을 거듭제곱이라고 합니다.

- 2의 5제곱: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32
- 3의 4제곱: 3⁴ = 3 × 3 × 3 × 3 = 81

**삼각수의 정의:**
- 1의 삼각수: 1
- 2의 삼각수: 1 + 2 = 3
- 3의 삼각수: 1 + 2 + 3 = 6
- 4의 삼각수: 1 + 2 + 3 + 4 = 10

n번째 삼각수는 1부터 n까지의 합입니다.

**예시:**
- `triangleNumber(1)` → 1
- `triangleNumber(2)` → 3
- `triangleNumber(3)` → 6
- `triangleNumber(10)` → 55

## 접근 방법

### 수학 공식 사용

삼각수는 수학 공식으로 바로 계산할 수 있습니다:

**공식:** n × (n + 1) / 2

**예시:**
- n=10: 10 × 11 / 2 = 55
- n=100: 100 × 101 / 2 = 5050

### 구현

```typescript
export function triangleNumber(n: number): number {
  return (n * (n + 1)) / 2;
}
```

이 공식은 가우스(Gauss)가 어렸을 때 1부터 100까지 빠르게 더하는 방법으로 유명합니다.

## 복잡도 분석

- **시간 복잡도:** O(1)
  - 곱셈과 나눗셈 각 1번씩만 수행
  - n의 크기와 무관하게 일정

- **공간 복잡도:** O(1)
  - 추가 메모리 사용 없음

## 학습 포인트

1. **수학 공식 활용**
   - 반복문 없이 O(1)에 해결
   - 1 + 2 + 3 + ... + n = n(n+1)/2

2. **효율성**
   - 반복문: O(n) → 공식: O(1)
   - 큰 n에서 극적인 성능 차이

3. **가우스의 일화**
   - 어린 가우스가 1~100을 빠르게 계산
   - 1+100=101, 2+99=101, ... 50쌍 → 50×101=5050

## 다른 풀이법

### 반복문 사용 (O(n))
```typescript
function triangleNumberLoop(n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
```

### 재귀 사용 (O(n))
```typescript
function triangleNumberRecursive(n: number): number {
  if (n === 1) return 1;
  return n + triangleNumberRecursive(n - 1);
}
```

공식을 사용하는 것이 가장 효율적입니다!
