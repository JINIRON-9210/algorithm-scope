import { describe, test, expect } from 'vitest'
import { linearSearch, linearSearchCode } from '../linearSearch'
import { searchInput } from '../../data/algorithms'

const runAll = (input) => [...linearSearch(input)]

const foundIndex = (step) => {
  const hit = Object.entries(step.marks).find(([, mark]) => mark === 'found')
  return hit ? Number(hit[0]) : -1
}

const endsNotFound = (steps) =>
  steps.every((step) => foundIndex(step) === -1) &&
  linearSearchCode[steps.at(-1).line] === 'return -1'

describe('선형 탐색', () => {
  test('있는 값을 찾으면 그 위치의 값이 찾는 값이다', () => {
    const input = { array: [12, 31, 7, 25], target: 25 }
    const last = runAll(input).at(-1)
    const index = foundIndex(last)
    expect(index).toBeGreaterThanOrEqual(0)
    expect(input.array[index]).toBe(25)
  })

  test('없는 값이면 찾지 못함으로 끝난다', () => {
    const steps = runAll({ array: [12, 31, 7, 25], target: 40 })
    expect(endsNotFound(steps)).toBe(true)
  })

  test('원본 배열은 바꾸지 않는다', () => {
    const input = { array: [12, 31, 7, 25], target: 25 }
    runAll(input)
    expect(input).toEqual({ array: [12, 31, 7, 25], target: 25 })
  })

  test('강조할 코드 줄 번호는 항상 코드 범위 안에 있다', () => {
    const steps = [
      ...runAll({ array: [12, 31, 7, 25], target: 25 }),
      ...runAll({ array: [12, 31, 7, 25], target: 40 }),
    ]
    for (const step of steps) {
      if (step.line === undefined) continue
      expect(step.line).toBeGreaterThanOrEqual(0)
      expect(step.line).toBeLessThan(linearSearchCode.length)
    }
  })

  test('무작위 입력 100개도 결과가 맞다', () => {
    for (let t = 0; t < 100; t++) {
      const input = searchInput(false)()
      const steps = runAll(input)
      if (input.array.includes(input.target)) {
        expect(input.array[foundIndex(steps.at(-1))]).toBe(input.target)
      } else {
        expect(endsNotFound(steps)).toBe(true)
      }
    }
  })
})
