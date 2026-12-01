/* Store each practice sketch separately so timer ticks and lesson navigation are independent. */
window.FysiikkaSketches = (() => {
  const ns = 'http://www.w3.org/2000/svg';
  const prefix = 'fysiikka-sketch-v1:';
  function attach(panel) {
    const board = panel.querySelector('svg');
    const undo = panel.querySelector('button');
    const notes = panel.querySelector('textarea');
    const key = prefix + panel.dataset.sketch;
    let paths = [];
    let stroke = null;
    let pointer = null;
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '{}');
      paths = Array.isArray(stored.paths) ? stored.paths.filter(d => typeof d === 'string') : [];
      notes.value = typeof stored.notes === 'string' ? stored.notes : '';
    } catch {}
    function path(d) {
      const line = document.createElementNS(ns, 'path');
      line.setAttribute('d', d);
      board.appendChild(line);
      return line;
    }
    function persist() {
      try {
        localStorage.setItem(key, JSON.stringify({paths,notes:notes.value}));
        window.dispatchEvent(new CustomEvent('fysiikka:local-progress-changed', { detail: { key } }));
      } catch { panel.querySelector('[role=status]').hidden = false; }
      undo.disabled = !paths.length;
    }
    paths.forEach(path);
    undo.disabled = !paths.length;
    notes.addEventListener('input', persist);
    undo.addEventListener('click', () => {
      if (!paths.length || stroke) return;
      paths.pop();
      board.lastElementChild.remove();
      persist();
    });
    function point(event) {
      const p = board.createSVGPoint();
      p.x = event.clientX;
      p.y = event.clientY;
      const q = p.matrixTransform(board.getScreenCTM().inverse());
      return Math.round(q.x) + ' ' + Math.round(q.y);
    }
    board.addEventListener('pointerdown', event => {
      if (pointer !== null || event.button !== 0) return;
      pointer = event.pointerId;
      board.setPointerCapture(pointer);
      const start = point(event);
      stroke = path('M' + start + ' L' + start);
    });
    board.addEventListener('pointermove', event => {
      if (pointer !== event.pointerId) return;
      stroke.setAttribute('d', stroke.getAttribute('d') + ' L' + point(event));
    });
    function finish(event) {
      if (pointer !== event.pointerId) return;
      paths.push(stroke.getAttribute('d'));
      pointer = null;
      stroke = null;
      persist();
    }
    board.addEventListener('pointerup', finish);
    board.addEventListener('lostpointercapture', finish);
  }
  return {attach};
})();
