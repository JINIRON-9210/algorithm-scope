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
- 조절 가능한 설정값은 src/config.js 에 모은다. 새 설정값도 여기에 추가한다
- config.js에는 최종 값만 적고, 계산은 사용하는 코드에서 한다
- config 값을 쓰는 크기 지정은 Tailwind 클래스 대신 style 속성을 쓴다
- 대표 색상은 config.js의 BRAND_COLOR 하나로 관리한다. 파란색 계열 Tailwind 클래스 대신 brand 색을 쓴다
## 코드 줄 강조 규칙
- 화면용 ○○Code는 파이썬 문법으로 작성 (실제 실행 코드는 JavaScript 그대로)
- 모범답안: src/algorithms/bubbleSort.js 의 bubbleSortCode. 표기 스타일을 이것과 통일
- 들여쓰기는 4칸
- line은 ○○Code 배열의 번호(0부터)
- 반복문이 새로 시작될 때 반복문 줄을 강조하는 yield를 넣기
- 조건이 거짓이라 건너뛰는 경우, else: 와 pass 를 넣고 그 줄을 강조하는 yield를 넣기
- 재귀가 필요한 알고리즘(병합, 퀵, 힙)은 def 함수 정의를 그대로 보여주기