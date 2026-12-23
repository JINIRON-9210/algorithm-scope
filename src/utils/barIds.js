// 단계별 배열 목록을 받아, 각 단계의 막대 id 목록을 돌려준다.
// 움직였다는 표시(swap, shift)가 없고 같은 자리에 같은 값이면 그대로 두고,
// 나머지 같은 값은 앞에서부터 순서를 지켜 짝지어 id를 이어받는다. 짝이 없으면 새 id.
// 예) [12, 31, 7] → [12, 7, 31] 이면 id는 [0, 1, 2] → [0, 2, 1]
//
// leaving: (선택) 단계마다 "다음 단계에서 빠질 칸 번호" (스택·큐의 'pop' 표시 칸, 없으면 -1)
// 값만으로는 어느 칸이 빠졌는지 알 수 없을 때를 위한 힌트
// 예) [5, 5, 6] → [5, 6]: 스택이면 뒤쪽, 큐면 앞쪽 5가 빠진 것
const MOVING = new Set(["swap", "shift"]);

export function assignBarIds(arrays, leaving = [], marksList = []) {
    let nextId = 0;
    let prev = []; // 이전 단계의 값 목록
    let prevIds = []; // 이전 단계의 id 목록

    return arrays.map((arr, k) => {
        // 이전 단계에서 빠질 칸이 표시돼 있고, 지금 배열이 "그 칸만 뺀 것"과 같으면
        // 이전 id에서 그 칸만 빼서 그대로 이어받음 (같은 값이 있어도 정확함)
        const out = k > 0 ? (leaving[k - 1] ?? -1) : -1;
        if (out >= 0 && arr.length === prev.length - 1) {
            const rest = prev.filter((_, i) => i !== out);
            if (rest.every((v, i) => v === arr[i])) {
                const ids = prevIds.filter((_, i) => i !== out);
                prev = arr;
                prevIds = ids;
                return ids;
            }
        }

        const marks = marksList[k] || {};
        const ids = new Array(arr.length).fill(null);
        const usedPrev = new Set();

        // 1) 움직였다는 표시(swap, shift)가 없고, 같은 자리에 같은 값이 있으면 → 안 움직인 것
        arr.forEach((v, cur) => {
            if (
                cur < prev.length &&
                prev[cur] === v &&
                !MOVING.has(marks[cur])
            ) {
                ids[cur] = prevIds[cur];
                usedPrev.add(cur);
            }
        });

        // 2) 남은 값들은 같은 값끼리 "순서를 지켜서" 짝짓기
        //    이전 단계에서 앞에 있던 것이 다음 단계에서도 앞으로
        const waiting = new Map(); // 값 → 아직 짝 없는 이전 위치들 (앞에서부터)
        prev.forEach((v, old) => {
            if (usedPrev.has(old)) return;
            if (!waiting.has(v)) waiting.set(v, []);
            waiting.get(v).push(old);
        });
        arr.forEach((v, cur) => {
            if (ids[cur] !== null) return;
            const list = waiting.get(v);
            if (list && list.length > 0) {
                const old = list.shift();
                ids[cur] = prevIds[old];
                usedPrev.add(old);
            }
        });

        // 짝이 없는 값은 새 id
        for (let i = 0; i < ids.length; i++)
            if (ids[i] === null) ids[i] = nextId++;

        prev = arr;
        prevIds = ids;
        return ids;
    });
}

// 단계마다 "이전 단계와 칸 번호가 달라진 막대 id" 집합을 돌려준다.
// 첫 단계와 새로 생긴 막대(이전 단계에 없던 id)는 움직이지 않은 것으로 본다.
// 예) id [0, 1, 2] → [0, 2, 1] 이면 { 1, 2 }
export function findMovedIds(barIds) {
    return barIds.map((ids, k) => {
        const moved = new Set();
        if (k === 0) return moved;
        const prevPos = new Map(barIds[k - 1].map((id, pos) => [id, pos]));
        ids.forEach((id, pos) => {
            if (prevPos.has(id) && prevPos.get(id) !== pos) moved.add(id);
        });
        return moved;
    });
}
