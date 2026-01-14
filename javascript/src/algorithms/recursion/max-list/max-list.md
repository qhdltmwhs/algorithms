# 리스트의 최댓값 찾기 (Max in List)

## 문제 설명

주어진 숫자 배열에서 최댓값을 찾습니다. 단, `for` 문, `while` 문, `Math.max()` 사용 금지!

**제약 조건:**
- for 문 사용 금지
- while 문 사용 금지
- Math.max() 사용 금지
- 재귀로 구현해야 함

**예시:**
- `[1, 4, 3, 2, 5, 0, 2]` → 5
- `[-1, -3, -10, -5, -9]` → -1
- `[32, 2, 3, 0, 1]` → 32
- `[42]` → 42

## 접근 방법

### 재귀적 사고

리스트의 최댓값을 재귀적으로 정의하면:

1. **베이스 케이스:** 요소가 1개면 그게 최댓값
2. **재귀 케이스:**
   - 첫 번째 요소
   - 나머지 리스트의 최댓값
   - 둘 중 큰 값이 전체 최댓값

### 구현

```typescript
export function maxList(myList: number[]): number {
  // 베이스 케이스
  if (myList.length === 1) {
    return myList[0];
  }

  // 재귀 케이스
  const restMax = maxList(myList.slice(1));
  return myList[0] > restMax ? myList[0] : restMax;
}
```

### 동작 과정

**예시: [3, 1, 4, 2]**

```
maxList([3, 1, 4, 2])
├─ 3 vs maxList([1, 4, 2])
│         └─ 1 vs maxList([4, 2])
│                   └─ 4 vs maxList([2])
│                             └─ 2 (베이스 케이스)
│                   └─ max(4, 2) = 4
│         └─ max(1, 4) = 4
└─ max(3, 4) = 4
```

## 복잡도 분석

- **시간 복잡도:** O(n)
  - n개 요소를 각각 한 번씩 비교
  - n-1번의 재귀 호출

- **공간 복잡도:** O(n)
  - 재귀 호출 스택: O(n)
  - `slice(1)` 메서드가 새 배열 생성: O(n)

## 최적화 방법

### 1. 인덱스 사용 (배열 복사 방지)

```typescript
function maxListOptimized(myList: number[], index: number = 0): number {
  if (index === myList.length - 1) {
    return myList[index];
  }

  const restMax = maxListOptimized(myList, index + 1);
  return myList[index] > restMax ? myList[index] : restMax;
}
```

**개선:**
- 공간 복잡도: O(n) → O(n) (재귀 스택만)
- slice() 호출 제거로 성능 향상

### 2. 분할 정복 (Divide and Conquer)

```typescript
function maxListDivideConquer(myList: number[], left: number = 0, right: number = myList.length - 1): number {
  if (left === right) {
    return myList[left];
  }

  const mid = Math.floor((left + right) / 2);
  const leftMax = maxListDivideConquer(myList, left, mid);
  const rightMax = maxListDivideConquer(myList, mid + 1, right);

  return leftMax > rightMax ? leftMax : rightMax;
}
```

**특징:**
- 시간 복잡도: 여전히 O(n)
- 재귀 트리가 균형 잡힘
- 병렬 처리 가능성

## 학습 포인트

1. **재귀적 사고**
   - 큰 문제를 작은 문제로 분해
   - "첫 요소 vs 나머지 중 최댓값"

2. **베이스 케이스 중요성**
   - `length === 1`로 재귀 종료
   - 없으면 무한 재귀

3. **배열 메서드**
   - `slice(1)`: 첫 요소 제외한 새 배열
   - 비파괴적 메서드 (원본 유지)

4. **삼항 연산자**
   - `조건 ? 참 : 거짓`
   - if-else 대체

## 반복문 버전과의 비교

### 반복문 (금지된 방법)

```typescript
function maxListIterative(myList: number[]): number {
  let max = myList[0];
  for (let i = 1; i < myList.length; i++) {
    if (myList[i] > max) {
      max = myList[i];
    }
  }
  return max;
}
```

**비교:**

| 구분 | 재귀 | 반복문 |
|-----|------|--------|
| 시간 | O(n) | O(n) |
| 공간 | O(n) | O(1) |
| 가독성 | 높음 | 보통 |
| 성능 | 낮음 | 높음 |
| 학습 가치 | 높음 | 낮음 |

## Math.max() 활용 (금지된 방법)

```typescript
// 한 줄로 해결 (하지만 재귀 학습이 목적!)
const max = Math.max(...myList);
```

이 문제는 재귀 연습이 목적이므로 재귀로 풀어야 합니다!

## 엣지 케이스

- **빈 배열:** 문제 조건상 1개 이상 보장
- **단일 요소:** 베이스 케이스로 처리
- **음수만:** -1이 최댓값일 수 있음
- **모두 같은 값:** 어떤 요소든 최댓값
