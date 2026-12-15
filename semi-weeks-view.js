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
  let displayed = -1;
  function activity(i){
    if(!window.SlideActivity || displayed===i || !box.isConnected) return;
    const visible=arts.length?arts[i]:box.querySelector('.slide');
    const ask=visible.querySelector('.prompt,#ask,#prompt') || visible.querySelector(':scope > p:last-of-type');
    if(!ask) return;
    displayed=i;
    const prev=box.querySelector('.slide-activity-nav');if(prev) prev.remove();
    const nodes=[...visible.querySelectorAll(':scope > p:not(#count),:scope > aside,:scope > figure'),...demo.children];
    const week=weekOf(i);
    window.SlideActivity.mount({
      key:'semiconductor/'+file+'/'+(i+1), title:visible.querySelector('h3').textContent, current:true,
      url:address(i),source:nodes,
      questions:[ask.textContent,'짝과 대조한 단면·그림·기록에서 같은 위치, 기호 또는 값을 한 가지 적고 그 근거를 설명하세요.'],
      items:[{label:'필기·실기 전체 장 순서',url:overall},
             {label:week+'주 짝 응용 과제',url:HB+'class-w'+pad(week)+'.html#practice'},
             {label:'해당 모듈 보충 유인물',url:HB+'m'+m+'-plus.html'}],
      anchor:visible,where:'afterend'
    });
  }
  const core=document.createElement('script');
  core.src=['','localhost','127.0.0.1'].includes(location.hostname)?'../links/slide-activity.js':'https://hongyul67-cpu.github.io/links/slide-activity.js';
  core.onload=sync;document.head.append(core);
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
