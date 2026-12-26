// ChemScoper — 헤모글로빈 속 헴 (2DN1·2DN2): 리본(4개 사슬) + 헴 4개(원자 모형)
(function () {
  const root = document.getElementById("hb");
  if (!root || typeof HB_DATA === "undefined") return;
  const $ = (id) => document.getElementById(id);
  const CHCOL = { A: 0x4f8ef7, C: 0x9cc4ff, B: 0xf59e0b, D: 0xf7cf6b };
  const ECOL = { C: 0x2b323b, N: 0x3050f8, O: 0xff3030, FE: 0xe06633, CB: 0x2b323b };
  let state = "deoxy", ghost = false, open = false, spin = true, speed = 1, rotX = 0.3, rotY = 0, rafId = 0, pane = null, showHeme = true, glass = true, showHis = true;

  function makePane(el) {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setClearColor(0x1c2733, 1); el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.1, 800);
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const k = new THREE.DirectionalLight(0xffffff, 0.85); k.position.set(4, 6, 8); scene.add(k);
    const r = new THREE.DirectionalLight(0x88aaff, 0.3); r.position.set(-5, -2, -4); scene.add(r);
    const group = new THREE.Group(); scene.add(group);
    const p = { el, renderer, scene, camera, group, radius: 30, zoom: 1 };
    let drag = null; const cv = renderer.domElement; cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", (e) => { if (!drag) return; rotY += (e.clientX - drag[0]) * 0.01; rotX += (e.clientY - drag[1]) * 0.01; drag = [e.clientX, e.clientY]; });
    const end = () => (drag = null); cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    cv.addEventListener("wheel", (e) => { e.preventDefault(); p.zoom = Math.min(2.5, Math.max(0.4, p.zoom * (e.deltaY > 0 ? 1.08 : 0.92))); }, { passive: false });
    return p;
  }
  const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  function stick(a, b, r, color) {
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), new THREE.MeshPhongMaterial({ color, shininess: 70 }));
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
  }
  function ball(p, r, color) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshPhongMaterial({ color, shininess: 90 })); m.position.copy(p); return m;
  }
  function tube(seg, radius, color) {
    const curve = new THREE.CatmullRomCurve3(seg, false, "catmullrom", 0.5);
    const mat = new THREE.MeshPhongMaterial({ color, shininess: 50, transparent: glass, opacity: glass ? 0.5 : 1, depthWrite: !glass });
    return new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, seg.length * 6), radius, 10, false), mat);
  }
  function ribbons(g, st, ghostMode) {
    ["A", "B", "C", "D"].forEach((ch) => {
      const ca = HB_DATA[st].chains[ch], hx = HB_DATA.helix[ch] || [];
      const inH = (n) => hx.some(([a, b]) => n >= a && n <= b);
      const pts = ca.map((r) => V([r[1], r[2], r[3]])), nums = ca.map((r) => r[0]);
      let s = 0;
      while (s < pts.length - 1) {
        const h = inH(nums[s]) && inH(nums[s + 1]); let e = s + 1;
        while (e < pts.length - 1 && (inH(nums[e]) && inH(nums[e + 1])) === h) e++;
        g.add(ghostMode ? ghostTube(pts.slice(s, e + 1)) : tube(pts.slice(s, e + 1), h ? 0.85 : 0.3, CHCOL[ch])); s = e;
      }
    });
  }
  function ghostTube(seg) {
    const curve = new THREE.CatmullRomCurve3(seg, false, "catmullrom", 0.5);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, seg.length * 4), 0.22, 6, false), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
  }
  function fill() {
    const g = pane.group;
    while (g.children.length) { const c = g.children.pop(); if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); }
    ribbons(g, state, false);
    if (ghost) ribbons(g, state === "deoxy" ? "oxy" : "deoxy", true);
    if (showHeme) HB_DATA[state].hemes.forEach((hm) => {
      const P = hm.atoms.map((a) => V(a.slice(1)));
      hm.bonds.forEach(([i, j]) => g.add(stick(P[i], P[j], 0.2, 0xd8dde6)));
      hm.atoms.forEach((a, i) => { const el = a[0].toUpperCase(); g.add(ball(P[i], el === "FE" ? 0.9 : 0.36, ECOL[el] || 0x999999)); });
      if (showHis) {
        const H = hm.his.atoms.map((a) => V(a.slice(1)));
        hm.his.bonds.forEach(([i, j]) => g.add(stick(H[i], H[j], 0.13, 0x8be08b)));
        H.forEach((p, i) => g.add(ball(p, 0.24, hm.his.atoms[i][0].startsWith("N") ? 0x3050f8 : 0x2b323b)));
        const ne = hm.his.atoms.findIndex((a) => a[0] === "NE2");
        g.add(stick(H[ne], P[hm.fe], 0.07, 0xe06633));
      }
      if (hm.o2 && hm.o2.length === 2) { // 철에 붙은 산소 분자(O₂)
        const a = V(hm.o2[0]), b = V(hm.o2[1]);
        g.add(stick(P[hm.fe], a, 0.12, 0xff3030)); g.add(stick(a, b, 0.14, 0xff3030));
        g.add(ball(a, 0.42, 0xff3030)); g.add(ball(b, 0.42, 0xff3030));
      }
    });
    const box = new THREE.Box3().setFromObject(g), ctr = box.getCenter(new THREE.Vector3());
    g.children.forEach((c) => c.position.sub(ctr));
    pane.radius = box.getSize(new THREE.Vector3()).length() / 2; resize();
  }
  function resize() { const w = pane.el.clientWidth || 600, h = pane.el.clientHeight || 400; pane.renderer.setSize(w, h); pane.camera.aspect = w / h; pane.camera.updateProjectionMatrix(); }
  function frame() {
    if (!open) return;
    if (spin) rotY += 0.008 * speed;
    pane.group.rotation.set(rotX, rotY, 0);
    const d = (pane.radius * 1.1) / Math.sin((pane.camera.fov * Math.PI) / 360) * pane.zoom * 0.58;
    pane.camera.position.set(0, 0, d); pane.camera.lookAt(0, 0, 0);
    pane.renderer.render(pane.scene, pane.camera); rafId = requestAnimationFrame(frame);
  }
  function openHb() {
    root.hidden = false; open = true;
    if (!pane) pane = makePane($("hbView"));
    $("hbSeqA").textContent = HB_DATA.seq.A; $("hbSeqB").textContent = HB_DATA.seq.B;
    syncUI(); fill(); cancelAnimationFrame(rafId); frame();
  }
  function syncUI() {
    document.querySelectorAll("#hbState button").forEach((b) => b.classList.toggle("on", b.dataset.s === state));
    const M = HB_DATA[state].metrics, f = (k) => M.map((m) => (m[k] === undefined ? "—" : m[k])).join(" / ");
    $("hbMetrics").innerHTML = `<tr><th></th><td>사슬 A / B / C / D</td></tr>
      <tr><th>철이 포르피린 면에서 벗어난 거리 (Å, His 쪽이 +)</th><td>${f("fe_plane")}</td></tr>
      <tr><th>철–근위 His(NE2) 거리 (Å)</th><td>${f("fe_his")}</td></tr>` + (state === "oxy" ? `
      <tr><th>철–O 거리 (Å)</th><td>${f("fe_o1")}</td></tr><tr><th>O–O 거리 (Å)</th><td>${f("o_o")}</td></tr><tr><th>Fe–O–O 각도 (°)</th><td>${f("fe_o_o")}</td></tr>` : "");
    $("hbTitle").textContent = state === "oxy" ? "산소 결합 헤모글로빈 (사람, 2DN1)" : "탈옥시 헤모글로빈 (사람, 2DN2)";
  }
  document.querySelectorAll("#hbState button").forEach((b) => b.addEventListener("click", () => { state = b.dataset.s; syncUI(); if (open) fill(); }));
  $("hbGhost").addEventListener("change", (e) => { ghost = e.target.checked; if (open) fill(); });
  function closeHb() { open = false; root.hidden = true; cancelAnimationFrame(rafId); }
  $("hbClose").addEventListener("click", closeHb);
  root.addEventListener("click", (e) => { if (e.target === root) closeHb(); });
  $("hbSpin").addEventListener("change", (e) => (spin = e.target.checked));
  $("hbHeme").addEventListener("change", (e) => { showHeme = e.target.checked; if (open) fill(); });
  $("hbHis").addEventListener("change", (e) => { showHis = e.target.checked; if (open) fill(); });
  $("hbGlass").addEventListener("change", (e) => { glass = e.target.checked; if (open) fill(); });
  $("hbSpeed").addEventListener("input", (e) => (speed = +e.target.value));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) closeHb(); });
  window.addEventListener("resize", () => open && resize());

  const prev = showDetail;
  showDetail = function (o) {
    prev(o);
    if (!o || o.atom || o.name !== "헴 B") return;
    const wrap = document.createElement("div"); wrap.className = "cmpLinks";
    const b = document.createElement("button"); b.type = "button"; b.className = "cmpBtn"; b.textContent = "헤모글로빈 속 헴 보기 (산소 결합·탈옥시)";
    b.addEventListener("click", openHb); wrap.appendChild(b);
    const box = document.getElementById("detail"), ex = box.querySelector(".cmpLinks");
    if (ex) ex.appendChild(wrap); else box.insertBefore(wrap, box.firstChild);
  };
  window.HB = { open: openHb, close: closeHb };
})();
