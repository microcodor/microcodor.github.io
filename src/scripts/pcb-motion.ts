type Point = { x: number; y: number };
type Branch = { element: HTMLElement; points: Point[]; distances: number[]; length: number };

function path(points: Point[]) {
  const trace = new Path2D();
  trace.moveTo(points[0].x, points[0].y);
  for (const point of points.slice(1)) trace.lineTo(point.x, point.y);
  return trace;
}

function along(branch: Branch, at: number): Point {
  const index = branch.distances.findIndex((distance, i) => i > 0 && distance >= at);
  if (index < 1) return branch.points[branch.points.length - 1];
  const start = branch.points[index - 1];
  const end = branch.points[index];
  const fraction = (at - branch.distances[index - 1]) / (branch.distances[index] - branch.distances[index - 1] || 1);
  return { x: start.x + (end.x - start.x) * fraction, y: start.y + (end.y - start.y) * fraction };
}

export function startBoard(board: HTMLElement) {
  const canvas = board.querySelector<HTMLCanvasElement>('.pcb-traces');
  const ctx = canvas?.getContext('2d');
  const hub = board.querySelector<HTMLElement>('.hub');
  const map = board.querySelector<HTMLElement>('.map');
  const toggle = board.querySelector<HTMLButtonElement>('.pcb-motion');
  const label = toggle?.lastElementChild;
  if (!canvas || !ctx || !map || !hub || !toggle || !label) return;
  const modules = Array.from(map.querySelectorAll<HTMLElement>('.project-card'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 800px)');
  let branches: Branch[] = [];
  let copper = new Path2D();
  let auxiliaries = new Path2D();
  let paused = reduced.matches, visible = true;
  let frame = 0, previous = 0, elapsed = 0, current = 0;
  const travel = 1250, dwell = 750;
  let energized: HTMLElement | undefined;

  const paint = () => {
    const branch = branches[current];
    if (!branch) return;
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#88764e';
    ctx.stroke(auxiliaries);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#c0a16c';
    ctx.stroke(copper);
    const distance = Math.min(1, elapsed / travel) * branch.length;
    const active = elapsed >= travel ? branch.element : undefined;
    if (active !== energized) {
      energized?.removeAttribute('data-energized');
      active?.setAttribute('data-energized', '');
      energized = active;
    }
    if (!elapsed) return;
    const head = along(branch, distance);
    const start = Math.max(0, distance - 46);
    const trail = [along(branch, start), ...branch.points.filter((_, i) => branch.distances[i] > start && branch.distances[i] < distance), head];
    ctx.strokeStyle = '#abffdf';
    ctx.shadowColor = '#5bffbc';
    ctx.shadowBlur = 9;
    ctx.stroke(path(trail));
    ctx.beginPath();
    ctx.arc(head.x, head.y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#e7fff0';
    ctx.fill();
    ctx.shadowBlur = 0;
  };

  const measure = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * scale);
    canvas.height = Math.round(rect.height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const chip = hub.getBoundingClientRect();
    const cy = chip.top + chip.height * .58 - rect.top;
    const mobile = compact.matches;
    copper = new Path2D();
    auxiliaries = new Path2D();
    branches = modules.map((element, i) => {
      const pad = element.querySelector('.node-pad')!.getBoundingClientRect();
      const end = { x: pad.left + pad.width / 2 - rect.left, y: pad.top + pad.height / 2 - rect.top };
      const side = mobile || i % 2 === 0 ? -1 : 1;
      const chipEdge = (side === -1 ? chip.left : chip.right) - rect.left;
      const start = { x: chipEdge, y: cy + (mobile ? 0 : ((i >> 1) % 3 - 1) * 8) };
      const rail = mobile ? 5 : chipEdge + (end.x - chipEdge) * (.40 + ((i >> 1) % 3) * .08);
      const sign = Math.sign(end.y - start.y);
      const cut = Math.min(12, Math.abs(end.y - start.y) / 2, Math.abs(rail - chipEdge) * .5, Math.abs(end.x - rail) * .5);
      const points = [start, { x: rail - side * cut, y: start.y }, { x: rail, y: start.y + sign * cut },
        { x: rail, y: end.y - sign * cut }, { x: rail + Math.sign(end.x - rail) * cut, y: end.y }, end];
      copper.addPath(path(points));
      for (const offset of [-5, 5]) {
        auxiliaries.addPath(path(points.map(p => ({ x: p.x, y: p.y + offset }))));
      }
      const distances = [0];
      for (let j = 1; j < points.length; j++) distances.push(distances[j - 1] + Math.hypot(points[j].x - points[j - 1].x, points[j].y - points[j - 1].y));
      return { element, points, distances, length: distances[distances.length - 1] };
    });
    paint();
  };

  const tick = (now: number) => {
    if (previous) elapsed += Math.min(60, now - previous);
    previous = now;
    if (elapsed >= travel + dwell) {
      elapsed = 0;
      current = (current + 1) % branches.length;
    }
    paint();
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    if (paused || !visible || document.hidden) {
      cancelAnimationFrame(frame);
      frame = previous = 0;
    } else if (!frame && branches.length) frame = requestAnimationFrame(tick);
    toggle.toggleAttribute('data-paused', paused);
    label.textContent = paused ? '播放走线' : '暂停走线';
  };
  toggle.hidden = false;
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  reduced.addEventListener('change', () => { paused = reduced.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(map);
  const observer = new ResizeObserver(measure);
  observer.observe(map);
  modules.forEach(m => observer.observe(m));
  measure();
  sync();
}
