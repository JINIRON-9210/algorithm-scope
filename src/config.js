// ===== 색상 =====

// 사이트 대표 색상 (로고, 재생 버튼, 막대 기본색 등. 연한색·진한색은 이 값에서 자동으로 만듦)
export const BRAND_COLOR = '#0062ff'

// ===== 데이터 생성 =====

// 막대에 들어갈 숫자의 최솟값과 최댓값 (정수)
export const VALUE_MIN = 5
export const VALUE_MAX = 50

// 정렬·탐색 배열의 길이, 스택·큐 연산 횟수 (개)
export const ARRAY_SIZE = 12

// 스택 용량(상자 칸 수)의 최솟값과 최댓값 (개)
// 새 데이터마다 이 사이에서 무작위로 하나 정해짐
export const STACK_MIN_SIZE = 5
export const STACK_MAX_SIZE = 7

// 큐 용량(상자 칸 수)의 최솟값과 최댓값 (개)
// 새 데이터마다 이 사이에서 무작위로 하나 정해짐
export const QUEUE_MIN_SIZE = 5
export const QUEUE_MAX_SIZE = 7

// ===== 재생 =====

// 1배속일 때 다음 단계로 넘어가기까지 걸리는 시간 (ms)
export const PLAY_INTERVAL = 500

// 화면에 보여줄 배속 버튼 목록 (배)
export const SPEEDS = [0.2, 0.5, 1, 2, 4, 8]

// ===== 막대그래프 =====

// 막대그래프 영역의 높이 (SVG 단위, 화면에서는 가로폭에 맞춰 함께 늘고 줄어듦)
export const CHART_HEIGHT = 200

// 한 칸 폭 중 막대가 차지하는 비율 (0~1 비율, 나머지는 양옆 여백)
export const BAR_WIDTH_RATIO = 0.7

// ===== 상자 화면 =====

// 상자 줄 위에 더하는 여백 (px, 흰 패널 안쪽 여백에 더해짐)
export const BOX_TOP_MARGIN = 12

// 통로(벽·입구 사이) 높이 (px)
export const BOX_HEIGHT = 60

// 숫자 상자 높이 (px, 통로 높이보다 작게 해서 위아래 여유를 둠)
export const BOX_INNER_HEIGHT = 44

// 한 칸 폭 중 상자가 차지하는 비율 (0~1 비율, 나머지는 상자 사이 간격)
export const BOX_WIDTH_RATIO = 0.82

// 상자 안 숫자 크기 (px)
export const BOX_FONT_SIZE = 18

// 스택의 막힌 쪽 벽 두께 (px)
export const BOX_WALL_WIDTH = 5

// ===== 화면 크기 =====

// 헤더 로고(AlgorithmScope) 글자 크기 (px)
export const LOGO_FONT_SIZE = 25

// 알고리즘 페이지 본문의 최대 폭 (px)
export const PAGE_MAX_WIDTH = 800

// ===== 애니메이션 =====

// 1배속일 때 막대가 움직이는 시간 (ms, 배속이 빨라지면 같은 비율로 짧아짐)
export const ANIM_DURATION = 250

// 한 단계 시간 중 움직임이 차지할 수 있는 최대 비율 (0~1 비율)
export const ANIM_MAX_RATIO = 0.8

// 코드 보기를 접고 펼 때 걸리는 시간 (ms)
export const CODE_TOGGLE_DURATION = 250
