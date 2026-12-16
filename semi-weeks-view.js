'use strict';
/* 반도체설비보전 수업 화면에 주차 자료를 잇는다(semi-weeks.js 다음에 부른다. AI 활용 리터러시 ai-weeks-view.js 를 본뜸).
   - 주가 시작하는 장 머리글에 「N주」가 없으면 붙인다 → 작업표·이동 띠의 ?w=N 이 그 장을 연다.
   - 슬라이드 아래에 지금 장의 주 시범(유인물의 받는 자료와 풀이 예제)과 그 주 유인물·확인 연습·보충지·파일 과제 단추.
   - 주마다 확인 연습 두 문항(#practice-wN). 한 번 고르면 채점하고 다시 고를 수 없다.
   자동 생성 데이터: _작업/실습파일검증/유인물원고/semiconductor_weeks.py */
(() => {
  const W = window.semiWeeks;
  const box = document.getElementById('slides');
  const file = location.pathname.split('/').pop() || 'index.html';
  const MOD = W && W.mods[file];
  if (!W || !MOD || !box) return;
  const HB = W.base + 'handout/';
  const [m, a, b] = MOD, pad = w => String(w).padStart(2, '0'), weeks = [];
  for (let w = a; w <= b; w++) weeks.push(w);
  const arts = [...box.querySelectorAll('article')];

  const css = document.createElement('style');
  css.textContent = '.wk-demo{margin:1rem 0;padding:.8rem;border:1px solid #c8d2da;border-radius:.5rem;background:#fbfcfd}.wk-demo h3{margin:.2rem 0 .4rem}'
    + '.wk-demo figure{margin:.4rem auto!important;max-width:100%!important}.wk-demo svg{max-width:100%;height:auto;display:block}.wk-demo table{border-collapse:collapse;width:100%;margin:.4rem 0}'
    + '.wk-demo th,.wk-demo td{border:1px solid #9aa7b2;padding:.25rem .4rem;text-align:left}.wk-demo td.c,.wk-demo th.c{text-align:center}.wk-demo .hd-two{display:grid;gap:.7rem;align-items:start}.wk-demo .hd-two>*,.wk-demo figure{min-width:0}'
    + '.wk-demo .hd-cap{font-weight:700;margin:.2rem 0}.wk-demo .hd-n{display:inline-block;min-width:1.4em;font-weight:700}.wk-demo .hd-kind{font-style:normal;font-size:.85em;border:1px solid #9aa7b2;border-radius:.3rem;padding:0 .3rem;margin-left:.3rem}'
    + '.wk-demo .hd-tbl{overflow-x:auto}.wk-links{display:flex;flex-wrap:wrap;gap:.5rem;margin:.7rem 0}.wk-links a{padding:.3rem .6rem;border:1px solid #9aa7b2;border-radius:.4rem;text-decoration:none}'
    + '#practice{margin:1rem 0}#practice .wk-q{border-top:1px solid #c8d2da;padding-top:.6rem;margin-top:.6rem}#practice .wk-q.now{background:#f0f5f8;border-radius:.4rem;padding:.6rem}'
    + '#practice .row{display:flex;flex-wrap:wrap;gap:.4rem;margin:.3rem 0}#practice button{padding:.4rem .7rem}#practice button.ok{background:#1d6b3a;color:#fff;border-color:#1d6b3a;opacity:1}#practice button.no{background:#a33;color:#fff;border-color:#a33;opacity:1}'
    + '.wk-sheets{margin:.4rem 0}@media (max-width:820px){.wk-demo .hd-two{grid-template-columns:1fr!important}.wk-demo figure{width:auto!important}}'
    + '@media print{#practice,.wk-links,.wk-demo,.wk-sheets{display:none!important}}';
  css.textContent += '@media print{body.slide-activity-page > main#slide-activity-record{display:block!important}body.slide-activity-page #slide-activity-record .elsl,body.slide-activity-page #slide-activity-record figure,body.slide-activity-page #slide-activity-record .hd-ref{display:block!important}body.slide-activity-page #slide-activity-record table{width:100%;break-inside:avoid}body.slide-activity-page #slide-activity-record .hd-two{display:block!important}}';
  document.head.append(css);

  /* 주가 시작하는 장 머리글에 「N주 · 」(고정된 장만. 그려 넣는 장은 수업 파일의 장 제목에 이미 있다) */
  for (const w of weeks) {
    const s = arts[(W.start[w] || 1) - 1]; if (!s) continue;
    const h = s.querySelector('h3,h4');
    if (h && !/\d+\s*주/.test(h.textContent)) h.textContent = w + '주 · ' + h.textContent;
  }

  const task = (W.task && W.task[file]) || {};
  const taskOf = w => task[w] || '#assignment';
  const strip = document.createElement('nav'); strip.className = 'wk-links'; strip.setAttribute('aria-label', '이번 주 자료');
  const demo = document.createElement('section'); demo.className = 'wk-demo'; demo.setAttribute('aria-label', '이번 주 시범');
  box.after(strip, demo);

  const sec = document.createElement('section'); sec.id = 'practice';
  sec.innerHTML = '<h2>주차별 확인 연습</h2><p>주마다 두 문항입니다. 한 번 고르면 바로 채점되고 다시 고를 수 없습니다. 틀린 문항은 해설을 읽고 그 주 유인물로 돌아가세요.</p>';
  const groups = {};
  for (const w of weeks) {
    const g = document.createElement('div'); g.className = 'wk-q'; g.id = 'practice-w' + w; groups[w] = g;
    const h = document.createElement('h3'); h.textContent = w + '주 확인 연습'; g.append(h);
    const go = document.createElement('p');
    go.innerHTML = `<a target="_blank" rel="noopener" href="${HB}class-w${pad(w)}.html">${w}주 짝 응용 과제</a> · <a target="_blank" rel="noopener" href="${HB}w${pad(w)}.html">${w}주 유인물</a> · <a target="_blank" rel="noopener" href="${HB}m${m}-plus.html">보충지 ${m}</a>`; g.append(go);
    (W.practice[w] || []).forEach((p, i) => {
      const item = document.createElement('div');
      const q = document.createElement('p'); const qb = document.createElement('b'); qb.textContent = (i + 1) + '. ' + p.q; q.append(qb); item.append(q);
      const row = document.createElement('div'); row.className = 'row'; item.append(row);
      const out = document.createElement('p'); out.setAttribute('role', 'status');
      p.o.forEach((o, k) => {
        const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = o;
        btn.onclick = () => {
          row.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === p.k) x.classList.add('ok'); });
          if (k !== p.k) btn.classList.add('no');
          out.textContent = (k === p.k ? '맞았습니다. ' : '아쉬워요. 정답은 「' + p.o[p.k] + '」. ') + p.why;
        };
        row.append(btn);
      });
      item.append(out); g.append(item);
    });
    sec.append(g);
  }
  (document.getElementById('worksheet') || document.getElementById('assignment') || demo.nextSibling || demo).before(sec);
  if (!sec.isConnected) demo.after(sec);
  const nav = document.querySelector('header nav');
  if (nav) {
    const pr = document.createElement('a'); pr.href = '#practice'; pr.textContent = '주차 확인 연습'; nav.append(pr);
    const hw = document.createElement('p'); hw.className = 'wk-sheets';
    hw.innerHTML = '<b>주차 유인물(A4)</b> ' + weeks.map(w => `<a href="${HB}w${pad(w)}.html">${w}주</a>`).join(' · ') + ` · <a target="_blank" rel="noopener" href="${HB}m${m}-plus.html">보충지 ${m}</a>`;
    nav.after(hw);
  }

  let shown = 0;
  function setWeek(w) {
    if (w === shown) return; shown = w;
    strip.innerHTML = `<a href="${HB}w${pad(w)}.html">${w}주 유인물</a><a href="#practice-w${w}">${w}주 확인 연습</a><a target="_blank" rel="noopener" href="${HB}m${m}-plus.html">보충지 ${m}</a><a href="${taskOf(w)}">파일 과제</a><a href="${overall}">필기·실기 전체 장 순서</a>`;
    const d = W.demo[w];
    demo.innerHTML = '';
    if (d) {
      const h = document.createElement('h3'); h.textContent = d.h;
      const p = document.createElement('p'); p.textContent = d.p;
      const body = document.createElement('div'); body.innerHTML = d.html;
      body.querySelectorAll('table').forEach(t => { const wrap = document.createElement('div'); wrap.className = 'hd-tbl'; t.before(wrap); wrap.append(t); });
      demo.append(h, p, body);
    }
    for (const k in groups) groups[k].classList.toggle('now', +k === w);
  }
  /* 지금 장 번호: 고정된 장은 보이는 article, 그려 넣는 장은 「n / 전체」 글 */
  function index() {
    if (arts.length) return arts.findIndex(s => !s.hidden && s.offsetParent !== null);
    const pos = document.getElementById('position') || document.getElementById('count');
    const mm = pos && pos.textContent.match(/(\d+)\s*\/\s*\d+/);
    return mm ? +mm[1] - 1 : -1;
  }
  const params=new URLSearchParams(location.search);
  const counter=box.querySelector('#position,#count');
  const slideCount=arts.length || Number((counter?.textContent || '').split('/')[1]);
  const overall='https://hongyul67-cpu.github.io/semicon-maintenance-master/slide-order.html';
  function weekOf(i){
    return weeks.filter(w => (W.start[w] || 1) - 1 <= i).at(-1) || a;
  }
  function address(i, pane){
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('slide',i+1);
    if(pane) url.searchParams.set('activity',pane);
    url.hash='slides'; return url.href;
  }
  // 설명 장과 학생 활동지가 같은 모형 도면 또는 관찰 자료 및 같은 복습 질문을 사용한다.
  const reviewItems = [
  [
    "앞 보기에서 긴 핀 P의 바깥 모서리와 중심선을 어떻게 구별할까요?",
    "P 양쪽의 굵은 실선이 바깥 모서리입니다. 그 사이를 지나 F2에 닿는 가는 일점쇄선이 중심선입니다."
  ],
  [
    "앞 보기의 긴 핀과 낮은 턱을 뒤 보기에서 왼쪽부터 짚어 볼까요? 기준면 A는 어디인가요?",
    "뒤 보기에서는 긴 핀 P의 중심 H3 다음에 낮은 턱이 붙은 오른쪽 끝 H4가 보입니다. 이 끝면이 앞 보기 F1과 같은 기준면 A입니다."
  ],
  [
    "24와 20의 치수 보조선을 따라가면 각각 어느 두 위치를 잰 값인가요?",
    "24 mm는 기준면 F1부터 긴 핀 P의 중심 F2까지, 20 mm는 F2부터 짧은 핀 Q의 중심 F3까지입니다. 치수선의 양 끝이 서로 다릅니다."
  ],
  [
    "Q 중심까지의 거리를 F1과 F4에서 각각 재면 몇 mm인가요? 기준을 바꾸면 Q도 움직이나요?",
    "F1에서 Q까지는 24 + 20 = 44 mm입니다. F4에서는 전체 80에서 44를 뺀 36 mm입니다. 기준만 바뀌었고 핀은 그대로입니다."
  ],
  [
    "뒤 보기 메모 ①~③ 중 어느 것을 고칠까요? 20의 양 끝과 기준면을 짚어 설명하세요.",
    "①은 낮은 턱이 붙은 H4가 기준면 A입니다. ②의 20 mm는 P 중심 H3과 Q 중심 H2 사이입니다. ③은 H4에서 H3까지 24에 20을 더한 44 mm이므로 맞습니다."
  ],
  [
    "9세트 실린더 2의 처음 위치는 배치 그림과 같을까요? 첫 동작에서 근거를 찾아보세요.",
    "첫 동작은 실린더 2 후진입니다. 처음에는 로드가 나와 있는 전진 끝이어야 합니다. 로드가 모두 들어간 그림은 공통 배치만 보여 줍니다."
  ],
  [
    "9세트 2단계에서 동시에 전진하는 두 실린더 중 어떤 번호가 램프 색을 결정하나요?",
    "1과 3이 함께 전진합니다. 1 전진 중에는 녹색이 켜집니다. 3에는 따로 색이 지정되지 않았고, 2 후진 중 황색 조건도 해당하지 않습니다."
  ],
  [
    "3세트 ②를 ‘실린더 2 전진·적색’으로 예상했다면 재생에서 어떤 차이를 확인할까요?",
    "②는 ①에서 나왔던 1번 로드가 들어가고 황색이 켜진 장면입니다. 2번 전진과 적색은 ③에 보입니다. 첫 예상을 남겨 두면 한 단계 앞섰음을 찾을 수 있습니다."
  ],
  [
    "3세트에서 1번 전·후진을 한 단계로 세면 어느 장면부터 2번 전진을 잘못 예상하나요?",
    "두 번째 장면부터입니다. ①에서 1이 전진하고 ②에서 1이 후진합니다. 2가 전진하는 장면은 ③입니다."
  ],
  [
    "4세트 ‘1 동작 중 적색’을 ‘1 전진 중 적색’으로 바꾸면 몇 단계의 무슨 표시가 달라질까요?",
    "1이 후진하는 2단계의 적색이 사라집니다. 기존 ‘동작 중’은 전진과 후진을 모두 포함하고 ‘전진 중’은 1단계만 포함합니다."
  ],
  [
    "5세트와 11세트에서 실린더 1의 움직임은 같습니다. 3단계 램프는 어떻게 다른가요?",
    "두 세트 모두 3단계에 1이 후진합니다. 5세트는 전진 조건만 있어 켜지는 램프가 없고, 11세트는 ‘1 후진 중’이라 황색이 켜집니다."
  ],
  [
    "7세트 2단계에서 첫 예상과 재생이 다른 두 칸은 무엇인가요?",
    "방향은 3 전진에서 3 후진으로, 램프는 없음에서 황색으로 달라집니다. 3의 첫 동작이 후진이고, 바로 그때 황색을 켜는 조건입니다."
  ],
  [
    "7세트 4단계에서 예상 칸을 재생 결과로 덮어쓰면 어떤 착각의 단서를 잃나요?",
    "1 후진은 맞혔지만 녹색을 예상했던 사실이 사라집니다. 녹색은 2가 전진할 때만 켜지므로 4단계에는 켜지지 않습니다. 예상과 재생을 따로 남깁니다."
  ],
  [
    "3세트 1단계에서 실린더 1의 전진을 확인하려면 어느 두 위치를 어떤 순서로 볼까요?",
    "실린더 1의 로드 끝을 봅니다. 처음에 들어가 있던 나에서 밖으로 나와 가에 닿는지 비교합니다. 가에 있는 한 장면만으로는 움직인 순서를 확인하기 어렵습니다."
  ],
  [
    "카드 B에서 두 사진 사이에 위치가 바뀐 로드는 몇 번인가요? 램프도 비교하세요.",
    "10시 12분 05초에는 3이 반쯤 나와 있고 녹색이 켜져 있습니다. 07초에는 3이 전진 끝에 있고 램프는 모두 꺼져 있습니다. 1은 두 사진 모두 전진 끝입니다."
  ],
  [
    "8세트 2단계 모형과 카드 C에서 각각 확인할 수 있는 사실을 구분해 말해 볼까요?",
    "모형 기록에는 3 후진·적색과 1 전진 끝 유지가 있습니다. 카드 C의 10시 20분 10초 사진에는 3이 후진 끝에 있고 적색이 켜져 있지만 1은 사진 밖입니다. 1의 위치는 모형 기록에만 적습니다."
  ],
  [
    "카드 D의 두 시각에서 각각 확인한 위치와, 두 로드가 움직이기 시작한 시각을 알아내려면 더 필요한 기록을 말해 보세요.",
    "10시 31분 02초에는 1은 전진 끝, 2는 중간입니다. 04초에는 1은 중간, 2는 후진 끝이며 두 사진 모두 황색입니다. 각 로드가 움직이기 시작한 정확한 때는 시각이 표시된 연속 기록이 더 필요합니다."
  ]
];
  function addReview(stage, week, index, prompt) {
    const pair = reviewItems[index+(m===3 ? 0 : m===4 ? 5 : 13)];
    prompt.hidden = true;
    stage.querySelectorAll('.semi-review-box,.semi-evidence').forEach(n => n.remove());
    const evidence = document.createElement('div');
    evidence.className = 'semi-evidence';
    const data = document.createElement('div');
    data.innerHTML = W.demo[week].html;
    const ref = data.querySelector('.hd-ref');
    // 같은 슬라이드의 그림과 아래 시범에서 화살표 정의를 따로 쓴다.
    ref.querySelectorAll('svg').forEach((svg, n) => {
      svg.querySelectorAll('defs [id]').forEach(def => {
        const old = def.id;
        def.id = 'semi-' + index + '-' + n + '-' + old;
        svg.querySelectorAll('*').forEach(node => {
          for(const attr of node.attributes) {
            if(attr.value.includes('url(#' + old + ')')) {
              attr.value = attr.value.replaceAll('url(#' + old + ')', 'url(#' + def.id + ')');
            }
          }
        });
      });
    });
    evidence.append(ref);
    const help = document.createElement('p');
    help.className = 'semi-zoom';
    help.textContent = '그림이나 표가 넓으면 좌우로 밀어 보세요.';
    evidence.prepend(help);
    stage.append(evidence);
    const area = document.createElement('div');
    area.className = 'semi-review-box';
    const question = document.createElement('p');
    question.className = 'prompt';
    question.textContent = pair[0];
    const reason = document.createElement('p');
    reason.className = 'semi-review-reason';
    reason.textContent = pair[1];
    const controls = document.createElement('div');
    controls.append(question);
    function toggle(host, target, name, after, id) {
      const button = document.createElement('button');
      button.type = 'button';
      target.id = 'semi-review-' + index + '-' + id;
      button.setAttribute('aria-controls', target.id);
      const show = open => {
        target.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        button.textContent = open ? after : name;
      };
      show(false);
      button.addEventListener('click', () => {
        show(target.hidden);
        if (target.hidden && id === 'q') hideReason(false);
      });
      host.append(button, target);
      return show;
    }
    const hideReason = toggle(controls, reason, '근거 보기', '근거 닫기', 'why');
    toggle(area, controls, '같이 복습하자', '복습 닫기', 'q');
    stage.append(area);
  }
  const reviewStyle = document.createElement('style');
  reviewStyle.textContent = '.semi-review-box{margin:.8rem 0;overflow-wrap:anywhere}.semi-review-box [hidden]{display:none!important}.semi-review-box button{font:inherit;font-weight:700;background:#126760;color:#fff;border:0;border-radius:.45rem;min-height:44px;padding:.5rem .85rem}.semi-review-box .prompt{font-weight:700}.semi-review-reason{border-left:4px solid #126760;padding:.5rem .8rem;background:#eef7f4;color:#183432}@media print{.semi-review-box{display:none}}';
  reviewStyle.textContent += `
    body.slide-activity-page #slide-activity-record .hd-two{display:grid;gap:.6em;align-items:start}
    body.slide-activity-page #slide-activity-record .hd-two>*{min-width:0}
    body.slide-activity-page #slide-activity-record table{width:100%;border-collapse:collapse;overflow-wrap:anywhere}
    @media screen and (max-width:820px){
      body.slide-activity-page #slide-activity-record{padding:.3rem}
      body.slide-activity-page #slide-activity-record section{min-width:0;padding:.6rem;overflow-wrap:anywhere}
      body.slide-activity-page #slide-activity-record .hd-two{grid-template-columns:minmax(0,1fr)!important}
      body.slide-activity-page #slide-activity-record .wk-wide{max-width:100%;overflow-x:auto}
      body.slide-activity-page #slide-activity-record th,body.slide-activity-page #slide-activity-record td{padding:.2em;word-break:normal}
      body.slide-activity-page #slide-activity-record figure{max-width:100%;overflow-x:auto}
    }
    @media print{
      body.slide-activity-page #slide-activity-record{padding:0;margin:0;font:10pt/1.3 "Malgun Gothic",sans-serif}
      body.slide-activity-page #slide-activity-record h1{font-size:15pt;margin:0 0 2mm}
      body.slide-activity-page #slide-activity-record section{padding:2mm;margin:2mm 0;border-radius:1mm}
      body.slide-activity-page #slide-activity-record p{margin:1.5mm 0}
      body.slide-activity-page #slide-activity-record th,body.slide-activity-page #slide-activity-record td{padding:.8mm 1.2mm}
      body.slide-activity-page #slide-activity-record .wk-swipe{display:none}
    }`;

  reviewStyle.textContent += `
    #slides #prompt[hidden],#slides #ask[hidden],#slides .prompt[hidden]{display:none!important}
    .semi-evidence{margin:1rem 0;max-width:100%;color:#132c3f;background:#fff;border:1px solid #bccedb;border-radius:.5rem;padding:.6rem;overflow:auto}
    .semi-evidence .hd-cap,.semi-evidence caption{font:600 1rem/1.5 system-ui;text-align:left;margin:0 0 .6rem}
    .semi-evidence .hd-ref{display:block!important;padding:0;margin:0;border:0;color:inherit}
    .semi-evidence figure{width:auto!important;max-width:100%!important;margin:0 auto!important}
    .semi-evidence svg{display:block;width:100%;min-width:480px;max-width:740px;height:auto;margin:0 auto}
    .semi-evidence table{border-collapse:collapse;width:100%;min-width:400px;font-size:1rem}
    .semi-evidence :is(th,td){border:1px solid #879dad;color:#132c3f;background:#fff;padding:.3em;text-align:center}
    .semi-evidence th{background:#eaf3fb}
    .semi-zoom{display:none}
    @media screen and (max-width:640px){.semi-zoom{display:block;color:#385674;font:.9rem/1.4 system-ui;margin:0 0 .4rem}.semi-evidence{padding:.4rem}}
    @media print{.semi-evidence{overflow:visible;margin:0;padding:2mm}.semi-evidence svg,.semi-evidence table{min-width:0;max-height:88mm}.semi-evidence :is(td,th,caption,.hd-cap){font-size:10pt}}
  `;
  document.head.append(reviewStyle);
  let displayed = -1;
  function activity(i){
    if(displayed===i || !box.isConnected) return;
    const visible=arts.length?arts[i]:box.querySelector('.slide');
    const ask=visible.querySelector(':scope > .prompt,:scope > #ask,:scope > #prompt') || visible.querySelector(':scope > p:last-of-type');
    if(!ask) return;
    displayed=i;
    const week=weekOf(i);
    addReview(visible,week,i,ask);
    if(!window.SlideActivity) return;
    const prev=box.querySelector('.slide-activity-nav');if(prev) prev.remove();
    const nodes=[visible.querySelector('.semi-evidence')];
    window.SlideActivity.mount({
      key:'semiconductor/'+file+'/'+(i+1), title:visible.querySelector('h3').textContent, current:true,
      url:address(i),source:nodes,
      questions:[visible.querySelector(".semi-review-box .prompt").textContent,'짝과 대조한 도면·그림·기록에서 같은 위치, 기호 또는 값을 한 가지 적고 그 근거를 설명하세요.'],
      items:[{label:'필기·실기 전체 장 순서',url:overall},
             {label:'응용 · '+week+'주 유인물',url:HB+'w'+pad(week)+'.html'},
             {label:week+'주 짝 응용 과제',url:HB+'class-w'+pad(week)+'.html#practice'},
             {label:'응용 · 해당 모듈 보충 유인물',url:HB+'m'+m+'-plus.html'}],
      anchor:visible,where:'afterend'
    });
  }
  const core=document.createElement('script');
  core.src=['','localhost','127.0.0.1'].includes(location.hostname)?'../links/slide-activity.js':'https://hongyul67-cpu.github.io/links/slide-activity.js';
  core.onload=()=>{displayed=-1;sync();};document.head.append(core);
  function sync() {
    const i = index();
    if (i < 0) return;
    setWeek(weekOf(i));
    activity(i);
  }
  new MutationObserver(sync).observe(box, {attributes: true, childList: true, characterData: true, subtree: true});
  const requestedWeek=Number(params.get('w'));
  const requestedSlide=Number(params.get('slide'));
  const target=Number.isInteger(requestedSlide) && requestedSlide>=1 && requestedSlide<=slideCount ? requestedSlide-1 :
    (requestedWeek>=a && requestedWeek<=b ? (W.start[requestedWeek] || 1)-1 : 0);
  const next=document.getElementById('next');
  for(let i=index(); i<target && next && !next.disabled; i++) next.click();
  sync();
})();
