import { describe, test, expect } from 'vitest'
import { queue, queueCode } from '../queue'
import { capacityInput } from '../../data/algorithms'
import { QUEUE_MIN_SIZE, QUEUE_MAX_SIZE } from '../../config'

const runAll = (input) => [...queue(input)]

const randomInput = capacityInput(QUEUE_MIN_SIZE, QUEUE_MAX_SIZE)

const simulate = (ops) => {
  const items = []
  const taken = []
  for (const op of ops) {
    if (op.type === 'push') items.push(op.value)
    else taken.push(items.shift())
  }
  return { items, taken }
}

const takenValues = (steps) =>
  steps.flatMap((step) =>
    Object.entries(step.marks)
      .filter(([, mark]) => mark === 'pop')
      .map(([index]) => step.array[Number(index)]),
  )

const fixedInput = () => ({
  ops: [
    { type: 'push', value: 12 },
    { type: 'push', value: 31 },
    { type: 'push', value: 7 },
    { type: 'pop' },
    { type: 'push', value: 25 },
    { type: 'pop' },
  ],
  capacity: 3,
})

describe('큐', () => {
  test('마지막 상태가 연산을 직접 실행한 결과와 같다', () => {
    const input = fixedInput()
    const last = runAll(input).at(-1).array
    expect(last).toEqual(simulate(input.ops).items)
  })

  test('먼저 넣은 값부터 꺼낸다', () => {
    const steps = runAll(fixedInput())
    expect(takenValues(steps)).toEqual([12, 31])
  })

  test('쌓인 개수가 용량(capacity)을 넘지 않는다', () => {
    for (let t = 0; t < 100; t++) {
      const input = randomInput()
      for (const step of runAll(input)) {
        expect(step.array.length).toBeLessThanOrEqual(input.capacity)
      }
    }
  })

  test('slots는 처음부터 끝까지 같다', () => {
    const steps = runAll(fixedInput())
    for (const step of steps) {
      expect(step.slots).toBe(steps[0].slots)
    }
  })

  test('강조할 코드 줄 번호는 항상 코드 범위 안에 있다', () => {
    const steps = runAll(fixedInput())
    for (const step of steps) {
      if (step.line === undefined) continue
      expect(step.line).toBeGreaterThanOrEqual(0)
      expect(step.line).toBeLessThan(queueCode.length)
    }
  })

  test('무작위 입력 100개도 연산 결과와 꺼내는 순서가 맞다', () => {
    for (let t = 0; t < 100; t++) {
      const input = randomInput()
      const steps = runAll(input)
      const answer = simulate(input.ops)
      expect(steps.at(-1).array).toEqual(answer.items)
      expect(takenValues(steps)).toEqual(answer.taken)
    }
  })
})
