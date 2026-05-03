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
 
/* 25 REASONS */
const reasons=[
  {e:'🌊',en:"Angel, your eyes hold entire oceans I'd willingly get lost in forever.",es:'Tus ojos, Angel, contienen océanos en los que me perdería para siempre.'},
  {e:'😂',en:"Your laugh, Angel — my absolute favorite sound the universe has ever made.",es:'Tu risa, Angel, es mi sonido favorito de todo el universo.'},
  {e:'🔥',en:"The way you love things with your whole chest? It sets me completely on fire.",es:'La forma en que amas las cosas con todo tu ser me enciende por dentro.'},
  {e:'🌙',en:"You make even the most ordinary nights feel like pure magic, Angel.",es:'Haces que hasta las noches más simples se sientan mágicas.'},
  {e:'🧠',en:"Your mind, Angel — it's the most fascinating place I've ever visited.",es:'Tu mente, Angel, es el lugar más fascinante que he visitado jamás.'},
  {e:'🤝',en:"You show up — always, fully, completely, without anyone asking.",es:'Siempre estás presente, completo, sin que nadie te lo pida.'},
  {e:'🌺',en:"Your smallest gestures carry the weight of a thousand love letters.",es:'Hasta tus gestos más pequeños valen mil cartas de amor.'},
  {e:'💪',en:"Your strength, Angel, grows more breathtaking with every single day.",es:'Tu fortaleza, Angel, me impresiona más cada día que pasa.'},
  {e:'🎨',en:"The way you see the world is a masterpiece that only you could paint.",es:'La forma en que ves el mundo es una obra maestra que solo tú podrías pintar.'},
  {e:'🌟',en:"You light up every room you walk into — effortlessly, without even trying.",es:'Iluminas cada habitación en la que entras, sin esfuerzo, sin intentarlo.'},
  {e:'🐺',en:"You love fiercely and loyally — like the most loyal wolf under the midnight sky.",es:'Amas con fiereza y lealtad, como el lobo más fiel bajo el cielo de medianoche.'},
  {e:'☕',en:"With you, Angel, even boring Tuesday mornings turn into adventures.",es:'Contigo, Angel, hasta los martes aburridos se convierten en aventuras.'},
  {e:'🌈',en:"You make my entire world brighter just by simply being in it.",es:'Haces mi mundo más brillante solo con estar en él.'},
  {e:'📖',en:"Every story you tell — I want to listen to it on repeat for the rest of my life.",es:'Cada historia que cuentas, quiero escucharla en repeat por el resto de mi vida.'},
  {e:'🎵',en:"Your voice is the melody I never knew I had been searching for all along.",es:'Tu voz es la melodía que no sabía que había estado buscando todo este tiempo.'},
  {e:'🌴',en:"You carry Mexico in your soul — warm, deep, vibrant, and endlessly beautiful.",es:'Llevas México en el alma — cálido, profundo, vibrante e infinitamente hermoso.'},
  {e:'💡',en:"You push me to grow into the best possible version of myself.",es:'Me empujas a crecer y convertirme en la mejor versión de mí mismo.'},
  {e:'🦋',en:"The way you evolve and transform with every chapter takes my breath away.",es:'La forma en que evolucionas con cada capítulo de tu vida me quita el aliento.'},
  {e:'🍀',en:"Being loved by you, Angel, is the single luckiest thing in my whole life.",es:'Ser amado por ti, Angel, es lo más afortunado de toda mi vida.'},
  {e:'🌊',en:"No matter where on Earth we are — you always feel like home.",es:'Sin importar dónde estemos en el mundo, tú siempre me haces sentir en casa.'},
  {e:'✨',en:"There is a specific kind of magic in you I can't explain — I just feel it everywhere.",es:'Hay un tipo de magia específica en ti que no puedo explicar — solo la siento en todas partes.'},
  {e:'🎯',en:"You know exactly who you are and that self-knowledge is the most attractive thing.",es:'Sabes exactamente quién eres y ese autoconocimiento es lo más atractivo.'},
  {e:'🌸',en:"Your gentleness with people who need it reveals the full size of your heart.",es:'Tu dulzura con quienes la necesitan revela el tamaño completo de tu corazón.'},
  {e:'🕯️',en:"In my darkest moments, you have always been the exact light I needed.",es:'En mis momentos más oscuros, siempre has sido la luz exacta que necesitaba.'},
  {e:'♾️',en:"25 years of Angel is only the beginning — I want every single chapter that comes next.",es:'25 años de Angel es solo el comienzo — quiero cada capítulo que venga después.'},
];
let opened=0;
function buildReasons(){
  const grid=document.getElementById('reasons-grid');
  reasons.forEach((r,i)=>{
    const c=document.createElement('div');c.className='reason-card';
    c.innerHTML=`<span class="reason-num">${i+1}</span><span class="reason-lock">🔒</span><span class="reason-emoji">${r.e}</span><span class="reason-text">${r.en}<br><br><em style="color:var(--gold-light);font-size:.53rem;">${r.es}</em></span>`;
    c.addEventListener('click',()=>{
      if(!c.classList.contains('opened')){
        c.classList.add('opened');opened++;
        document.getElementById('progress-text').textContent=`${opened} / 25 unlocked`;
        spawnFloat(c);
      }
    });
    grid.appendChild(c);
  });
}
buildReasons();
function spawnFloat(el){
  const h=document.createElement('span');h.className='float-heart';
  h.textContent=['❤️','💜','💛','💗','✨'][Math.floor(Math.random()*5)];
  const rc=el.getBoundingClientRect();
  h.style.left=(rc.left+rc.width/2)+'px';h.style.top=(rc.top+scrollY)+'px';h.style.position='absolute';
  document.body.appendChild(h);setTimeout(()=>h.remove(),3000);
}
 
