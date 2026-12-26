// ---- 염기쌍 좌표 (수소 결합 위치에 맞춰 평면 정렬) ----
const BASEPAIRS = [{"a":"아데닌","b":"타이민","n":15,"atoms":[["N",-1.725,1.924,-0.059],["C",-1.169,0.65,-0.055],["N",-2.004,-0.414,-0.032],["C",-1.465,-1.654,-0.035],["N",-0.162,-2.003,-0.042],["C",0.615,-0.911,-0.048],["N",1.979,-0.871,-0.048],["C",2.354,0.446,-0.042],["N",1.314,1.253,-0.039],["C",0.216,0.415,-0.052],["H",-1.087,2.641,0.265],["H",-2.668,1.927,0.306],["H",-2.176,-2.476,-0.028],["H",2.586,-1.677,-0.051],["H",3.392,0.751,-0.04],["C",-7.231,3.47,-0.0],["C",-6.662,2.09,-0.0],["C",-7.39,0.967,0.0],["N",-6.799,-0.265,-0.0],["C",-5.446,-0.457,-0.0],["O",-4.948,-1.578,-0.0],["N",-4.69,0.68,0.0],["C",-5.18,1.957,0.0],["O",-4.442,2.937,-0.0],["H",-6.905,4.02,0.889],["H",-8.326,3.457,0.0],["H",-6.905,4.02,-0.889],["H",-8.476,0.977,0.001],["H",-7.362,-1.108,0.0],["H",-3.689,0.568,-0.0]],"hb":[[11,23,2.9,2.06],[29,2,2.9,1.95]]},{"a":"구아닌","b":"사이토신","n":16,"atoms":[["N",-2.85,0.513,-0.058],["C",-1.533,0.185,-0.051],["N",-0.628,1.127,-0.059],["C",0.634,0.642,-0.046],["N",1.775,1.386,-0.052],["C",2.829,0.508,-0.035],["N",2.427,-0.748,-0.02],["C",1.056,-0.665,-0.03],["C",0.043,-1.697,-0.03],["O",0.244,-2.907,-0.037],["N",-1.241,-1.165,-0.026],["H",-3.462,-0.076,0.492],["H",-2.993,1.501,0.132],["H",1.824,2.395,-0.068],["H",3.858,0.843,-0.035],["H",-1.983,-1.843,-0.075],["N",-1.145,-5.44,0.057],["C",-2.445,-5.013,0.059],["C",-3.543,-6.008,0.074],["C",-4.776,-5.505,0.068],["N",-4.957,-4.155,0.046],["C",-3.924,-3.247,0.035],["O",-4.188,-2.048,0.015],["N",-2.64,-3.729,0.038],["H",-0.504,-4.687,-0.172],["H",-0.947,-6.293,-0.452],["H",-3.323,-7.065,0.103],["H",-5.666,-6.123,0.085],["H",-5.881,-3.746,0.046]],"hb":[[24,9,2.89,1.94],[15,23,2.92,2.0],[11,22,2.89,2.15]]},{"a":"아데닌","b":"유라실","n":15,"atoms":[["N",-1.725,1.924,-0.059],["C",-1.169,0.65,-0.055],["N",-2.004,-0.414,-0.032],["C",-1.465,-1.654,-0.035],["N",-0.162,-2.003,-0.042],["C",0.615,-0.911,-0.048],["N",1.979,-0.871,-0.048],["C",2.354,0.446,-0.042],["N",1.314,1.253,-0.039],["C",0.216,0.415,-0.052],["H",-1.087,2.641,0.265],["H",-2.668,1.927,0.306],["H",-2.176,-2.476,-0.028],["H",2.586,-1.677,-0.051],["H",3.392,0.751,-0.04],["O",-4.613,1.66,0.0],["C",-5.355,0.686,-0.0],["C",-6.823,0.851,0.0],["C",-7.592,-0.241,0.0],["N",-7.035,-1.489,-0.0],["C",-5.685,-1.718,0.0],["O",-5.22,-2.852,-0.0],["N",-4.898,-0.602,0.0],["H",-7.216,1.859,-0.001],["H",-8.675,-0.188,-0.0],["H",-7.621,-2.316,0.001],["H",-3.901,-0.741,0.0]],"hb":[[11,15,2.9,1.99],[26,2,2.9,1.93]]}];

