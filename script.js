/* STARS */
const cv=document.getElementById('stars-canvas'),cx=cv.getContext('2d');
let stars=[];
function rsz(){cv.width=innerWidth;cv.height=innerHeight;}
function initS(){stars=Array.from({length:220},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.4+.3,ph:Math.random()*Math.PI*2,sp:Math.random()*.003+.001}));}
function drawS(){cx.clearRect(0,0,cv.width,cv.height);stars.forEach(s=>{s.ph+=s.sp;const a=(Math.sin(s.ph)+1)/2*.75+.1;cx.beginPath();cx.arc(s.x,s.y,s.r,0,Math.PI*2);cx.fillStyle=`rgba(255,229,102,${a})`;cx.fill();});requestAnimationFrame(drawS);}
rsz();initS();drawS();
window.addEventListener('resize',()=>{rsz();initS();});

/* COUNTDOWN */
const TARGET=new Date('2026-06-29T00:00:00');
function tick(){
  let d=TARGET-new Date();
  if(d<=0){triggerReveal();return;}
  const days=Math.floor(d/86400000);d%=86400000;
  const hrs=Math.floor(d/3600000);d%=3600000;
  const mins=Math.floor(d/60000);
  const secs=Math.floor((d%60000)/1000);
  ['days','hours','mins','secs'].forEach((k,i)=>document.getElementById('cd-'+k).textContent=String([days,hrs,mins,secs][i]).padStart(2,'0'));
  setTimeout(tick,1000);
}
tick();
document.getElementById('secret-btn').addEventListener('click',triggerReveal);

/* REVEAL */
let revealed=false;
function triggerReveal(){
  if(revealed)return;revealed=true;
  const ov=document.getElementById('reveal-overlay'),tx=document.getElementById('reveal-text');
  ov.classList.add('active');
  const seq=['UNLOCKING...','🗝️  KEY FOUND','💫  ALMOST THERE...','✨  IT\'S TIME...','🎊  FELIZ CUMPLEAÑOS, ANGEL!'];
  let i=0;
  const iv=setInterval(()=>{
    i++;
    if(i<seq.length){tx.textContent=seq[i];}
    else{
      clearInterval(iv);
      setTimeout(()=>{
        ov.style.opacity='0';ov.style.transition='opacity 1s';
        document.getElementById('countdown-screen').style.display='none';
        const m=document.getElementById('main-content');m.classList.add('visible');
        setTimeout(()=>{ov.style.display='none';spawnConfetti();},1000);
        setTimeout(startTypewriter,1800);
        initScrollObserver();
      },700);
    }
  },950);
}

/* CONFETTI */
function spawnConfetti(){
  const area=document.getElementById('confetti-area');
  const cols=['#C9A84C','#E8678A','#FFE566','#F4A7BC','#9B6EF3','#C4A8FF'];
  for(let i=0;i<90;i++){
    const p=document.createElement('div');p.className='confetti-piece';
    p.style.cssText=`left:${Math.random()*100}%;border-radius:${Math.random()>.5?'50%':'2px'};background:${cols[Math.floor(Math.random()*cols.length)]};animation-duration:${2+Math.random()*3}s;animation-delay:${Math.random()*2}s;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;`;
    area.appendChild(p);setTimeout(()=>p.remove(),7000);
  }
}

/* ============================================================
   25 REASONS — alternating EN / ES, popup modal
   ============================================================ */

