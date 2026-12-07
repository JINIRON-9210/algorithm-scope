import { useEffect, useMemo, useState } from "react";
import {
  PLAY_INTERVAL,
  SPEEDS,
  CHART_HEIGHT,
  BAR_WIDTH_RATIO,
  ANIM_DURATION,
  ANIM_MAX_RATIO,
  BRAND_COLOR,
  CODE_TOGGLE_DURATION,
} from "../config";
import { assignBarIds, findMovedIds } from "../utils/barIds";
import BoxView from "./BoxView";

const COLORS = {
  default: BRAND_COLOR,
  compare: "#facc15",
  swap: "#b61010",
  sorted: "#7c8188",
  pivot: "#a341ff",
  found: "#00b643",
  active: "#8cff4a",
  next: "#8cff4a",
  dim: "#eff1f4",
  min: "#06b6d4",
  push: "#8cff4a",
  pop: "#ee883e",
  top: "#ee883e",
  front: "#ee883e",
  partial: "#b6bdc4",
  shift: "#ee883e",
};

const LABELS = {
  compare: "비교 중",
  swap: "교환",
  sorted: "정렬 완료",
  pivot: "기준(피벗)",
  found: "찾음",
  active: "삽입할 값",
  dim: "탐색 제외",
  min: "최솟값 후보",
  push: "들어온 값",
  pop: "나갈 값",
  top: "맨 위(top)",
  front: "맨 앞(front)",
  partial: "임시 정렬",
  shift: "한 칸 밀림",
  next: "작은 값 들어갈 자리",
};

// 상자 화면(BoxView) 종류별 설정: 스택/큐 차이는 여기서 props로 넘김
const BOX_KINDS = {
  stack: {
    wall: "left",
    exitSide: "right",
    leftSign: null,
    rightSign: "⇄", // 넣고 빼는 곳이 같음
    pointer: { label: "top", at: "last" },
  },
  queue: {
    wall: null,
    exitSide: "left",
    leftSign: "←", // 나가는 곳
    rightSign: "←", // 들어오는 곳
    pointer: { label: "front", at: "first" },
  },
};

// 상자 화면에서 범례로 보여줄 표시 (top/front는 색이 아니라 글자로 보여줌)
const BOX_LEGEND = ["push", "pop"];

