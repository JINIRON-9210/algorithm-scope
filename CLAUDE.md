# AlgorithmScope

알고리즘·자료구조를 단계별 애니메이션으로 보여주는 한국어 학습 사이트.

## 기술 스택
- React + Vite, JavaScript (TypeScript 아님)
- Tailwind CSS v4
- GitHub Pages 배포 (npm run deploy)

## 작업 규칙
- 답변과 코드 주석은 한국어로
- 코드를 고치기 전에 무엇을 어떻게 바꿀지 먼저 설명하고 확인받기
- 바꾼 뒤에는 무엇을 왜 바꿨는지 짧게 요약하기

## 핵심 구조
- 알고리즘은 src/algorithms/ 의 제너레이터 함수. yield로 스냅샷 { array, marks, message, line } 을 내보냄
- 알고리즘 파일은 화면(React)을 import하지 않음
- 화면용 코드 줄 목록은 각 알고리즘 파일에서 export const ○○Code 로 내보냄
- line은 ○○Code 배열의 번호(0부터)
- 등록은 src/data/algorithms.js 의 code 칸
- 화면 표시는 src/components/Visualizer.jsx (모든 알고리즘 공용)
- 참고 구현: src/algorithms/bubbleSort.js
## 코드 줄 강조 규칙
- 스냅샷에는 줄 번호(line) 대신 단계 이름(step)을 넣는다. 예: step: 'loop' | 'compare' | 'swap' | 'skip'
- 각 알고리즘 파일은 화면용 코드를 언어별로 export한다
  - 형태: ○○Code = { js: { lines: [...], at: { 단계이름: 줄번호 } }, py: { lines: [...], at: {...} } }
  - 줄 번호는 lines 배열 기준 0부터
- 표기 스타일은 언어 안에서 11개 알고리즘 모두 통일 (들여쓰기 4칸)
- 반복문이 새로 시작될 때 반복문 줄을 강조하는 yield를 넣는다
- 조건이 거짓이라 건너뛰는 경우에도 yield를 넣는다
  - JS: if 블록의 닫는 괄호 줄을 강조
  - Python: else: 와 pass 를 넣고 else: 줄을 강조
- 재귀가 필요한 알고리즘(병합, 퀵, 힙)은 함수 정의를 그대로 보여준다