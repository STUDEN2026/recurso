(function(){
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s), b=document.body;
const menu=$('#menu'), col=$('#collapse');
const close=()=>{b.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.onclick=()=>menu.setAttribute('aria-expanded',b.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
all('#side a').forEach(a=>a.addEventListener('click',close));
col.onclick=()=>{const c=b.classList.toggle('collapsed');col.setAttribute('aria-pressed',c);col.setAttribute('aria-label',c?'Expandir menú':'Contraer menú')};
const say=(el,text,ok)=>{el.textContent=text;el.className='fb '+(ok?'good':'bad')};
all('.match').forEach(m=>m.querySelector('.check').onclick=()=>{const s=[...m.querySelectorAll('select')];let n=0;s.forEach(x=>{const ok=x.value===x.dataset.ok;x.style.borderColor=ok?'#2E7D4F':'#A4352A';if(ok)n++});say(m.querySelector('.fb'),n+' de '+s.length+' correctas. '+(n===s.length?'Muy bien.':'Revisa las marcadas en rojo e inténtalo otra vez.'),n===s.length)});
if($('#grade')){const q=all('#quiz fieldset');
$('#grade').onclick=()=>{let n=0;q.forEach(f=>{const c=f.querySelector('input:checked'),ok=!!c&&c.value===f.dataset.ok;if(ok)n++;say(f.querySelector('.fb'),!c?'Falta responder esta pregunta.':(ok?'Correcto. ':'Todavía no. ')+(ok?f.dataset.fb:'Repasa el contenido y prueba de nuevo.'),ok)});$('#score').textContent='Resultado: '+n+' de '+q.length+'.'};
$('#reset').onclick=()=>{all('#quiz input').forEach(i=>i.checked=false);all('#quiz .fb').forEach(p=>p.textContent='');$('#score').textContent=''}}
if($('#drop')){const path=$('#path'),drop=$('#drop'),cap=$('#caption'),len=path.getTotalLength();
const T=['1. La lluvia cae sobre las montañas.','2. El agua baja por las pendientes y forma quebradas.','3. Las quebradas alimentan un río que cruza las llanuras.','4. El río desemboca en el mar. Toda el área que le aportó agua es su cuenca.'];
let t=0,run=null;const draw=()=>{const p=path.getPointAtLength(len*t);drop.setAttribute('cx',p.x);drop.setAttribute('cy',p.y);cap.textContent=T[Math.min(3,Math.floor(t*3.001))]};
const stop=()=>{clearInterval(run);run=null;$('#play').textContent='Reproducir'};
$('#play').onclick=()=>{if(run)return stop();if(t>=1)t=0;$('#play').textContent='Pausar';run=setInterval(()=>{t=Math.min(1,t+.005);draw();if(t>=1)stop()},50)};
$('#step').onclick=()=>{stop();t=t>=.999?0:Math.min(1,(Math.floor(t*3.001)+1)/3);draw()};
const sp=$('#speak');if(!('speechSynthesis' in window)){sp.hidden=true}else{sp.onclick=()=>{if(speechSynthesis.speaking){speechSynthesis.cancel();sp.textContent='Escuchar la explicación';return}const u=new SpeechSynthesisUtterance(T.join(' '));u.lang='es-ES';u.onend=()=>sp.textContent='Escuchar la explicación';sp.textContent='Detener la voz';speechSynthesis.speak(u)};window.addEventListener('pagehide',()=>speechSynthesis.cancel())}}
})();
(function(){
const all=s=>[...document.querySelectorAll(s)];
all('.spot').forEach(b=>b.onclick=()=>{all('.spot').forEach(x=>x.setAttribute('aria-pressed',x===b));document.getElementById('info').textContent=b.dataset.info});
all('.flip').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
let seen=[];try{seen=JSON.parse(localStorage.getItem('sellos'))||[]}catch(e){}
const page=location.pathname.split('/').pop().replace('.html','');
if(['contenido','recursos','actividades','evaluacion'].includes(page)&&!seen.includes(page)){seen.push(page);try{localStorage.setItem('sellos',JSON.stringify(seen))}catch(e){}}
const paint=()=>{const li=all('.route li');if(!li.length)return;li.forEach(x=>{const ok=seen.includes(x.dataset.k);x.classList.toggle('done',ok);x.querySelector('em').textContent=ok?'Sellado':'Por visitar'});document.getElementById('stamps').textContent=seen.length+' de 4 paradas selladas.'};
paint();const w=document.getElementById('wipe');if(w)w.onclick=()=>{seen=[];try{localStorage.removeItem('sellos')}catch(e){}paint()};
})();
