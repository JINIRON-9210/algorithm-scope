# AlgorithmScope

알고리즘·자료구조를 단계별 애니메이션으로 보여주는 한국어 학습 사이트.

## 기술 스택
- React + Vite, JavaScript (TypeScript 아님)
- Tailwind CSS v4
- GitHub Pages 배포 (npm run deploy)
- 애니메이션은 라이브러리 없이 CSS transition/animation으로 구현

## 작업 규칙
- 답변과 코드 주석은 한국어로
- 코드를 고치기 전에 무엇을 어떻게 바꿀지 먼저 설명하고 확인받기
- 바꾼 뒤에는 무엇을 왜 바꿨는지 짧게 요약하기
- 이미 검증된 알고리즘 파일(src/algorithms/)은 꼭 필요할 때만 수정하기
- 코드를 고친 뒤에는 npm test로 전체 테스트를 돌리고 결과를 보고하기
- 테스트가 실패하면 알고리즘이나 테스트를 임의로 고쳐서 통과시키지 말고, 원인을 먼저 보고하기
- 테스트 파일은 src/algorithms/__tests__/ 에 ○○.test.js 로 둔다

## 핵심 구조

### 알고리즘
- src/algorithms/ 의 제너레이터 함수. yield로 스냅샷 { array, marks, message, line } 을 내보냄
  - 스택·큐는 추가로 slots(고정 칸 수)를 내보냄
- 알고리즘 파일은 화면(React)을 import하지 않음
- 화면용 코드 줄 목록은 각 알고리즘 파일에서 export const ○○Code 로 내보냄
- line은 ○○Code 배열의 번호(0부터)
- 참고 구현: src/algorithms/bubbleSort.js

### 등록과 입력 데이터
- 등록은 src/data/algorithms.js 의 ALGORITHMS 배열 (run, code, createInput, view 등)
- view 값으로 화면 종류를 고름: 없으면 막대그래프, 'stack' / 'queue'면 상자 화면
- 입력 생성 함수도 algorithms.js에 있음 (randomArray, uniqueArray, searchInput, randomOps, capacityInput)
  - 스택·큐 입력은 { ops, capacity } 형태. capacity는 config의 MIN~MAX 사이에서 무작위

### 화면
- src/components/Visualizer.jsx: 재생 제어, 막대그래프, 코드 패널(접기·펼치기), 범례. 모든 알고리즘 공용
- src/components/BoxView.jsx: 스택·큐의 가로 상자 화면. 스택/큐 차이는 Visualizer의 BOX_KINDS에서 props로 넘김
- 상태 이름(marks)과 색·범례 글자는 Visualizer의 COLORS, LABELS에 등록
  - 상태 이름은 실제 의미에 맞게 짓는다 (예: 임시 정렬 partial, 한 칸 밀림 shift, 작은 값 들어갈 자리 next)
  - 메시지(message)에 색 이름을 쓰지 않는다 (색이 바뀌면 설명이 틀려지므로)

### 애니메이션
- 막대·상자 구분용 id는 src/utils/barIds.js 의 assignBarIds가 붙임 (알고리즘 파일에서 id를 만들지 않음)
  - 움직임 표시(swap, shift)가 없고 같은 자리에 같은 값이면 제자리로 보고, 나머지 같은 값은 앞에서부터 순서를 지켜 짝지음
  - 값이 자리를 옮기는 새 상태를 만들면 barIds.js의 MOVING에도 추가한다
  - 스택·큐는 'pop' 표시 칸을 힌트로 넘겨 정확히 짝지음
- 막대는 id 순서로 고정해서 그림 (순서를 바꾸면 transition이 끊김)
- 움직이는 막대가 다른 막대에 가려지지 않도록, 같은 막대를 위층에 한 번 더 그리고 이번 단계에 자리가 바뀐 막대만 보이게 함 (findMovedIds)
- 애니메이션 시간은 배속에 맞춰 줄고, "이전"·단계 바 이동 시에는 애니메이션 없이 바로 바뀜

### 설정값과 색
- 조절 가능한 설정값은 src/config.js 에 모은다. 새 설정값도 여기에 추가한다
- config.js에는 최종 값만 적고, 계산은 사용하는 코드에서 한다
- config 값을 쓰는 크기 지정은 Tailwind 클래스 대신 style 속성을 쓴다 (Tailwind 클래스에는 변수를 넣을 수 없음)
- 대표 색상은 config.js의 BRAND_COLOR 하나로 관리한다. 파란색 계열 Tailwind 클래스 대신 brand 색을 쓴다
- 배경색 위 글자색은 src/utils/textColor.js 의 textColorFor로 자동 선택한다

## 코드 줄 강조 규칙
- 화면용 ○○Code는 파이썬 문법으로 작성 (실제 실행 코드는 JavaScript 그대로)
- 모범답안: src/algorithms/bubbleSort.js 의 bubbleSortCode. 표기 스타일을 이것과 통일
- 들여쓰기는 4칸
- line은 ○○Code 배열의 번호(0부터)
- 반복문이 새로 시작될 때 반복문 줄을 강조하는 yield를 넣기
- 조건이 거짓이라 건너뛰는 경우, else: 와 pass 를 넣고 그 줄을 강조하는 yield를 넣기
- 재귀가 필요한 알고리즘(병합, 퀵, 힙)은 def 함수 정의를 그대로 보여주기