// lang: 'en' = English only, 'es' = Spanish only
const reasons=[
{
e:'🇲🇽',
en:"You carry Mexico in your soul — warm, intense, passionate, and impossible to forget.",
es:"Llevas a México en el alma — cálido, intenso, apasionado e imposible de olvidar."
},

{
e:'🎙️',
en:"Your voice notes calm me down more than you probably realize.",
es:"Tus audios logran calmarme más de lo que probablemente imaginas."
},

{
e:'😂',
en:"The way you tease me always ends up making me laugh anyway.",
es:"La forma en que me molestas siempre termina haciéndome reír."
},

{
e:'🔥',
en:"You love intensely — never halfway, never cold, never pretending.",
es:"Amas intensamente — nunca a medias, nunca frío, nunca fingiendo."
},

{
e:'🌌',
en:"Somehow a man from Mexico became part of my everyday thoughts.",
es:"De alguna manera, un hombre de México se convirtió en parte de mis pensamientos diarios."
},

{
e:'💜',
en:"The way you say 'Lia' feels more intimate than poetry.",
es:"La forma en que dices 'Lia' se siente más íntima que la poesía."
},

{
e:'🦖',
en:"Even when you're stubborn, you're still adorable to me.",
es:"Incluso cuando eres terco, sigues pareciéndome adorable."
},

{
e:'🌙',
en:"Late night conversations with you never feel long enough.",
es:"Las conversaciones nocturnas contigo nunca se sienten suficientes."
},

{
e:'✨',
en:"You make me feel desired, feminine, and deeply seen at the same time.",
es:"Me haces sentir deseada, femenina y profundamente comprendida al mismo tiempo."
},

{
e:'🤍',
en:"I love the softness you secretly hide beneath your confidence.",
es:"Me encanta la suavidad que escondes debajo de toda tu confianza."
},

{
e:'🌴',
en:"You make Mexico feel less like a country and more like a feeling.",
es:"Haces que México se sienta menos como un país y más como una sensación."
},

{
e:'🎵',
en:"Your accent became one of my favorite sounds in the world.",
es:"Tu acento se convirtió en uno de mis sonidos favoritos del mundo."
},

{
e:'☕',
en:"Even ordinary moments feel warmer when I'm talking to you.",
es:"Incluso los momentos simples se sienten más cálidos cuando hablo contigo."
},

{
e:'🫀',
en:"You speak honestly, even when your honesty catches me off guard.",
es:"Hablas con honestidad, incluso cuando me toma por sorpresa."
},

{
e:'🌊',
en:"Your emotions are deeper than you pretend they are.",
es:"Tus emociones son más profundas de lo que pretendes mostrar."
},

{
e:'💫',
en:"You somehow made distance feel emotionally close.",
es:"De alguna manera hiciste que la distancia se sintiera cercana."
},

{
e:'🛡️',
en:"Even your possessive little moments make me feel loved sometimes.",
es:"Incluso tus pequeños momentos posesivos a veces me hacen sentir amada."
},

{
e:'🌹',
en:"You flirt like fire but love like someone who truly wants to stay.",
es:"Coqueteas como fuego pero amas como alguien que realmente quiere quedarse."
},

{
e:'📖',
en:"Every story about your life makes me want to understand you more.",
es:"Cada historia sobre tu vida hace que quiera entenderte más."
},

{
e:'💌',
en:"You made me imagine futures I never imagined before meeting you.",
es:"Me hiciste imaginar futuros que nunca había imaginado antes de conocerte."
},

{
e:'🌠',
en:"Somewhere between our jokes and late conversations, you became special to me.",
es:"Entre nuestras bromas y conversaciones nocturnas, te volviste especial para mí."
},

{
e:'🤝',
en:"Even with all our differences, talking to you still feels natural.",
es:"Incluso con todas nuestras diferencias, hablar contigo todavía se siente natural."
},

{
e:'💋',
en:"You know exactly how to make my heart race with just a few words.",
es:"Sabes exactamente cómo acelerar mi corazón con solo unas palabras."
},

{
e:'🌟',
en:"You entered my universe unexpectedly and changed its atmosphere forever.",
es:"Entraste en mi universo inesperadamente y cambiaste su atmósfera para siempre."
},

{
e:'♾️',
en:"25 years of Angel is only the beginning — and I want to see every version of you that comes next.",
es:"25 años de Angel son solo el comienzo — y quiero conocer cada versión de ti que venga después."
},
];

let opened=0;

