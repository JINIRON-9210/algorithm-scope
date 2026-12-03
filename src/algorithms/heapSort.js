export const heapSortCode = [
  'def sift_down(root, end):',
  '    while 2*root + 1 < end:',
  '        big = 2*root + 1',
  '        if big+1 < end and arr[big+1] > arr[big]:',
  '            big += 1',
  '        if arr[big] > arr[root]:',
  '            arr[root], arr[big] = arr[big], arr[root]',
  '            root = big',
  '        else:',
  '            return',
  'for s in range(len(arr)//2 - 1, -1, -1):',
  '    sift_down(s, len(arr))',
  'for end in range(len(arr)-1, 0, -1):',
  '    arr[0], arr[end] = arr[end], arr[0]',
  '    sift_down(0, end)',
]

export function* heapSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = new Set();

  const withSorted = (extra = {}) => {
    const m = {};
    sorted.forEach((i) => (m[i] = 'sorted'));
    return { ...m, ...extra };
  };

  // root에서 시작해, 부모가 자식보다 작으면 아래로 내려보냄 (end는 포함 안 함)
  function* siftDown(start, end) {
    let root = start;
    while (true) {
      const left = 2 * root + 1;
      const right = left + 1;
      if (left >= end) return;

      let big = left;
      if (right < end && arr[right] > arr[left]) big = right;

      yield {
        array: [...arr],
        marks: withSorted({ [root]: 'active', [big]: 'compare' }),
        message: `부모 ${arr[root]}, 더 큰 자식 ${arr[big]}를 비교합니다.`,
        line: 5
      };

      if (arr[big] > arr[root]) {
        [arr[root], arr[big]] = [arr[big], arr[root]];
        yield {
          array: [...arr],
          marks: withSorted({ [root]: 'swap', [big]: 'swap' }),
          message: `자식이 더 크므로 부모와 자리를 바꿉니다.`,
          line: 6
        };
        root = big;
      } else {
        yield {
          array: [...arr],
          marks: withSorted({ [root]: 'active', [big]: 'compare' }),
          message: `부모가 더 크거나 같으므로 멈춥니다.`,
          line: 8
        };
        return;
      }
    }
  }

  yield {
    array: [...arr],
    marks: {},
    message: '먼저 배열을 최대 힙(부모가 항상 자식보다 큰 구조)으로 만듭니다.',
  };

  for (let s = Math.floor(n / 2) - 1; s >= 0; s--) {
    yield {
      array: [...arr],
      marks: withSorted(),
      message: `새로운 루프를 시작합니다.`,
      line: 10
    };
    yield* siftDown(s, n);
  }

  yield {
    array: [...arr],
    marks: { 0: 'active' },
    message: `최대 힙이 완성되었습니다. 맨 앞의 ${arr[0]}이(가) 가장 큰 값입니다.`,
    line: 10
  };

  for (let end = n - 1; end > 0; end--) {
    yield {
      array: [...arr],
      marks: withSorted(),
      message: `새로운 루프를 시작합니다.`,
      line: 12
    };
    [arr[0], arr[end]] = [arr[end], arr[0]];
    sorted.add(end);
    yield {
      array: [...arr],
      marks: withSorted({ 0: 'swap', [end]: 'swap' }),
      message: `가장 큰 값 ${arr[end]}을(를) ${end}번 자리로 보내 확정합니다.`,
      line: 13
    };
    yield* siftDown(0, end);
  }
  sorted.add(0);

  yield { array: [...arr], marks: withSorted(), message: '정렬이 완료되었습니다.' };
}
