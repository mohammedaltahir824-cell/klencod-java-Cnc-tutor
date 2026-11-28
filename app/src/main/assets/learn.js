(function(){
const $=s=>document.querySelector(s);
const PRE=["10,90","20,71","30,94","40,0,,0,0,5","50,,3,,,,,,,1500"];
const D1=["60,0,,10,10","70,1,,,,-2,,,100"];
const LES=[
{k:'G90',a:'إحداثيات مطلقة: كل رقم هو مكان النقطة من نقطة الصفر',e:'Absolute: each number is a position from the zero point',s:'G90',d:[...D1,"80,1,,50,10,,,,100","90,1,,50,40,,,,100"]},
{k:'G91',a:'إحداثيات تزايدية: كل رقم هو المسافة من النقطة الحالية',e:'Incremental: each number is the distance from the current point',s:'G91',inc:1,d:["60,0,,10,10","70,1,,,,-2,,,100","80,1,,40,,,,,100","90,1,,,30,,,,100"]},
{k:'G71',a:'وحدات القياس ملّيمتر (G70 بوصة)',e:'Metric units, mm (G70 is inch)',s:'G71',n:1},
{k:'G94',a:'التغذية بالملّيمتر في الدقيقة (G95 ملّيمتر لكل لفة)',e:'Feed in mm per minute (G95 is mm per rev)',s:'G94',n:1},
{k:'M03',a:'تشغيل السبندل بالسرعة S',e:'Start the spindle at speed S',s:'M03  S1500',n:1},
{k:'M05',a:'إيقاف السبندل',e:'Stop the spindle',s:'M05',n:1},
{k:'M02',a:'نهاية البرنامج',e:'End of program',s:'M02',n:1},
{k:'G00',a:'حركة سريعة بدون قطع (الأداة في الهواء)',e:'Rapid move, no cutting (tool in the air)',s:'G00  X60 Y30',v:1,d:["60,0,,60,30","70,0,,20,50"]},
{k:'G01',a:'حركة خطية مع قطع، وتحتاج تغذية F',e:'Straight cutting move, needs feed F',s:'G01  X60 Y10 F100',v:1,d:[...D1,"80,1,,60,10,,,,100","90,1,,60,40,,,,100","100,1,,10,40,,,,100","110,1,,10,10,,,,100"]},
{k:'G02',a:'دائرة مع عقارب الساعة. X,Y النهاية، I,J بُعد المركز عن البداية',e:'Clockwise arc. X,Y end point, I,J centre offset from start',s:'G02  X40 Y40 I20 J0 F100',v:1,d:["60,0,,20,20","70,1,,,,-2,,,100","80,2,,40,40,,20,0,100"]},
{k:'G03',a:'دائرة عكس عقارب الساعة',e:'Counter-clockwise arc',s:'G03  X40 Y20 I20 J0 F100',v:1,d:["60,0,,20,40","70,1,,,,-2,,,100","80,3,,40,20,,20,0,100"]},
{k:'G28',a:'مرآة: X,Y = (0,1) حول x، (1,0) حول y، (1,1) الاتنين. وG28 لوحده يلغيها',e:'Mirror: X,Y = (0,1) about x, (1,0) about y, (1,1) both. Bare G28 cancels',s:'G28  X1 Y0',z:1},
{k:'M92',a:'بداية Subroutine (رقمها في I)',e:'Start subroutine (number in I)',s:'M92  I1',z:1},
{k:'M93',a:'نهاية Subroutine',e:'End subroutine',s:'M93  I1',z:1},
{k:'M94',a:'استدعاء Subroutine',e:'Call subroutine',s:'M94  I1',z:1},
{k:'G83',a:'ثقب متدرج: X عدد الثقوب، Z العمق، I,J المركز. وG80 يلغي الدورة',e:'Peck drilling: X holes, Z depth, I,J centre. G80 cancels the cycle',s:'G83  X(holes) Z(depth) I J F100',z:1},
{k:'G87',a:'فرز دائري: X قطر خارجي، Y قطر داخلي، Z العمق',e:'Dish milling: X outer dia, Y inner dia, Z depth',s:'G87  X16 Y10 Z-15 F100',z:1},
{k:'M06',a:'تغيير الأداة',e:'Tool change',s:'M06  I2 J8',z:1}];
const SX={
ar:{learn:'تعلّم',prac:'تدريب',sim:'المحاكي',run:'شغّل المثال',nx:'التالي',pv:'السابق',novis:'ما فيه حركة، الكود ده بيضبط الإعدادات.',soon:'محاكاته هتتضاف في مرحلة لاحقة.',score:'النتيجة',m1:'اختيار',m2:'كتابة',q1:'إيه الكود اللي معناه:',q2:'إيه الكود اللي عمل الحركة دي؟',chk:'تحقق',ok:'صح!',no:'غلط، الإجابة:',nq:'السؤال التالي',ph:'مثلاً G01'},
en:{learn:'Learn',prac:'Practice',sim:'Simulator',run:'Run example',nx:'Next',pv:'Back',novis:'No motion: this code sets a mode.',soon:'Its simulation comes in a later phase.',score:'Score',m1:'Choose',m2:'Type',q1:'Which code means:',q2:'Which code made this move?',chk:'Check',ok:'Correct!',no:'Wrong, the answer is',nq:'Next question',ph:'e.g. G01'}};
const tx=k=>SX[L][k];
const st=document.createElement('style');
st.textContent='.chips{display:flex;gap:6px;overflow-x:auto;direction:ltr;padding-bottom:6px}.chips button{min-width:58px;font-family:ui-monospace,Consolas,monospace}#lp p{margin:6px 0}.mu{color:var(--mu);font-size:13.5px}#lp button:disabled{opacity:1;color:var(--tx)}#lp code{display:block;direction:ltr;text-align:start;background:#10151a;border-radius:4px;padding:8px 10px;font:14px ui-monospace,Consolas,monospace}#ti{flex:1;min-width:0;background:#10151a;color:var(--tx);border:1px solid var(--ln);border-radius:6px;padding:9px;font:15px ui-monospace,Consolas,monospace;direction:ltr}';
document.head.appendChild(st);
const nav=document.createElement('nav');nav.style.cssText='display:flex;gap:6px;margin-bottom:10px';
const lp=document.createElement('section');lp.id='lp';
document.querySelector('header').after(nav);
$('#c1').closest('section').before(lp);
let tab='learn',li=0,mode='mc',q=null,sc={r:0,t:0},wr={},saved=rows;
const hide=(sel,on)=>{const e=$(sel);(e.closest('section')||e).style.display=on?'':'none'};
function demo(l,play){
  stop();
  const pre=PRE.slice();if(l.inc)pre[0]="10,91";
  rows=pre.concat(l.d||[]).map(fromStr);cur=0;render();run();
  if(l.d&&play)$('#play').click();
}
function showL(i,nd){
  li=i;const l=LES[i],ar=L==='ar';
  lp.innerHTML='<div class="chips">'+LES.map((m,j)=>'<button data-j="'+j+'"'+(j===i?' class="pri"':'')+'>'+m.k+'</button>').join('')+'</div>'
  +'<h2 style="font-size:28px;margin:10px 0 4px;color:var(--cut);direction:ltr;text-align:start;font-family:ui-monospace,Consolas,monospace">'+l.k+'</h2>'
  +'<p>'+(ar?l.a:l.e)+'</p><code>'+l.s+'</code>'
  +(l.z?'<p class="mu">'+tx('soon')+'</p>':l.n?'<p class="mu">'+tx('novis')+'</p>':'')
  +'<div class="bar"><button data-p="-1">'+tx('pv')+'</button>'+(l.d?'<button class="pri" data-r="1" style="flex:1">'+tx('run')+'</button>':'<span style="flex:1"></span>')+'<button data-p="1">'+tx('nx')+'</button></div>';
  if(!nd)demo(l,true);
}
function newQ(){
  const w=LES.map(l=>1+3*(wr[l.k]||0));let r=Math.random()*w.reduce((a,b)=>a+b),i=0;
  while(i<w.length-1&&(r-=w[i])>0)i++;
  const l=LES[i],vis=!!l.v&&Math.random()<.6;
  const o=[l.k].concat(LES.filter(m=>m!==l).sort(()=>Math.random()-.5).slice(0,3).map(m=>m.k)).sort(()=>Math.random()-.5);
  q={l,vis,o,done:false,pick:null};
  if(vis)demo(l,true);else demo({d:null},false);
  showQ();
}
function showQ(fb){
  const ar=L==='ar',l=q.l;
  let h='<div class="bar" style="justify-content:space-between;margin:0"><b>'+tx('score')+': '+sc.r+' / '+sc.t+'</b><button data-md="1">'+(mode==='mc'?tx('m2'):tx('m1'))+'</button></div>';
  h+='<p style="margin:10px 0">'+(q.vis?tx('q2'):tx('q1')+'<br><b>'+(ar?l.a:l.e)+'</b>')+'</p>';
  if(mode==='mc'){
    h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+q.o.map(k=>{
      const sty=q.done?(k===l.k?'border-color:var(--tool);':k===q.pick?'border-color:var(--er);':''):'';
      return '<button data-o="'+k+'" style="font-family:ui-monospace,Consolas,monospace;'+sty+'"'+(q.done?' disabled':'')+'>'+k+'</button>'}).join('')+'</div>';
  }else if(!q.done){
    h+='<div class="bar"><input id="ti" placeholder="'+tx('ph')+'" autocomplete="off"><button class="pri" data-c="1">'+tx('chk')+'</button></div>';
  }
  if(fb)h+='<p style="font-weight:600;color:'+(fb===tx('ok')?'var(--tool)':'var(--er)')+'">'+fb+'</p><button class="pri" data-nq="1" style="width:100%">'+tx('nq')+'</button>';
  lp.innerHTML=h;
}
function ans(v){
  if(q.done)return;q.done=true;q.pick=v;
  const nz=s=>String(s).toUpperCase().replace(/\s/g,'').replace(/^([GM])0*(\d)/,'$1$2');
  const ok=nz(v)===nz(q.l.k);sc.t++;
  if(ok)sc.r++;else wr[q.l.k]=(wr[q.l.k]||0)+1;
  showQ(ok?tx('ok'):tx('no')+' '+q.l.k);
}
lp.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.j!==undefined)showL(+d.j);
  else if(d.p)showL((li+ +d.p+LES.length)%LES.length);
  else if(d.r)demo(LES[li],true);
  else if(d.o)ans(d.o);
  else if(d.c){const v=$('#ti').value.trim();if(v)ans(v)}
  else if(d.nq)newQ();
  else if(d.md){mode=mode==='mc'?'ty':'mc';showQ()}
};
function paint(){
  nav.innerHTML=['learn','prac','sim'].map(n=>'<button data-t="'+n+'" style="flex:1"'+(n===tab?' class="pri"':'')+'>'+tx(n)+'</button>').join('');
}
function setTab(n){
  stop();
  if(tab==='sim')saved=rows;
  tab=n;const sim=n==='sim';
  hide('#hint',sim);hide('#warn',sim);hide('#tb',sim);
  lp.style.display=sim?'none':'';
  if(sim){rows=saved;cur=0;render();run()}
  else if(n==='learn')showL(li);
  else newQ();
  paint();
}
nav.onclick=e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.t)};
$('#lang').addEventListener('click',()=>{
  paint();
  if(tab==='learn')showL(li,true);
  else if(tab==='prac')showQ();
});
setTab('learn');
})();