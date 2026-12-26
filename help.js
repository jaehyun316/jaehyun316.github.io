// ChemScoper — 사용법 (기능 목록)
(function () {
  const root = document.getElementById("help");
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const ITEMS = [
    { t: "모형 그리기", d: "왼쪽 위에 분자량·화학식량(g/mol)과 허용 오차를 넣고 [모형 그리기]를 누르면 일치하는 물질의 3D 모형이 나온다.", tip: "예: 18.015 → 물" },
    { t: "탭 3개", d: "무기물 / 유기물 / 원자. 무기물에는 분자, 공유 결합 물질, 이온 결합, 금속 결정이 있고, 유기물에는 일반 유기물 / 생체분자 / 이성질체(비교용 짝 분자) / 약물·신경전달물질 하위 탭이 있다. 목록의 그룹 이름(▾)을 누르면 그 그룹이 접히고, '모두 접기·모두 펼치기' 버튼도 있다. 검색 중에는 접어 둔 그룹도 펼쳐서 보여 준다.", tip: "목록에서 물질을 누르면 모형과 상세 정보가 바뀜" },
    { t: "검색·정렬", d: "이름, 화학식, 분자량, 영문 이름으로 찾는다. 분자량·화학식량순과 가나다순을 고를 수 있다.", tip: "예: glucose, C6H12O6, 포도당" },
    { t: "3D 모형 조작", d: "드래그: 회전 · 휠/핀치: 확대·축소 · 자동 회전 켜고 끄기 · 시점 초기화. 공간 채움 모형을 켜면 원자의 실제 크기 느낌으로 보인다.", tip: "금속 결정은 아래 선택창에서 단면(공간 채움)/점(골격)을 고름" },
    { t: "상세 정보", d: "물질을 누르면 구조 · 성질 · 쓰임 · 오비탈(전자 배치) 탭이 열린다. 녹는점, 끓는점, 밀도, 용해성, 극성과 구조·광학 이성질체 정보가 있다.", tip: "분자 구조가 성질을 어떻게 바꾸는지 설명도 있음" },
    { t: "약물 · 신경전달물질", d: "유기물 탭의 하위 탭. 작용 계열, 법적 분류, 작용 원리, 위험·부작용, 위급 신호를 보여 준다. 합성법·구하는 법·용량은 넣지 않았다.", tip: "법적 분류는 한국 마약류관리법 기준" },
    { t: "이성질체 비교", d: "분자식은 같고 구조가 다른 두 분자를 나란히 돌려 보고, 끓는점·녹는점 막대그래프와 성질 비교표로 차이를 확인한다. 94쌍이 있다. 위쪽 검색창에 이름·종류·영어 이름을 쓰면 짝을 걸러 볼 수 있고, '전체 보기'를 누르면 분자 이름을 ㄱ·ㄴ·ㄷ 순서로 모든 짝을 한눈에 볼 수 있다(한 짝이 양쪽 이름 아래에 모두 나온다). 회전 속도를 슬라이더로 조절할 수 있다.", tip: "상세 화면의 '이성질체 비교' 버튼으로도 열림", open: "cmp" },
    { t: "염기쌍 · DNA 이중 나선", d: "A–T, G–C, A–U 쌍을 3D로 보고, 수소 결합을 노란 점선으로 확인한다. 'DNA 이중 나선' 버튼을 누르면 염기 서열(A, T, G, C)을 직접 넣어 나선 한 조각을 볼 수 있다.", tip: "핵산 염기 상세 화면의 버튼으로도 열림. 자동 회전 속도도 조절 가능", open: "bp" },
    { t: "인슐린 (단백질 구조)", d: "유기물 탭 → 호르몬 그룹에서 인슐린을 고르면 원자 788개의 공-막대 모형이 나온다. 상세 화면의 버튼으로 리본 모형(두 사슬과 이황화 결합)과 아연 이온이 든 6량체를 볼 수 있다.", tip: "X선 구조(1MSO)를 쓴 모형이라 일반 분자보다 무겁게 돌아갈 수 있음", open: "ins" },
    { t: "글루카곤·성장호르몬 (단백질 구조)", d: "유기물 탭 → 호르몬 그룹에서 글루카곤(원자 471개)이나 성장호르몬(원자 2,942개)을 고르고, 상세 화면의 버튼으로 리본 모형을 연다. 글루카곤은 긴 나선 하나, 성장호르몬은 나선 네 개 다발이며, 색은 N 말단(파랑)에서 C 말단(빨강)으로 변한다.", tip: "성장호르몬은 원자가 많아 일반 모형이 무겁게 돌아갈 수 있음 · 빠진 구간은 회색 가는 선", open: "prot" },
    { t: "헤모글로빈 속 헴", d: "유기물 탭의 '보조 효소·색소 분자' 그룹에서 헴 B를 고르고 상세 화면의 버튼을 누른다. 단백질 사슬 4개는 반투명 리본으로, 헴 4개와 철에 붙은 히스티딘은 원자 모형으로 보인다. 위쪽의 '탈옥시 / 산소 결합' 버튼으로 두 상태를 바꿔 볼 수 있고, 산소 결합형에서는 철에 붙은 O₂가 빨갛게 나타난다. 철이 포르피린 면에서 벗어난 거리 같은 수치는 파일 좌표에서 계산한 값이다. '다른 상태 겹쳐 보기'를 켜면 흰 선으로 반대 상태가 겹쳐 보인다.", tip: "리본을 반투명하게 하면 헴이 단백질 주머니 안에 들어 있는 모습이 보임", open: "hb" },
    { t: "이온 결합 설명", d: "이온 결합 물질에 결합선(막대)이 없는 이유를 그림으로 설명한다. 3D 화면의 '정전기 인력(점선)'을 켜면 인력이 작용하는 이웃을 점선으로 볼 수 있다.", tip: "이온 결합 물질의 상세 화면에도 같은 버튼이 있음", open: "ion" },
    { t: "원자 목록", d: "원자 탭에서 원자를 고르면 원자량과 원자 반지름(공유 반지름·반데르발스 반지름)을 볼 수 있다.", tip: "" },
    { t: "도움말 · 용어 풀이", d: "화면 맨 아래에 반데르발스 반지름, 공유 반지름, 화학식량, 구조 이성질체, 광학 이성질체 같은 용어 풀이가 있다.", tip: "", open: "glossary" },
  ];
  const NOTE = ["두 분자 사이의 이온 결합에는 결합선을 그리지 않는다(이온 결합은 전기적 인력이라서).", "막대 모형은 결합이 보이도록 원자 사이 거리를 1.3배로 벌려 그린 것이고, 공간 채움 모형은 실제 비율이다.", "물성 수치는 자료마다 조금 다를 수 있다. 일부 값은 범위나 '약'으로 적었다."];
  $("helpList").innerHTML = ITEMS.map((x, i) => `<li><h3>${x.t}${x.open ? ` <button type="button" data-o="${x.open}">열기</button>` : ""}</h3><p>${x.d}</p>${x.tip ? `<small>${x.tip}</small>` : ""}</li>`).join("");
  $("helpNote").innerHTML = NOTE.map((n) => `<li>${n}</li>`).join("");
  const close = () => (root.hidden = true);
  $("helpOpen").addEventListener("click", () => (root.hidden = false));
  $("helpClose").addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !root.hidden) close(); });
  root.addEventListener("click", (e) => {
    if (e.target === root) return close();
    const b = e.target.closest("button[data-o]"); if (!b) return;
    close();
    if (b.dataset.o === "ion") window.ION.open();
    else if (b.dataset.o === "cmp") window.CMP.open(0);
    else if (b.dataset.o === "bp") window.BP.open(0);
    else if (b.dataset.o === "ins") window.INS.open("mono");
    else if (b.dataset.o === "prot") window.PROT.open("glucagon");
    else if (b.dataset.o === "hb") window.HB.open();
    else { const d = document.querySelector("details"); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth" }); } }
  });
  // 이온 결합 설명 화면
  const ion = document.getElementById("ion");
  if (ion) {
    const closeIon = () => (ion.hidden = true);
    $("ionClose").addEventListener("click", closeIon);
    ion.addEventListener("click", (e) => { if (e.target === ion) closeIon(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !ion.hidden) closeIon(); });
    window.ION = { open: () => (ion.hidden = false), close: closeIon };
    const prev = showDetail;
    showDetail = function (o) {
      prev(o);
      const isIon = o && !o.atom && (o.kind === "ion" || (!o.kind && o.atoms && typeof isIonicMol === "function" && isIonicMol(o)));
      if (!isIon) return;
      const box = document.getElementById("detail");
      let wrap = box.querySelector(".cmpLinks");
      if (!wrap) { wrap = document.createElement("div"); wrap.className = "cmpLinks"; box.insertBefore(wrap, box.firstChild); }
      const b = document.createElement("button"); b.type = "button"; b.className = "cmpBtn"; b.textContent = "결합선이 없는 이유 보기";
      b.addEventListener("click", () => window.ION.open()); wrap.appendChild(b);
    };
  }
  window.HELP = { open: () => (root.hidden = false), close };
})();
