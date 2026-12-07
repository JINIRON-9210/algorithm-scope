// sRGB 한 채널(0~255)을 빛의 실제 세기(0~1)로 바꿈
const toLinear = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

// 상대 휘도 (0~1): 사람 눈은 초록에 가장 민감하고 파랑에 가장 둔감함
// hex는 '#rrggbb' 형식
export function luminance(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

// 배경색 위에 올릴 글자색: 흰색/검은색 중 명암비가 더 큰 쪽
// 예) '#0062ff' → 흰색, '#8cff4a' → 검은색, '#ee883e' → 검은색
export function textColorFor(hex) {
  const L = luminance(hex);
  const withWhite = 1.05 / (L + 0.05);
  const withBlack = (L + 0.05) / 0.05;
  return withBlack > withWhite ? '#000000' : '#ffffff';
}
