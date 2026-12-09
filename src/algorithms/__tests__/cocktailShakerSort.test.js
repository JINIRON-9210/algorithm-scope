import { describe, test, expect } from 'vitest'
import { cocktailShakerSort, cocktailShakerSortCode } from '../cocktailShakerSort'
import { randomArray } from '../../data/algorithms'

const runAll = (input) => [...cocktailShakerSort(input)]

describe('칵테일셰이커 정렬', () => {
  test('배열을 오름차순으로 정렬한다', () => {
    const input = [5, 3, 8, 1, 4]
    const last = runAll(input).at(-1).array
    expect(last).toEqual([1, 3, 4, 5, 8])
  })

  test('같은 값이 섞여 있어도 정렬한다', () => {
    const last = runAll([3, 1, 3, 2, 1]).at(-1).array
    expect(last).toEqual([1, 1, 2, 3, 3])
  })

  test('원본 배열은 바꾸지 않는다', () => {
    const input = [5, 3, 8, 1]
    runAll(input)
    expect(input).toEqual([5, 3, 8, 1])
  })

  test('강조할 코드 줄 번호는 항상 코드 범위 안에 있다', () => {
    const steps = runAll([5, 3, 8, 1, 4])
    for (const step of steps) {
      if (step.line === undefined) continue
      expect(step.line).toBeGreaterThanOrEqual(0)
      expect(step.line).toBeLessThan(cocktailShakerSortCode.length)
    }
  })

  test('무작위 배열 100개도 모두 정렬한다', () => {
    for (let t = 0; t < 100; t++) {
      const input = randomArray()
      const last = runAll(input).at(-1).array
      const answer = [...input].sort((a, b) => a - b)
      expect(last).toEqual(answer)
    }
  })
})