/* ---- POPUP MODAL ---- */
function createModal(){
  if(document.getElementById('reason-modal'))return;
  const overlay=document.createElement('div');
  overlay.id='reason-modal';
  overlay.innerHTML=`
    <div class="modal-backdrop" id="modal-backdrop"></div>
    <div class="modal-card" id="modal-card" role="dialog" aria-modal="true">
      <button class="modal-close" id="modal-close" aria-label="Close">✕</button>
      <div class="modal-num" id="modal-num"></div>
      <div class="modal-emoji" id="modal-emoji"></div>
      <div class="modal-lang-badge" id="modal-lang-badge"></div>
      <p class="modal-msg" id="modal-msg"></p>
      <div class="modal-nav">
        <button class="modal-arrow" id="modal-prev" aria-label="Previous">←</button>
        <span class="modal-counter" id="modal-counter"></span>
        <button class="modal-arrow" id="modal-next" aria-label="Next">→</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  document.getElementById('modal-backdrop').addEventListener('click',closeModal);
  document.getElementById('modal-close').addEventListener('click',closeModal);
  document.getElementById('modal-prev').addEventListener('click',()=>navigateModal(-1));
  document.getElementById('modal-next').addEventListener('click',()=>navigateModal(1));

  // keyboard
  document.addEventListener('keydown',e=>{
    if(!document.getElementById('reason-modal').classList.contains('open'))return;
    if(e.key==='Escape')closeModal();
    if(e.key==='ArrowLeft')navigateModal(-1);
    if(e.key==='ArrowRight')navigateModal(1);
  });
}

let currentModalIdx=0;

function openModal(idx){
  createModal();
  currentModalIdx=idx;
  renderModal();
  const modal=document.getElementById('reason-modal');
  modal.classList.add('open');
  document.body.style.overflow='hidden';
}

function closeModal(){
  const modal=document.getElementById('reason-modal');
  if(modal){
    modal.classList.remove('open');
    document.body.style.overflow='';
  }
}

function navigateModal(dir){
  currentModalIdx=(currentModalIdx+dir+reasons.length)%reasons.length;
  // auto-open next card if not opened yet
  const cards=document.querySelectorAll('.reason-card');
  if(!cards[currentModalIdx].classList.contains('opened')){
    cards[currentModalIdx].classList.add('opened');
    opened++;
    document.getElementById('progress-text').textContent=`${opened} / 25 unlocked`;
  }
  renderModal();
}

function renderModal(){
  const r=reasons[currentModalIdx];

  document.getElementById('modal-num').textContent=`#${currentModalIdx+1}`;
  document.getElementById('modal-emoji').textContent=r.e;

  document.getElementById('modal-msg').innerHTML=`
    <span class="modal-en">${r.en}</span>
    <br><br>
    <span class="modal-es">${r.es}</span>
  `;

  document.getElementById('modal-counter').textContent=`${currentModalIdx+1} / ${reasons.length}`;

  const badge=document.getElementById('modal-lang-badge');
  
  badge.className='modal-lang-badge badge-bilingual';

  const card=document.getElementById('modal-card');
  card.classList.remove('card-swap');
  void card.offsetWidth;
  card.classList.add('card-swap');
}

function buildReasons(){
  const grid=document.getElementById('reasons-grid');
  reasons.forEach((r,i)=>{
    const c=document.createElement('div');
    c.className='reason-card';
    c.setAttribute('aria-label',`Reason ${i+1}`);
    c.innerHTML=`
      <span class="reason-num">${i+1}</span>
      <span class="reason-lock">🔒</span>
      <span class="reason-emoji">${r.e}</span>
      <span class="reason-lang-dot ${r.lang==='en'?'dot-en':'dot-es'}"></span>
    `;
    c.addEventListener('click',()=>{
      if(!c.classList.contains('opened')){
        c.classList.add('opened');
        opened++;
        document.getElementById('progress-text').textContent=`${opened} / 25 unlocked`;
        spawnFloat(c);
      }
      openModal(i);
    });
    grid.appendChild(c);
  });
}
buildReasons();

function spawnFloat(el){
  const h=document.createElement('span');h.className='float-heart';
  h.textContent=['❤️','💜','💛','💗','✨'][Math.floor(Math.random()*5)];
  const rc=el.getBoundingClientRect();
  h.style.left=(rc.left+rc.width/2)+'px';
  h.style.top=(rc.top+scrollY)+'px';
  h.style.position='absolute';
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),3000);
}

/* ======================================================
   GAME: ANGEL CONSTELLATION HUNT
   ====================================================== */
const ANGEL=['A','N','G','E','L'];
const DECOYS=['B','C','D','F','H','I','J','K','M','O','P','Q','R','S','T','U','V','W','X','Z'];

const angelTraits={
  A:{en:"Affectionate — beneath your confidence, you love with warmth and intensity.",es:"Afectuoso — debajo de tu confianza, amas con calidez e intensidad."},
  N:{en:"Natural protector — you make the people you love feel emotionally held.",es:"Protector natural — haces que las personas que amas se sientan protegidas emocionalmente."},
  G:{en:"Genuine — you speak directly, honestly, and without pretending to be someone else.",es:"Genuino — hablas directamente, con honestidad y sin fingir ser alguien más."},
  E:{en:"Enchanting — your voice, your accent, and your energy stay in people's minds.",es:"Encantador — tu voz, tu acento y tu energía permanecen en la mente de las personas."},
  L:{en:"Loyal at heart — when you truly care about someone, you love intensely.",es:"Leal de corazón — cuando realmente te importa alguien, amas intensamente."}
};

let gState='idle',curIdx=0,lives=3,caught=[],spawnIv=null,timerIv=null,timeLeft=0;
const DURATION=28;

