import { VALUE_MAX } from '../config';

export const queueCode = [
  'def enqueue(value):',
  '    q.append(value)',
  'def dequeue():',
  '    return q.pop(0)',
]

export function* queue({ ops, capacity }) {
  const q = [];

  // 상자 칸 수를 처음부터 고정 (큐 크기가 변해도 상자 크기와 전체 폭이 출렁이지 않게)
  // 먼저 연산 중 가장 많이 쌓이는 개수를 구함
  let size = 0;
  let slots = 1;
  for (const op of ops) {
    size += op.type === 'push' ? 1 : -1;
    slots = Math.max(slots, size);
  }
  // 칸 수는 용량 이상으로 (실제로 덜 쌓여도 상자 크기가 일정하게)
  // maxValue는 막대그래프용 높이 기준이라 상자 화면에서는 쓰지 않음
  const fixed = { slots: Math.max(slots, capacity ?? 0), maxValue: VALUE_MAX };

  const frontMark = () => (q.length ? { 0: 'front' } : {});

  yield {
    array: [],
    marks: {},
    ...fixed,
    message: '빈 큐에서 시작합니다. 왼쪽 끝이 맨 앞(front), 오른쪽 끝이 맨 뒤(rear)입니다.',
  };

  for (const op of ops) {
    if (op.type === 'push') {
      q.push(op.value);
      yield {
        array: [...q],
        marks: { ...frontMark(), [q.length - 1]: 'push' },
        ...fixed,
        message: `enqueue(${op.value}): 맨 뒤에 ${op.value}을(를) 줄 세웁니다.`,
        line: 1
      };
    } else {
      yield {
        array: [...q],
        marks: { 0: 'pop' },
        ...fixed,
        message: `dequeue(): 맨 앞의 ${q[0]}을(를) 꺼냅니다. 가장 먼저 들어온 값이 가장 먼저 나갑니다.`,
        line: 3
      };
      q.shift();
      yield {
        array: [...q],
        marks: frontMark(),
        ...fixed,
        message: q.length ? `나머지가 한 칸씩 앞으로 당겨지고, 이제 맨 앞은 ${q[0]}입니다.` : '큐가 비었습니다.',
      };
    }
  }

  yield { array: [...q], marks: frontMark(), ...fixed, message: '모든 연산이 끝났습니다.' };
}