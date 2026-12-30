// Nine turntable views per sheet. Each view is a path-traced render of the same PBR model.
const frameWidth = 560;
const frameHeight = 600;
const lastFrame = 40;
const sheets = new Map();
let targetCanvas;
let targetFrame = 0;

function requestSheet(index) {
  if (index < 0 || index > 4 || sheets.has(index)) return;
  const sheet = new Image();
  sheets.set(index, sheet);
  sheet.onload = paint;
  sheet.onerror = () => sheets.delete(index);
  sheet.src = '/frames/velvet/turn-' + index + '.webp';
}

function paint() {
  if (!targetCanvas) return;
  let frame = targetFrame;
  const available = i => sheets.get(Math.floor(i / 9))?.naturalWidth;
  if (!available(frame)) {
    const loaded = Array.from({length:lastFrame + 1}, (_, i) => i).filter(available);
    if (!loaded.length) return;
    frame = loaded.reduce((a,b) => Math.abs(a-targetFrame) < Math.abs(b-targetFrame) ? a : b);
  }
  const canvas = targetCanvas;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
  const w = Math.round(canvas.clientWidth * ratio);
  const h = Math.round(canvas.clientHeight * ratio);
  if (!w || !h) return;
  if (canvas.width !== w || canvas.height !== h) {canvas.width=w; canvas.height=h;}
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.min(w/frameWidth, h/frameHeight);
  const width = frameWidth*scale, height = frameHeight*scale;
  const tile = frame % 9;
  ctx.clearRect(0,0,w,h);
  ctx.drawImage(sheets.get(Math.floor(frame/9)),tile%3*frameWidth,Math.floor(tile/3)*frameHeight,frameWidth,frameHeight,(w-width)/2,(h-height)/2,width,height);
}

export function drawChair(canvas, progress) {
  targetCanvas = canvas;
  targetFrame = Math.round(Math.max(0, Math.min(1, progress))*lastFrame);
  const group = Math.floor(targetFrame/9);
  requestSheet(group);
  requestSheet(group+1);
  requestSheet(group-1);
  paint();
}

// Warm the opening pose while the visitor is in the Nord introduction.
requestSheet(0);
