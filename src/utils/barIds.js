// 단계별 배열 목록을 받아, 각 단계의 막대 id 목록을 돌려준다.
// 이전 단계와 같은 값끼리 짝지어 id를 이어받고,
// 같은 값이 여러 개면 위치가 가까운 것끼리 먼저 짝짓는다. 짝이 없으면 새 id.
// 예) [12, 31, 7] → [12, 7, 31] 이면 id는 [0, 1, 2] → [0, 2, 1]
export function assignBarIds(arrays) {
  let nextId = 0;
  let prev = []; // 이전 단계의 값 목록
  let prevIds = []; // 이전 단계의 id 목록

  return arrays.map((arr) => {
    const ids = new Array(arr.length).fill(null);
    const usedPrev = new Set();

    // 값이 같은 (현재 위치, 이전 위치) 쌍을 모두 모아 거리 순으로 정렬
    const pairs = [];
    arr.forEach((v, cur) => {
      prev.forEach((pv, old) => {
        if (pv === v) pairs.push({ cur, old, dist: Math.abs(cur - old) });
      });
    });
    pairs.sort((a, b) => a.dist - b.dist);

    // 가까운 쌍부터 짝짓기 (이미 짝지어진 위치는 건너뜀)
    for (const { cur, old } of pairs) {
      if (ids[cur] !== null || usedPrev.has(old)) continue;
      ids[cur] = prevIds[old];
      usedPrev.add(old);
    }

    // 짝이 없는 값은 새 id
    for (let i = 0; i < ids.length; i++) if (ids[i] === null) ids[i] = nextId++;

    prev = arr;
    prevIds = ids;
    return ids;
  });
}