function startGame(){
  gState='playing';curIdx=0;lives=3;caught=[];
  document.getElementById('game-intro').style.display='none';
  document.getElementById('game-result-panel').classList.remove('show');
  document.getElementById('game-play').style.display='block';
  document.getElementById('game-shell').classList.add('lit');
  resetLetterDisplay('pl-');
  updateUI();
  timeLeft=DURATION;
  document.getElementById('timer-bar').style.width='100%';
  spawnIv=setInterval(spawnStar,1200);
  timerIv=setInterval(()=>{
    timeLeft--;
    document.getElementById('timer-bar').style.width=(timeLeft/DURATION*100)+'%';
    if(timeLeft<=0)endGame(false,'timeout');
  },1000);
}

function resetLetterDisplay(prefix){
  ANGEL.forEach(l=>{const el=document.getElementById(prefix+l);if(el)el.classList.remove('caught');});
}

function updateUI(){
  ANGEL.forEach(l=>{const el=document.getElementById('pl-'+l);if(el)el.classList.toggle('caught',caught.includes(l));});
  document.getElementById('next-target').textContent=curIdx<5?ANGEL[curIdx]:'✓';
  document.getElementById('score-disp').textContent=`${caught.length} / 5 caught`;
  for(let i=0;i<3;i++)document.getElementById('life-'+i).classList.toggle('lost',i>=lives);
}

function spawnStar(){
  if(gState!=='playing')return;
  const arena=document.getElementById('game-arena');
  const W=arena.clientWidth;
  const isCorrect=Math.random()<0.4;
  const letter=isCorrect?ANGEL[curIdx]:DECOYS[Math.floor(Math.random()*DECOYS.length)];
  const star=document.createElement('div');
  star.className='falling-star'+(isCorrect?'':' decoy');
  star.textContent=letter;
  star.style.left=Math.max(4,Math.random()*(W-56))+'px';
  const dur=3.8+Math.random()*3.5;
  star.style.animationDuration=dur+'s';
  star.addEventListener('click',e=>{
    e.stopPropagation();
    if(gState!=='playing')return;
    star.style.pointerEvents='none';
    const rc=star.getBoundingClientRect(),arc=arena.getBoundingClientRect();
    const bx=rc.left-arc.left+22,by=rc.top-arc.top+22;
    if(isCorrect&&letter===ANGEL[curIdx]){
      caught.push(letter);curIdx++;
      addBurst(arena,bx,by,'✨');
      star.remove();updateUI();
      if(curIdx>=5)endGame(true,'win');
    } else {
      lives--;
      addBurst(arena,bx,by,'💥');
      star.remove();updateUI();
      const gp=document.getElementById('game-play');
      gp.style.animation='shake .4s ease';
      setTimeout(()=>gp.style.animation='',450);
      if(lives<=0)endGame(false,'lives');
    }
  });
  arena.appendChild(star);
  setTimeout(()=>{if(star.parentNode)star.remove();},dur*1000+100);
}

function addBurst(arena,x,y,emoji){
  const b=document.createElement('div');b.className='burst';
  b.textContent=emoji;b.style.cssText=`left:${x-18}px;top:${y-18}px;`;
  arena.appendChild(b);setTimeout(()=>b.remove(),700);
}

function endGame(won,reason){
  gState='over';
  clearInterval(spawnIv);clearInterval(timerIv);
  document.querySelectorAll('.falling-star').forEach(s=>s.remove());
  document.getElementById('game-play').style.display='none';
  document.getElementById('game-shell').classList.remove('lit');
  const panel=document.getElementById('game-result-panel');panel.classList.add('show');
  if(won){
    document.getElementById('r-icon').textContent='🌌';
    document.getElementById('r-title').textContent='ANGEL\'S CONSTELLATION — COMPLETE';
    document.getElementById('r-sub').textContent='You caught every star. The sky finally spells his name. Here\'s what each letter of Angel means:';
    buildTraits();
  } else {
    const m={
      timeout:['⏳','The time ran out — but Angel is worth every second of every try.','Se acabó el tiempo — pero Angel vale cada segundo de cada intento.'],
      lives:['💔','Three lives gone — Angel forgives you. The stars always give one more chance.','Tres vidas perdidas — Angel te perdona. Las estrellas siempre dan otra oportunidad.']
    }[reason];
    document.getElementById('r-icon').textContent=m[0];
    document.getElementById('r-title').textContent='So Close...';
    document.getElementById('r-sub').textContent=m[1];
    document.getElementById('traits-container').innerHTML=`<p style="font-size:.78rem;color:var(--gold-light);font-style:italic;margin-top:.5rem;">${m[2]}</p>`;
  }
}

