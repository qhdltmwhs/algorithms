# JavaScript/TypeScript Algorithms

## 설정

```bash
npm install
```

## 구조

- `src/data-structures/` - 배열, 링크드리스트, 트리, 그래프 등
- `src/algorithms/` - 정렬, 탐색, DP, 그리디 등
- `src/platforms/` - LeetCode, 프로그래머스, 백준 문제

## 실행

```bash
npm test                    # 전체 테스트
npm test 문제명             # 특정 문제 테스트
npm run test:watch          # watch 모드
npm run test:coverage       # 커버리지 확인
```

## 문제 파일 구성

각 문제는 3개 파일로 구성:
- `문제명.ts` - 구현 코드
- `문제명.test.ts` - 테스트 코드
- `문제명.md` - 문제 설명, 접근법, 복잡도

## 네이밍 규칙

- 파일명: `kebab-case` (예: `two-sum.ts`)
- 함수명: `camelCase` (예: `twoSum`)
- 클래스명: `PascalCase` (예: `LinkedList`)
