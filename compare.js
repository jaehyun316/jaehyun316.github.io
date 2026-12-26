// ChemScoper — 이성질체 나란히 비교
// 분자 두 개를 좌우로 놓고 같이 돌려 보며, 표로 성질 차이를 비교한다.
(function () {
  const PAIRS = [
    { a: "에탄올", b: "다이메틸 에테르", type: "작용기 이성질체", why: "분자식은 C₂H₆O로 같지만 에탄올은 –OH(알코올), 다이메틸 에테르는 C–O–C(에터)이다. 에탄올은 분자 사이 수소 결합을 해서 끓는점이 약 100 °C 높고 물에 잘 섞이며, 나트륨과 반응해 수소를 낸다. 에터는 수소 결합을 못 해 기체이고 나트륨과 반응하지 않는다." },
    { a: "뷰테인", b: "아이소뷰테인", type: "골격 이성질체", why: "탄소 뼈대가 곧은 사슬이냐 가지 달린 사슬이냐만 다르다. 가지가 있으면 분자가 공에 가까워져 분자끼리 닿는 면적이 줄고 분산력이 약해져 끓는점이 낮아진다(−0.5 °C 대 −11.8 °C)." },
    { a: "펜테인", b: "네오펜테인", type: "골격 이성질체", why: "C₅H₁₂의 곧은 사슬과 공 모양 분자이다. 분산력 차이로 끓는점은 36 °C 대 9.5 °C로 크게 갈린다. 네오펜테인은 대칭이 좋아 결정으로 잘 쌓이므로 녹는점은 오히려 더 높다." },
    { a: "1-프로판올", b: "2-프로판올", type: "위치 이성질체", why: "–OH가 붙은 자리만 다르다. 1차 알코올은 산화하면 알데하이드를 거쳐 카복실산이 되지만, 2차 알코올은 케톤(아세톤)에서 멈춘다. 가지 모양인 2-프로판올이 끓는점이 낮다." },
    { a: "아세톤", b: "프로판알", type: "작용기 이성질체", why: "둘 다 C₃H₆O이다. 아세톤은 케톤(C=O가 사슬 가운데), 프로판알은 알데하이드(C=O가 끝, –CHO)이다. 알데하이드만 쉽게 산화되어 은거울 반응·펠링 반응을 한다." },
    { a: "아세트산", b: "폼산 메틸", type: "작용기 이성질체", why: "둘 다 C₂H₄O₂이다. 아세트산은 카복실산(–COOH)이라 수소 결합 이합체를 만들어 끓는점이 118 °C이고 산성이다. 폼산 메틸은 에스터라 –OH가 없어 32 °C에서 끓고 산성이 없다." },
    { a: "시스-2-뷰텐", b: "트랜스-2-뷰텐", type: "기하 이성질체", why: "C=C는 회전하지 못하므로 메틸기가 같은 쪽(시스)이냐 반대쪽(트랜스)이냐가 고정된다. 시스는 약한 쌍극자가 있어 끓는점이 약간 높고, 트랜스는 대칭이라 결정으로 잘 쌓여 녹는점이 훨씬 높다." },
    { a: "류신", b: "아이소류신", type: "골격 이성질체", why: "둘 다 C₆H₁₃NO₂인 필수 아미노산이다. 곁사슬의 가지 위치가 달라 단백질 속에서 접히는 모양과 효소가 알아보는 방식이 달라진다." },
    { a: "메스암페타민", b: "펜터민", type: "골격 이성질체", why: "둘 다 C₁₀H₁₅N이지만 질소와 곁사슬 배치가 달라 약리 작용과 법적 분류, 의료적 쓰임이 서로 다르다. 같은 분자식이라도 구조가 다르면 몸에서 전혀 다른 물질로 작용함을 보여 준다." },
    { a: "THC", b: "CBD", type: "골격 이성질체", why: "둘 다 C₂₁H₃₀O₂이다. THC는 고리가 닫힌 구조이고 CBD는 고리가 열려 있다. 이 차이로 수용체에 결합하는 방식이 달라 작용이 다르다." },
    { a: "포도당", b: "과당", type: "작용기 이성질체", why: "둘 다 C₆H₁₂O₆인 단당류이다. 포도당은 알데하이드 계열(알도스), 과당은 케톤 계열(케토스)이다. 모두 환원당이지만 대사 경로와 단맛의 세기가 다르다." },
    { a: "포도당", b: "갈락토스", type: "에피머 (4번 탄소만 다른 이성질체)", why: "둘 다 C₆H₁₂O₆인 알도스이고 4번 탄소의 –OH 방향만 반대이다. 이렇게 한 곳만 다른 입체 이성질체를 에피머라 한다. 방향이 한 곳 달라도 효소가 서로 다른 물질로 인식해서, 갈락토스는 몸에서 포도당으로 바꿔야 에너지원으로 쓴다." },
    { a: "올레산", b: "엘라이드산", type: "기하 이성질체 (시스–트랜스)", why: "탄소 18개 사슬 가운데의 C=C가 시스(올레산)냐 트랜스(엘라이드산)냐만 다르다. 시스는 사슬이 꺾여 분자가 촘촘히 쌓이지 못해 상온에서 기름(액체)이고, 트랜스는 곧게 뻗어 잘 쌓이므로 고체이다. 식품의 '트랜스 지방'이 바로 이 트랜스형 지방산이다. 두 모형을 같이 돌려 보며 사슬 모양을 비교해 보자." },
    { a: "맥아당", b: "셀로바이오스", type: "입체 이성질체 (α/β 결합 방향)", why: "둘 다 포도당 두 분자가 1→4로 이어진 C₁₂H₂₂O₁₁이고, 연결이 α냐 β냐만 다르다. 이 한 군데 차이로 맥아당은 사람의 아밀레이스가 분해해 에너지원이 되지만, 셀로바이오스(셀룰로스의 단위)는 소화되지 않는다. 모양이 꺾인 정도가 달라 녹는점과 밀도도 다르다." },
    { a: "설탕", b: "유당", type: "구조 이성질체", why: "둘 다 C₁₂H₂₂O₁₁인 이당류이다. 설탕은 포도당+과당으로 환원당이 아니고, 유당은 갈락토스+포도당이며 환원당이다. 구성 단당류와 결합 방식이 다르다." },
    { a: "알라닌", b: "D-알라닌", type: "광학 이성질체(거울상)", why: "거울에 비친 모습처럼 서로 겹쳐지지 않는 한 쌍이다. 녹는점·용해도 같은 물리적 성질은 같고 편광면을 돌리는 방향만 반대이다. 몸의 효소는 L형만 알아본다. 두 모형을 같이 돌려 보면 원자 배열이 거울상임을 확인할 수 있다." },
    { a: "비타민 B6", b: "노르에피네프린", type: "우연히 분자식이 같은 이성질체", why: "둘 다 C₈H₁₁NO₃이지만 한쪽은 비타민, 한쪽은 신경전달물질로, 구조도 기능도 전혀 다르다. 분자식이 같다는 것만으로는 같은 물질이라 할 수 없음을 보여 준다." },
    { a: "비타민 C", b: "에리토르브산", type: "입체 이성질체 (C5 에피머)", why: "둘 다 C₆H₈O₆이고 5번 탄소의 방향만 다른 에피머이다. 항산화 작용은 거의 같아 식품 산화 방지제로 쓰이지만, 몸이 비타민으로 알아보는 것은 L-아스코르브산 쪽이다. 한 군데 입체 차이로 생리 활성이 달라지는 예이다." },
    { a: "구연산", b: "아이소시트르산", type: "위치 이성질체", why: "둘 다 C₆H₈O₇이고 –OH가 붙은 탄소 자리만 다르다. 구연산은 –OH가 가운데 탄소에 있어 산화하기 어렵지만, 아이소시트르산은 –OH 탄소에 H가 있어 효소가 산화시킬 수 있다. 그래서 시트르산 회로는 구연산을 먼저 아이소시트르산으로 바꾼다." },
    { a: "니코틴", b: "아나바신", type: "골격 이성질체", why: "둘 다 C₁₀H₁₄N₂이다. 니코틴은 5원자 고리(피롤리딘)가, 아나바신은 6원자 고리(피페리딘)가 피리딘에 붙어 있는 알칼로이드로, 고리 크기만 달라도 다른 물질이 된다." },
    { a: "비타민 B3", b: "피콜린산", type: "위치 이성질체", why: "피리딘 고리에 –COOH가 붙은 자리만 다르다(질소 기준 2번=피콜린산, 3번=니코틴산, 4번=아이소니코틴산). 비타민 B3로 쓰이는 것은 3번 위치인 니코틴산이다." },
    { a: "비타민 B3", b: "아이소니코틴산", type: "위치 이성질체", why: "니코틴산(3-)과 –COOH 위치만 다른 4-피리딘카복실산이다. 같은 C₆H₅NO₂이지만 녹는점과 쓰임이 다르다. 아이소니아지드 같은 약의 뼈대가 된다." },
    { a: "아데닌", b: "2-아미노퓨린", type: "위치 이성질체", why: "둘 다 C₅H₅N₅인 퓨린 염기이고 –NH₂가 붙은 탄소만 다르다(아데닌 6번, 2-아미노퓨린 2번). 2-아미노퓨린도 타이민과 짝을 짓지만 사용하는 산소와 결합 세기가 달라 핵산 연구의 도구로 쓰인다." },
    { a: "구아닌", b: "8-옥소아데닌", type: "구조 이성질체", why: "둘 다 C₅H₅N₅O이다. 구아닌은 2번에 –NH₂, 6번에 =O가 있고, 8-옥소아데닌은 6번에 –NH₂, 8번에 =O가 있다. 같은 원자로 이루어져도 작용기 배치가 달라 염기쌍을 만드는 방식이 달라진다." },
    { a: "타이민", b: "6-메틸유라실", type: "위치 이성질체", why: "둘 다 C₅H₆N₂O₂이고 메틸기가 붙은 탄소만 다르다(타이민은 5번, 6-메틸유라실은 6번). DNA는 5-메틸 형태인 타이민만 쓴다." },
    { a: "사이토신", b: "아이소사이토신", type: "구조 이성질체", why: "둘 다 C₄H₅N₃O이고 –NH₂와 =O의 위치가 서로 바뀌어 있다. 이 차이로 구아닌과 수소 결합을 하는 방식이 달라진다." },
    { a: "벤젠", b: "듀어 벤젠", type: "원자가 이성질체", why: "C₆H₆으로 같지만 탄소의 연결 방식이 다른 벤젠의 이성질체이다. 벤젠은 모든 C–C 결합이 같고 공명으로 안정하지만, 이 이성질체는 고리 변형이 크거나 공명이 없어 훨씬 불안정하다." },
    { a: "벤젠", b: "프리즈메인", type: "원자가 이성질체", why: "벤젠과 같은 C₆H₆이지만 탄소 6개가 삼각기둥 모양으로 연결되어 있다. 고리 변형이 매우 커서 벤젠보다 훨씬 불안정하다. 벤젠이 왜 안정한 육각 고리인지 보여 주는 비교 대상이다." },
    { a: "벤젠", b: "벤즈발렌", type: "원자가 이성질체", why: "C₆H₆으로 같지만 탄소의 연결 방식이 다른 벤젠의 이성질체이다. 벤젠은 모든 C–C 결합이 같고 공명으로 안정하지만, 이 이성질체는 고리 변형이 크거나 공명이 없어 훨씬 불안정하다." },
    { a: "벤젠", b: "풀벤", type: "원자가 이성질체", why: "C₆H₆으로 같지만 탄소의 연결 방식이 다른 벤젠의 이성질체이다. 벤젠은 모든 C–C 결합이 같고 공명으로 안정하지만, 이 이성질체는 고리 변형이 크거나 공명이 없어 훨씬 불안정하다." },
    { a: "톨루엔", b: "1,3,5-사이클로헵타트라이엔", type: "골격 이성질체", why: "둘 다 C₇H₈이다. 톨루엔은 탄소 6개 방향족 고리에 메틸기가 붙은 구조이고, 사이클로헵타트라이엔은 탄소 7개 고리에 이중 결합 3개가 있어 방향족이 아니다." },
    { a: "톨루엔", b: "노르보르나다이엔", type: "골격 이성질체", why: "둘 다 C₇H₈이다. 톨루엔은 평면 방향족 고리이고, 노르보르나다이엔은 탄소 다리가 이어진 이중고리라 모양이 완전히 다르다. 끓는점도 톨루엔보다 낮다(89 °C 대 111 °C)." },
    { a: "페놀", b: "2,4-사이클로헥사다이엔온", type: "호변 이성질체", why: "페놀(엔올형)과 수소 위치만 다른 케토형이다. 방향족 고리가 깨지기 때문에 에너지가 높아 평형에서 거의 존재하지 않는다. 케토–엔올 호변이성질체 개념을 보여 준다." },
    { a: "GABA", b: "2-아미노뷰티르산", type: "위치 이성질체", why: "둘 다 C₄H₉NO₂이고 아미노기 위치만 다르다(2-아미노뷰티르산은 α, GABA는 γ). α 위치는 단백질 아미노산 형태이고, γ 위치인 GABA는 신경 억제 신호 물질이다." },
    { a: "GABA", b: "3-아미노뷰티르산", type: "위치 이성질체", why: "아미노기가 3번 탄소(β)에 있는 이성질체이다. GABA(4번, γ)와 한 칸 차이이지만 3번 탄소가 비대칭이 되어 광학 이성질체가 생긴다." },
    { a: "GABA", b: "2-아미노아이소뷰티르산", type: "골격 이성질체", why: "둘 다 C₄H₉NO₂이다. GABA는 곧은 사슬이고, 2-아미노아이소뷰티르산은 가지 달린 사슬에 아미노기와 카복시기가 같은 탄소에 붙어 있다." },
    { a: "GHB", b: "3-하이드록시뷰티르산", type: "위치 이성질체", why: "둘 다 C₄H₈O₃이고 –OH가 붙은 탄소만 다르다(3번 대 4번). 3-하이드록시뷰티르산은 몸의 에너지원인 케톤체이고, GHB는 신경계에 작용하는 물질로 법적으로 관리된다." },
    { a: "아스파르트산", b: "이미노다이아세트산", type: "구조 이성질체", why: "둘 다 C₄H₇NO₄이지만 아스파르트산은 α-아미노산(–NH₂가 탄소에 붙음)이고, 이미노다이아세트산은 질소가 두 개의 –CH₂COOH 사이에 끼어 있다. 하나는 단백질 재료, 다른 하나는 금속 킬레이트제이다." },
    { a: "글루탐산", b: "3-메틸아스파르트산", type: "골격 이성질체", why: "둘 다 C₅H₉NO₄이다. 글루탐산은 곁사슬이 곧게 한 칸 더 길고, 3-메틸아스파르트산은 짧은 곁사슬에 메틸 가지가 붙어 있다." },
    { a: "메싸이오닌", b: "S-에틸시스테인", type: "골격 이성질체", why: "둘 다 C₅H₁₁NO₂S이다. 메싸이오닌은 곁사슬이 –CH₂CH₂–S–CH₃이고, S-에틸시스테인은 –CH₂–S–CH₂CH₃이다. 황이 사슬 안에서 한 칸 위치가 달라진다." },
    { a: "아세트아미노펜", b: "메타-아세트아미노펜", type: "위치 이성질체", why: "벤젠 고리에서 –OH와 아마이드기의 위치만 다르다(파라 대 메타). 의약품으로 쓰이는 것은 파라 위치의 아세트아미노펜이다." },
    { a: "아세트아미노펜", b: "오쏘-아세트아미노펜", type: "위치 이성질체", why: "–OH와 아마이드기가 이웃한 오쏘 이성질체이다. 이웃한 두 기가 서로 수소 결합을 할 수 있어 파라 이성질체와 성질이 달라진다." },
    { a: "아스피린", b: "3-아세톡시벤조산", type: "위치 이성질체", why: "아스피린과 아세톡시기 위치만 다르다(오쏘 대 메타). 아스피린은 카복시기와 아세톡시기가 이웃해 있어 체내에서 살리실산으로 바뀌며 작용한다." },
    { a: "아스피린", b: "4-아세톡시벤조산", type: "위치 이성질체", why: "아세톡시기가 카복시기 반대편에 있는 파라 이성질체이다. 대칭성이 높아 이웃한 오쏘 형태인 아스피린과 성질이 달라진다." },
    { a: "타이로신", b: "메타-타이로신", type: "위치 이성질체", why: "페닐알라닌의 고리에 –OH가 붙은 자리만 다르다(파라=타이로신, 메타, 오쏘). 단백질을 만드는 것은 파라 위치뿐이고, 메타·오쏘 이성질체는 산화 스트레스로 드물게 생긴다." },
    { a: "타이로신", b: "오쏘-타이로신", type: "위치 이성질체", why: "–OH가 곁사슬과 이웃한 자리에 붙은 오쏘 이성질체이다. 단백질 합성에는 쓰이지 않는다." },
    { a: "프로포폴", b: "2,4-다이아이소프로필페놀", type: "위치 이성질체", why: "페놀에 아이소프로필기 2개가 붙은 자리만 다르다(2,6 대 2,4). 프로포폴은 –OH 양쪽을 큰 곁가지가 막고 있다는 구조 특징이 있다. 이 차이가 분자의 모양과 성질에 영향을 준다." },
    { a: "팔미트산", b: "아이소팔미트산", type: "골격 이성질체", why: "둘 다 C₁₆H₃₂O₂인 포화 지방산이다. 곧은 사슬이면 분자끼리 촘촘히 쌓여 녹는점이 높고, 끝에 가지가 있으면 덜 촘촘해져 녹는점이 낮아지는 경향이 있다." },
    { a: "팔미트산", b: "미리스트산 에틸", type: "작용기 이성질체", why: "둘 다 C₁₆H₃₂O₂이다. 팔미트산은 카복실산(–COOH)이라 분자끼리 수소 결합을 하지만, 에스터에는 –OH가 없어 수소 결합을 하지 못한다. 그래서 녹는점과 끓는점이 크게 다르다." },
    { a: "스테아르산", b: "헵타데칸산 메틸", type: "작용기 이성질체", why: "둘 다 C₁₈H₃₆O₂이다. 스테아르산은 카복실산, 이 분자는 에스터이다. 수소 결합 능력이 달라 상온에서의 상태와 용해성이 다르다." },
    { a: "카페인", b: "아이소카페인", type: "위치 이성질체", why: "둘 다 C₈H₁₀N₄O₂이고 메틸기가 붙은 질소만 다르다(카페인 7번, 아이소카페인 9번). 같은 분자식이어도 메틸기 한 곳의 위치로 서로 다른 분자가 된다." },
    { a: "사이안화 수소", b: "아이소사이안화 수소", type: "구조 이성질체", why: "같은 H, C, N 원자로 이루어졌지만 HCN은 H가 탄소에, HNC는 H가 질소에 붙어 있다. HCN이 훨씬 안정하다." },
    { a: "질산", b: "과산화 아질산", type: "구조 이성질체", why: "같은 HNO₃이지만 질산은 N에 O 3개가 직접 붙어 있고, 과산화 아질산은 O–O 결합이 있는 사슬 모양이다. 질산이 훨씬 안정하다." },
    { a: "도파민", b: "옥토파민", type: "위치 이성질체", why: "둘 다 C₈H₁₁NO₂이다. 도파민은 고리에 –OH가 2개(카테콜) 붙어 있고, 옥토파민은 고리에 1개, 곁사슬 탄소에 1개가 붙어 있다. 곁사슬 탄소가 비대칭이 되어 광학 이성질체가 생기고, 카테콜이 없어 도파민보다 산화에 덜 민감하다." },
    { a: "도파민", b: "노르페네프린", type: "위치 이성질체", why: "옥토파민(파라)과 –OH 위치만 다른 메타 이성질체이다. 도파민과도 같은 C₈H₁₁NO₂이지만 고리의 –OH 1개와 곁사슬의 –OH 1개를 가진 점이 다르다." },
    { a: "도파민", b: "바닐릴아민", type: "골격 이성질체", why: "같은 C₈H₁₁NO₂이지만 도파민은 고리–CH₂CH₂–NH₂ 구조에 –OH 2개가 있고, 바닐릴아민은 고리–CH₂–NH₂ 구조에 –OH 1개와 메톡시기(–OCH₃)가 있다. 산소가 하이드록시기와 에터로 나뉘어 있는 점이 다르다." },
    { a: "아세트알데하이드", b: "산화 에틸렌", type: "작용기 이성질체", why: "둘 다 C₂H₄O이다. 아세트알데하이드는 C=O가 있는 알데하이드이고, 산화 에틸렌은 탄소 2개와 산소가 삼각형 고리를 이룬 에터이다. 고리 변형이 커서 반응성이 크다." },
    { a: "사이클로헥세인", b: "1-헥센", type: "골격 이성질체", why: "둘 다 C₆H₁₂이다. 사이클로헥세인은 탄소 6개가 고리를 이룬 포화 탄화수소이고, 1-헥센은 곧은 사슬 끝에 이중 결합이 있는 사슬 모양이다. 고리형이 사슬형보다 수소가 2개 적은 것처럼 보이지만 이중 결합이 그 몫을 대신한다." },
    { a: "헥세인", b: "2-메틸펜테인", type: "골격 이성질체", why: "둘 다 C₆H₁₄이다. 헥세인은 곧은 사슬이고 2-메틸펜테인은 가지가 하나 있다. 가지가 있으면 분자 표면적이 줄어 분산력이 약해져 끓는점이 낮아진다(헥세인 약 69 °C, 2-메틸펜테인 60~62 °C)." },
    { a: "헥세인", b: "2,2-다이메틸뷰테인", type: "골격 이성질체", why: "둘 다 C₆H₁₄이다. 가지가 많아 모양이 동그랗게 뭉쳐 있어 분자 표면적이 작고, 헥세인(약 69 °C)보다 끓는점이 훨씬 낮다(약 50 °C)." },
    { a: "시스-2-뷰텐", b: "1-뷰텐", type: "위치 이성질체", why: "둘 다 C₄H₈이고 이중 결합의 위치만 다르다(1-뷰텐은 끝, 2-뷰텐은 가운데). 1-뷰텐은 사슬 끝에 이중 결합이 있어 시스·트랜스 구분이 없다." },
    { a: "시스-2-뷰텐", b: "아이소뷰텐", type: "골격 이성질체", why: "둘 다 C₄H₈이다. 시스-2-뷰텐은 곧은 사슬 속에 이중 결합이 있고, 아이소뷰텐은 가지 달린 사슬이다." },
    { a: "1-프로판올", b: "에틸 메틸 에터", type: "작용기 이성질체", why: "둘 다 C₃H₈O이다. 1-프로판올은 –OH가 있어 분자끼리 수소 결합을 하지만, 에터는 –OH가 없어 수소 결합을 못 한다. 그래서 1-프로판올이 훨씬 높은 온도에서 끓는다(97 °C 대 7.4 °C)." },
    { a: "아세트산 에틸", b: "뷰티르산", type: "작용기 이성질체", why: "둘 다 C₄H₈O₂이다. 뷰티르산은 카복실산(–COOH)이라 수소 결합을 하고, 아세트산 에틸은 에스터라 –OH가 없다. 그래서 뷰티르산 쪽 끓는점이 훨씬 높다(약 164 °C 대 77 °C)." },
    { a: "아세트산 에틸", b: "프로판산 메틸", type: "골격 이성질체", why: "둘 다 C₄H₈O₂인 에스터이다. 산 쪽 사슬과 알코올 쪽 사슬의 길이가 다르다(아세트산+에탄올 대 프로판산+메탄올)." },
    { a: "젖산", b: "3-하이드록시프로판산", type: "위치 이성질체", why: "둘 다 C₃H₆O₃이고 –OH의 위치만 다르다(젖산은 2번, 이 분자는 3번 탄소). 젖산은 가운데 탄소가 비대칭이라 광학 이성질체가 있지만, 3번 위치 형태는 비대칭 탄소가 없다." },
    { a: "알라닌", b: "β-알라닌", type: "위치 이성질체", why: "둘 다 C₃H₇NO₂이고 아미노기 위치만 다르다(알라닌은 α, β-알라닌은 β 탄소). β-알라닌은 비대칭 탄소가 없다. 단백질 재료로는 쓰이지 않는다." },
    { a: "발린", b: "노르발린", type: "골격 이성질체", why: "둘 다 C₅H₁₁NO₂이다. 발린은 곁사슬에 가지가 있고(아이소프로필), 노르발린은 곧은 사슬(프로필)이다." },
    { a: "트레오닌", b: "호모세린", type: "골격 이성질체", why: "둘 다 C₄H₉NO₃이다. 트레오닌은 곁사슬 가운데 탄소에 –OH와 메틸이 있고, 호모세린은 곧은 곁사슬 끝에 –OH가 있다." },
    { a: "세린", b: "아이소세린", type: "위치 이성질체", why: "둘 다 C₃H₇NO₃이고 –OH와 –NH₂ 위치가 서로 바뀌었다. 세린은 –NH₂가 α 탄소, 아이소세린은 –OH가 α 탄소에 있다." },
    { a: "아이소알린", b: "알리인", type: "위치 이성질체", why: "둘 다 C₆H₁₁NO₃S이다. 알리인은 황에 알릴기(–CH₂–CH=CH₂)가, 아이소알린은 프로펜일기(–CH=CH–CH₃)가 붙어 있다. 이중 결합 위치만 다른 마늘 속 전구체이다." },
    { a: "모르핀", b: "하이드로모르폰", type: "작용기 이성질체", why: "둘 다 C₁₇H₁₉NO₃이다. 모르핀은 고리에 –OH와 C=C가 있고, 하이드로모르폰은 이 –OH가 C=O로 바뀌고 C=C는 단일 결합이 된 형태이다(원자 배열이 다른 구조)." },
    { a: "코데인", b: "하이드로코돈", type: "작용기 이성질체", why: "둘 다 C₁₈H₂₁NO₃이다. 코데인은 –OH와 C=C가 있고, 하이드로코돈은 C=O가 있고 C=C가 없다. 같은 원자로 이루어졌지만 작용기 배치가 다르다." },
    { a: "알도스테론", b: "코르티손", type: "구조 이성질체", why: "둘 다 C₂₁H₂₈O₅인 스테로이드이다. 작용기(C=O·–OH·–CHO)의 위치와 종류가 달라 체내 작용이 다르다(코르티손은 당질 코르티코이드 계열, 알도스테론은 무기질 코르티코이드)." },
    { a: "알도스테론", b: "프레드니솔론", type: "구조 이성질체", why: "둘 다 C₂₁H₂₈O₅인 스테로이드이다. 고리 이중 결합과 작용기 배치가 달라 작용이 다르다." },
    { a: "아데노신", b: "데옥시구아노신", type: "구조 이성질체", why: "둘 다 C₁₀H₁₃N₅O₄이다. 아데노신은 염기가 아데닌이고 당이 리보스이며, 데옥시구아노신은 염기가 구아닌이고 당이 데옥시리보스이다. 구성 조각은 다르지만 원자 개수는 같다." },
    { a: "ATP", b: "dGTP", type: "구조 이성질체", why: "둘 다 C₁₀H₁₆N₅O₁₃P₃이다. ATP는 아데닌과 리보스에 인산 3개가 붙었고, dGTP는 구아닌과 데옥시리보스에 인산 3개가 붙었다. 하나는 에너지 전달 분자이고 하나는 DNA 합성 재료이다." },
    { a: "AMP", b: "2′-AMP", type: "위치 이성질체", why: "둘 다 C₁₀H₁₄N₅O₇P이고 인산이 붙은 자리만 다르다(AMP는 5′, 이 분자는 2′ 위치). 인산이 당의 어느 –OH에 붙느냐에 따라 다른 분자가 된다." },
    { a: "AMP", b: "3′-AMP", type: "위치 이성질체", why: "둘 다 C₁₀H₁₄N₅O₇P이고 인산이 붙은 자리만 다르다(AMP는 5′, 이 분자는 3′ 위치). RNA가 분해될 때 3′ 위치 인산이 생기는 것으로 알려져 있다." },
    { a: "트라이아이오도타이로닌", b: "리버스 T₃", type: "위치 이성질체", why: "둘 다 C₁₅H₁₂I₃NO₄이고 아이오딘의 위치만 다르다. T₃는 안쪽 고리에 2개·바깥 고리에 1개이고, 리버스 T₃는 안쪽 고리에 1개·바깥 고리에 2개이다. 리버스 T₃는 활성이 거의 없다고 알려져 있다." },
    { a: "스타이렌", b: "사이클로옥타테트라엔", type: "골격 이성질체", why: "둘 다 C₈H₈이다. 스타이렌은 벤젠 고리에 바이닐기가 붙은 구조이고, 사이클로옥타테트라엔은 탄소 8개 고리에 이중 결합 4개가 번갈아 있는 구조이다. 8원자 고리는 평면이 아니라 욕조 모양으로 접혀 있어 벤젠과 다르게 방향족 성질을 거의 띠지 않는다." },
    { a: "에틸렌 글리콜", b: "메톡시메탄올", type: "작용기 이성질체", why: "둘 다 C₂H₆O₂이다. 에틸렌 글리콜은 –OH가 2개 있는 다이올이고, 메톡시메탄올은 에터(–O–)와 –OH가 하나씩 있다. –OH 수가 달라 수소 결합 세기와 끓는점이 크게 다르다." },
    { a: "테레프탈산", b: "프탈산", type: "위치 이성질체", why: "셋 다 C₈H₆O₄이고 벤젠 고리에 –COOH 2개가 붙은 자리만 다르다(프탈산 1,2, 아이소프탈산 1,3, 테레프탈산 1,4). 대칭성이 높은 파라 형태인 테레프탈산이 녹는점이 높고 물에 거의 안 녹는다." },
    { a: "테레프탈산", b: "아이소프탈산", type: "위치 이성질체", why: "–COOH 2개가 메타(1,3) 위치에 붙은 이성질체이다. 같은 C₈H₆O₄이지만 파라 위치인 테레프탈산보다 대칭성이 낮다." },
    { a: "GHB", b: "2-하이드록시뷰티르산", type: "위치 이성질체", why: "둘 다 C₄H₈O₃이고 –OH가 붙은 탄소만 다르다(2번 대 4번). 2-하이드록시뷰티르산은 2번 탄소가 비대칭이라 광학 이성질체가 있다." },
    { a: "레티날", b: "11-시스 레티날", type: "기하 이성질체 (시스–트랜스)", why: "둘 다 C₂₀H₂₈O이고 11번 이중 결합 한 곳만 시스(Z)와 트랜스(E)로 다르다. 사슬이 굽는 이성질체인 11-시스 형태는 시각 단백질에 붙어 있다가 빛을 받으면 올-트랜스로 바뀌며 시각 신호를 만든다." },
    { a: "노르에피네프린", b: "6-하이드록시도파민", type: "위치 이성질체", why: "둘 다 C₈H₁₁NO₃이다. 노르에피네프린은 고리에 –OH 2개(카테콜)와 곁사슬 –OH 1개가 있고, 6-하이드록시도파민은 고리에 –OH 3개가 있고 곁사슬에는 없다. 연구에서 신경세포 실험에 쓰이는 분자로 알려져 있다." },
    { a: "메타돈", b: "아이소메타돈", type: "골격 이성질체", why: "둘 다 C₂₁H₂₇NO이고 메틸 가지와 아미노기가 붙은 자리가 다르다. 사슬의 가지 위치만 다른 구조 이성질체이다(분류 정보만 기재)." },
    { a: "암페타민", b: "N-메틸페네틸아민", type: "골격 이성질체", why: "둘 다 C₉H₁₃N이다. 암페타민은 사슬의 가운데 탄소에 메틸 가지가 있고 –NH₂가 끝에 있으며, N-메틸페네틸아민은 가지가 없고 질소에 메틸기가 붙어 있다." },
    { a: "에틸 메틸 에터", b: "2-프로판올", type: "작용기 이성질체", why: "둘 다 C₃H₈O이다. 2-프로판올은 –OH가 있어 수소 결합을 하지만 에터는 못 한다(끓는점 약 82 °C 대 7.4 °C)." },
    { a: "프탈산", b: "아이소프탈산", type: "위치 이성질체", why: "둘 다 C₈H₆O₄이고 –COOH 2개가 붙은 자리만 다르다(오쏘 1,2 대 메타 1,3)." },
    { a: "코르티손", b: "프레드니솔론", type: "구조 이성질체", why: "둘 다 C₂₁H₂₈O₅인 합성·천연 스테로이드이다. 프레드니솔론은 A 고리에 이중 결합이 하나 더 있고 C=O 위치가 다르다." },
    { a: "1-뷰텐", b: "아이소뷰텐", type: "골격 이성질체", why: "둘 다 C₄H₈이다. 1-뷰텐은 곧은 사슬이고 아이소뷰텐은 가지가 있다(끓는점은 비슷하게 −6.5 °C와 −6.9 °C)." },
    { a: "2-메틸펜테인", b: "2,2-다이메틸뷰테인", type: "골격 이성질체", why: "둘 다 C₆H₁₄이다. 가지가 많을수록 동그란 모양이 되어 끓는점이 낮아진다(60~62 °C 대 약 50 °C)." },
  ];
  const byName = (n) => MOLECULES.find((m) => m.name === n);
  const pairFor = (name) => PAIRS.filter((p) => p.a === name || p.b === name);
  window.CMP_PAIRS = PAIRS;

  const SPECS = [["25 °C 상태", "st"], ["녹는점", "mp"], ["끓는점", "bp"], ["밀도", "de"], ["용해성", "so"], ["극성", "po"]];
  const root = document.getElementById("cmp");
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  let speed = 1, cur = null, open = false, spin = true, space = false, rafId = 0;
  const panes = [];
  let rotX = 0.3, rotY = 0.6;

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
    const p = { el, renderer, scene, camera, group, radius: 3 };
    let drag = null;
    const cv = renderer.domElement;
    cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", (e) => {
      if (!drag) return;
      rotY += (e.clientX - drag[0]) * 0.01; rotX += (e.clientY - drag[1]) * 0.01;
      drag = [e.clientX, e.clientY];
    });
    const end = () => (drag = null);
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    cv.addEventListener("wheel", (e) => { e.preventDefault(); panes.forEach((q) => (q.zoom = Math.min(2.5, Math.max(0.5, (q.zoom || 1) * (e.deltaY > 0 ? 1.08 : 0.92))))); }, { passive: false });
    return p;
  }

  function fill(p, mol) {
    while (p.group.children.length) {
      const c = p.group.children.pop();
      if (c.geometry) c.geometry.dispose();
      if (c.material) c.material.dispose();
    }
    const pts = mol.atoms.map((a) => new THREE.Vector3(a[1], a[2], a[3]));
    const ctr = pts.reduce((c, q) => c.add(q), new THREE.Vector3()).divideScalar(pts.length);
    pts.forEach((q) => q.sub(ctr).multiplyScalar(space ? 1 : BOND_STRETCH));
    let R = 1;
    mol.atoms.forEach((a, i) => {
      const el = ELEMENTS[a[0]], r = space ? el.vdw : el.vdw * 0.35;
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 22), new THREE.MeshPhongMaterial({ color: el.color, shininess: 80 }));
      m.position.copy(pts[i]); p.group.add(m);
      R = Math.max(R, pts[i].length() + r);
    });
    if (!space) {
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const ei = ELEMENTS[mol.atoms[i][0]], ej = ELEMENTS[mol.atoms[j][0]];
        if ((mol.nobond || []).includes(`${i}-${j}`) || isIonicPair(mol.atoms[i][0], mol.atoms[j][0])) continue;
        if (pts[i].distanceTo(pts[j]) / (space ? 1 : BOND_STRETCH) > (ei.cov + ej.cov) * 1.25) continue;
        const order = mol.multi[`${i}-${j}`] || mol.multi[`${j}-${i}`] || 1;
        const dir = new THREE.Vector3().subVectors(pts[j], pts[i]).normalize();
        const ref = Math.abs(dir.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
        const perp = new THREE.Vector3().crossVectors(dir, ref).normalize();
        const gap = 0.17, rad = order === 1 ? 0.09 : 0.065;
        for (let k = 0; k < order; k++) p.group.add(bondBetween(pts[i], pts[j], rad, perp.clone().multiplyScalar((k - (order - 1) / 2) * gap)));
      }
    }
    p.radius = R;
  }

  function resize() {
    panes.forEach((p) => {
      const w = p.el.clientWidth || 300, h = p.el.clientHeight || 260;
      p.renderer.setSize(w, h); p.camera.aspect = w / h; p.camera.updateProjectionMatrix();
    });
  }

  function frame() {
    if (!open) return;
    if (spin) rotY += 0.008 * speed;
    panes.forEach((p) => {
      p.group.rotation.set(rotX, rotY, 0);
      const d = (p.radius / Math.tan((p.camera.fov * Math.PI) / 360)) * 1.25 * (p.zoom || 1);
      p.camera.position.set(0, 0, Math.max(d, 4)); p.camera.lookAt(0, 0, 0);
      p.renderer.render(p.scene, p.camera);
    });
    rafId = requestAnimationFrame(frame);
  }

  function esc(s) { return String(s == null ? "—" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  // "97~98 °C", "약 46~50 °C", "−0.5 °C" 같은 글에서 온도 숫자만 뽑는다 (없거나 분해면 null)
  function temp(txt) {
    if (!txt || /분해|승화/.test(txt)) return null;
    const head = String(txt).split("°C")[0].replace(/−/g, "-");
    const nums = (head.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    if (!nums.length) return null;
    return nums.length > 1 ? (nums[0] + nums[1]) / 2 : nums[0];
  }
  function chart(title, key, dA, dB) {
    const a = temp(dA[key]), b = temp(dB[key]);
    if (a == null || b == null) return `<div class="cmpChart"><h4>${title}</h4><p class="cmpNA">한쪽 이상이 끓기 전에 분해하거나 값이 없어 그래프로 비교하지 않습니다.</p></div>`;
    const lo = Math.min(a, b, 25, 0), hi = Math.max(a, b, 25, 0), span = hi - lo || 1;
    const pos = (v) => ((v - lo) / span) * 100;
    const bar = (name, v, cls) => {
      const l = pos(Math.min(v, 0)), w = Math.max(pos(Math.max(v, 0)) - pos(Math.min(v, 0)), 1.2);
      return `<div class="cmpRow"><span class="cmpLab">${esc(name)}</span><div class="cmpTrack"><i class="cmpBar ${cls}" style="left:${l}%;width:${w}%"></i><i class="cmpZero" style="left:${pos(0)}%"></i><i class="cmpRoom" style="left:${pos(25)}%"></i></div><b>${v} °C</b></div>`;
    };
    const diff = Math.abs(a - b);
    return `<div class="cmpChart"><h4>${title}</h4>${bar(cur.a, a, "a")}${bar(cur.b, b, "b")}<p class="cmpNote">차이 ${diff % 1 ? diff.toFixed(1) : diff} °C · 검은 선 0 °C, 주황 점선 상온(25 °C)</p></div>`;
  }

  function show(idx) {
    cur = PAIRS[idx];
    const A = byName(cur.a), B = byName(cur.b);
    if (!A || !B) return;
    if (!panes.length) { panes.push(makePane($("cmpA")), makePane($("cmpB"))); }
    fill(panes[0], A); fill(panes[1], B);
    $("cmpTitle").textContent = `${cur.a}  ↔  ${cur.b}`;
    $("cmpType").textContent = cur.type;
    $("cmpNameA").textContent = cur.a; $("cmpNameB").textContent = cur.b;
    $("cmpSel").value = String(idx);
    if (typeof visible !== "undefined" && visible.length && !visible.includes(idx)) { $("cmpSearch").value = ""; renderOptions(""); }
    updCount();
    const dA = DETAILS[cur.a] || {}, dB = DETAILS[cur.b] || {};
    const rows = [["화학식", A.formula, B.formula], ["분자량", A.mw.toFixed(2) + " g/mol", B.mw.toFixed(2) + " g/mol"]];
    SPECS.forEach(([l, k]) => rows.push([l, dA[k], dB[k]]));
    $("cmpTable").innerHTML = `<tr><th></th><th>${esc(cur.a)}</th><th>${esc(cur.b)}</th></tr>` +
      rows.map(([l, x, y]) => `<tr${x !== y ? ' class="diff"' : ""}><th>${l}</th><td>${esc(x)}</td><td>${esc(y)}</td></tr>`).join("");
    $("cmpCharts").innerHTML = chart("끓는점 비교", "bp", dA, dB) + chart("녹는점 비교", "mp", dA, dB);
    $("cmpWhy").textContent = cur.why;
    resize();
  }

  function openCmp(idx) {
    root.hidden = false; open = true;
    show(Math.max(0, idx || 0));
    cancelAnimationFrame(rafId); frame();
  }
  function closeCmp() { open = false; root.hidden = true; cancelAnimationFrame(rafId); }

  const GROUPS = [["골격 이성질체", /^골격/], ["위치 이성질체", /^위치/], ["작용기 이성질체", /^작용기/], ["기하 이성질체 (시스–트랜스)", /^기하/], ["입체 이성질체 (거울상·에피머·결합 방향)", /^(광학|에피머|입체)/], ["구조 이성질체 (당류·핵산 염기·기타)", /^구조/], ["원자가·호변 이성질체", /^(원자가|호변)/], ["분자식만 같은 경우", /^우연/]];
  $("cmpChips").innerHTML = `<button type="button" id="cmpPrev" aria-label="이전">◀</button><input type="search" id="cmpSearch" placeholder="이성질체 검색 (이름·종류·영문)" aria-label="이성질체 짝 검색"><select id="cmpSel" aria-label="비교할 짝 고르기"></select><button type="button" id="cmpNext" aria-label="다음">▶</button><button type="button" id="cmpAllBtn" aria-expanded="false">전체 보기 ▾</button><span id="cmpCount" class="cmpCount"></span>`;
  const allBox = document.createElement("div");
  allBox.id = "cmpAll"; allBox.hidden = true;
  $("cmpChips").insertAdjacentElement("afterend", allBox);
  let visible = PAIRS.map((_, i) => i);
  const norm = (t) => String(t || "").toLowerCase().replace(/[\s\-–·]/g, "");
  const hay = PAIRS.map((p) => norm([p.a, p.b, p.type, typeof ALIAS !== "undefined" ? ALIAS[p.a] : "", typeof ALIAS !== "undefined" ? ALIAS[p.b] : ""].join(" ")));
  function updCount() { const at = PAIRS.indexOf(cur); $("cmpCount").textContent = visible.length === PAIRS.length ? `${at + 1} / ${PAIRS.length}` : (visible.length ? `검색 결과 ${visible.length}개 (전체 ${PAIRS.length})` : `검색 결과 없음 (전체 ${PAIRS.length})`); }
  function renderOptions(q) {
    const k = norm(q);
    visible = PAIRS.map((_, i) => i).filter((i) => !k || hay[i].includes(k));
    $("cmpSel").innerHTML = visible.length ? GROUPS.map(([g, re]) => { const o = visible.filter((i) => re.test(PAIRS[i].type)); return o.length ? `<optgroup label="${g}">` + o.map((i) => `<option value="${i}">${PAIRS[i].a} ↔ ${PAIRS[i].b}</option>`).join("") + "</optgroup>" : ""; }).join("") : `<option value="">검색 결과 없음</option>`;
    $("cmpSearch").classList.toggle("none", !visible.length);
    updCount();
    if (visible.length && cur && visible.includes(PAIRS.indexOf(cur))) $("cmpSel").value = String(PAIRS.indexOf(cur));
  }
  renderOptions("");

  // ---- 전체 보기: 분자 이름의 ㄱ·ㄴ·ㄷ 순서로 모든 짝을 한눈에 ----
  const CHO = ["ㄱ", "ㄱ", "ㄴ", "ㄷ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅂ", "ㅅ", "ㅅ", "ㅇ", "ㅈ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
  const initial = (name) => { const m = String(name).match(/[가-힣]/); return m ? CHO[Math.floor((m[0].charCodeAt(0) - 0xac00) / 588)] : "영문·기호"; };
  const ORDER = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ", "영문·기호"];
  // 전체 보기 정렬 기준: 줄의 첫 이름을 가나다순으로 (한글이 없는 이름은 맨 뒤)
  const rank = (n) => { const k = ORDER.indexOf(initial(n)); return k < 0 ? 99 : k; };
  const before = (x, y) => rank(x) - rank(y) || x.localeCompare(y, "ko");
  function renderAll() {
    // 한 짝을 양쪽 순서로 두 번 올린다: "A ↔ B"는 A의 초성 아래, "B ↔ A"는 B의 초성 아래
    const rows = [];
    visible.forEach((i) => { const p = PAIRS[i]; rows.push({ i, f: p.a, s: p.b, t: p.type }, { i, f: p.b, s: p.a, t: p.type }); });
    rows.sort((u, v) => before(u.f, v.f) || before(u.s, v.s));
    const grp = {};
    rows.forEach((r) => { (grp[initial(r.f)] = grp[initial(r.f)] || []).push(r); });
    const ks = ORDER.filter((k) => grp[k]);
    allBox.innerHTML = ks.length ? `<div class="cmpJump">${ks.map((k) => `<button type="button" data-k="${k}">${k} <small>${grp[k].length}</small></button>`).join("")}</div><div class="cmpAllList">${ks.map((k) => `<h4 data-g="${k}">${k}</h4>` + grp[k].map((r) => `<button type="button" class="cmpPair" data-i="${r.i}"><b>${esc(r.f)}</b> ↔ ${esc(r.s)} <small>${esc(r.t.replace(/ 이성질체$/, ""))}</small></button>`).join("")).join("")}</div>` : `<p class="cmpNone">검색 결과가 없습니다.</p>`;
  }
  allBox.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.i != null) { show(+b.dataset.i); toggleAll(false); return; }
    const h = allBox.querySelector(`h4[data-g="${b.dataset.k}"]`);
    if (h) allBox.querySelector(".cmpAllList").scrollTop = h.offsetTop - allBox.querySelector(".cmpAllList").offsetTop;
  });
  function toggleAll(on) {
    allBox.hidden = !on;
    $("cmpAllBtn").setAttribute("aria-expanded", String(on));
    $("cmpAllBtn").textContent = on ? "전체 보기 ▴" : "전체 보기 ▾";
    if (on) renderAll();
  }
  $("cmpAllBtn").addEventListener("click", () => toggleAll(allBox.hidden));
  $("cmpSel").addEventListener("change", (e) => { if (e.target.value !== "") show(+e.target.value); });
  $("cmpSearch").addEventListener("input", (e) => { renderOptions(e.target.value); if (!allBox.hidden) renderAll(); if (visible.length && !visible.includes(PAIRS.indexOf(cur))) show(visible[0]); });
  const step = (d) => { if (!visible.length) return; const at = visible.indexOf(PAIRS.indexOf(cur)); show(visible[(at < 0 ? (d > 0 ? 0 : visible.length - 1) : (at + d + visible.length) % visible.length)]); };
  $("cmpPrev").addEventListener("click", () => step(-1));
  $("cmpNext").addEventListener("click", () => step(1));
  $("cmpClose").addEventListener("click", closeCmp);
  if ($("cmpOpen")) $("cmpOpen").addEventListener("click", () => openCmp(cur ? PAIRS.indexOf(cur) : 0));
  $("cmpSpin").addEventListener("change", (e) => (spin = e.target.checked));
  $("cmpSpeed").addEventListener("input", (e) => (speed = +e.target.value));
  $("cmpSpace").addEventListener("change", (e) => { space = e.target.checked; if (cur) { fill(panes[0], byName(cur.a)); fill(panes[1], byName(cur.b)); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) closeCmp(); });
  window.addEventListener("resize", () => open && resize());

  // 상세 패널에 "이성질체 비교" 버튼 붙이기
  const origShow = showDetail;
  showDetail = function (o) {
    origShow(o);
    const ps = o && o.name && !o.atom ? pairFor(o.name) : [];
    if (!ps.length) return;
    const box = document.getElementById("detail");
    const wrap = document.createElement("div");
    wrap.className = "cmpLinks";
    ps.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "cmpBtn";
      b.textContent = `이성질체 비교: ${p.a} ↔ ${p.b}`;
      b.addEventListener("click", () => openCmp(PAIRS.indexOf(p)));
      wrap.appendChild(b);
    });
    box.insertBefore(wrap, box.firstChild);
  };
  window.CMP = { open: openCmp, close: closeCmp, pairFor };
})();
