// ChemScoper — 단백질 호르몬 리본 모형 (글루카곤 1GCN, 성장호르몬 3HHR 사슬 A)
(function () {
  const root = document.getElementById("prot");
  if (!root || typeof PROT_DATA === "undefined") return;
  const $ = (id) => document.getElementById(id);
  const INFO = {
    glucagon: {
      title: "글루카곤 (돼지, 1GCN)", cap: "아미노산 29개 · 나선 1개", name: "글루카곤",
      note: "이 좌표는 X선 결정학으로 측정한 돼지 글루카곤 구조(PDB 1GCN, 3.0 Å, Sasaki 등 1975)이다. 해상도가 낮고 오래된 구조라 세부 위치는 거칠다. 사람 글루카곤과 서열이 같다고 알려져 있으나 이번에 직접 대조하지는 않았다. 결정 안에서는 나선이지만 물에 녹은 상태에서는 모양이 많이 흔들린다고 보고되어 있다.",
      why: "글루카곤은 이자의 알파 세포가 만드는 29개짜리 펩타이드로, 혈당이 낮을 때 분비되어 간에서 저장된 글리코젠을 포도당으로 바꿔 내보내게 한다. 인슐린과 정반대로 혈당을 올린다. 이 구조에서는 6번(Phe)부터 26번(Leu)까지가 한 줄의 긴 나선(굵은 관)이고 양 끝은 풀린 가는 관이다. 이황화 결합은 없다(시스테인이 없음).",
      ssText: "없음 (시스테인이 없다)", showSS: false },
    gh: {
      title: "성장호르몬 (사람, 3HHR 사슬 A)", cap: "190개 중 184개 · 나선 7개", name: "성장호르몬",
      note: "이 좌표는 사람 성장호르몬과 수용체 바깥 부분의 복합체 결정 구조(PDB 3HHR, 2.8 Å, de Vos 등 1992)에서 호르몬(사슬 A)만 뽑은 것이다. 수용체(사슬 B·C)는 그리지 않았다. 사슬 중간의 148~153번 부근은 결정에서 위치가 보이지 않아 빠져 있고(회색 가는 선), 서열은 191개로 알려진 성장호르몬에서 마지막 1개가 없는 190개이다. 나선 구간은 파일에 적힌 값을 썼다.",
      why: "성장호르몬은 뇌하수체 앞엽이 분비하며 성장과 세포 증식, 대사를 조절한다. 나선 네 개가 다발처럼 묶인 '4-나선 다발' 구조가 핵심이고, 이 다발의 겉면으로 수용체 두 개가 붙는다(이 화면에는 수용체를 생략했다). 노란 막대는 이황화 결합 2개(53–165, 182–189)이다. 색은 N 말단(파랑)에서 C 말단(빨강)으로 갈수록 변한다.",
      ssText: "C53–C165, C182–C189 (시스테인 4개)", showSS: true }
  };
  let cur = "glucagon", open = false, spin = true, showSS = true, speed = 1, rotX = 0.25, rotY = 0, rafId = 0, pane = null;

  function makePane(el) {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setClearColor(0x1c2733, 1);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 600);
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const k = new THREE.DirectionalLight(0xffffff, 0.85); k.position.set(4, 6, 8); scene.add(k);
    const r = new THREE.DirectionalLight(0x88aaff, 0.3); r.position.set(-5, -2, -4); scene.add(r);
    const group = new THREE.Group(); scene.add(group);
    const p = { el, renderer, scene, camera, group, radius: 20, zoom: 1 };
    let drag = null; const cv = renderer.domElement; cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", (e) => { if (!drag) return; rotY += (e.clientX - drag[0]) * 0.01; rotX += (e.clientY - drag[1]) * 0.01; drag = [e.clientX, e.clientY]; });
    const end = () => (drag = null); cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    cv.addEventListener("wheel", (e) => { e.preventDefault(); p.zoom = Math.min(2.5, Math.max(0.5, p.zoom * (e.deltaY > 0 ? 1.08 : 0.92))); }, { passive: false });
    return p;
  }

  const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  function stick(a, b, r, color) {
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), new THREE.MeshPhongMaterial({ color, shininess: 70 }));
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return m;
  }
  function ball(p, r, color) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), new THREE.MeshPhongMaterial({ color, shininess: 90 }));
    m.position.copy(p); return m;
  }
  const color = (t) => new THREE.Color().setHSL(0.68 * (1 - t), 0.75, 0.55); // 파랑(N) → 빨강(C)

  function tube(seg, nums, radius, lo, hi) {
    const curve = new THREE.CatmullRomCurve3(seg, false, "catmullrom", 0.5);
    const tubular = Math.max(8, seg.length * 8), radial = 12;
    const geo = new THREE.TubeGeometry(curve, tubular, radius, radial, false);
    const col = new Float32Array(geo.attributes.position.count * 3);
    for (let v = 0; v < geo.attributes.position.count; v++) {
      const i = Math.floor(v / (radial + 1)), u = i / tubular;
      const n = nums[0] + (nums[nums.length - 1] - nums[0]) * u;
      const c = color(Math.min(1, Math.max(0, (n - lo) / (hi - lo))));
      col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60 }));
  }

  function fill() {
    const g = pane.group, D = PROT_DATA[cur], I = INFO[cur];
    while (g.children.length) { const c = g.children.pop(); if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); }
    const ca = D.ca, lo = ca[0][0], hi = ca[ca.length - 1][0];
    const inHelix = (n) => D.helix.some(([a, b]) => n >= a && n <= b);
    // 위치가 보이지 않는 곳에서 끊어 조각으로 나눔
    const pieces = []; let curP = [ca[0]];
    for (let i = 1; i < ca.length; i++) { if (ca[i][0] - ca[i - 1][0] > 1) { pieces.push(curP); curP = []; } curP.push(ca[i]); }
    pieces.push(curP);
    pieces.forEach((pc, pi) => {
      const pts = pc.map((r) => V([r[1], r[2], r[3]])), nums = pc.map((r) => r[0]);
      let s = 0;
      while (s < pts.length - 1) {
        const h = inHelix(nums[s]) && inHelix(nums[s + 1]);
        let e = s + 1;
        while (e < pts.length - 1 && (inHelix(nums[e]) && inHelix(nums[e + 1])) === h) e++;
        if (e - s >= 1) g.add(tube(pts.slice(s, e + 1), nums.slice(s, e + 1), h ? 0.8 : 0.3, lo, hi));
        s = e;
      }
      if (pi < pieces.length - 1) { // 빠진 구간 표시
        const nx = pieces[pi + 1][0];
        g.add(stick(pts[pts.length - 1], V([nx[1], nx[2], nx[3]]), 0.09, 0x8a94a3));
      }
    });
    const first = ca[0], last = ca[ca.length - 1];
    g.add(ball(V([first[1], first[2], first[3]]), 0.6, 0xffffff));
    g.add(ball(V([last[1], last[2], last[3]]), 0.6, 0x444b55));
    if (showSS && I.showSS) {
      const at = {}; ca.forEach((r) => (at[r[0]] = V([r[1], r[2], r[3]])));
      Object.keys(D.cys).forEach((n) => { const c = D.cys[n]; if (!at[n] || !c.CB || !c.SG) return;
        g.add(stick(at[n], V(c.CB), 0.17, 0xffd23f)); g.add(stick(V(c.CB), V(c.SG), 0.17, 0xffd23f)); });
      D.ss.forEach(([a, b]) => {
        const x = V(D.cys[a].SG), y = V(D.cys[b].SG);
        g.add(stick(x, y, 0.26, 0xffd23f)); g.add(ball(x, 0.42, 0xffd23f)); g.add(ball(y, 0.42, 0xffd23f));
      });
    }
    const box = new THREE.Box3().setFromObject(g), ctr = box.getCenter(new THREE.Vector3());
    g.children.forEach((c) => c.position.sub(ctr));
    pane.radius = box.getSize(new THREE.Vector3()).length() / 2;
    resize();
  }

  function resize() {
    const w = pane.el.clientWidth || 600, h = pane.el.clientHeight || 400;
    pane.renderer.setSize(w, h); pane.camera.aspect = w / h; pane.camera.updateProjectionMatrix();
  }
  function frame() {
    if (!open) return;
    if (spin) rotY += 0.008 * speed;
    pane.group.rotation.set(rotX, rotY, 0);
    const d = (pane.radius * 1.1) / Math.sin((pane.camera.fov * Math.PI) / 360) * pane.zoom * 0.8;
    pane.camera.position.set(0, 0, d); pane.camera.lookAt(0, 0, 0);
    pane.renderer.render(pane.scene, pane.camera);
    rafId = requestAnimationFrame(frame);
  }

  function seqHTML(D) {
    const have = new Set(D.ca.map((r) => r[0])), full = D.full;
    let out = "";
    for (let i = 0; i < full.length; i++) out += (have.has(i + 1) ? full[i] : `<span class="miss">${full[i]}</span>`) + ((i + 1) % 10 === 0 ? " " : "");
    return out;
  }
  function openProt(key) {
    cur = key; const I = INFO[key], D = PROT_DATA[key];
    root.hidden = false; open = true;
    if (!pane) pane = makePane($("protView"));
    $("protTitle").textContent = I.title; $("protCap").textContent = I.cap;
    $("protWhy").textContent = I.why; $("protNote").textContent = I.note;
    $("protSeq").innerHTML = seqHTML(D); $("protSSText").textContent = I.ssText;
    $("protSSWrap").style.display = I.showSS ? "" : "none";
    $("protSpin").checked = spin;
    fill(); cancelAnimationFrame(rafId); frame();
  }
  function closeProt() { open = false; root.hidden = true; cancelAnimationFrame(rafId); }

  $("protClose").addEventListener("click", closeProt);
  root.addEventListener("click", (e) => { if (e.target === root) closeProt(); });
  $("protSpin").addEventListener("change", (e) => (spin = e.target.checked));
  $("protSS").addEventListener("change", (e) => { showSS = e.target.checked; if (open) fill(); });
  $("protSpeed").addEventListener("input", (e) => (speed = +e.target.value));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) closeProt(); });
  window.addEventListener("resize", () => open && resize());

  const prev = showDetail;
  showDetail = function (o) {
    prev(o);
    if (!o || o.atom) return;
    const key = o.name === "글루카곤" ? "glucagon" : o.name === "성장호르몬" ? "gh" : null;
    if (!key) return;
    const wrap = document.createElement("div"); wrap.className = "cmpLinks";
    const b = document.createElement("button"); b.type = "button"; b.className = "cmpBtn"; b.textContent = "리본 모형 보기 (뼈대·나선)";
    b.addEventListener("click", () => openProt(key)); wrap.appendChild(b);
    const box = document.getElementById("detail"), ex = box.querySelector(".cmpLinks");
    if (ex) ex.appendChild(wrap); else box.insertBefore(wrap, box.firstChild);
  };
  window.PROT = { open: openProt, close: closeProt };
})();
