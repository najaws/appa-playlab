/* 아빠 놀이터 공용 타이머 — 메인 놀이판과 모든 놀이에서 같이 씀 (../timer.js) */
(function(){
  var KEY='apl_timer_v1', HUB=!!document.getElementById('apl-timer-pick');
  function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
  function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.date===today())return s;}catch(e){}return {date:today(),limit:10,used:0,extra:0};}
  function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
  var st=load(); save(st);
  var css=document.createElement('style');css.textContent=
  '#apl-pill{white-space:nowrap;position:fixed;top:max(8px,env(safe-area-inset-top));right:8px;z-index:9998;background:rgba(255,255,255,.92);color:#2B2B2B;border-radius:999px;padding:4px 10px;font:700 13px/1.3 system-ui,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.15)}'+
  '#apl-pill.warn{background:#FFD54A}#apl-pill.in{position:static;box-shadow:none}'+
  '#apl-end{position:fixed;inset:0;z-index:9999;background:#5BC0F8;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;color:#2B2B2B;font-family:Jua,system-ui,sans-serif;padding:24px}'+
  '#apl-end .big{font-size:86px}#apl-end h2{margin:0;font-size:34px;font-weight:400}#apl-end p{margin:0;font-size:18px}'+
  '#apl-end button{font:16px system-ui,sans-serif;border:0;border-radius:999px;padding:10px 18px;background:rgba(255,255,255,.85);color:#555}'+
  '#apl-end .q{display:none;gap:8px;flex-direction:column;align-items:center;font:16px system-ui,sans-serif}'+
  '#apl-end .q input{font:20px system-ui;width:90px;text-align:center;border-radius:12px;border:2px solid #fff;padding:6px}';
  document.head.appendChild(css);
  var pill=document.createElement('div');pill.id='apl-pill';
  var end=document.createElement('div');end.id='apl-end';
  end.innerHTML='<div class="big">🌙</div><h2>오늘 놀이 끝!</h2><p>눈도 쉬어야 해요. 내일 또 만나요 👋</p>'+
   '<button id="apl-hold">부모님 열기 (3초 꾹)</button>'+
   '<div class="q" id="apl-q"><span id="apl-qt"></span><input id="apl-qa" inputmode="numeric"><button id="apl-ok">5분 더</button></div>';
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(end);if(!HUB){var f=document.querySelector('.lab-foot');if(f){pill.classList.add('in');f.appendChild(pill);}else document.body.appendChild(pill);}tick();});
  var t0=Date.now();
  function left(){return Math.max(0,(st.limit+st.extra)*60-st.used);}
  function fmt(s){var m=Math.floor(s/60),x=s%60;return m+':'+(x<10?'0':'')+x;}
  function tick(){
    if(!HUB){st.used+=Math.round((Date.now()-t0)/1000);t0=Date.now();save(st);}
    var l=left();
    pill.textContent='⏱ '+fmt(l);pill.classList.toggle('warn',l<=60);
    var hs=document.getElementById('apl-timer-left');if(hs)hs.textContent=st.used>0?('오늘 남은 시간 '+fmt(l)):('놀이를 열면 '+(st.limit+st.extra)+'분 시작');
    end.style.display=(l<=0&&!HUB)?'flex':'none';
  }
  setInterval(tick,1000);
  document.addEventListener('visibilitychange',function(){t0=Date.now();});
  var a,b,hold;
  end.addEventListener('pointerdown',function(e){if(e.target.id!=='apl-hold')return;hold=setTimeout(function(){a=11+Math.floor(Math.random()*20);b=11+Math.floor(Math.random()*20);document.getElementById('apl-qt').textContent='부모님 확인: '+a+' + '+b+' = ?';document.getElementById('apl-q').style.display='flex';document.getElementById('apl-qa').focus();},3000);});
  end.addEventListener('pointerup',function(){clearTimeout(hold);});
  end.addEventListener('pointerleave',function(){clearTimeout(hold);});
  end.addEventListener('click',function(e){if(e.target.id!=='apl-ok')return;if(+document.getElementById('apl-qa').value===a+b){st.extra+=5;save(st);document.getElementById('apl-q').style.display='none';document.getElementById('apl-qa').value='';tick();}else{document.getElementById('apl-qa').value='';}});
  window.aplPick=function(n){st.limit=n;save(st);document.querySelectorAll('#apl-timer-pick button').forEach(function(x){x.classList.toggle('on',+x.dataset.m===n);});tick();};
  document.addEventListener('DOMContentLoaded',function(){if(HUB)window.aplPick(st.limit);});
})();
