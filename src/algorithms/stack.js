import { VALUE_MAX } from '../config';

export const stackCode = [
  'def push(value):',
  '    st.append(value)',
  'def pop():',
  '    return st.pop()',
]

export function* stack({ ops, capacity }) {
  const st = [];

  // 상자 칸 수를 처음부터 고정 (스택 크기가 변해도 상자 크기와 전체 폭이 출렁이지 않게)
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

  const topMark = () => (st.length ? { [st.length - 1]: 'top' } : {});

  yield {
    array: [],
    marks: {},
    ...fixed,
    message: '빈 스택에서 시작합니다. 왼쪽이 바닥, 가장 오른쪽 값이 맨 위(top)입니다.',
  };

  for (const op of ops) {
    if (op.type === 'push') {
      st.push(op.value);
      yield {
        array: [...st],
        marks: { [st.length - 1]: 'push' },
        ...fixed,
        message: `push(${op.value}): 맨 위에 ${op.value}을(를) 올립니다.`,
        line: 1
      };
    } else {
      yield {
        array: [...st],
        marks: { [st.length - 1]: 'pop' },
        ...fixed,
        message: `pop(): 맨 위의 ${st[st.length - 1]}을(를) 꺼냅니다. 가장 나중에 들어온 값이 가장 먼저 나갑니다.`,
        line: 3
      };
      st.pop();
      yield {
        array: [...st],
        marks: topMark(),
        ...fixed,
        message: st.length ? `이제 맨 위는 ${st[st.length - 1]}입니다.` : '스택이 비었습니다.',
      };
    }
  }

  yield { array: [...st], marks: topMark(), ...fixed, message: '모든 연산이 끝났습니다.' };
}