/* ══════════════════════════════════════════════════════════════
   반도체설비보전 실기 마스터 — 그림 모음 (그림19 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기) · lesson.js(수업 슬라이드)가 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', cards:['a:카드 제목'…], draw:function(){ … } }
       cards — index.html 의 LESSON 단원 id + ':' + 카드 h. (두 단원에 「무엇을 시키는가」가 같이 있어 id 를 붙인다)
     순서 = 같은 카드 안에서 그림이 나오는 순서.

   수치(0.5 MPa · 5분 · 0.4 MPa ± 0.05 · R15 · 90° · 10 mm · 20° · 1¼바퀴 · 1초)는 Q-Net 공개문제와
   배우기 카드에 적힌 값이다. 도면 그림의 치수(150 · 100)와 변위단계선도 모양은 **예시**다(캡션에 적었다).
   공압 회로 그림(CIRCUIT52)은 필기 도구(semicon-maintenance-master/figs.js)의 것과 같은 코드다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout, path = F.path, poly = F.poly;

  /* ── 작은 도우미 ── */
  function ell(cx, cy, rx, ry, o) {
    o = o || {};
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (o.fill || 'none') +
      '" stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || 1.6) + '"' +
      (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>';
  }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3) + '" fill="' + (c || C.ink) + '"/>'; }
  function rect(x, y, w, h, fill, o) {
    o = o || {};
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r || 0) + '" fill="' + fill + '"' +
      (o.c ? ' stroke="' + o.c + '" stroke-width="' + (o.w || 1.4) + '"' : '') + (o.op != null ? ' opacity="' + o.op + '"' : '') + '/>';
  }
  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
  var TUBE = '#cbd5e1', STEEL = '#e5e7eb';
  /* 압력계: 가운데(cx,cy), 바늘 값 v(0~1) */
  function gauge(cx, cy, r, v, col) {
    var o = F.circle(cx, cy, r, { fill: '#fff', c: C.ink, w: 2.2 });
    for (var k = 0; k <= 10; k++) {
      var a = Math.PI * (0.75 + 1.5 * k / 10);
      o += line(cx + (r - 8) * Math.cos(a), cy + (r - 8) * Math.sin(a), cx + (r - 2) * Math.cos(a), cy + (r - 2) * Math.sin(a), { w: k % 5 ? 1 : 2 });
    }
    var an = Math.PI * (0.75 + 1.5 * v);
    return o + line(cx, cy, cx + (r - 12) * Math.cos(an), cy + (r - 12) * Math.sin(an), { c: col || C.red, w: 3 }) + dot(cx, cy, 4);
  }
  /* 육각 너트(정면) */
  function hexNut(cx, cy, r, fill) {
    var p = [];
    for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return poly(p, { close: 1, fill: fill || STEEL, w: 1.8 }) + F.circle(cx, cy, r * 0.42, { fill: '#fff', c: C.ink, w: 1.4 });
  }

  function CIRCUIT52() {
    var s = '';
    /* 실린더 */
    s += rect(140, 30, 190, 44, '#fff', { c: C.ink, w: 2 }) + rect(206, 32, 8, 40, C.ink) + rect(214, 46, 176, 12, '#fff', { c: C.ink, w: 1.6 });
    s += t(392, 34, '복동 실린더', { a: 'e', b: 1, size: 15 });
    /* 유량조절밸브 (체크밸브 붙이) — 체크밸브는 실린더 쪽으로만 자유롭게 흐른다 */
    function fcv(x) {
      var o = rect(x - 30, 94, 60, 64, 'none', { c: C.sub, w: 1 }).replace('/>', ' stroke-dasharray="5 4"/>');
      o += line(x, 74, x, 96, { w: 1.8 }) + line(x - 12, 96, x + 12, 96, { w: 1.8 }) + line(x - 12, 156, x + 12, 156, { w: 1.8 }) + line(x, 156, x, 178, { w: 1.8 });
      o += line(x - 12, 96, x - 12, 156, { w: 1.8 });
      o += path('M' + (x - 19) + ',112 Q' + (x - 11) + ',126 ' + (x - 19) + ',140', { w: 1.6 }) + path('M' + (x - 5) + ',112 Q' + (x - 13) + ',126 ' + (x - 5) + ',140', { w: 1.6 });
      o += arrow(x - 24, 144, x, 108, { w: 1.2, head: 7 });
      o += line(x + 12, 96, x + 12, 117, { w: 1.8 }) + line(x + 12, 133, x + 12, 156, { w: 1.8 });
      o += poly([[x + 4, 121], [x + 12, 133], [x + 20, 121]], { w: 1.6 }) + F.circle(x + 12, 123, 5, { fill: '#fff', c: C.ink, w: 1.6 });
      return o;
    }
    s += fcv(160) + fcv(310);
    /* 배관: 유량조절밸브 → 밸브 A·B */
    s += poly([[160, 178], [245, 178], [245, 190]], { w: 1.8 }) + poly([[310, 178], [275, 178], [275, 190]], { w: 1.8 });
    s += t(236, 170, 'A', { a: 'm', size: 13, b: 1, c: C.sub }) + t(284, 170, 'B', { a: 'm', size: 13, b: 1, c: C.sub });
    /* 5/2 밸브 — 오른쪽 칸이 지금 위치 */
    s += rect(170, 190, 60, 50, '#fff', { c: C.ink, w: 1.8 }) + rect(230, 190, 60, 50, '#fff', { c: C.ink, w: 1.8 });
    s += arrow(200, 236, 214, 194, { w: 1.3, head: 7 }) + arrow(185, 194, 179, 236, { w: 1.3, head: 7 }) + line(222, 240, 222, 232, { w: 1.3 }) + line(217, 232, 227, 232, { w: 1.3 });
    s += arrow(260, 236, 246, 194, { w: 1.3, head: 7 }) + arrow(275, 194, 281, 236, { w: 1.3, head: 7 }) + line(238, 240, 238, 232, { w: 1.3 }) + line(233, 232, 243, 232, { w: 1.3 });
    /* 솔레노이드 양쪽 */
    s += rect(152, 202, 18, 26, '#fff', { c: C.ink, w: 1.6 }) + line(152, 228, 170, 202, { w: 1.4 });
    s += rect(290, 202, 18, 26, '#fff', { c: C.ink, w: 1.6 }) + line(290, 228, 308, 202, { w: 1.4 });
    /* 공급 · 배기 */
    s += line(260, 240, 260, 262, { w: 1.8 }) + F.circle(260, 272, 10, { fill: '#fff', c: C.ink, w: 1.6 }) + poly([[254, 276], [260, 266], [266, 276]], { close: 1, w: 1.4 });
    s += line(238, 240, 238, 252, { w: 1.6 }) + poly([[232, 252], [244, 252], [238, 262]], { close: 1, w: 1.4 });
    s += line(282, 240, 282, 252, { w: 1.6 }) + poly([[276, 252], [288, 252], [282, 262]], { close: 1, w: 1.4 });
    s += t(276, 282, '공급', { size: 13, b: 1, ans: 1 }) + t(208, 262, '배기', { a: 'e', size: 13, c: C.sub });
    /* 이름표 */
    s += t(122, 118, '체크밸브 붙이\n유량조절밸브', { a: 'e', size: 13, b: 1, c: C.blue });
    s += t(144, 262, '솔레노이드', { a: 'e', size: 13 }) + line(146, 256, 158, 230, { c: C.sub, w: 1 });
    s += t(316, 214, '5포트 2위치\n방향제어밸브', { size: 13, b: 1 });
    /* 미터 아웃 — 실린더에서 나가는 공기는 조임쪽으로만 */
    s += arrow(352, 100, 352, 152, { c: C.orange, w: 2, head: 9 });
    s += t(362, 116, '나가는 공기를', { size: 13, b: 1, c: C.orange }) + t(362, 134, '조인다', { size: 13, b: 1, c: C.orange }) + t(362, 152, '(미터 아웃)', { size: 13, c: C.orange });
    return F.svg(480, 296, s);
  }

  return {

  /* ═══════════ 조립작업 ═══════════ */
  leaktest: { cards: ['a:무엇을 시키는가', 'a:누설검사와 실격'],
    cap: '누설검사 — 질소를 0.5 MPa 넣고 초기 값을 확인받은 뒤 5분 뒤 다시 확인받는다. 바늘이 내려가면 누설 = 실격',
    draw: function () {
      var s = '';
      s += gauge(80, 92, 50, 0.5, C.blue) + t(80, 160, '처음', { a: 'm', b: 1 }) + t(80, 180, '0.5 MPa 확인', { a: 'm', size: 13, c: C.sub, ans: 1 });
      s += arrow(140, 92, 196, 92, { w: 2, head: 10 }) + t(168, 74, '5분', { a: 'm', b: 1, c: C.blue });
      s += gauge(256, 92, 50, 0.5, C.green) + t(256, 160, '그대로 ○', { a: 'm', b: 1, c: C.green }) + t(256, 180, '새지 않음', { a: 'm', size: 13, c: C.sub });
      s += gauge(410, 92, 50, 0.3, C.red) + t(410, 160, '떨어짐 ✕', { a: 'm', b: 1, c: C.red }) + t(410, 180, '누설 = 실격', { a: 'm', size: 13, b: 1, c: C.red });
      s += line(333, 40, 333, 184, { c: C.grayM, w: 1.4, dash: '6 5' });
      s += box(20, 198, 440, 34, { fill: C.grayL, c: C.line, label: '답안지: 초기 값 · 5분 후 값 · 압력 단위', size: 14 });
      return F.svg(480, 244, s);
    } },

  parts: { cards: ['a:지급재료 — 이것만 쓴다'],
    cap: '지급재료 한 벌 — 튜브 800 mm 1개 · 너트 4 · 앞 페럴 4 · 뒤 페럴 4 · 유니온 엘보 1. 체결부가 4곳이라는 뜻이다',
    draw: function () {
      var s = '';
      s += rect(30, 40, 420, 14, TUBE, { c: C.ink, w: 1.4, r: 7 }) + t(240, 26, 'BA Grade 1/4″ 스테인리스 튜브 800 mm × 1', { a: 'm', b: 1, size: 15 });
      /* 너트 */
      s += hexNut(70, 112, 24) + t(70, 156, '너트 × 4', { a: 'm', b: 1, size: 14 });
      /* 뒤 페럴 */
      s += poly([[146, 96], [166, 100], [166, 124], [146, 128]], { close: 1, fill: C.blueL, c: C.blue, w: 1.6 });
      s += t(156, 156, '뒤 페럴 × 4', { a: 'm', b: 1, size: 14, c: C.blue });
      /* 앞 페럴 (원뿔) */
      s += poly([[222, 92], [236, 92], [262, 104], [262, 120], [236, 132], [222, 132]], { close: 1, fill: C.blueL, c: C.blue, w: 1.6 });
      s += t(242, 156, '앞 페럴 × 4', { a: 'm', b: 1, size: 14, c: C.blue });
      /* 유니온 엘보 */
      s += rect(330, 96, 50, 30, STEEL, { c: C.ink, w: 1.6, r: 4 }) + rect(350, 126, 30, 40, STEEL, { c: C.ink, w: 1.6, r: 4 });
      s += rect(300, 100, 30, 22, '#fff', { c: C.ink, w: 1.4 }) + rect(354, 166, 22, 20, '#fff', { c: C.ink, w: 1.4 });
      s += t(410, 110, '유니온 엘보 × 1', { a: 'm', b: 1, size: 14, c: C.orange }).replace('x="410"', 'x="418"');
      s += t(418, 130, '= 도면의 (A)', { a: 'm', size: 13, c: C.orange });
      s += box(20, 198, 440, 32, { fill: C.redL, c: C.red, label: '재료 교환 없음 · 다른 재료를 쓰면 실격', size: 14, lc: C.red });
      return F.svg(480, 242, s);
    } },

  ferrule: { cards: ['a:튜브 피팅 — 1¼바퀴가 전부'],
    cap: '튜브 피팅 단면 — 너트를 조이면 앞 페럴이 몸체 경사면에 밀려 들어가 튜브를 파고들어 밀봉하고, 뒤 페럴이 튜브를 붙잡는다',
    draw: function () {
      var s = '', A = 124;
      function half(sign) {
        function Y(y) { return sign > 0 ? y : 2 * A - y; }
        function P(pts) { return pts.map(function (p) { return [p[0], Y(p[1])]; }); }
        var o = '';
        /* 튜브 벽 */
        o += poly(P([[40, 110], [330, 110], [330, 116], [40, 116]]), { close: 1, fill: TUBE, w: 1.2 });
        /* 몸체 */
        o += poly(P([[282, 78], [300, 78], [300, 62], [360, 62], [360, 78], [440, 78], [440, 116], [330, 116], [330, 110], [302, 110], [282, 92]]), { close: 1, fill: STEEL, w: 1.6 });
        /* 앞 페럴 */
        o += poly(P([[258, 110], [298, 110], [284, 96], [258, 98]]), { close: 1, fill: C.blue, c: C.blue, w: 1 });
        /* 뒤 페럴 */
        o += poly(P([[238, 110], [256, 110], [256, 99], [244, 101], [238, 104]]), { close: 1, fill: C.orange, c: C.orange, w: 1 });
        /* 너트 */
        o += poly(P([[214, 66], [300, 66], [300, 78], [238, 78], [238, 102], [214, 102]]), { close: 1, fill: '#9ca3af', w: 1.6 });
        return o;
      }
      s += half(1) + half(-1);
      s += line(30, A, 450, A, { c: C.sub, w: 1, dash: 'center' });
      s += t(30, 22, '끼우는 순서: 너트 → 뒤 페럴 → 앞 페럴', { size: 15, b: 1 });
      s += callout(270, 104, 250, 46, '앞 페럴 — 밀봉', { c: C.blue, tc: C.blue, b: 1, size: 14, a: 'e' });
      s += callout(247, 146, 180, 208, '뒤 페럴 — 붙잡음', { c: C.orange, tc: C.orange, b: 1, size: 14, a: 'm' });
      s += callout(226, 176, 90, 180, '너트', { b: 1, size: 14, a: 'e' });
      s += callout(400, 170, 400, 208, '몸체', { b: 1, size: 14, a: 'm' });
      s += callout(330, 113, 400, 46, '튜브 끝을 바닥까지', { c: C.red, tc: C.red, b: 1, size: 13, a: 'm' });
      s += t(80, 136, '튜브', { a: 'm', size: 14, b: 1 });
      return F.svg(480, 226, s);
    } },

  turn114: { cards: ['a:튜브 피팅 — 1¼바퀴가 전부'],
    cap: '조임량 — 손으로 끝까지 조인 뒤 너트에 매직으로 선을 긋고, 거기서 1¼바퀴(한 바퀴 + 90°) 더 돌린다',
    draw: function () {
      var s = '';
      /* ① 손조임 + 선 */
      s += hexNut(110, 100, 56) + line(110, 124, 110, 152, { c: C.red, w: 4 });
      s += t(110, 190, '① 손조임 → 선 긋기', { a: 'm', b: 1, size: 15 });
      s += arrow(186, 100, 238, 100, { w: 2, head: 10 });
      /* ② 1¼바퀴 */
      s += hexNut(330, 100, 56) + line(306, 100, 278, 100, { c: C.red, w: 4 });
      var p = [];
      for (var i = 0; i <= 60; i++) { var a = Math.PI / 2 + i / 60 * Math.PI * 2.5, r = 68 + i * 0.22; p.push([330 + r * Math.cos(a), 100 + r * Math.sin(a)]); }
      s += F.route(p, { c: C.blue, w: 2.2, head: 11 });
      s += t(330, 190, '② 1¼바퀴 더 → 선이 9시', { a: 'm', b: 1, size: 15, c: C.blue });
      s += t(240, 226, '덜 조이면 샌다 · 너무 조이면 튜브가 눌려 변형', { a: 'm', size: 13, b: 1, c: C.red });
      return F.svg(480, 240, s);
    } },

  bend: { cards: ['a:절단과 벤딩'],
    cap: '벤딩 — 지시 없는 라운드는 R15, 각도는 90°. 굽혔다 놓으면 조금 되돌아오므로(스프링백) 조금 더 굽혔다 놓는다',
    draw: function () {
      var s = '';
      /* 굽힌 튜브 */
      s += path('M40,190 L150,190 Q200,190 200,140 L200,44', { c: C.blue, w: 9 });
      s += path('M150,140 m0,0', {}) + line(150, 140, 150, 190, { c: C.red, w: 1.2, dash: '4 3' }) + line(150, 140, 200, 140, { c: C.red, w: 1.2, dash: '4 3' });
      s += t(164, 162, 'R15', { b: 1, c: C.red, size: 15 });
      s += path('M200,120 A20,20 0 0 1 180,140', { c: C.ink, w: 1.2 }) + t(232, 120, '90°', { b: 1, size: 15 }).replace('x="232"', 'x="208"');
      /* 스프링백 */
      s += line(200, 140, 184, 46, { c: C.orange, w: 2, dash: '6 4' }) + path('M186,60 A40,40 0 0 1 200,58', { c: C.orange, w: 1.6 });
      s += callout(186, 60, 120, 40, '조금 더 굽힘', { c: C.orange, tc: C.orange, b: 1, size: 14, a: 'e' });
      /* 너트 끝 기준 */
      s += rect(20, 180, 20, 20, '#9ca3af', { c: C.ink, w: 1.4 }) + callout(30, 200, 60, 224, '치수 기준 = 너트 끝', { b: 1, size: 14 });
      /* 킹크 */
      s += rect(270, 36, 190, 96, C.redL, { c: C.red, w: 1.2, r: 8 });
      s += path('M290,110 L360,110 Q372,110 372,98 L372,52', { c: C.blue, w: 9 }) + path('M366,112 l6,-6 l6,6', { c: C.red, w: 2 });
      s += t(420, 70, '반경이', { a: 'm', size: 13, b: 1, c: C.red }) + t(420, 88, '너무 작으면', { a: 'm', size: 13, b: 1, c: C.red, ans: 1 }) + t(420, 106, '주름(킹크)', { a: 'm', size: 13, b: 1, c: C.red });
      s += box(270, 148, 190, 60, { fill: C.grayL, c: C.line });
      s += t(365, 168, '튜브 커터로 조금씩', { a: 'm', size: 13, halo: false }) + t(365, 190, '자른 뒤 버 제거', { a: 'm', size: 14, b: 1, halo: false, c: C.blue, ans: 1 });
      return F.svg(480, 240, s);
    } },

  views3: { cards: ['a:도면 읽는 법'],
    cap: '정면도는 좌우·상하, 측면도는 앞뒤·상하 치수 — 둘을 합치면 3차원 모양이 된다 (치수는 예시)',
    draw: function () {
      var s = '', O = [30, 128], k = 0.5;
      /* 등각 축: X 는 오른쪽 아래, Y(깊이)는 오른쪽 위, Z 는 위 */
      function P(x, y, z) { return [O[0] + (x * 0.866 + y * 0.866) * k, O[1] + (x * 0.5 - y * 0.5) * k - z * k]; }
      var pts = [P(0, 0, 0), P(150, 0, 0), P(150, 100, 0), P(150, 100, 100)];
      s += t(100, 24, '3D 등각도', { a: 'm', b: 1, size: 15 });
      s += poly(pts, { c: C.blue, w: 6 });
      s += F.circle(pts[0][0], pts[0][1], 10, { fill: '#fff', c: C.ink, w: 1.6, label: 'P', size: 12 });
      s += t(pts[2][0] + 12, pts[2][1] + 8, '(A)', { b: 1, size: 14, c: C.orange });
      s += arrow(P(75, -100, 0)[0], P(75, -100, 0)[1], P(75, -35, 0)[0], P(75, -35, 0)[1], { c: C.red, w: 2, head: 9 });
      s += t(40, 188, '정면에서 본다', { size: 13, b: 1, c: C.red });
      /* 정면도: X 가로, Z 세로 */
      s += rect(200, 34, 128, 150, '#fff', { c: C.blue, w: 1.2, r: 6 }) + t(264, 24, '정면도', { a: 'm', b: 1, size: 15, c: C.blue });
      s += poly([[216, 160], [300, 160], [300, 76]], { c: C.ink, w: 3 });
      s += F.dim(216, 160, 300, 160, '150', { off: 14, side: -1, size: 13 }) + F.dim(300, 160, 300, 76, '100', { off: 14, side: -1, size: 13 });
      s += t(306, 160, '(A)', { size: 13, b: 1, c: C.orange });
      /* 측면도: Y 가로, Z 세로 */
      s += rect(340, 34, 128, 150, '#fff', { c: C.green, w: 1.2, r: 6 }) + t(404, 24, '측면도', { a: 'm', b: 1, size: 15, c: C.green });
      s += poly([[356, 160], [440, 160], [440, 76]], { c: C.ink, w: 3 });
      s += F.dim(356, 160, 440, 160, '100', { off: 14, side: -1, size: 13 }) + F.dim(440, 160, 440, 76, '100', { off: 14, side: -1, size: 13 });
      s += box(20, 204, 440, 34, { fill: C.orangeL, c: C.orange, label: '주서: 지시 없는 라운드 R15 · 굽힘 90° · (A) = 90° 엘보', size: 14 });
      return F.svg(480, 250, s);
    } },

  /* ═══════════ 제어작업 ═══════════ */
  ctlsystem: { cards: ['c:무엇을 시키는가'],
    cap: '제어작업의 짜임 — 스위치 1·2·3(테스트·단속·연속)과 센서 신호를 PLC 가 받아 솔레노이드 밸브로 실린더 3개를, 출력으로 램프 3개를 움직인다',
    draw: function () {
      var s = '';
      var sw = [['스위치 1', '테스트 동작'], ['스위치 2', '단속 · 1사이클'], ['스위치 3', '연속 · 3~5사이클'], ['비상정지', '부가조건 2']];
      sw.forEach(function (a, i) {
        var y = 20 + i * 50, col = i === 3 ? C.red : C.green;
        s += box(14, y, 128, 40, { fill: i === 3 ? C.redL : C.greenL, c: col });
        s += t(78, y + 13, a[0], { a: 'm', b: 1, size: 14, c: col, halo: false }) + t(78, y + 30, a[1], { a: 'm', size: 13, halo: false });
      });
      s += arrow(144, 110, 184, 110, { c: C.green, w: 2.2, head: 10 });
      s += box(186, 60, 90, 100, { fill: C.grayL, c: C.ink, label: 'PLC', size: 18 });
      s += t(231, 176, '하나의 프로그램', { a: 'm', size: 13, b: 1 });
      /* 실린더 3 */
      for (var i = 0; i < 3; i++) {
        var y = 24 + i * 36;
        s += rect(330, y, 70, 22, C.blueL, { c: C.ink, w: 1.4 }) + rect(350, y + 2, 6, 18, C.ink) + rect(356, y + 8, 64, 6, C.grayM, { c: C.ink, w: 1 });
        s += t(426, y + 11, '실린더' + (i + 1), { size: 13, b: 1 });
      }
      s += arrow(278, 84, 326, 60, { c: C.blue, w: 2, head: 9 }) + t(300, 56, '밸브', { a: 'm', size: 13, c: C.blue }).replace('y="56"', 'y="48"');
      /* 램프 3 */
      [['#16a34a', '녹색'], ['#eab308', '황색'], ['#dc2626', '적색']].forEach(function (l, k) {
        s += F.circle(346 + k * 44, 170, 14, { fill: l[0], c: C.ink, w: 1.4 }) + t(346 + k * 44, 198, l[1], { a: 'm', size: 13 });
      });
      s += arrow(278, 136, 326, 164, { c: C.orange, w: 2, head: 9 });
      s += F.route([[330, 116], [300, 116], [300, 100], [280, 100]], { c: C.sub, w: 1.4, head: 8, dash: '4 3' }) + t(308, 128, '센서·리밋', { size: 13, c: C.sub });
      s += box(14, 222, 452, 30, { fill: C.orangeL, c: C.orange, label: '리셋하지 않아도 다시 동작해야 한다', size: 14 });
      return F.svg(480, 264, s);
    } },

  wiring: { cards: ['c:하드웨어 구성 규칙'],
    cap: '센서 배선 — 센서 → 단자대 → PLC 순서(갈색 + · 청색 − · 흑색 신호). 공기압 조정 유닛은 0.4 MPa ± 0.05 MPa',
    draw: function () {
      var s = '', BR = '#92400e', BL = '#2563eb', BK = '#111827';
      /* 센서 */
      s += rect(20, 60, 70, 60, C.grayL, { c: C.ink, w: 1.6, r: 6 }) + t(55, 90, '센서', { a: 'm', b: 1, halo: false });
      /* 단자대 */
      s += rect(190, 50, 60, 80, '#fff', { c: C.ink, w: 1.6, r: 4 });
      for (var i = 0; i < 3; i++) s += F.circle(220, 70 + i * 20, 6, { fill: STEEL, c: C.ink, w: 1.2 }) + line(216, 66 + i * 20, 224, 74 + i * 20, { w: 1 });
      s += t(220, 146, '단자대', { a: 'm', b: 1, size: 14, ans: 1 });
      /* PLC */
      s += rect(350, 40, 110, 100, C.grayL, { c: C.ink, w: 1.6, r: 6 }) + t(405, 58, 'PLC 입력', { a: 'm', b: 1, size: 14, halo: false });
      [['+', 70], ['−', 90], ['신호', 110]].forEach(function (a) { s += dot(356, a[1], 4) + t(368, a[1], a[0], { size: 13, halo: false, ans: a[0] !== '−' }); });
      var cols = [[BR, '갈색 +'], [BL, '청색 −'], [BK, '흑색 신호']];
      cols.forEach(function (c, k) {
        var y = 70 + k * 20;
        s += line(90, y, 214, y, { c: c[0], w: 3 }) + line(226, y, 356, y, { c: c[0], w: 3 });
        s += t(150, y - 7, c[1], { a: 'm', size: 13, b: 1, c: c[0], ans: k !== 1 });
      });
      s += box(20, 168, 210, 34, { fill: C.blueL, c: C.blue, label: '공급 압력 0.4 ± 0.05 MPa', size: 14 });
      s += box(250, 168, 210, 34, { fill: C.grayL, c: C.line, label: '배관 · 배선은 따로 묶는다', size: 14 });
      s += t(240, 224, '케이블 타이 끝 1 mm 이내 · 프로파일 위 이물질 감점', { a: 'm', size: 13, b: 1, c: C.red });
      return F.svg(480, 240, s);
    } },

  circuit52: { cards: ['c:공기압 회로 읽기'],
    cap: '공개문제 회로의 한 덩어리 — 복동 실린더 · 체크밸브 붙이 유량조절밸브 2개(미터 아웃) · 5포트 2위치 방향제어밸브. 아래 공급에서 위로 읽는다',
    draw: CIRCUIT52 },

  solenoid2: { cards: ['c:공기압 회로 읽기'],
    cap: '양솔은 신호를 끊어도 그 자리를 유지하고, 편솔은 신호를 끊으면 스프링이 밸브를 되돌린다(비상정지 때 후진 유지가 저절로 된다)',
    draw: function () {
      var s = divider(240, 16, 214);
      function valve(x0, spring) {
        var o = rect(x0 + 30, 60, 60, 44, '#fff', { c: C.ink, w: 1.8 }) + rect(x0 + 90, 60, 60, 44, '#fff', { c: C.ink, w: 1.8 });
        o += arrow(x0 + 46, 100, x0 + 74, 64, { w: 1.3, head: 7 }) + arrow(x0 + 106, 64, x0 + 134, 100, { w: 1.3, head: 7 });
        o += rect(x0 + 10, 70, 20, 24, '#fff', { c: C.ink, w: 1.6 }) + line(x0 + 10, 94, x0 + 30, 70, { w: 1.4 });
        if (spring) o += path('M' + (x0 + 150) + ',82 l5,-8 l6,16 l6,-16 l6,16 l6,-16 l5,8', { w: 1.6 });
        else o += rect(x0 + 150, 70, 20, 24, '#fff', { c: C.ink, w: 1.6 }) + line(x0 + 150, 94, x0 + 170, 70, { w: 1.4 });
        return o;
      }
      s += t(120, 28, '양솔 (더블 솔레노이드)', { a: 'm', b: 1, size: 15, c: C.blue }) + valve(20, 0);
      s += t(360, 28, '편솔 (싱글 솔레노이드)', { a: 'm', b: 1, size: 15, c: C.orange }) + valve(260, 1);
      s += t(20 + 160, 116, '').replace('<text', '<text');
      s += callout(430, 82, 440, 128, '스프링', { size: 13, a: 'm', c: C.orange, tc: C.orange, b: 1 });
      s += callout(40, 82, 40, 128, '솔레노이드', { size: 13, a: 'm' });
      s += t(120, 162, '신호를 끊어도', { a: 'm', size: 14 }) + t(120, 184, '그 자리 유지', { a: 'm', size: 15, b: 1, c: C.blue });
      s += t(360, 162, '신호를 끊으면', { a: 'm', size: 14 }) + t(360, 184, '스프링이 되돌림', { a: 'm', size: 15, b: 1, c: C.orange });
      s += t(360, 206, '→ 비상정지 때 후진 유지', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 222, s.replace(/<text[^>]*><\/text>/g, ''));
    } },

  cylstates: { cards: ['c:실린더 동작상태 용어'],
    cap: '동작상태 다섯 가지 — 전진 중·전진완료·후진 중·후진완료, 그리고 움직이는 내내를 뜻하는 동작 중',
    draw: function () {
      var s = '', X = [110, 180, 270, 340, 430], y0 = 104, y1 = 40;
      s += t(96, y1, '전진', { a: 'e', size: 13, c: C.sub }) + t(96, y0, '후진', { a: 'e', size: 13, c: C.sub });
      s += poly([[60, y0], [X[0], y0], [X[1], y1], [X[2], y1], [X[3], y0], [X[4], y0]], { c: C.blue, w: 3 });
      s += t(30, 72, '실린더', { size: 13, b: 1, c: C.blue }).replace('x="30"', 'x="20"');
      [X[0], X[1], X[2], X[3]].forEach(function (x) { s += line(x, 30, x, 236, { c: C.grayM, w: 1, dash: '4 4' }); });
      function band(xa, xb, y, lab, col, fill) { return rect(xa, y, xb - xa, 26, fill, { c: col, w: 1.4, r: 5 }) + t((xa + xb) / 2, y + 13, lab, { a: 'm', size: 13, b: 1, c: col, halo: false }); }
      s += band(X[0], X[1], 124, '전진 중', C.orange, C.orangeL);
      s += band(X[1], X[2], 124, '전진완료', C.green, C.greenL);
      s += band(X[2], X[3], 124, '후진 중', C.orange, C.orangeL);
      s += band(X[3], X[4], 124, '후진완료', C.green, C.greenL);
      s += band(X[0], X[1], 162, '동작 중', C.purple, C.purpleL) + band(X[2], X[3], 162, '동작 중', C.purple, C.purpleL);
      s += t(240, 214, '“전진 중”은 나가는 동안만 · “동작 중”은 나갈 때도 들어올 때도', { a: 'm', size: 13, b: 1 });
      return F.svg(480, 232, s);
    } },

  stepchart: { cards: ['c:변위단계선도 읽기'],
    cap: '변위단계선도 읽기 (모양은 예시) — 비스듬한 선 = 움직이는 중, 평평한 선 = 멈춤, 빗금 = 점멸, 숫자(3초) = 타이머',
    draw: function () {
      var s = '', x0 = 110, dx = 64, rows = [['실린더1', 40], ['실린더2', 104], ['녹색램프', 168]], H = 34;
      for (var i = 0; i < 6; i++) {
        var x = x0 + i * dx;
        s += line(x, 26, x, 206, { c: C.grayM, w: 1 }) + t(x, 18, i === 5 ? '6=1' : String(i + 1), { a: 'm', size: 13, b: 1 });
      }
      rows.forEach(function (r) {
        s += t(x0 - 34, r[1] + H / 2, r[0], { a: 'e', size: 13, b: 1 }) + t(x0 - 8, r[1], '1', { a: 'e', size: 13, c: C.sub }) + t(x0 - 8, r[1] + H, '0', { a: 'e', size: 13, c: C.sub });
        s += line(x0, r[1] + H, x0 + 5 * dx, r[1] + H, { c: C.edge, w: 1 });
      });
      function X(i) { return x0 + i * dx; }
      var a = 40, b = 104, h = 168;
      /* 실린더1: 1→2 전진, 2→3 3초 대기, 3→4 유지, 4→5 후진 */
      s += poly([[X(0), a + H], [X(1), a], [X(3), a], [X(4), a + H], [X(5), a + H]], { c: C.blue, w: 3 });
      s += t((X(1) + X(2)) / 2, a - 10, '3초', { a: 'm', size: 13, b: 1, c: C.red });
      /* 실린더2: 3→4 전진, 5→6 후진 */
      s += poly([[X(0), b + H], [X(2), b + H], [X(3), b], [X(4), b], [X(5), b + H]], { c: C.blue, w: 3 });
      /* 램프: 2→3 점멸(빗금) */
      s += poly([[X(0), h + H], [X(1), h + H], [X(1), h], [X(2), h], [X(2), h + H], [X(5), h + H]], { c: C.green, w: 2.4 });
      s += F.hatch(X(1), h, dx, H, { c: C.green, w: 1, gap: 8 });
      s += t(240, 226, '비스듬 = 움직이는 중 · 평평 = 멈춤 · 빗금 = 점멸 · 3초 = 타이머', { a: 'm', size: 13, b: 1 });
      return F.svg(480, 242, s);
    } },

  estop: { cards: ['c:채점에서 놓치기 쉬운 것'],
    cap: '비상정지를 풀었을 때 — 대부분의 세트는 모든 시스템 초기화, 11·12세트는 멈춘 뒤의 남은 동작을 이어서 한다(전혀 다른 프로그램)',
    draw: function () {
      var s = '', X = [40, 110, 180, 250, 320];
      X.forEach(function (x, i) { s += F.circle(x + 20, 50, 18, { fill: i < 2 ? C.greenL : (i === 2 ? C.redL : C.grayL), c: i < 2 ? C.green : (i === 2 ? C.red : C.sub), w: 1.6, label: String(i + 1), size: 15 }); if (i < 4) s += arrow(x + 40, 50, x + 88, 50, { w: 1.6, head: 7, c: C.sub }); });
      s += t(410, 50, '단계', { size: 14, c: C.sub });
      s += t(200, 88, '▲ 여기서 비상정지', { a: 'm', size: 14, b: 1, c: C.red });
      /* 초기화 */
      s += box(20, 110, 210, 90, { fill: C.blueL, c: C.blue });
      s += t(125, 130, '대부분의 세트', { a: 'm', b: 1, size: 15, c: C.blue, halo: false }) + t(125, 156, '모든 시스템 초기화', { a: 'm', size: 14, b: 1, halo: false }) + t(125, 180, '→ ① 부터 다시', { a: 'm', size: 14, halo: false });
      /* 이어서 */
      s += box(250, 110, 210, 90, { fill: C.orangeL, c: C.orange });
      s += t(355, 130, '11 · 12세트', { a: 'm', b: 1, size: 15, c: C.orange, halo: false }) + t(355, 156, '남은 동작을 이어서', { a: 'm', size: 14, b: 1, halo: false }) + t(355, 180, '→ ③ 부터 계속', { a: 'm', size: 14, halo: false });
      s += t(240, 224, '부가조건 1·2 는 연속동작이 정상이어야 채점', { a: 'm', size: 13, b: 1, c: C.red });
      return F.svg(480, 240, s);
    } },

  blink: { cards: ['c:채점에서 놓치기 쉬운 것'],
    cap: '점멸 — 대부분 1초 ON / 1초 OFF. 타이머 두 개가 서로를 이어 받으며 되풀이한다',
    draw: function () {
      var s = '', x0 = 60, u = 60, yH = 50, yL = 100, p = [[x0, yL]];
      for (var i = 0; i < 6; i++) { var x = x0 + i * u; p.push([x, i % 2 ? yL : yH]); p.push([x + u, i % 2 ? yL : yH]); }
      s += poly(p, { c: C.green, w: 3 });
      s += t(x0 - 8, yH, 'ON', { a: 'e', size: 13, b: 1 }) + t(x0 - 8, yL, 'OFF', { a: 'e', size: 13, b: 1 });
      s += F.dim(x0, 122, x0 + u, 122, '1초', { size: 13 }) + F.dim(x0 + u, 122, x0 + 2 * u, 122, '1초', { size: 13 });
      s += t(x0 + u / 2, 34, 'T1', { a: 'm', size: 13, b: 1, c: C.blue }) + t(x0 + 1.5 * u, 84, 'T2', { a: 'm', size: 13, b: 1, c: C.orange });
      s += t(240, 160, 'T1 이 끝나면 T2 시작 → T2 가 끝나면 T1 다시', { a: 'm', size: 14 });
      return F.svg(480, 178, s);
    } }

  };
})();
