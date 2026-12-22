/* Dùng chung cho hai trang Du lịch và Sản phẩm:
   1) chia clip thành các đoạn 3–5 giây, tự bỏ chỗ mờ / rung
   2) kho đoạn cắt: xem, đổi nhãn, chọn
   3) danh sách đoạn đã chọn: đổi thứ tự, mô tả, kiểu nối */
window.DoanCat = (() => {
  const MIN = 3, MAX = 5, WANT = 4;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

  // pts: [{t, bad, cost}] theo thời gian. cost = mức "dở" nếu cắt tại đó (0 = lúc tĩnh / hết động tác, 1 = giữa động tác)
  // Quy hoạch động: phủ được nhiều phần đẹp nhất, mỗi đoạn 3–5s, được phép bỏ qua chỗ hỏng
  function split(pts, t0, t1) {
    const badIn = (a, b) => { const x = pts.filter(p => p.t >= a - .02 && p.t <= b + .02); return x.length ? x.filter(p => p.bad).length / x.length : 0; };
    const L = t1 - t0;
    if (L < 1.2) return [];
    if (L < MIN) return badIn(t0, t1) > .3 ? [] : [[t0, t1]];
    const at = [t0]; for (let t = t0 + .2; t < t1 - .1; t += .2) at.push(t); at.push(t1);
    const n = at.length, near = t => pts.reduce((p, x) => Math.abs(x.t - t) < Math.abs(p.t - t) ? x : p, pts[0]);
    const cost = at.map((t, i) => i === 0 || i === n - 1 ? 0 : near(t).cost);
    const pre = [0]; at.forEach((t, i) => pre.push(pre[i] + (near(t).bad ? 1 : 0)));
    const best = new Array(n).fill(0), from = new Array(n).fill(null);
    for (let j = 1; j < n; j++) {
      best[j] = best[j - 1]; from[j] = null;
      for (let i = j - 1; i >= 0; i--) {
        const d = at[j] - at[i]; if (d < MIN - 1e-6) continue; if (d > MAX + 1e-6) break;
        const bf = (pre[j + 1] - pre[i]) / (j - i + 1); if (bf > .12) continue;
        const v = best[i] + d * (1 - 4 * bf) - .15 * Math.abs(d - WANT) - .5 * (cost[i] + cost[j]) - .1;
        if (v > best[j] + 1e-9) { best[j] = v; from[j] = i; }
      }
    }
    const out = []; for (let j = n - 1; j > 0;) if (from[j] == null) j--; else { out.unshift([at[from[j]], at[j]]); j = from[j]; }
    return out;
  }

  const css = `
.dcG{margin-top:12px}.dcG:first-child{margin-top:0}
.dcH{display:flex;gap:8px;align-items:center;font-size:12px;color:var(--mut);margin-bottom:6px}
.dcH b{color:var(--txt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.dcH span{flex:none}
.dcH button{margin-left:auto;flex:none;border:0;background:none;color:var(--mut);cursor:pointer;font-size:13px;padding:6px 8px}
.dcP{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px}
.dcC{background:#14171d;border-radius:10px;overflow:hidden;position:relative;border:2px solid var(--line)}
.dcC.on{border-color:var(--acc)}
.dcT{display:block;position:relative;width:100%;border:0;padding:0;background:#111;cursor:pointer;aspect-ratio:3/4}
.dcT img{width:100%;height:100%;object-fit:cover;display:block}
.dcT i{position:absolute;inset:0;margin:auto;width:34px;height:34px;border-radius:50%;background:#000a;color:#fff;font-style:normal;font-size:14px;line-height:34px;text-align:center}
.dcT .s{position:absolute;left:4px;bottom:4px;background:#000b;color:#fff;border-radius:6px;font-size:11px;padding:0 5px}
.dcN{position:absolute;top:4px;right:4px;min-width:24px;height:24px;line-height:24px;padding:0 6px;border-radius:12px;background:var(--acc);color:#fff;font-weight:700;font-size:13px;text-align:center}
.dcC select{border:0;border-top:3px solid var(--c,#444);border-radius:0;background:#14171d;font-size:12px;padding:7px 4px;width:100%}
.dcB{width:100%;border:0;background:#2a2f3a;color:var(--txt);font:600 13px system-ui,sans-serif;padding:9px 4px;cursor:pointer}
.dcC.on .dcB{background:var(--acc);color:#fff}
.dcW{font-size:12px;color:var(--mut);padding:6px 0}
.dcR{display:grid;grid-template-columns:auto 60px minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px 0;border-top:1px solid var(--line)}
.dcR:first-child{border-top:0}.dcR.drag{opacity:.35}.dcR.over{box-shadow:0 -3px 0 var(--acc)}.dcR.play{background:#ffffff0a}
.dcK{cursor:grab;color:var(--mut);font-weight:700;padding:26px 2px 0;user-select:none;text-align:center}
.dcR .dcT{width:60px;height:80px;border-radius:6px;overflow:hidden}
.dcR .dcT i{width:26px;height:26px;line-height:26px;font-size:11px}
.dcM{font-size:12px;color:var(--mut);margin-bottom:4px;display:flex;flex-wrap:wrap;gap:2px 8px;align-items:center}.dcM b{color:var(--txt)}
.dcM select{width:auto;max-width:100%;font-size:12px;padding:2px 4px;border-radius:6px}
.dcR textarea{width:100%;padding:8px;background:var(--bg);border:1px solid var(--line);border-radius:8px;color:var(--txt);font:inherit;resize:vertical;min-height:40px}
.dcO{display:grid;grid-template-columns:34px 34px;gap:4px}
.dcO button{border:0;background:#2a2f3a;color:var(--txt);border-radius:6px;cursor:pointer;height:32px;font-size:13px;padding:0}
.dcO button:disabled{opacity:.3;cursor:default}
.dcD{border:1px solid var(--line);border-radius:14px;background:var(--panel);color:var(--txt);padding:12px;width:min(420px,94vw)}
.dcD::backdrop{background:#000b}
.dcD video,.dcD img{display:block;width:100%;height:min(66vh,680px);object-fit:contain;background:#000;border-radius:10px}
.dcD [hidden]{display:none}
.dcD p{margin:8px 0;font-size:13px;color:var(--mut);text-align:center}
.dcD div{display:flex;gap:8px}.dcD div button{border:0;border-radius:10px;background:#2a2f3a;color:var(--txt);font:600 14px system-ui,sans-serif;padding:11px;cursor:pointer}
.dcD .go{flex:1;background:var(--acc);color:#fff}
@media(max-width:520px){.dcR{grid-template-columns:60px minmax(0,1fr) auto;gap:8px}.dcK{display:none}}
:is(.dcT,.dcB,.dcO button,.dcD button,.dcH button):focus-visible{outline:2px solid #fff;outline-offset:-2px}`;

  /* o: { pool, list, media(), cuts(), labels(c) → [[giá trị, chữ, đang chọn]], setLabel(c, v), color(c), remove(m), time(m),
          row(c, i, prev) → {cap, ph, joins: [[giá trị, chữ, đang chọn]], info, d, play}, onCap(c, chữ), onAlt(c), onJoin(prev, c, v), onPlay(i), onChange() } */
  function mount(o) {
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    let sel = [], touched = false;
    const byId = id => o.cuts().find(c => c.id === id);
    const picked = () => sel.map(byId).filter(Boolean);
    const len = c => c.m.type === 'image' ? 3.5 : c.b - c.a;
    const change = () => { touched = true; render(); o.onChange(); };
    const toggle = id => { sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]; change(); };
    const move = (i, j) => { if (j < 0 || j >= sel.length || i === j) return; sel = picked().map(c => c.id); const [x] = sel.splice(i, 1); sel.splice(j, 0, x); change(); };

    // ----- khung xem đoạn
    const dlg = document.createElement('dialog'); dlg.className = 'dcD';
    dlg.innerHTML = '<video muted playsinline></video><img alt="" hidden><p></p><div><button data-a="p" aria-label="Đoạn trước">‹</button><button class="go" data-a="go"></button><button data-a="n" aria-label="Đoạn sau">›</button><button data-a="x">Đóng</button></div>';
    document.body.append(dlg);
    const v = dlg.querySelector('video'), im = dlg.querySelector('img'), B = a => dlg.querySelector(`[data-a=${a}]`);
    let cur = null, seq = [], raf = 0;
    const label = c => (o.labels(c).find(l => l[2]) || ['', ''])[1];
    const paint = () => { const k = sel.indexOf(cur.id); B('go').textContent = k >= 0 ? `✓ Đang là đoạn ${k + 1} · bấm để bỏ` : '＋ Chọn đoạn này'; dlg.querySelector('p').textContent = `${label(cur)} · ${len(cur).toFixed(1)}s · ${cur.m.name || cur.m.file.name}`; };
    const show = c => {
      cur = c; const isImg = c.m.type === 'image'; v.hidden = isImg; im.hidden = !isImg; paint();
      const i = seq.indexOf(c); B('p').disabled = i <= 0; B('n').disabled = i >= seq.length - 1;
      if (isImg) { v.pause(); im.src = c.m.url; return; }
      const go = () => { v.currentTime = c.a; v.play().catch(() => {}); };
      if (v.dataset.u !== c.m.url) { v.dataset.u = c.m.url; v.src = c.m.url; v.onloadedmetadata = go; } else go();
    };
    const loop = () => { if (!dlg.open) return; if (cur && !v.hidden && v.readyState >= 2 && !v.seeking && (v.currentTime >= cur.b - .02 || v.ended || v.currentTime < cur.a - .3)) { v.currentTime = cur.a; v.play().catch(() => {}); } raf = requestAnimationFrame(loop); };
    const view = (c, list) => { seq = list; if (!dlg.open) dlg.showModal(); show(c); cancelAnimationFrame(raf); loop(); };
    const step = d => { const c = seq[seq.indexOf(cur) + d]; if (c) show(c); };
    B('p').onclick = () => step(-1); B('n').onclick = () => step(1); B('x').onclick = () => dlg.close();
    B('go').onclick = () => { toggle(cur.id); paint(); };
    dlg.onclose = () => { v.pause(); v.removeAttribute('src'); delete v.dataset.u; v.load(); };
    dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
    dlg.onkeydown = e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };

    const thumb = (c, list) => { const b = document.createElement('button'); b.className = 'dcT'; b.title = 'Xem đoạn này'; b.setAttribute('aria-label', 'Xem đoạn ' + clock(c.a) + ' đến ' + clock(c.b)); b.innerHTML = `${c.thumb ? `<img alt="" src="${c.thumb}">` : ''}<i>▶</i>`; b.onclick = () => view(c, list); return b; };

    function renderPool() {
      const box = o.pool, all = o.cuts(); box.innerHTML = '';
      const order = o.media().flatMap(m => all.filter(c => c.m === m));
      for (const m of o.media()) {
        const cs = all.filter(c => c.m === m), g = document.createElement('div'); g.className = 'dcG';
        const name = esc(m.name || m.file.name);
        if (!m.ready) { g.innerHTML = `<div class="dcW">⏳ Đang xem ${name}…</div>`; box.append(g); continue; }
        if (!cs.length) continue;
        g.innerHTML = `<div class="dcH"><b>${m.type === 'image' ? '🖼️' : '🎬'} ${name}</b><span>${o.time && o.time(m) ? o.time(m) + ' · ' : ''}${m.type === 'image' ? 'ảnh' : cs.length + ' đoạn'}</span><button title="Xoá clip này khỏi app" aria-label="Xoá ${name}">✕</button></div><div class="dcP"></div>`;
        g.querySelector('button').onclick = () => { const ids = cs.map(c => c.id), had = sel.some(x => ids.includes(x)); if (o.remove(m) === false) return; sel = sel.filter(x => !ids.includes(x)); if (had) touched = true; render(); o.onChange(); };
        const P = g.querySelector('.dcP');
        for (const c of cs) {
          const k = sel.indexOf(c.id), d = document.createElement('div'); d.className = 'dcC' + (k >= 0 ? ' on' : ''); d.dataset.id = c.id; d.style.setProperty('--c', o.color ? o.color(c) : '#444');
          const t = thumb(c, order); t.insertAdjacentHTML('beforeend', `<span class="s">${len(c).toFixed(1)}s</span>`); d.append(t);
          if (k >= 0) d.insertAdjacentHTML('beforeend', `<span class="dcN">${k + 1}</span>`);
          const s = document.createElement('select'); s.setAttribute('aria-label', 'Nhãn'); s.innerHTML = o.labels(c).map(([a, b, on]) => `<option value="${a}" ${on ? 'selected' : ''}>${b}</option>`).join('');
          s.onchange = () => { o.setLabel(c, s.value); render(); };
          const b = document.createElement('button'); b.className = 'dcB'; b.textContent = k >= 0 ? '✓ Đã chọn' : '＋ Chọn'; b.setAttribute('aria-pressed', k >= 0);
          b.onclick = () => { toggle(c.id); const q = [...box.querySelectorAll('.dcC')].find(x => x.dataset.id === c.id); if (q) q.querySelector('.dcB').focus(); };
          d.append(s, b); P.append(d);
        }
        box.append(g);
      }
      if (!box.children.length) box.innerHTML = `<div class="hint">${o.media().length ? 'Không có đoạn nào đủ rõ để dùng.' : 'Chưa có đoạn nào. Thả video vào ô phía trên.'}</div>`;
    }

    let dragI = -1;
    function renderList() {
      const box = o.list, P = picked(); box.innerHTML = '';
      if (!P.length) { box.innerHTML = '<div class="hint">Chưa chọn đoạn nào. Bấm “＋ Chọn” ở các đoạn phía trên.</div>'; return; }
      P.forEach((c, i) => {
        const r = o.row(c, i, P[i - 1]), d = document.createElement('div'); d.className = 'dcR'; d.dataset.i = i;
        d.innerHTML = `<div class="dcK" title="Kéo để đổi chỗ">⠿<br>${i + 1}</div><div class="dcM2"><div class="dcM"><b>${i + 1}.</b> ${esc(label(c))} · ${(r.d || len(c)).toFixed(1)}s</div></div>
          <div class="dcO"><button data-a="up" title="Lên trước" aria-label="Lên trước" ${i ? '' : 'disabled'}>▲</button><button data-a="alt" title="Đổi câu gợi ý khác" aria-label="Đổi câu gợi ý khác">↻</button><button data-a="dn" title="Xuống sau" aria-label="Xuống sau" ${i < P.length - 1 ? '' : 'disabled'}>▼</button><button data-a="play" title="${r.play ? 'Phát video từ đoạn này' : 'Bấm Ghép video trước, rồi phát từ đoạn này'}" aria-label="Phát video từ đoạn này" ${r.play ? '' : 'disabled'}>▶</button><button data-a="del" title="Bỏ đoạn này" aria-label="Bỏ đoạn này" style="grid-column:span 2">✕</button></div>`;
        d.insertBefore(thumb(c, P), d.children[1]);
        const mid = d.querySelector('.dcM2');
        if (i && r.joins) {
          const s = document.createElement('select'); s.dataset.a = 'join'; s.title = 'Kiểu nối với đoạn trước' + (r.info ? '\n' + r.info : ''); s.setAttribute('aria-label', 'Kiểu nối với đoạn trước');
          s.innerHTML = r.joins.map(([a, b, on]) => `<option value="${a}" ${on ? 'selected' : ''}>${b}</option>`).join(''); s.onchange = () => o.onJoin(P[i - 1], c, s.value);
          mid.firstElementChild.append(s);
        }
        const ta = document.createElement('textarea'); ta.rows = Math.max(2, r.cap.split('\n').length); ta.value = r.cap; ta.placeholder = r.ph || 'Mô tả cho đoạn này. Để trống thì không hiện chữ.'; ta.setAttribute('aria-label', `Mô tả đoạn ${i + 1}`);
        ta.oninput = () => o.onCap(c, ta.value); mid.append(ta);
        const again = (j, a) => { const q = box.children[j] && box.children[j].querySelector(`[data-a=${a}]`); if (q && !q.disabled) q.focus(); };
        const on = (a, f) => d.querySelector(`[data-a=${a}]`).onclick = f;
        on('up', () => { move(i, i - 1); again(i - 1, 'up'); }); on('dn', () => { move(i, i + 1); again(i + 1, 'dn'); });
        on('alt', () => { o.onAlt(c); again(i, 'alt'); }); on('play', () => o.onPlay(i)); on('del', () => toggle(c.id));
        const h = d.querySelector('.dcK');
        h.onmousedown = () => d.draggable = true; h.onmouseup = () => d.draggable = false;
        d.ondragstart = e => { dragI = i; d.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); };
        d.ondragend = () => { dragI = -1; d.draggable = false; d.classList.remove('drag'); };
        d.ondragover = e => { if (dragI < 0) return; e.preventDefault(); e.stopPropagation(); d.classList.add('over'); };
        d.ondragleave = () => d.classList.remove('over');
        d.ondrop = e => { if (dragI < 0) return; e.preventDefault(); e.stopPropagation(); const k = dragI; dragI = -1; move(k, i); };
        box.append(d);
      });
    }
    function render() { renderPool(); renderList(); }
    return {
      render, renderList, picked, len,
      get touched() { return touched; },
      set(ids) { sel = ids; touched = false; render(); },
      clear() { sel = []; change(); },
      sig: () => picked().map(c => c.id).join('|'),
      total: () => picked().reduce((a, c) => a + len(c), 0),
      mark(i) { [...o.list.children].forEach(r => r.classList.toggle('play', +r.dataset.i === i)); },
    };
  }
  // Đặt các đoạn lên dòng thời gian: điểm cắt dịch tối đa nửa phách để rơi đúng beat
  function timing(list, beat) {
    let b = 0;
    return list.map(L => { let e = b + L; if (beat) { e = Math.round(e / beat) * beat; if (e - b < .8) e += beat; } const r = { b0: b, d: e - b, speed: L / (e - b) }; b = e; return r; });
  }
  return { split, mount, timing, clock };
})();