// ChemScoper — 염기쌍 (A–T, G–C, A–U) 수소 결합 보기
(function () {
  const INFO = [
    { key: "A–T", name: "아데닌 – 타이민", where: "DNA", n: 2, who: "퓨린(고리 2개) + 피리미딘(고리 1개)",
      why: "아데닌의 –NH₂가 타이민의 C=O 산소와, 타이민의 N–H가 아데닌 고리 질소와 수소 결합을 해서 모두 2개의 수소 결합으로 이어진다. 결합이 2개뿐이라 G–C 쌍보다 상대적으로 쉽게 떨어진다. DNA에서 이중 나선이 먼저 풀리기 시작하는 부분은 A–T가 많은 곳이다." },
    { key: "G–C", name: "구아닌 – 사이토신", where: "DNA, RNA", n: 3, who: "퓨린(고리 2개) + 피리미딘(고리 1개)",
      why: "구아닌의 C=O 산소, N–H, –NH₂가 사이토신의 –NH₂, 고리 질소, C=O 산소와 각각 수소 결합을 해서 모두 3개의 수소 결합으로 이어진다. 결합이 3개라 A–T보다 단단하므로, G–C 비율이 높은 DNA는 더 높은 온도까지 가열해야 두 가닥이 풀린다." },
    { key: "A–U", name: "아데닌 – 유라실", where: "RNA", n: 2, who: "퓨린(고리 2개) + 피리미딘(고리 1개)",
      why: "RNA에는 타이민 대신 유라실이 있다. 유라실은 타이민에서 메틸기(–CH₃)만 없는 모양이라 아데닌과 A–T와 똑같은 방식으로 수소 결합 2개를 만든다. RNA에서 A의 짝이 U라는 점이 DNA와 다르다." },
  ];
  const root = document.getElementById("bp");
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const ROLE = { N: "질소", O: "산소" };
  let mode = "pair", helixSeq = "GATTACA", speed = 1, open = false, spin = true, showHb = true, cur = 0, rotX = 0.1, rotY = 0, rafId = 0, pane = null;

  function makePane(el) {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setClearColor(0x1c2733, 1);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const k = new THREE.DirectionalLight(0xffffff, 0.85); k.position.set(4, 6, 8); scene.add(k);
    const r = new THREE.DirectionalLight(0x88aaff, 0.3); r.position.set(-5, -2, -4); scene.add(r);
    const group = new THREE.Group(); scene.add(group);
    const p = { el, renderer, scene, camera, group, radius: 5, zoom: 1 };
    let drag = null; const cv = renderer.domElement; cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", (e) => { if (!drag) return; rotY += (e.clientX - drag[0]) * 0.01; rotX += (e.clientY - drag[1]) * 0.01; drag = [e.clientX, e.clientY]; });
    const end = () => (drag = null); cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    cv.addEventListener("wheel", (e) => { e.preventDefault(); p.zoom = Math.min(2.5, Math.max(0.5, p.zoom * (e.deltaY > 0 ? 1.08 : 0.92))); }, { passive: false });
    return p;
  }

  function fill(p, bp) {
    while (p.group.children.length) { const c = p.group.children.pop(); if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); }
    const K = BOND_STRETCH;
    const pts = bp.atoms.map((a) => new THREE.Vector3(a[1], a[2], a[3]));
    const ctr = pts.reduce((c, q) => c.add(q), new THREE.Vector3()).divideScalar(pts.length);
    pts.forEach((q) => q.sub(ctr).multiplyScalar(K));
    let R = 1;
    bp.atoms.forEach((a, i) => {
      const el = ELEMENTS[a[0]], r = el.vdw * 0.35;
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 22), new THREE.MeshPhongMaterial({ color: el.color, shininess: 80 }));
      m.position.copy(pts[i]); p.group.add(m); R = Math.max(R, pts[i].length() + r);
    });
    const side = (i) => (i < bp.n ? 0 : 1);
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      if (side(i) !== side(j)) continue; // 두 염기 사이는 공유 결합이 아님
      const ei = ELEMENTS[bp.atoms[i][0]], ej = ELEMENTS[bp.atoms[j][0]];
      if (pts[i].distanceTo(pts[j]) / K > (ei.cov + ej.cov) * 1.25) continue;
      p.group.add(bondBetween(pts[i], pts[j], 0.09, new THREE.Vector3()));
    }
    if (showHb) bp.hb.forEach(([h, acc]) => {
      const a = pts[h], b = pts[acc], n = 6;
      for (let t = 1; t < n; t++) {
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffd54a }));
        d.position.lerpVectors(a, b, t / n); p.group.add(d);
      }
    });
    p.radius = R;
  }

  // ---- DNA 이중 나선 (단순화 모형) ----
  const GLY = [[6, 3], [4, 4]]; // [A/G의 N9 위치, T/C의 N1 위치(두 번째 분자 안)]
  const TW = (36 * Math.PI) / 180, RISE = 3.4;
  const tmpl = [0, 1].map((k) => {
    const bp = BASEPAIRS[k], n = bp.n, P = bp.atoms.map((a) => new THREE.Vector3(a[1], a[2], a[3]));
    const g1 = GLY[k][0], g2 = n + GLY[k][1];
    const C = P.reduce((s, q) => s.add(q), new THREE.Vector3()).divideScalar(P.length);
    const xf = new THREE.Vector3().subVectors(P[g2], P[g1]); xf.z = 0; xf.normalize();
    const mid = new THREE.Vector3().addVectors(P[g1], P[g2]).multiplyScalar(0.5).sub(C); mid.z = 0;
    const yf = mid.clone().sub(xf.clone().multiplyScalar(mid.dot(xf))).normalize();
    const zf = new THREE.Vector3().crossVectors(xf, yf);
    const F = P.map((q) => { const d = q.clone().sub(C); return new THREE.Vector3(d.dot(xf), d.dot(yf), d.dot(zf)); });
    const skip = new Set(); // 당이 붙는 N의 수소는 뺀다
    [g1, g2].forEach((g) => bp.atoms.forEach((a, i) => { if (a[0] === "H" && F[i].distanceTo(F[g]) < 1.2) skip.add(i); }));
    return { bp, n, F, g1, g2, skip, ay: (F[g1].y + F[g2].y) / 4 };
  });
  const COMP = { A: "T", T: "A", G: "C", C: "G" };
  function fillHelix(p, seq) {
    while (p.group.children.length) { const c = p.group.children.pop(); if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); }
    const K = BOND_STRETCH, N = seq.length, pos = [], elems = [], owner = [], strand1 = [], strand2 = [], hbs = [];
    seq.split("").forEach((ch, i) => {
      const t = tmpl[ch === "A" || ch === "T" ? 0 : 1], flip = ch === "T" || ch === "C";
      const th = i * TW, c = Math.cos(th), s = Math.sin(th), base = pos.length, map = {};
      t.F.forEach((f, j) => {
        if (t.skip.has(j)) return;
        const fx = flip ? -f.x : f.x, fz = flip ? -f.z : f.z, qx = fx, qy = f.y - t.ay;
        const xh = qx * c - qy * s, yh = qx * s + qy * c, zh = fz + i * RISE;
        map[j] = pos.length; pos.push(new THREE.Vector3(xh, zh, -yh)); elems.push(t.bp.atoms[j][0]); owner.push(i);
      });
      // 뼈대 점: 당이 붙는 N에서 바깥쪽으로 조금 더
      [[t.g1, flip], [t.g2, !flip]].forEach(([g, isStrand2]) => {
        const q = pos[map[g]], out = new THREE.Vector3(q.x, 0, q.z).normalize().multiplyScalar(2.4);
        const bpnt = q.clone().add(out); (isStrand2 ? strand2 : strand1).push({ n: q, b: bpnt });
      });
      t.bp.hb.forEach(([h, acc]) => { if (map[h] != null && map[acc] != null) hbs.push([map[h], map[acc]]); });
    });
    const all = pos.concat(strand1.map((o) => o.b), strand2.map((o) => o.b));
    const ctr = all.reduce((s, q) => s.add(q), new THREE.Vector3()).divideScalar(all.length);
    pos.forEach((q) => q.sub(ctr).multiplyScalar(K));
    [strand1, strand2].forEach((st) => st.forEach((o) => { o.n.copy(pos[pos.indexOf(o.n)]); o.b.sub(ctr).multiplyScalar(K); }));
    let R = 1;
    pos.forEach((q, i) => {
      const el = ELEMENTS[elems[i]], r = el.vdw * 0.35;
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshPhongMaterial({ color: el.color, shininess: 80 }));
      m.position.copy(q); p.group.add(m); R = Math.max(R, q.length() + r);
    });
    for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
      if (owner[i] !== owner[j]) continue;
      const ei = ELEMENTS[elems[i]], ej = ELEMENTS[elems[j]];
      if (pos[i].distanceTo(pos[j]) / K > (ei.cov + ej.cov) * 1.25) continue;
      p.group.add(bondBetween(pos[i], pos[j], 0.09, new THREE.Vector3()));
    }
    if (showHb) hbs.forEach(([h, acc]) => {
      for (let t = 1; t < 5; t++) {
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd54a }));
        d.position.lerpVectors(pos[h], pos[acc], t / 5); p.group.add(d);
      }
    });
    [[strand1, 0xf08a24], [strand2, 0x2fb7a8]].forEach(([st, col]) => {
      const pts = st.map((o) => o.b);
      if (pts.length >= 2) {
        const curve = new THREE.CatmullRomCurve3(pts);
        p.group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, pts.length * 10, 0.3, 10, false), new THREE.MeshPhongMaterial({ color: col, shininess: 60 })));
      }
      st.forEach((o) => {
        p.group.add(bondBetween(o.n, o.b, 0.1, new THREE.Vector3()));
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), new THREE.MeshPhongMaterial({ color: col, shininess: 60 }));
        m.position.copy(o.b); p.group.add(m); R = Math.max(R, o.b.length() + 0.6);
      });
    });
    p.radius = R;
    return { N, seq };
  }

  function resize() {
    if (!pane) return;
    const w = pane.el.clientWidth || 600, h = pane.el.clientHeight || 300;
    pane.renderer.setSize(w, h); pane.camera.aspect = w / h; pane.camera.updateProjectionMatrix();
  }
  function frame() {
    if (!open) return;
    if (spin) rotY += 0.008 * speed;
    pane.group.rotation.set(rotX, rotY, 0);
    const d = (pane.radius / Math.tan((pane.camera.fov * Math.PI) / 360)) * (mode === "helix" ? 1.25 : 0.85) * pane.zoom;
    pane.camera.position.set(0, 0, Math.max(d, 4)); pane.camera.lookAt(0, 0, 0);
    pane.renderer.render(pane.scene, pane.camera);
    rafId = requestAnimationFrame(frame);
  }

  function show(i) {
    cur = i; const bp = BASEPAIRS[i], inf = INFO[i];
    if (!pane) pane = makePane($("bpView"));
    fill(pane, bp);
    $("bpTitle").textContent = `${bp.a} ↔ ${bp.b}`;
    $("bpType").textContent = `${inf.key} · 수소 결합 ${inf.n}개`;
    $("bpChips").querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === i));
    const rows = bp.hb.map(([h, acc, dist], k) => {
      const donor = bp.atoms.findIndex((a, idx) => a[0] !== "H" && Math.hypot(a[1] - bp.atoms[h][1], a[2] - bp.atoms[h][2], a[3] - bp.atoms[h][3]) < 1.2 && (idx < bp.n) === (h < bp.n));
      return `<tr><th>${k + 1}번째</th><td>${bp.atoms[donor][0]}–H ··· ${bp.atoms[acc][0]}</td><td>${(acc < bp.n ? bp.a : bp.b)}의 ${ROLE[bp.atoms[acc][0]]}가 받음 (모형의 중원자 거리 ${dist.toFixed(1)} Å)</td></tr>`;
    }).join("");
    $("bpTable").innerHTML = `<tr><th>쌍</th><td colspan="2">${inf.name} (${inf.who})</td></tr><tr><th>등장</th><td colspan="2">${inf.where}</td></tr>${rows}`;
    $("bpWhy").textContent = inf.why;
    $("bpNote").textContent = "이 모형은 두 염기를 평면 위에 수소 결합 길이(중원자 거리 약 2.9 Å)에 맞춰 놓은 단순화한 그림이다. 실제 DNA 안에서는 이 쌍이 겹겹이 쌓이며 나선으로 약간 비틀린다.";
    resize();
  }
  function showHelix() {
    if (!pane) pane = makePane($("bpView"));
    fillHelix(pane, helixSeq);
    const comp = helixSeq.split("").map((c) => COMP[c]).join("");
    const gc = helixSeq.split("").filter((c) => c === "G" || c === "C").length, hb = helixSeq.split("").reduce((s, c) => s + (c === "A" || c === "T" ? 2 : 3), 0);
    $("bpTitle").textContent = "DNA 이중 나선 한 조각";
    $("bpType").textContent = `${helixSeq.length}염기쌍 · 수소 결합 ${hb}개`;
    $("bpTable").innerHTML = `<tr><th>가닥 1 (5′→3′)</th><td colspan="2" class="seq">${helixSeq}</td></tr><tr><th>가닥 2 (3′→5′)</th><td colspan="2" class="seq">${comp}</td></tr>` +
      `<tr><th>G–C 비율</th><td colspan="2">${Math.round((gc / helixSeq.length) * 100)} % (G–C가 많을수록 두 가닥이 풀리는 온도가 높다)</td></tr><tr><th>수소 결합</th><td colspan="2">A–T ${helixSeq.length - gc}쌍 × 2개 + G–C ${gc}쌍 × 3개 = ${hb}개</td></tr>`;
    $("bpWhy").textContent = "두 가닥은 서로 반대 방향(역평행)으로 오른쪽으로 감겨 이중 나선을 이룬다. 염기쌍은 나선 안쪽에서 수소 결합으로 이어지고, 바깥쪽은 당–인산 뼈대(여기서는 굵은 관과 공으로 단순화)가 감싼다. 교과서 값으로 염기쌍 사이 간격은 0.34 nm이고 한 바퀴(360°)는 약 10염기쌍이다. 이 모형은 쌍마다 36°씩 돌려 놓았다.";
    $("bpNote").textContent = "뼈대의 당과 인산 원자는 그리지 않고 관으로 단순화했다. 염기쌍 모양은 위의 평면 쌍 모형과 같은 것을 쌓았다.";
    resize();
  }
  function setMode(m) {
    mode = m;
    root.querySelectorAll(".bpModes button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
    $("bpChips").hidden = m === "helix"; $("bpHelixBox").hidden = m !== "helix";
    $("bpView").classList.toggle("tall", m === "helix");
    rotX = m === "helix" ? 0.15 : 0.1; rotY = 0;
    if (m === "helix") showHelix(); else show(cur);
  }
  function openBp(i) { root.hidden = false; open = true; setMode("pair"); show(Math.max(0, i || 0)); cancelAnimationFrame(rafId); frame(); }
  function closeBp() { open = false; root.hidden = true; cancelAnimationFrame(rafId); }

  $("bpChips").innerHTML = INFO.map((x, i) => `<button type="button" data-i="${i}">${x.key}</button>`).join("");
  $("bpChips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
  $("bpClose").addEventListener("click", closeBp);
  if ($("bpOpen")) $("bpOpen").addEventListener("click", () => openBp(cur));
  $("bpSpin").addEventListener("change", (e) => (spin = e.target.checked));
  $("bpHb").addEventListener("change", (e) => { showHb = e.target.checked; if (mode === "helix") fillHelix(pane, helixSeq); else fill(pane, BASEPAIRS[cur]); });
  root.querySelector(".bpModes").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setMode(b.dataset.m); });
  $("bpSpeed").addEventListener("input", (e) => (speed = +e.target.value));
  const goSeq = () => {
    const s = $("bpSeq").value.toUpperCase().replace(/\s/g, "");
    if (!/^[ATGC]{2,12}$/.test(s)) { $("bpSeqMsg").textContent = "A, T, G, C 글자만 2~12개 넣어 주세요."; return; }
    $("bpSeqMsg").textContent = ""; helixSeq = s; $("bpSeq").value = s; showHelix();
  };
  $("bpSeqGo").addEventListener("click", goSeq);
  $("bpSeq").addEventListener("keydown", (e) => { if (e.key === "Enter") goSeq(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) closeBp(); });
  window.addEventListener("resize", () => open && resize());

  // 핵산 염기 상세 화면에 버튼 붙이기
  const BASES = { "아데닌": [0, 2], "타이민": [0], "구아닌": [1], "사이토신": [1], "유라실": [2] };
  const prev = showDetail;
  showDetail = function (o) {
    prev(o);
    const idx = o && o.name && !o.atom ? BASES[o.name] : null;
    if (!idx) return;
    const wrap = document.createElement("div"); wrap.className = "cmpLinks";
    idx.forEach((i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "cmpBtn";
      b.textContent = `염기쌍 보기: ${INFO[i].key}`; b.addEventListener("click", () => openBp(i)); wrap.appendChild(b);
    });
    const box = document.getElementById("detail");
    const ex = box.querySelector(".cmpLinks");
    if (ex) ex.appendChild(wrap); else box.insertBefore(wrap, box.firstChild);
  };
  window.BP = { open: openBp, close: closeBp };
})();
