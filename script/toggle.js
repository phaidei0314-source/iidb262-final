// 풍선 잡아 끌기: 고무줄처럼 끌리고, 놓으면 천천히 제자리로
const balloons = [...document.querySelectorAll('.balloon')];
const LIMIT = 190;   // 끌 수 있는 최대 거리(px)

// 사각형 칸이 아니라 눈에 보이는 풍선(타원 범위)을 눌렀는지 확인
function isOn(b, x, y){
  const r = b.getBoundingClientRect();
  const k = Math.min(r.width / b.naturalWidth, r.height / b.naturalHeight);
  const dx = (x - r.left - r.width/2) / (b.naturalWidth*k/2);
  const dy = (y - r.top - r.height/2) / (b.naturalHeight*k/2);
  return dx*dx + dy*dy <= 1;
}
let held = null;
addEventListener('pointerdown', e => {
  const b = document.elementsFromPoint(e.clientX, e.clientY)
    .find(el => balloons.includes(el) && isOn(el, e.clientX, e.clientY));
  if (!b) return;
  e.preventDefault();
  const now = new DOMMatrix(getComputedStyle(b).transform);
  held = {b, x:e.clientX - now.e, y:e.clientY - now.f};
  b.style.transform = `translate(${now.e}px, ${now.f}px)`;
  b.classList.add('drag');
});
addEventListener('pointermove', e => {
  if (!held) return;
  let dx = e.clientX - held.x, dy = e.clientY - held.y;
  const d = Math.hypot(dx, dy);
  if (d){ const k = LIMIT * Math.tanh(d/LIMIT) / d; dx *= k; dy *= k; }
  held.b.style.transform = `translate(${dx}px, ${dy}px)`;
});
function release(){
  if (!held) return;
  held.b.classList.remove('drag');
  held.b.style.transform = '';
  held = null;
}
addEventListener('pointerup', release);
addEventListener('pointercancel', release);
addEventListener('blur', release);
addEventListener('dragstart', e => e.preventDefault());
// 글자 탄성: 마우스가 올라간 글자가 부풀어 오름
document.querySelectorAll('h1 span').forEach(s => {
  const on = () => s.style.transform = 'scale(1.3) translateY(-8%)';
  const off = () => s.style.transform = '';
  s.addEventListener('pointerenter', on);
  s.addEventListener('pointerleave', off);
  s.addEventListener('pointercancel', off);
});