/* ======================================================
   GAME: ANGEL CONSTELLATION HUNT
   ====================================================== */
const ANGEL=['A','N','G','E','L'];
const DECOYS=['B','C','D','F','H','I','J','K','M','O','P','Q','R','S','T','U','V','W','X','Z'];
 
const angelTraits={
  A:{en:"Adventurous soul — you face the unknown like it owes you something.",es:"Alma aventurera — enfrentas lo desconocido como si te lo debiera."},
  N:{en:"Noble heart — you give endlessly without ever keeping score.",es:"Corazón noble — das sin límites sin llevar la cuenta jamás."},
  G:{en:"Genuinely himself — what you see is always what you get, and it's everything.",es:"Genuinamente él mismo — siempre eres auténtico y eso lo es todo."},
  E:{en:"Enchanting presence — you walk into a room and something quietly shifts.",es:"Presencia encantadora — entras a una habitación y algo cambia silenciosamente."},
  L:{en:"Luminous — you carry a light inside you that no darkness has ever put out.",es:"Luminoso — llevas una luz dentro que ninguna oscuridad ha podido apagar jamás."}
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
  ANGEL.forEach(l=>{
    const el=document.getElementById(prefix+l);
    if(el)el.classList.remove('caught');
  });
}
 
function updateUI(){
  ANGEL.forEach(l=>{
    const el=document.getElementById('pl-'+l);
    if(el)el.classList.toggle('caught',caught.includes(l));
  });
  document.getElementById('next-target').textContent=curIdx<5?ANGEL[curIdx]:'✓';
  document.getElementById('score-disp').textContent=`${caught.length} / 5 caught`;
  for(let i=0;i<3;i++)document.getElementById('life-'+i).classList.toggle('lost',i>=lives);
}
 
function spawnStar(){
  if(gState!=='playing')return;
  const arena=document.getElementById('game-arena');
  const W=arena.clientWidth;
 
  // 40% chance correct letter, 60% decoy
  const isCorrect=Math.random()<0.4;
  const letter=isCorrect?ANGEL[curIdx]:DECOYS[Math.floor(Math.random()*DECOYS.length)];
 
  const star=document.createElement('div');
  star.className='falling-star'+(isCorrect?'':' decoy');
  star.textContent=letter;
  star.style.left=Math.max(4,Math.random()*(W-56))+'px';
 
  const dur=3.8+Math.random()*3.5;
  star.style.animationDuration=dur+'s';
 
  // Vary horizontal drift
  const drift=(Math.random()-.5)*60;
  star.style.setProperty('--drift',drift+'px');
 
  star.addEventListener('click',e=>{
    e.stopPropagation();
    if(gState!=='playing')return;
    star.style.pointerEvents='none';
    const arena=document.getElementById('game-arena');
    const rc=star.getBoundingClientRect(),arc=arena.getBoundingClientRect();
    const bx=rc.left-arc.left+22,by=rc.top-arc.top+22;
 
    if(isCorrect&&letter===ANGEL[curIdx]){
      // SUCCESS
      caught.push(letter);curIdx++;
      addBurst(arena,bx,by,'✨');
      star.remove();updateUI();
      if(curIdx>=5)endGame(true,'win');
    } else {
      // WRONG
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
const letterTxt=`Mi Angel,\n\nToday is June 29 — and the universe just turned 25 in the shape of you.\n\nI have been watching you move through this world and I still can't fully put into words what you are. You are something between a thunderstorm and a lullaby. Between fire and the most peaceful night sky I have ever seen.\n\nYou love like a Mexican summer — all warmth, all depth, no holding back. You carry your culture, your roots, your family in everything you do, and that groundedness makes you the most real and solid person I have ever known.\n\nAt 25, Angel, you are not just beginning — you are arriving. Fully yourself. Beautifully unfinished and perfectly whole at the exact same time.\n\nEn español, porque te lo mereces dos veces:\n\nAngel, hoy el universo cumple 25 en tu forma. Llevas en los ojos todo el cielo de México y en el corazón un calor que ningún invierno podría apagar. Eres de esas personas raras que dejan huella sin siquiera intentarlo, que cambian cuartos con solo entrar, que hacen que el tiempo valga más.\n\nFeliz cumpleaños, Angel. Que los próximos 25 sean todo lo que mereces — y más.\n\nHappy Birthday. I love you more than all the stars I just made you catch. 🌌`;
 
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