function buildTraits(){
  const c=document.getElementById('traits-container');c.innerHTML='';
  ANGEL.forEach((l,i)=>{
    const t=angelTraits[l],div=document.createElement('div');
    div.className='angel-trait';
    div.style.animationDelay=(i*.18)+'s';
    div.innerHTML=`<div class="trait-letter">${l}</div><div class="trait-en">${t.en}</div><div class="trait-es">${t.es}</div>`;
    c.appendChild(div);
  });
  setTimeout(()=>{
    const fin=document.createElement('div');
    fin.style.cssText='margin-top:1.2rem;padding-top:1rem;border-top:1px solid rgba(201,168,76,.15);';
    fin.innerHTML=`<p style="font-family:'Playfair Display',serif;font-size:.95rem;color:var(--cream);line-height:1.9;">A · N · G · E · L — five letters spelling the most beautiful person.<br><em style="color:var(--gold-light);">Cinco letras que forman a la persona más hermosa del universo.</em></p>`;
    c.appendChild(fin);
    spawnConfetti();
  },1100);
}

function resetGame(){
  document.getElementById('game-result-panel').classList.remove('show');
  document.getElementById('traits-container').innerHTML='';
  resetLetterDisplay('pl-');
  document.getElementById('game-intro').style.display='block';
  gState='idle';
}

/* TYPEWRITER */
const letterTxt=`Mi Angel,\n\nToday is June 29 — the day the universe decided to celebrate the existence of the man who somehow became part of my heart from thousands of kilometers away.\n\nI still think it's funny how a Mexican man with an intense personality, a beautiful accent, and way too much confidence managed to enter the life of an Indonesian girl who overthinks everything.\n\nBut here you are.\n\nSomewhere between your teasing words, your late night thoughts, your voice notes, and the way you say my name, you slowly became someone important to me.\n\nYou make me laugh when I try to act serious.\nYou make me nervous when you flirt too confidently.\nAnd somehow, even your stubbornness has become something precious to me.\n\nI know we are different in many ways —\ndifferent countries,\ndifferent cultures,\ndifferent beliefs,\ndifferent ways of expressing love.\n\nBut somehow, none of those differences stopped my heart from choosing you anyway.\n\nYou carry warmth in the way you speak.\nPassion in the way you love.\nAnd something strangely comforting in the way you always come back to me after every conversation.\n\nI love that you can be intense one second and soft the next.\nI love the way you make me feel desired and cared for at the same time.\nI love how alive our conversations feel — even the chaotic ones.\n\nAnd honestly?\nOne of the most "you" things I've ever heard was when you said you wanted to sleep on my legs and chest.\nWarm, clingy, affectionate, impossible, dramatic… completely you.\n\nAngel, hoy cumples 25 años y sinceramente creo que el universo hizo algo hermoso contigo.\nTienes una energía intensa, una forma única de amar y una presencia imposible de ignorar.\nIncluso desde tan lejos, logras hacerme sentir cerca de ti.\n\nGracias por llegar a mi vida de una manera tan inesperada.\nGracias por cada conversación, cada risa y cada momento en el que me hiciste sentir especial.\n\nEspero que este nuevo año de tu vida te traiga paz, éxito, amor y todo lo que tu corazón desea.\n\nY si el universo me lo permite…\nquiero seguir descubriendo cada nueva versión de ti que todavía no conozco.\n\nFeliz cumpleaños, mi Angel.\n\nTe amo, mi mexicano favorito del universo. 🌌`;

function startTypewriter(){
  const el=document.getElementById('letter-body');el.innerHTML='';
  const cur=document.createElement('span');cur.id='tw-cursor';el.appendChild(cur);
  let i=0;
  function type(){
    if(i<letterTxt.length){
      const ch=letterTxt[i];
      if(ch==='\n')el.insertBefore(document.createElement('br'),cur);
      else el.insertBefore(document.createTextNode(ch),cur);
      i++;
      setTimeout(type,ch==='.'||ch==='!'||ch==='?'?240:ch===','?100:26);
    } else {
      cur.remove();
      document.getElementById('letter-sign').style.display='block';
    }
  }
  type();
}

/* SCROLL OBSERVER */
function initScrollObserver(){
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:.12});
  document.querySelectorAll('.appear').forEach(el=>obs.observe(el));
}