# 네이밍 규칙 (Naming Conventions)

이 문서는 각 프로그래밍 언어별 네이밍 규칙을 정리합니다.

---

## JavaScript/TypeScript

### 폴더명
- **규칙:** `kebab-case` (소문자 + 하이픈)
- **예시:** `fibonacci/`, `triangle-number/`, `two-sum/`

### 파일명
- **규칙:** `kebab-case.ts`
- **예시:**
  - `fibonacci.ts`
  - `triangle-number.ts`
  - `triangle-number.test.ts`

### 함수명
- **규칙:** `camelCase` (첫 단어 소문자, 이후 대문자 시작)
- **예시:** `triangleNumber()`, `twoSum()`, `mergeSort()`

### 클래스명
- **규칙:** `PascalCase` (모든 단어 첫 글자 대문자)
- **예시:** `LinkedList`, `BinaryTree`, `TriangleNumber`

### 상수
- **규칙:** `UPPER_SNAKE_CASE` (대문자 + 언더스코어)
- **예시:** `MAX_SIZE`, `DEFAULT_VALUE`

### 예시 코드
```typescript
// 파일: fibonacci/fibonacci.ts

export function fibonacci(n: number): number {  // camelCase 함수
  if (n <= 2) return 1;

  let prev = 1;
  let curr = 1;

  for (let i = 3; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }

  return curr;
}

export class Fibonacci {  // PascalCase 클래스
  calculate(n: number): number {
    return fibonacci(n);
  }
}

const MAX_FIBONACCI_INDEX = 100;  // UPPER_SNAKE_CASE 상수
```

---

## Python

### 폴더명 (패키지)
- **규칙:** `lowercase` (짧은 경우) 또는 `snake_case` (긴 경우)
- **예시:** `fibonacci/`, `math/`, `data_structures/`
- **PEP 8 권장:** 가능하면 짧게, 필요시 언더스코어

### 파일명 (모듈)
- **규칙:** `snake_case.py` (소문자 + 언더스코어)
- **예시:**
  - `fibonacci.py`
  - `triangle_number.py`
  - `test_fibonacci.py` (테스트는 `test_` 접두사)

### 함수명
- **규칙:** `snake_case`
- **예시:** `triangle_number()`, `two_sum()`, `merge_sort()`

### 클래스명
- **규칙:** `PascalCase`
- **예시:** `LinkedList`, `BinaryTree`, `TriangleNumber`

### 상수
- **규칙:** `UPPER_SNAKE_CASE`
- **예시:** `MAX_SIZE`, `DEFAULT_VALUE`

### 예시 코드
```python
# 파일: fibonacci/fibonacci.py

def fibonacci(n):  # snake_case 함수
    """
    n번째 피보나치 수를 계산합니다.
    """
    if n <= 2:
        return 1

    prev = 1
    curr = 1

    for i in range(3, n + 1):
        next_val = prev + curr
        prev = curr
        curr = next_val

    return curr


class Fibonacci:  # PascalCase 클래스
    """피보나치 계산 클래스"""

    def calculate(self, n):  # snake_case 메서드
        return fibonacci(n)


MAX_FIBONACCI_INDEX = 100  # UPPER_SNAKE_CASE 상수
```

---

## Java

### 폴더명 (패키지)
- **규칙:** `lowercase` (모두 소문자, 붙여쓰기)
- **예시:** `fibonacci/`, `math/`, `datastructures/`
- **Oracle 권장:** 모두 소문자, 하이픈이나 언더스코어 사용 안 함

### 파일명 (클래스)
- **규칙:** `PascalCase.java` (클래스명과 동일)
- **예시:**
  - `Fibonacci.java`
  - `TriangleNumber.java`
  - `FibonacciTest.java` (테스트는 `Test` 접미사)

### 메서드명
- **규칙:** `camelCase`
- **예시:** `triangleNumber()`, `twoSum()`, `mergeSort()`

### 클래스명
- **규칙:** `PascalCase`
- **예시:** `LinkedList`, `BinaryTree`, `TriangleNumber`

### 상수
- **규칙:** `UPPER_SNAKE_CASE`
- **예시:** `MAX_SIZE`, `DEFAULT_VALUE`

### 예시 코드
```java
// 파일: Fibonacci.java
package algorithms.math;  // lowercase 패키지

public class Fibonacci {  // PascalCase 클래스

    public static int calculate(int n) {  // camelCase 메서드
        if (n <= 2) {
            return 1;
        }

        int prev = 1;
        int curr = 1;

        for (int i = 3; i <= n; i++) {
            int next = prev + curr;
            prev = curr;
            curr = next;
        }

        return curr;
    }

    private static final int MAX_FIBONACCI_INDEX = 100;  // UPPER_SNAKE_CASE 상수
}
```

---

## 비교표

| 항목 | JavaScript/TypeScript | Python | Java |
|------|----------------------|--------|------|
| **폴더** | `kebab-case` | `lowercase` or `snake_case` | `lowercase` |
| **파일** | `kebab-case.ts` | `snake_case.py` | `PascalCase.java` |
| **함수/메서드** | `camelCase` | `snake_case` | `camelCase` |
| **클래스** | `PascalCase` | `PascalCase` | `PascalCase` |
| **상수** | `UPPER_SNAKE_CASE` | `UPPER_SNAKE_CASE` | `UPPER_SNAKE_CASE` |
| | | | |
| **예시 폴더** | `triangle-number/` | `math/` | `math/` |
| **예시 파일** | `triangle-number.ts` | `triangle_number.py` | `TriangleNumber.java` |
| **예시 함수** | `triangleNumber()` | `triangle_number()` | `triangleNumber()` |
| **예시 클래스** | `TriangleNumber` | `TriangleNumber` | `TriangleNumber` |

---

## 특수 케이스

### LeetCode 문제 (JavaScript)
```
파일명: {4자리번호}-{문제명}.ts
예시: 0001-two-sum.ts, 0015-3sum.ts
```

### 테스트 파일
- **JavaScript:** `*.test.ts` (Jest 컨벤션)
- **Python:** `test_*.py` (pytest 컨벤션)
- **Java:** `*Test.java` (JUnit 컨벤션)

### 문제 문서
- **공통:** `*.md` (파일명과 동일)
- **예시:** `fibonacci.md`, `triangle_number.md`, `Fibonacci.md`

---

## 왜 언어마다 다른가?

### JavaScript: kebab-case
- 웹 개발 생태계 표준
- URL 친화적
- 대소문자 구분 문제 회피

### Python: snake_case
- PEP 8 공식 스타일 가이드
- 가독성 중시
- 하이픈은 빼기 연산으로 인식되어 사용 불가

### Java: lowercase (패키지)
- Oracle Java Code Conventions
- 패키지는 식별자 규칙을 따라야 함 (하이픈 불가)
- 도메인 역순 사용 관례 (com.company.project)

---

## 참고 자료

- [JavaScript Style Guide (Airbnb)](https://github.com/airbnb/javascript)
- [PEP 8 - Python Style Guide](https://www.python.org/dev/peps/pep-0008/)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- [Oracle Java Code Conventions](https://www.oracle.com/java/technologies/javase/codeconventions-contents.html)
