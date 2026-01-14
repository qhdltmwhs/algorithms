# 폴더 구조 (Folder Structure)

이 문서는 저장소의 전체 폴더 구조와 각 언어별 상세 구조를 설명합니다.

---

## 전체 구조

```
algorithms/
├── README.md                    # 저장소 소개
├── .gitignore                   # Git 제외 파일
├── docs/                        # 📚 문서 디렉토리
│   ├── naming-conventions.md   # 네이밍 규칙
│   └── folder-structure.md     # 이 문서
│
├── javascript/                  # JavaScript/TypeScript 구현
│   ├── README.md
│   ├── package.json
│   ├── tsconfig.json
│   ├── jest.config.js
│   ├── .gitignore
│   └── src/
│       ├── index.ts
│       ├── algorithms/
│       ├── data-structures/
│       └── platforms/
│
├── python/                      # Python 구현 (예정)
│   ├── README.md
│   ├── requirements.txt
│   ├── setup.py
│   └── src/
│       └── algorithms/
│
└── java/                        # Java 구현 (예정)
    ├── README.md
    ├── pom.xml
    └── src/
        └── main/java/algorithms/
```

---

## JavaScript/TypeScript 구조 (현재)

### 전체 구조

```
javascript/
├── package.json                 # npm 설정
├── tsconfig.json                # TypeScript 설정
├── jest.config.js               # 테스트 설정
├── .gitignore                   # JavaScript 전용 gitignore
├── README.md                    # JavaScript 가이드
│
├── node_modules/                # 의존성 (git 제외)
│
└── src/
    ├── index.ts                 # 프로젝트 루트 파일
    │
    ├── algorithms/              # 알고리즘 학습
    │   ├── recursion/           # 재귀 알고리즘
    │   ├── math/                # 수학 알고리즘
    │   ├── sorting/             # 정렬 알고리즘
    │   ├── searching/           # 탐색 알고리즘
    │   ├── dynamic-programming/ # 동적 프로그래밍
    │   ├── greedy/              # 탐욕 알고리즘
    │   └── graph/               # 그래프 알고리즘
    │
    ├── data-structures/         # 자료구조 학습
    │   ├── array/               # 배열
    │   ├── linked-list/         # 링크드리스트
    │   ├── stack/               # 스택
    │   ├── queue/               # 큐
    │   ├── tree/                # 트리
    │   └── graph/               # 그래프
    │
    └── platforms/               # 플랫폼별 문제 풀이
        ├── leetcode/            # LeetCode 문제
        ├── programmers/         # 프로그래머스 문제
        └── baekjoon/            # 백준 문제
```

### 문제별 폴더 구조

각 문제는 독립된 폴더에 3개 파일로 구성됩니다:

```
src/algorithms/recursion/
├── fibonacci/
│   ├── fibonacci.ts          # 구현 코드
│   ├── fibonacci.test.ts     # 테스트 코드
│   └── fibonacci.md          # 문제 설명 및 문서
│
├── triangle-number/
│   ├── triangle-number.ts
│   ├── triangle-number.test.ts
│   └── triangle-number.md
│
├── palindrome/
│   ├── palindrome.ts
│   ├── palindrome.test.ts
│   └── palindrome.md
│
└── power/
    ├── power.ts
    ├── power.test.ts
    └── power.md
```

### 플랫폼 문제 구조

플랫폼별로 난이도나 문제 번호로 추가 분류 가능:

```
src/platforms/leetcode/
├── 0001-two-sum/
│   ├── two-sum.ts
│   ├── two-sum.test.ts
│   └── two-sum.md
│
└── 0015-3sum/
    ├── 3sum.ts
    ├── 3sum.test.ts
    └── 3sum.md
```

또는 난이도별 분류:

```
src/platforms/leetcode/
├── easy/
│   └── 0001-two-sum/
│       ├── two-sum.ts
│       ├── two-sum.test.ts
│       └── two-sum.md
│
├── medium/
│   └── 0015-3sum/
│
└── hard/
    └── 0042-trapping-rain-water/
```

---

## Python 구조 (예정)

```
python/
├── README.md
├── requirements.txt             # pip 의존성
├── setup.py                     # 패키지 설정
├── pytest.ini                   # pytest 설정
├── .gitignore
│
└── src/
    └── algorithms/
        ├── __init__.py
        │
        ├── recursion/
        │   ├── __init__.py
        │   ├── fibonacci/
        │   │   ├── __init__.py
        │   │   ├── fibonacci.py
        │   │   └── test_fibonacci.py
        │   │
        │   └── triangle_number/
        │       ├── __init__.py
        │       ├── triangle_number.py
        │       └── test_triangle_number.py
        │
        └── datastructures/
            ├── __init__.py
            └── linkedlist/
```

**주요 차이점:**
- `__init__.py` 파일로 패키지 표시 (Python 3.3 이상에서는 선택사항)
- 테스트 파일은 `test_` 접두사 사용
- 모든 파일/폴더명은 `snake_case`

---

## Java 구조 (예정)

```
java/
├── README.md
├── pom.xml                      # Maven 설정
├── .gitignore
│
└── src/
    ├── main/
    │   └── java/
    │       └── algorithms/
    │           ├── recursion/
    │           │   ├── Fibonacci.java
    │           │   └── TriangleNumber.java
    │           │
    │           └── datastructures/
    │               └── LinkedList.java
    │
    └── test/
        └── java/
            └── algorithms/
                └── recursion/
                    ├── FibonacciTest.java
                    └── TriangleNumberTest.java
```

