// ChemScoper — 인슐린 리본 모형 (1MSO: 사람 인슐린 T6 6량체, X선 결정 구조 1.0 Å)
(function () {
  const root = document.getElementById("ins");
  if (!root || typeof INS_DATA === "undefined") return;
  const $ = (id) => document.getElementById(id);
  const COL = { A: 0x4f8ef7, B: 0xf59e0b, C: 0x9cc4ff, D: 0xf7cf6b };
  let mode = "mono", open = false, spin = true, showSS = true, speed = 1, rotX = 0.25, rotY = 0, rafId = 0, pane = null;

  function makePane(el) {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setClearColor(0x1c2733, 1);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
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
  const rot = (a, k) => { const t = (k * 2 * Math.PI) / 3, c = Math.cos(t), s = Math.sin(t); return [a[0] * c - a[1] * s, a[0] * s + a[1] * c, a[2]]; };

  function addChain(g, id, k, tf) {
    const ch = INS_DATA.chains[id], hx = INS_DATA.helix[id] || [];
    const pts = ch.ca.map((r) => V(tf([r[1], r[2], r[3]], k))), nums = ch.ca.map((r) => r[0]);
    const inHelix = (n) => hx.some(([a, b]) => n >= a && n <= b);
    let s = 0;
    while (s < pts.length - 1) {
      const h = inHelix(nums[s]) && inHelix(nums[s + 1]);
      let e = s + 1;
      while (e < pts.length - 1 && (inHelix(nums[e]) && inHelix(nums[e + 1])) === h) e++;
      const seg = pts.slice(s, e + 1);
      if (seg.length >= 2) {
        const curve = new THREE.CatmullRomCurve3(seg, false, "catmullrom", 0.5);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, seg.length * 8), h ? 0.75 : 0.3, 12, false), new THREE.MeshPhongMaterial({ color: COL[id], shininess: 60 })));
      }
      s = e;
    }
    g.add(ball(pts[0], 0.55, 0xffffff)); // N 말단
    g.add(ball(pts[pts.length - 1], 0.55, 0x444b55)); // C 말단
    if (showSS) Object.values(ch.cys).forEach((c) => {
      const ca = pts[ch.ca.findIndex((r) => r[0] === +Object.keys(ch.cys).find((n) => ch.cys[n] === c))];
      g.add(stick(ca, V(tf(c.CB, k)), 0.17, 0xffd23f));
      g.add(stick(V(tf(c.CB, k)), V(tf(c.SG, k)), 0.17, 0xffd23f));
    });
  }

  function fill() {
    const g = pane.group;
    while (g.children.length) { const c = g.children.pop(); if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); }
    const ids = mode === "mono" ? ["A", "B"] : ["A", "B", "C", "D"], ks = mode === "mono" ? [0] : [0, 1, 2];
    ks.forEach((k) => ids.forEach((id) => addChain(g, id, k, rot)));
    if (showSS) {
      const sg = (id, n, k) => V(rot(INS_DATA.chains[id].cys[n].SG, k));
      INS_DATA.ss.forEach(([c1, n1, c2, n2]) => {
        if (mode === "mono" && (c1 === "C" || c1 === "D")) return;
        ks.forEach((k) => {
          const a = sg(c1, n1, k), b = sg(c2, n2, k);
          g.add(stick(a, b, 0.26, 0xffd23f)); g.add(ball(a, 0.42, 0xffd23f)); g.add(ball(b, 0.42, 0xffd23f));
        });
      });
    }
    if (mode === "hex") INS_DATA.zn.forEach((z) => g.add(ball(V(z), 1.1, 0xb8c0cc)));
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

  const TEXT = {
    mono: { cap: "A사슬 21개 + B사슬 30개",
      why: "인슐린은 짧은 두 사슬이 이황화 결합(S–S, 노란색) 3개로 묶인 작은 단백질이다. A사슬(파랑)은 짧은 나선 두 개, B사슬(주황)은 가운데에 긴 나선 하나가 있다. 사슬 사이 이황화 결합 2개와 A사슬 안의 1개가 모양을 고정한다. 굵은 관은 나선(α-helix), 가는 관은 나선이 아닌 부분이다." },
    hex: { cap: "인슐린 6개 + 아연 이온 2개",
      why: "인슐린은 이자에서 저장될 때 아연 이온(회색 구, 위아래 2개)을 가운데 두고 6개가 뭉친 6량체로 있다. 혈액에서는 대부분 단량체·이량체로 풀려 작용한다. 이 모형은 결정 안의 6량체이고, 3회 대칭 축을 중심으로 인슐린 2개씩이 3묶음 놓여 있다. 진한 색은 한 쪽 묶음, 연한 색은 다른 쪽 묶음의 사슬이다." } };
  function setMode(m) {
    mode = m;
    root.querySelectorAll(".insModes button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
    $("insWhy").textContent = TEXT[m].why; $("insCap").textContent = TEXT[m].cap;
    fill();
  }
  function openIns(m) {
    root.hidden = false; open = true;
    if (!pane) { pane = makePane($("insView")); }
    $("insSpin").checked = spin;
    setMode(m || "mono"); cancelAnimationFrame(rafId); frame();
  }
  function closeIns() { open = false; root.hidden = true; cancelAnimationFrame(rafId); }

  $("insClose").addEventListener("click", closeIns);
  root.addEventListener("click", (e) => { if (e.target === root) closeIns(); });
  $("insSpin").addEventListener("change", (e) => (spin = e.target.checked));
  $("insSS").addEventListener("change", (e) => { showSS = e.target.checked; fill(); });
  $("insSpeed").addEventListener("input", (e) => (speed = +e.target.value));
  root.querySelectorAll(".insModes button").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.m)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) closeIns(); });
  window.addEventListener("resize", () => open && resize());

  const prev = showDetail;
  showDetail = function (o) {
    prev(o);
    if (!o || o.atom || o.name !== "인슐린") return;
    const wrap = document.createElement("div"); wrap.className = "cmpLinks";
    [["리본 모형 보기 (사슬·이황화 결합)", "mono"], ["6량체 보기 (아연 이온 포함)", "hex"]].forEach(([t, m]) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "cmpBtn"; b.textContent = t;
      b.addEventListener("click", () => openIns(m)); wrap.appendChild(b);
    });
    const box = document.getElementById("detail"), ex = box.querySelector(".cmpLinks");
    if (ex) ex.appendChild(wrap); else box.insertBefore(wrap, box.firstChild);
  };
  window.INS = { open: openIns, close: closeIns };
})();
