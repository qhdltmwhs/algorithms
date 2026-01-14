# 피보나치 수열 (Fibonacci Sequence)

## 문제 설명

피보나치 수열은 첫 번째와 두 번째 항이 1이고, 그 다음 항부터는 바로 앞 두 항의 합인 수열입니다.

**수열:**
- 1번째: 1
- 2번째: 1
- 3번째: 1 + 1 = 2
- 4번째: 1 + 2 = 3
- 5번째: 2 + 3 = 5
- 6번째: 3 + 5 = 8
- ...

**공식:** F(n) = F(n-1) + F(n-2), F(1) = F(2) = 1

**예시:**
- `fibonacci(1)` → 1
- `fibonacci(2)` → 1
- `fibonacci(5)` → 5
- `fibonacci(10)` → 55

## 접근 방법

### 1. 반복문 사용 (추천)

```typescript
export function fibonacci(n: number): number {
  if (n <= 2) return 1;

  let prev = 1, curr = 1;
  for (let i = 3; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}
```

**장점:**
- 시간 복잡도: O(n)
- 공간 복잡도: O(1)
- 스택 오버플로우 없음

### 2. 재귀 (비효율적)

```typescript
function fibonacciRecursive(n: number): number {
  if (n <= 2) return 1;
  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}
```

**문제점:**
- 시간 복잡도: O(2^n) - 중복 계산 많음
- fibonacci(5) 계산 시 fibonacci(3)을 2번 계산
- n이 크면 매우 느림

### 3. 재귀 + 메모이제이션 (효율적)

```typescript
function fibonacciMemo(n: number, memo: Map<number, number> = new Map()): number {
  if (n <= 2) return 1;
  if (memo.has(n)) return memo.get(n)!;

  const result = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}
```

**장점:**
- 시간 복잡도: O(n) - 각 값을 한 번만 계산
- 중복 계산 제거

## 복잡도 분석

### 반복문 (현재 구현)
- **시간 복잡도:** O(n)
  - n-2번의 루프

- **공간 복잡도:** O(1)
  - 변수 2개만 사용 (prev, curr)

### 순수 재귀
- **시간 복잡도:** O(2^n)
  - 지수적 증가
  - fibonacci(40) 계산에 수초 소요

- **공간 복잡도:** O(n)
  - 재귀 호출 스택

### 재귀 + 메모이제이션
- **시간 복잡도:** O(n)
- **공간 복잡도:** O(n)
  - 메모리 맵 저장

## 학습 포인트

1. **반복 vs 재귀**
   - 피보나치는 반복문이 더 효율적
   - 재귀는 직관적이지만 성능 문제

2. **메모이제이션 (Memoization)**
   - 중복 계산 방지
   - 동적 프로그래밍의 기초

3. **공간-시간 트레이드오프**
   - 반복문: 시간 O(n), 공간 O(1)
   - 재귀+메모: 시간 O(n), 공간 O(n)

## 성능 비교

| n | 순수 재귀 | 반복문 | 재귀+메모 |
|---|---------|-------|----------|
| 10 | 0.01ms | 0.001ms | 0.001ms |
| 20 | 2ms | 0.001ms | 0.002ms |
| 30 | 200ms | 0.002ms | 0.003ms |
| 40 | 20초 | 0.003ms | 0.004ms |

반복문이 모든 경우에서 최고 성능!

## 응용

피보나치 수열은 다음과 같은 곳에 나타납니다:

- **자연:** 나뭇가지 배열, 꽃잎 개수
- **수학:** 황금비 (Golden Ratio) = 1.618...
- **알고리즘:** 동적 프로그래밍 학습
- **계산:** 행렬 거듭제곱으로 O(log n)에 계산 가능
