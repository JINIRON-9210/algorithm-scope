import {
  BOX_TOP_MARGIN,
  BOX_HEIGHT,
  BOX_INNER_HEIGHT,
  BOX_WIDTH_RATIO,
  BOX_FONT_SIZE,
  BOX_WALL_WIDTH,
} from "../config";
import { textColorFor } from "../utils/textColor";

// 가로로 누운 상자 화면 (스택·큐 공용)
// 전체 폭을 slots + 2 칸으로 나눔: 0번 칸 = 왼쪽 바깥, 1~slots번 칸 = 상자 자리, 마지막 칸 = 오른쪽 바깥
// 상자 위치는 translateX(칸 번호 × 100%)로 정함 (상자 폭이 한 칸이라 100% = 한 칸)
// 바깥 칸은 들어오는 상자의 출발점, 나가는 상자의 도착점 (나가는 상자는 도착하면서 투명해짐)
export default function BoxView({
  array,
  ids,
  prevIds,
  marks,
  slots,
  colors,
  animate,
  animTime,
  // ↓ 스택/큐 차이
  wall, // 막힌 쪽: "left" | null
  exitSide, // 빠져나가는 방향: "right" | "left"
  leftSign, // 왼쪽 바깥 칸 표시 글자 (없으면 null)
  rightSign, // 오른쪽 바깥 칸 표시 글자 (없으면 null)
  pointer, // { label: "top", at: "last" | "first" }
}) {
  const n = Math.max(slots || 0, array.length, 1);
  const cols = n + 2;
  const cellPct = 100 / cols; // 한 칸 폭 (%)
  const rightOut = n + 1; // 오른쪽 바깥 칸 번호
  const exitCol = exitSide === "left" ? 0 : rightOut;
  // 이동용(상자 위치, top/front 글자): transform만
  const transition = animate ? `transform ${animTime}ms ease-out` : "none";
  // 상자용: 이동과 함께 투명해지는 것도 같은 시간으로
  const boxTransition = animate
    ? `transform ${animTime}ms ease-out, opacity ${animTime}ms ease-out`
    : "none";
  const prev = new Set(prevIds);

  // id 순으로 정렬해서 그림 → DOM 순서가 바뀌지 않아 transition이 끊기지 않음
  const boxes = array
    .map((v, i) => ({ id: ids[i], v, i, mark: marks?.[i] }))
    .sort((a, b) => a.id - b.id);

  // top/front 글자 위치: 나갈 상자(pop)는 빼고 계산
  const remain = array.map((_, i) => i).filter((i) => marks?.[i] !== "pop");
  const pointerIdx =
    remain.length === 0
      ? null
      : pointer.at === "last"
        ? remain[remain.length - 1]
        : remain[0];

  // 칸 하나 크기의 절대 위치 요소 공통 스타일
  const cellStyle = (col, extra = {}) => ({
    position: "absolute",
    top: 0,
    left: 0,
    width: `${cellPct}%`,
    transform: `translateX(${col * 100}%)`,
    ...extra,
  });

  return (
    <div
      className="relative w-full"
      style={{ height: BOX_HEIGHT + 24, marginTop: BOX_TOP_MARGIN }}
    >
      {/* 통 모양: 상자 자리 위아래 선 */}
      <div
        className="absolute top-0 border-y-2 border-slate-300"
        style={{ left: `${cellPct}%`, width: `${cellPct * n}%`, height: BOX_HEIGHT }}
      />

      {/* 막힌 쪽 벽 */}
      {wall === "left" && (
        <div
          className="absolute top-0 rounded-sm bg-slate-700"
          style={{
            left: `calc(${cellPct}% - ${BOX_WALL_WIDTH}px)`,
            width: BOX_WALL_WIDTH,
            height: BOX_HEIGHT,
          }}
        />
      )}

      {/* 입구 표시 (양쪽 바깥 칸, 상자보다 뒤에 깔림) */}
      {[
        [0, leftSign],
        [rightOut, rightSign],
      ].map(
        ([col, sign]) =>
          sign && (
            <div
              key={col}
              className="flex items-center justify-center text-2xl text-slate-400"
              style={cellStyle(col, { height: BOX_HEIGHT })}
            >
              {sign}
            </div>
          ),
      )}

      {/* 상자들 */}
      {boxes.map(({ id, v, i, mark }) => {
        const bg = colors[mark] || colors.default;
        // 나갈 상자: 한 칸 앞으로 갈 때는 바깥 칸(exitCol)으로 이동하며 서서히 사라짐
        // 건너뛰어 들어왔을 때(animate 꺼짐)는 자기 칸에 주황색 그대로 보여 줌
        const leaving = mark === "pop" && animate;
        const col = leaving ? exitCol : i + 1;
        // 처음 생긴 상자는 오른쪽 바깥에서 들어옴 (한 칸 앞으로 갈 때만)
        const entering = animate && !prev.has(id);
        return (
          // 칸은 통로 높이, 숫자 상자는 그 안에서 세로 가운데
          <div
            key={id}
            className="flex items-center"
            style={cellStyle(col, {
              height: BOX_HEIGHT,
              transition: boxTransition,
              opacity: leaving ? 0 : 1,
              "--enter-from": `${rightOut * 100}%`,
              animation: entering ? `box-enter ${animTime}ms ease-out` : "none",
            })}
          >
            <div
              className="mx-auto flex items-center justify-center rounded-md font-semibold"
              style={{
                width: `${BOX_WIDTH_RATIO * 100}%`,
                height: BOX_INNER_HEIGHT,
                background: bg,
                color: textColorFor(bg),
                fontSize: BOX_FONT_SIZE,
              }}
            >
              {v}
            </div>
          </div>
        );
      })}

      {/* top / front 글자 */}
      {pointerIdx !== null && (
        <div
          className="text-center text-sm font-medium text-slate-600"
          style={cellStyle(pointerIdx + 1, { top: BOX_HEIGHT + 4, transition })}
        >
          {pointer.label}
        </div>
      )}
    </div>
  );
}