export default function Visualizer({ algorithm, code, input, view }) {
  const boxKind = BOX_KINDS[view]; // 없으면 막대그래프
  // 단계 목록과 막대 id는 입력이 바뀔 때 한 번만 계산
  const { steps, barIds, movedIds } = useMemo(() => {
    const steps = [...algorithm(input)];
    // 'pop' 표시 칸 = 다음 단계에서 빠질 칸 (같은 값이 있어도 어느 상자가 빠지는지 정확히 알기 위함)
    const leaving = steps.map((s) => {
      const hit = Object.entries(s.marks || {}).find(([, m]) => m === "pop");
      return hit ? Number(hit[0]) : -1;
    });
    const barIds = assignBarIds(
      steps.map((s) => s.array),
      leaving,
    );
    return { steps, barIds, movedIds: findMovedIds(barIds) };
  }, [algorithm, input]);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showCode, setShowCode] = useState(true);
  // 한 칸 앞으로 갈 때만 막대를 움직이고, 건너뛸 때는 바로 바꿈
  const [animate, setAnimate] = useState(false);

  const last = steps.length - 1;
  const atEnd = idx >= last;
  const isPlaying = playing && !atEnd;
  const step = steps[idx];

  // 자동 재생: isPlaying이면 일정 시간마다 idx를 1씩 올림
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      setAnimate(true);
      setIdx((i) => i + 1);
    }, PLAY_INTERVAL / speed);
    return () => clearTimeout(timer);
  }, [isPlaying, idx, speed]);

  const togglePlay = () => {
    if (atEnd) {
      setAnimate(false);
      setIdx(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  const go = (i) => {
    setPlaying(false);
    setAnimate(i === idx + 1);
    setIdx(Math.max(0, Math.min(last, i)));
  };

  // 이 알고리즘에서 실제로 쓰인 색상만 범례로 표시
  const usedMarks = useMemo(() => {
    const set = new Set();
    steps.forEach((s) =>
      Object.values(s.marks || {}).forEach((m) => set.add(m)),
    );
    const used = [...set];
    return boxKind ? used.filter((m) => BOX_LEGEND.includes(m)) : used;
  }, [steps, boxKind]);

  const n = Math.max(step.array.length, step.slots || 0, 1);
  const maxVal = step.maxValue || Math.max(...step.array, 1);
  const W = 600;
  const H = CHART_HEIGHT;
  const barW = W / n;
  // 막대 굵기와, 막대를 칸 가운데에 두기 위한 왼쪽 여백
  const barThick = barW * BAR_WIDTH_RATIO;
  const barGap = (barW * (1 - BAR_WIDTH_RATIO)) / 2;
  const maxH = H - 20; // 가장 큰 값의 막대 높이 (위쪽 20은 여백)

  // 움직임 시간: 배속에 맞춰 줄고, 한 단계 시간보다 항상 짧게
  const stepTime = PLAY_INTERVAL / speed;
  const animTime = Math.min(ANIM_DURATION / speed, stepTime * ANIM_MAX_RATIO);
  const transition = animate ? `transform ${animTime}ms ease-out` : "none";

  // id 순으로 정렬해서 그림 → DOM 순서가 바뀌지 않아 transition이 끊기지 않음
  const bars = step.array
    .map((v, i) => ({
      id: barIds[idx][i],
      v,
      i,
      mark: step.marks?.[i] || "default",
    }))
    .sort((a, b) => a.id - b.id);

  // 막대 하나 그리기: 위치·높이·색·transition은 아래층과 위층이 똑같이 씀
  // opacity는 transition에 넣지 않아 바로 바뀜
  const renderBar = ({ id, v, i, mark }, { withLabel, opacity }) => {
    const h = (v / maxVal) * maxH;
    return (
      // 위치는 translateX로 이동 (SVG x 속성은 transition이 안 되는 브라우저가 있음)
      <g
        key={id}
        style={{ transform: `translateX(${i * barW}px)`, transition, opacity }}
      >
        {/* 최대 높이로 그린 뒤 scaleY로 줄임 (height 속성도 같은 이유) */}
        <rect
          x={barGap}
          y={H - maxH}
          width={barThick}
          height={maxH}
          rx={3}
          fill={COLORS[mark]}
          style={{
            transform: `scaleY(${h / maxH})`,
            transformOrigin: "bottom",
            transformBox: "fill-box",
            transition,
          }}
        />
        {withLabel && n <= 20 && (
          <text
            x={barW / 2}
            y={H + 15}
            textAnchor="middle"
            fontSize="12"
            fill="#475569"
          >
            {v}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 md:p-6">
      {boxKind ? (
        <BoxView
          array={step.array}
          ids={barIds[idx]}
          prevIds={idx > 0 ? barIds[idx - 1] : []}
          marks={step.marks}
          slots={step.slots}
          colors={{ default: COLORS.default, push: COLORS.push, pop: COLORS.pop }}
          animate={animate}
          animTime={animTime}
          {...boxKind}
        />
      ) : (
      <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full">
        {/* 아래층: 모든 막대를 id 순서로 (순서가 고정이라 transition이 끊기지 않음) */}
        <g>{bars.map((b) => renderBar(b, { withLabel: true, opacity: 1 }))}</g>

        {/* 위층: 같은 막대를 한 번 더 그리되, 이번 단계에서 자리가 바뀐 막대만 보이게
            → 움직이는 막대가 다른 막대 뒤로 가려지지 않음 */}
        <g style={{ pointerEvents: "none" }}>
          {bars.map((b) =>
            renderBar(b, {
              withLabel: false,
              opacity: animate && movedIds[idx].has(b.id) ? 1 : 0,
            }),
          )}
        </g>
      </svg>
      )}
      {code && (
        // 접힌 높이(min-h-9 = 36px)는 예전 빈 줄과 같음: py-2 위아래 8px + text-sm 한 줄 20px
        <div
          className="relative mt-4 grid min-h-9 rounded-lg bg-slate-900 text-sm text-slate-200"
          style={{
            // 0fr ↔ 1fr 로 높이를 바꿔 auto 높이에서도 부드럽게 열고 닫음
            gridTemplateRows: showCode ? "1fr" : "0fr",
            transition: `grid-template-rows ${CODE_TOGGLE_DURATION}ms ease`,
          }}
        >
          <button
            onClick={() => setShowCode((s) => !s)}
            className="absolute top-2 right-4 text-slate-400 hover:text-white"
          >
            {showCode ? "▼ 접기" : "▶ 펼치기"}
          </button>

          {/* 접혀 있어도 코드는 그려 두고, 이 칸의 높이만 0으로 줄여서 가림 */}
          <div className="overflow-hidden" inert={!showCode}>
            <pre className="px-4 pt-2 pb-4 overflow-x-auto">
              {code.map((text, i) => (
                <div
                  key={i}
                  className={
                    i === step.line ? "bg-yellow-400/30 text-white" : ""
                  }
                >
                  {text}
                </div>
              ))}
            </pre>
          </div>
        </div>
      )}
      <p className="mt-3 min-h-6 text-center text-slate-700">{step.message}</p>

      <input
        type="range"
        min={0}
        max={last}
        value={idx}
        onChange={(e) => go(Number(e.target.value))}
        className="w-full mt-3 accent-brand"
      />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          className="px-3 py-2 rounded bg-slate-200"
          onClick={() => go(0)}
        >
          ⏮ 처음
        </button>
        <button
          className="px-3 py-2 rounded bg-slate-200"
          onClick={() => go(idx - 1)}
        >
          ◀ 이전
        </button>
        <button
          className="px-4 py-2 rounded bg-brand text-white w-24"
          onClick={togglePlay}
        >
          {isPlaying ? "⏸ 정지" : atEnd ? "↻ 다시" : "▶ 재생"}
        </button>
        <button
          className="px-3 py-2 rounded bg-slate-200"
          onClick={() => go(idx + 1)}
        >
          다음 ▶
        </button>

        <div className="ml-auto flex items-center gap-1">
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2 py-1 rounded text-sm ${speed === s ? "bg-slate-800 text-white" : "bg-slate-100"}`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-600">
        <span>
          {idx + 1} / {steps.length} 단계
        </span>
        {usedMarks.map((m) => (
          <span key={m} className="flex items-center gap-1">
            <span
              className="inline-block w-3 h-3 rounded-sm"
              style={{ background: COLORS[m] }}
            />
            {LABELS[m]}
          </span>
        ))}
      </div>
    </div>
  );
}