**주요 차이점:**
- `main/` 과 `test/` 로 소스와 테스트 분리
- 패키지는 `lowercase` (붙여쓰기)
- 파일명은 `PascalCase` (클래스명과 동일)
- 테스트 클래스는 `Test` 접미사

---

## 설계 원칙

### 1. 언어별 독립성
- 각 언어는 완전히 독립된 프로젝트
- 별도의 의존성 관리 (npm, pip, maven)
- 각 언어 생태계의 표준 구조 따름

### 2. 3단계 조직화

#### Tier 1: 기본 학습 (`algorithms/`, `data-structures/`)
- **목적:** 알고리즘과 자료구조 개념 학습
- **조직:** 주제별 (sorting, graph, tree 등)
- **사용 시기:** 특정 알고리즘/자료구조를 공부할 때

#### Tier 2: 플랫폼 문제 (`platforms/`)
- **목적:** 코딩테스트 준비, 문제 풀이 연습
- **조직:** 플랫폼 > 난이도 > 문제
- **사용 시기:** 실전 문제를 풀 때

#### Tier 3: 회사별 문제 (`companies/` - 선택사항)
- **목적:** 특정 회사 면접 대비
- **조직:** 회사명 > 문제명
- **사용 시기:** 면접 준비 시

### 3. 문제별 독립 폴더
- 각 문제는 독립된 폴더
- 파일 3개: 구현, 테스트, 문서
- 확장 쉬움 (같은 문제의 다른 풀이 추가 가능)

### 4. 일관성
- 같은 언어 내에서는 동일한 패턴
- 다른 언어는 해당 언어의 관습 따름

---

## 파일 3개 패턴 (JavaScript 예시)

### 1. 구현 파일 (`fibonacci.ts`)
```typescript
/**
 * n번째 피보나치 수를 계산합니다.
 */
export function fibonacci(n: number): number {
  // 구현...
}

// 직접 실행 시 테스트
if (require.main === module) {
  console.log('=== 피보나치 수열 ===');
  for (let i = 1; i <= 10; i++) {
    console.log(fibonacci(i));
  }
}
```

### 2. 테스트 파일 (`fibonacci.test.ts`)
```typescript
import { fibonacci } from './fibonacci';

describe('Fibonacci', () => {
  it('should return 1 for first number', () => {
    expect(fibonacci(1)).toBe(1);
  });

  it('should calculate correctly', () => {
    expect(fibonacci(10)).toBe(55);
  });
});
```

### 3. 문서 파일 (`fibonacci.md`)
```markdown
# 피보나치 수열

## 문제 설명
...

## 접근 방법
...

## 복잡도
- Time: O(n)
- Space: O(1)

## 학습 포인트
...
```

---

## 새 문제 추가하기

### JavaScript
```bash
# 1. 폴더 생성 (카테고리에 맞게 선택: recursion, math, sorting 등)
mkdir -p src/algorithms/recursion/factorial

# 2. 파일 3개 생성
cd src/algorithms/recursion/factorial
touch factorial.ts
touch factorial.test.ts
touch factorial.md

# 3. 코드 작성
# 4. 테스트
npm test factorial

# 5. 직접 실행 (값 확인)
npx tsx src/algorithms/recursion/factorial/factorial.ts
```

### Python (예정)
```bash
# 1. 폴더 생성 (카테고리에 맞게 선택)
mkdir -p src/algorithms/recursion/factorial

# 2. 파일 생성
cd src/algorithms/recursion/factorial
touch __init__.py
touch factorial.py
touch test_factorial.py

# 3. 코드 작성
# 4. 테스트
pytest src/algorithms/recursion/factorial/

# 5. 직접 실행
python src/algorithms/recursion/factorial/factorial.py
```

---

## 확장 시나리오

### 새로운 플랫폼 추가
```bash
mkdir -p javascript/src/platforms/codeforces
```

### 새로운 카테고리 추가
```bash
mkdir -p javascript/src/algorithms/backtracking
```

### 같은 문제의 다른 풀이
```
src/algorithms/sorting/quick-sort/
├── quick-sort.ts              # 기본 구현
├── quick-sort-optimized.ts    # 최적화 버전
├── quick-sort-recursive.ts    # 재귀 버전
├── quick-sort.test.ts
└── quick-sort.md
```

---

## .gitignore 전략

### 루트 `.gitignore`
```gitignore
# OS
.DS_Store
Thumbs.db
*.log

# IDE
.vscode/
.idea/
*.swp
```

### 언어별 `.gitignore`

**JavaScript:**
```gitignore
node_modules/
yarn.lock
dist/
coverage/
*.js
*.js.map
!*.config.js
!jest.config.js
```

**Python:**
```gitignore
__pycache__/
*.pyc
.pytest_cache/
venv/
*.egg-info/
```

**Java:**
```gitignore
target/
*.class
.classpath
.project
```

---

## 참고 자료

- [TheAlgorithms Organization](https://github.com/TheAlgorithms)
- [trekhleb/javascript-algorithms](https://github.com/trekhleb/javascript-algorithms)
- [JavaScript Project Structure Best Practices](https://blog.logrocket.com/javascript-project-structure-best-practices/)
