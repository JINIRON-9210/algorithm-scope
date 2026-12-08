// 새로 작성할 코드 (src/algorithms/bubbleSort.test.js)
import { describe, test, expect } from 'vitest'
import { bubbleSort, bubbleSortCode } from '../bubbleSort'
import { randomArray } from '../../data/algorithms'

// 제너레이터를 끝까지 돌려서 모든 단계(스냅샷)를 배열로 모으는 도우미
const runAll = (input) => [...bubbleSort(input)]

describe('버블 정렬', () => {
  test('배열을 오름차순으로 정렬한다', () => {
    // 준비: 고정된 입력
    const input = [5, 3, 8, 1, 4]
    // 실행: 마지막 단계의 배열을 꺼냄
    const last = runAll(input).at(-1).array
    // 확인: 정렬된 결과와 같아야 함
    expect(last).toEqual([1, 3, 4, 5, 8])
  })

  test('같은 값이 섞여 있어도 정렬한다', () => {
    const last = runAll([3, 1, 3, 2, 1]).at(-1).array
    expect(last).toEqual([1, 1, 2, 3, 3])
  })

  test('원본 배열은 바꾸지 않는다', () => {
    const input = [5, 3, 8, 1]
    runAll(input)
    // 화면이 원본을 다시 쓸 수 있도록, 원본은 그대로여야 함
    expect(input).toEqual([5, 3, 8, 1])
  })

  test('강조할 코드 줄 번호는 항상 코드 범위 안에 있다', () => {
    const steps = runAll([5, 3, 8, 1, 4])
    for (const step of steps) {
      // line이 없는 단계(시작·완료)는 건너뜀
      if (step.line === undefined) continue
      expect(step.line).toBeGreaterThanOrEqual(0)
      expect(step.line).toBeLessThan(bubbleSortCode.length)
    }
  })

  test('무작위 배열 100개도 모두 정렬한다', () => {
    for (let t = 0; t < 100; t++) {
      // 준비: 사이트와 같은 방식으로 무작위 배열 생성 (config.js 값 사용)
      const input = randomArray()
      const last = runAll(input).at(-1).array
      // 확인: 정답(자바스크립트 기본 정렬 결과)과 비교
      const answer = [...input].sort((a, b) => a - b)
      expect(last).toEqual(answer)
    }
  })
})