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