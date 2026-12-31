'use strict'
window.Lab=(()=>{
 const all={},$=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),esc=t=>String(t??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
 const names={sci:'科学',phy:'物理',chem:'化学',math:'数学',bio:'生物',geo:'地理',cn:'语文',en:'英语',his:'历史',pol:'政治'}
 const number8=v=>String(v??'').replace(/(\d)(?:e|E)([+\-]?\d+)\b/g,(_,n,a)=>n+' × 10'+String(+a).replace(/[-0-9]/g,m=>m==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+m]))
 const copy=v=>JSON.parse(JSON.stringify(v)),owner=Object.prototype.hasOwnProperty
 let rack='',rackGroup=0,rackPage=0,rackQuery='',paperId='',recipe=null,restoreIndex=0
 let readNow12=null
 let last9=null,orig8=null,entry8=null;const startID=location.hash.slice(1);const storeKey=()=>o.id+(recipe&&recipe[0]===o.id?'_'+paperId+(orig8?'_orig':'_ext'):'')
 let collapsed={}, caseName="",activeCase=-1,hotkey="",pendingSave=0
 let o,s,hist=[],records=[],frame=0,prev=0,pace=1,at=null,lastForm='',lastFormula='',lastRead='',svg,edit=null,clearTimer=0,cached={}
 const qs=new URLSearchParams(location.search),from=qs.get('back')||''
 const back=window.PUBLIC8&&!/^atlas\.html#[pjs]-\w+\/\d+$/.test(from)?'index.html#'+(qs.has('q')?'q/'+(qs.get('q')||'j')[0]:'lab/'+(qs.get('lev')||'j')):/^(?:index|books|exam|atlas)\.html(?:#[a-zA-Z0-9_\/-]*)?$/.test(from)?from:'index.html'
 function add(v){if(owner.call(all,v.id))throw Error('实验编号重复');all[v.id]=v}
 const list=sub=>Object.values(all).filter(m=>m.sub===sub)
 const button=(t,k,cl='')=>'<button type="button" data-op="'+k+'" class="'+cl+'">'+esc(t)+'</button>'
 function boot(){
  document.title='学科实验室 · 初等教育知识引导'
  const h='<header><div class="wrap top"><a id="back" href="'+esc(back)+'">‹ 返回</a><b>学科实验室</b><a href="index.html">首页</a></div></header>'+
  '<main class="wrap"><nav><select id="subject" aria-label="选择学科">'+Object.entries(names).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select><select id="experiment" aria-label="选择实验"></select>'+button('目录','menu')+'<button id="learn9" type="button">讲练</button></nav>'+
  '<div class="question"><h1 id="ask"></h1><span id="num"></span></div>'+
  '<div id="problem7"></div><div id="cases"></div><div id="caseNote"></div><section id="capture11" hidden></section>'+
  '<div class="workspace"><div class="work"><section id="canvas"><div class="tools" id="tools"></div><div id="rack" hidden></div><div id="hotbar"></div><label id="pan6"><span>左右移图</span><input type="range" min="0" max="100" value="0" aria-label="左右移图"></label><div id="board"></div><div id="status"></div><div id="read"></div></section>'+
  '<div id="guide"></div><div class="explain"><div id="formula"></div><div id="note"></div></div></div>'+
  '<aside><div class="controlTitle"><h2>动手操作</h2>'+button('记一组','record','save')+'</div><div id="control"></div><div id="keypad"></div></aside></div>'+
  '<div id="reverse16"></div><div id="compare9"></div><div id="study9"></div>'+
  '<details id="book"><summary>实验记录 <span></span></summary><div id="entries"></div></details><div id="related"></div>'+
  '<details id="src"><summary>模型说明与参考</summary><div id="refs"></div></details></main>'+
  '<dialog><div class="controlTitle"><h2>全部实验</h2>'+button('关闭','close')+'</div><div id="menu"></div></dialog><div id="message" role="status" hidden></div>'
  document.body.innerHTML=h+'<dialog id="picker7"></dialog>'
  $('#picker7').addEventListener('close',()=>{$('#picker7').innerHTML=''})
  paperId=qs.get('q')||'';recipe=recipes7[paperId]
  if(recipe&&recipe[0]!==location.hash.slice(1))recipe=null
  

  window.navBack=()=>{if($('#picker7').open)return $('#picker7').close();if($('dialog').open)return $('dialog').close();if(document.body.classList.contains('focus'))return wide();location.href=back}
  $('#subject').onchange=e=>select(list(e.target.value)[0].id)
  $('#experiment').onchange=e=>select(e.target.value)
  Directory8($('#menu'),{mode:qs.has('catalog')?'q':qs.has('study')?'practice':'lab',level:paperId[0]})
  document.addEventListener('click',e=>{let b=e.target.closest('button[data-op]');if(b&&!b.disabled)op(b.dataset.op)})
  document.addEventListener('visibilitychange',()=>{if(document.hidden){persist();cancelAnimationFrame(frame);frame=prev=0}else clock()})
  window.addEventListener('pagehide',persist)
  window.addEventListener('hashchange',mount)
  window.addEventListener('resize',fit);document.fonts?.ready.then(fit)
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('dialog').open&&document.body.classList.contains('focus'))wide()})
  let c=$('#control')
  c.addEventListener('pointerdown',e=>{if(e.target.type==='range')checkpoint()})
  c.addEventListener('keydown',e=>{if(e.target.type==='range'&&!e.repeat)checkpoint();if(e.target.type==='text'&&e.key==='Enter')e.target.blur()})
  c.addEventListener('input',e=>{if(e.target.type==='range')change(e.target.dataset.k,+e.target.value)})
  c.addEventListener('change',e=>{let i=e.target;if(i.type==='range')return;checkpoint();change(i.dataset.k,i.type==='text'?i.value:+i.value)})
  c.addEventListener('focusin',e=>{if(e.target.type==='text')edit=e.target})
  $('#keypad').onpointerdown=e=>{if(e.target.closest('[data-char]'))e.preventDefault()}
  $('#keypad').onclick=e=>{
   const b=e.target.closest('[data-char]');if(!b)return
   let i=edit||$('#control input[type=text]');if(!i)return
   i.focus({preventScroll:true});let a=i.selectionStart,z=i.selectionEnd,k=b.dataset.char
   if(k==='绘制'){i.blur();return}
   if(k==='清空')i.value=''
   else if(k==='退格')i.setRangeText('',a===z?Math.max(0,a-1):a,z,'end')
   else if(i.value.length<104)i.setRangeText(k,a,z,'end')
   i.dispatchEvent(new Event('change',{bubbles:true}))
  }
  $('#pan6 input').oninput=e=>{let b=$('#board');b.scrollLeft=(b.scrollWidth-b.clientWidth)*e.target.value/100}
  mount()
  if(qs.has('menu'))op('menu')
  if(qs.has('catalog'))op('menu')
  $('#hotbar').addEventListener('pointerdown',toolDown)
  $('#hotbar').addEventListener('pointermove',toolMove)
  $('#hotbar').addEventListener('pointerup',toolUp)
  $('#hotbar').addEventListener('pointercancel',()=>{pickTool=null;$('#ghost')?.remove()})
 }
 let pickTool=null
 function toolDown(e){
  let el=e.target.closest('[data-kit]');if(!el||e.button>0||at)return
  e.preventDefault();pickTool={idx:+el.dataset.kit,id:e.pointerId,x:e.clientX,y:e.clientY,txt:el.textContent}
  $('#hotbar').setPointerCapture(e.pointerId)
 }
 function toolMove(e){
  let k=pickTool;if(!k||e.pointerId!==k.id||Math.hypot(k.x-e.clientX,k.y-e.clientY)<6)return
  let el=$('#ghost');if(!el){el=document.createElement('b');el.id='ghost';el.textContent=k.txt;document.body.appendChild(el)}
  el.style.left=e.clientX+'px';el.style.top=e.clientY+'px'
 }
 function toolUp(e){
  let k=pickTool;if(!k||k.id!==e.pointerId)return
  let pt=point(e);$('#ghost')?.remove();pickTool=null;checkpoint();$('#find7')?.blur()
  o.change(s,'tool',k.idx)
  if(pt.x>=0&&pt.x<=600&&pt.y>=0&&pt.y<=svg.viewBox.baseVal.height&&o.drop)o.drop(s,pt.x,pt.y)
  draw()
 }
 function draft(){
  if(!o||!o.editor||recipe&&recipe[0]===o.id)return
  try{let snapshot=copy(s);snapshot.running=false;delete snapshot.drag;delete snapshot.anchor;localStorage.setItem('xueke-lab:draft:'+o.id,JSON.stringify(snapshot))}catch{}
 }
 function chooseCase(j){
  if(!o.cases?.[j])return
  checkpoint();activeCase=j;s.running=false
  o.action(s,o.cases[j][1]);s._case=j;presentCase();draw()
 }
 function presentCase(){
  let c=o.cases||[]
  let chips=c.map((r,j)=>'<button data-op="case:'+j+'" aria-pressed="'+(j===activeCase)+'">'+esc(r[0])+'</button>')
  $('#cases').innerHTML=chips.slice(0,8).join('')+(chips.length>8?'<select id="variant" aria-label="选择实验"><option value="">选择实验与变式</option>'+c.map((r,i)=>'<option value="'+i+'" '+(activeCase===i?'selected':'')+'>'+esc(r[0])+'</option>').join('')+'</select>':'')
  if(c.length>8){
   let j=c.findIndex(v=>v[0].startsWith('空白'))
   $('#cases').insertAdjacentHTML('beforeend',(j>=0?button('空白台','case:'+j,'blank7'):'')+button('查找 · '+c.length,'lookup','look'))
  }
  if($('#variant'))$('#variant').onchange=e=>{if(e.target.value!=='')chooseCase(+e.target.value)}
  $('#caseNote').textContent=activeCase>=0?c[activeCase]?.[2]||'':''
  if(orig8){
   const sol=window.Answers8?.[paperId]
   $('#guide').innerHTML='<b>动手改一改</b> '+esc(orig8.vary)+'<details class="verify8"><summary>核对解析 · 对照初始条件</summary><strong>'+esc(orig8.check)+'</strong>'+(sol?'<p><b>参考答案</b> '+esc(sol[0])+'</p><p><b>想一想</b> '+esc(sol[1])+'</p><p><b>原题解析</b> '+esc(sol[2])+'</p>':'')+'</details>'
  }else if(recipe&&recipe[0]===o.id)$('#guide').innerHTML='<b>对照原题</b> '+esc((recipe[2]&&!recipe[2]._variant?'已代入题目中的部分数据，未给条件沿用模型示例。':'保留题目的核心原理。模型用的是示例参数，须根据原题核对或调整。')+o.hint)
 }

 function wide(){document.body.classList.toggle('focus');$('#pan6 input').value=0;$('#board').scrollLeft=0;fit();$('#wide').textContent=document.body.classList.contains('focus')?'收起':'大图';window.scrollTo(0,0)}
 function select(id){if($('dialog').open)$('dialog').close();if(o?.id===id)return;if(recipe||qs.has('case')){location.href='index.html?lab&lev='+encodeURIComponent(paperId[0]||qs.get('lev')||'j')+'#'+id;return}history.replaceState(null,'','#'+id);mount()}
 function persist(){if(!o)return;draft();try{localStorage.setItem('xueke-lab:log:'+storeKey(),JSON.stringify(records))}catch{notify('设备储存空间不足，记录只在本页保留')}}
 function mount(){
  $('#message').hidden=true;if(o){persist();cached[o.id]={s,hist};s.running=false}
  cancelAnimationFrame(frame);frame=prev=0;at=null;edit=null;pace=1;collapsed={};hotkey="";lastForm=lastFormula=lastRead=''
  let id=location.hash.slice(1)
  o=owner.call(all,id)?all[id]:all.impact
  entry8=recipe&&recipe[0]===id&&window.Cases8?.[paperId]
  orig8=entry8&&qs.get('extend')!=='1'?entry8:null
  if(orig8){
    const m=orig8
    o={id,sub:o.sub,pattern:o.pattern,refs:o.refs,title:m.title,ask:m.title,hint:m.vary,init:()=>copy(typeof m.defaults==='function'?m.defaults():m.defaults||{}),
       draw(x){const d=m.draw(x);d.controls=d.controls||(typeof m.controls==='function'?m.controls(x):m.controls)||[];return d}}
    for(let k of ['change','action','tick','step','manual','height','smooth','pointer'])if(m[k]!=null)o[k]=m[k]
  }
  s=cached[o.id]?.s||o.init();hist=cached[o.id]?.hist||[]
  if(!cached[o.id]&&recipe&&recipe[0]===o.id)loadRecipe()
  else if(o.editor&&!cached[o.id]){
   try{let prev=JSON.parse(localStorage.getItem('xueke-lab:draft:'+o.id)||'null');if(prev){prev.running=false;o.draw(prev);s=prev}}catch{}
  }
  if(!cached[o.id]&&!recipe&&startID===id&&qs.has('case')&&o.cases?.[+qs.get('case')]){
    const n=+qs.get('case')
    s=o.init();o.action(s,o.cases[n][1]);s._case=n;s.running=false
  }
  rack='';rackPage=0;rackGroup=0;rackQuery='';$('#rack').hidden=true;$('#rack').innerHTML=''
  $('#problem7').innerHTML=recipe&&recipe[0]===o.id?paperBanner():'';activeCase=s._case??-1;presentCase()
  records=[]
  try{let arr=JSON.parse(localStorage.getItem('xueke-lab:log:'+storeKey())||'[]');if(Array.isArray(arr))records=arr.slice(0,12)}catch{}
  document.body.classList.remove('focus');document.body.dataset.id=o.id;document.title=o.title+' · 学科实验室'
  if(['chembench','chemstudio'].includes(o.id))$('#canvas').append($('#formula'))
  else $('.explain').prepend($('#formula'))
  if(window.Portal16&&window.Index8){
   const params=new URLSearchParams(location.search),level=params.get('lev')
   const links=Index8.labs.flatMap(([levels,s,id,b],j)=>id===o.id?['j','s'].filter(v=>levels.includes(v)&&(!level||level===v)).map(v=>Portal16(v+'-'+s,'m'+j).replace('同考点模拟题',(v==='s'?'高考':'中考')+' · 同考点模拟题')):[]).filter(Boolean)
   $('#reverse16').innerHTML=links.join('')
  }
  $('#subject').value=o.sub
  const ls=list(o.sub);$('#experiment').innerHTML=ls.map(v=>'<option value="'+v.id+'">'+esc(v.title)+'</option>').join('')
  $('#experiment').value=o.id
  if(orig8)$('#experiment').selectedOptions[0].textContent=o.title
  $('#ask').textContent=o.ask;$('#num').textContent=names[o.sub]+'　/　'+(ls.indexOf(all[o.id])+1)+' · '+ls.length
  if(!recipe||recipe[0]!==o.id)$('#guide').innerHTML='<b>试一试</b> '+esc(o.hint)
  $('#tools').innerHTML=(o.tick&&!o.manual?button('▶ 开始','play','primary')+button('步进','step')+button('1×','pace'):'')+button('撤销','undo')+button('复位','reset')+'<button id="wide" data-op="wide">大图</button>'
  let h=o.height||360
  $('#board').innerHTML='<svg id="scene" width="600" height="'+h+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 '+h+'" aria-label="'+esc(o.title)+'" font-size="21" fill="#19292c"></svg>'
  svg=$('#scene');svg.onpointerdown=down;svg.onpointermove=move;svg.onpointerup=up;svg.onpointercancel=up;svg.onlostpointercapture=up
  $('#book').open=false;$('#src').open=false;$('#formula').innerHTML=''
  $('#keypad').innerHTML=!orig8&&o.id==='plot'?('<div class="pad">'+['x','y','a','=','^','+','-','*','/','(',')','pi','sin(','cos(','sqrt(','abs(','ln(','exp(','tan(','log(','退格','清空','绘制'].map(k=>'<button data-char="'+k+'">'+k+'</button>').join('')+'</div>'):''
  const links=[]
  const here=entry8?paperId[0]+'-'+o.sub:'',ix=LINKS[here]?.q?.[paperId]?.[2]
  if(ix&&LINKS[here].nodes[ix])links.push('<a href="index.html#node/'+here+'/'+ix.slice(1).replace('-','/')+'">本题考点 · '+esc(LINKS[here].nodes[ix][0])+' ›</a>')
  for(let l of ['j','s','p']){
   const c=l+'-'+o.sub,g=LINKS[c];if(!g)continue
   for(let [k,n] of Object.entries(g.nodes).filter(([k,n])=>(here!==c||k!==ix)&&o.pattern.test(n[0])&&(!entry8||c===here)).slice(0,7)){
    let t=({p:'小学',j:'初中',s:'高中'})[l]+' · '+n[0]
    links.push('<a href="index.html#node/'+c+'/'+k.slice(1).replace('-','/')+'">'+esc(t)+' ›</a>')
   }
  }
  $('#related').innerHTML=links.length?'<h3>回到知识点</h3>'+links.join(''):'<a href="index.html#models/'+o.sub+'">查看'+names[o.sub]+'动态图解 ›</a>'
  if(o.sub==='sci')$('#related').innerHTML='<a href="index.html?lab&menu&lev=p#water8">继续小学科学探究 ›</a>'
  if(window.PUBLIC8){
   const lev=paperId[0]||qs.get('lev')||'j'
   $('#related').innerHTML='<a href="index.html#maps/'+esc(lev)+'">打开学科知识地图 ›</a>'
   const group=LINKS[lev+'-'+o.sub]
   if(group){
    const links=Object.entries(group.nodes).filter(([key,n])=>(key===ix||o.pattern.test(n[0]))&&n[3]?.length).sort((a,b)=>+(b[0]===ix)-+(a[0]===ix)).slice(0,5).map(v=>v[1])
    for(const n of links)$('#related').insertAdjacentHTML('beforeend','<a href="atlas.html#'+lev+'-'+o.sub+'/'+Number(n[3][0])+'">'+esc(n[0])+' ›</a>')
   }
  }
  $('#refs').innerHTML='<p>自由搭建台会在本机记住最近布置。记一组可保存多个方案，复位后仍能恢复。力学台使用 Planck.js（MIT）。本页为教学模型。读数来自图中设定，数值模拟有近似，不能代替实际测量。化学仅供屏幕探究。参考网页需联网打开。</p>'+(o.refs||[]).map(a=>'<a href="'+esc(a[1])+'">'+esc(a[0])+' ↗</a>').join('')+'<p>交互设计参考了两段视频中的作图、接线和仪器操作方式。</p><a href="https://www.bilibili.com/video/BV13e4x6FE1r/">试卷配图风格的物理实验室 ↗</a><a href="https://www.bilibili.com/video/BV1NkyvzqEwH/">数理化实验演示 ↗</a>'
  $('#control').innerHTML='';$('#hotbar').classList.remove('fold','more','shut');$('#rack').className='';$('#hotbar').innerHTML='';$('#status').textContent='';logs();draw();window.scrollTo(0,0)
  readNow12=()=>{
    let params=[]
    for(let [type,k,t,a,b,step,unit] of last9.controls||[]){
     if(type==='text')params.push([t,String(s[k]??'')])
     if(type==='range')params.push([t,number8(typeof s[k]==='number'?+s[k].toPrecision(6):s[k])+(unit||'')])
     if(type==='choose')params.push([t,a[s[k]]??s[k]])
    }
    if(!orig8){
     if(o.id==='hiscanal')params.push(['连通河段',s.links.map(Number).join('')])
     if(o.id==='polmeet')params.push(['入选项目',s.on.map(Number).join('')])
     if(o.id==='enagree')params.push(['修饰数量',s.m],['主谓一致',s.v===s.n?'是':'否'])
     if(o.id==='extraclause')params.push(['关系代词',s.choice===0?'which':'其他'])
    }
    return {params,read:(last9.read||[]).map(([k,v])=>[k,number8(v)]),label:o.cases?.[activeCase]?.[0]||o.title,info:last9.status||''}
  }
  Study9.mount(o.id,qs,id===startID,entry8?paperId:'',!!orig8,readNow12,probe=>{
   checkpoint();loadRecipe()
   if(o.change)o.change(s,probe.k,probe.b);else s[probe.k]=probe.b
   s.running=false;draw()
   const hit=Array.from($('#read').children).find(n=>n.querySelector('small').textContent===probe.name)
   if(hit)hit.classList.add('target10')
  },()=>records)
 }
 function checkpoint(){
  let snap=copy(s);snap.running=false
  if(JSON.stringify(hist[hist.length-1])!==JSON.stringify(snap))hist.push(snap)
  if(hist.length>32)hist.shift()
 }
 function change(k,v){if(o.change)o.change(s,k,v);else s[k]=v;draw()}
 function point(e){
  let p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY
  return p.matrixTransform(svg.getScreenCTM().inverse())
 }
 function touch(e,phase){
  let p=point(e)
  o.pointer(s,at.key,p.x,p.y,phase);draw()
 }
 function down(e){
  let g=e.target.closest('[data-hit]');if(!g||!o.pointer||at||e.button>0)return
  e.preventDefault();checkpoint();at={key:g.dataset.hit,id:e.pointerId};svg.setPointerCapture(e.pointerId);touch(e,'down')
 }
 function move(e){if(at&&at.id===e.pointerId)touch(e,'move')}
 function up(e){if(at&&at.id===e.pointerId){touch(e,'up');at=null;if(o.editor&&!s.running){clearTimeout(pendingSave);pendingSave=setTimeout(draft,450)}}}
 function op(key){
  let [k,a,v]=key.split(':')
  switch(k){
   case 'lookup':return pickCase()
   case 'pickcase':$('#picker7').close();return chooseCase(+a)
   case 'paperlist':if($('dialog').open)$('dialog').close();return browse7()
   case 'reload7':checkpoint();loadRecipe();draw();return
   case 'scan7':return scan7()
   case 'page7':rackPage+=+a;rack='';return draw()
   case 'fold7':$('#rack').classList.toggle('tiny');$('#hotbar').classList.toggle('shut');$('[data-op=fold7]').textContent=$('#rack').classList.contains('tiny')?'展开器材':'收起';return
   case 'morekit':$('[data-op=morekit]').textContent=$('#hotbar').classList.toggle('more')?'常用':'更多';return
   case 'foldkit':$('[data-op=foldkit]').textContent=$('#hotbar').classList.toggle('fold')?'展开工具':'收起工具';return
   case 'case':return chooseCase(+a)
   case 'section':collapsed[a]=!collapsed[a];form(o.draw(s).controls||[]);return
   case 'kit':checkpoint();return change('tool',+a)
   case 'wide':return wide()
   case 'pick':return select(a)
   case 'menu':if($('#menu [data-code=practice][aria-pressed=true]'))Directory8($('#menu'),{mode:'practice',level:$('#menu .stage8 [aria-pressed=true]')?.dataset.code||'j'});$('dialog').showModal();return
   case 'close':return $('dialog').close()
   case 'reset':checkpoint();if(recipe&&recipe[0]===o.id)loadRecipe();else s=o.init();pace=1;collapsed={};break
   case 'undo':if(hist.length)s=hist.pop();break
   case 'play':if(!s.running)checkpoint();s.running=!s.running;break
   case 'step':checkpoint();s.running=true;o.tick(s,(o.step||1/30)*pace);s.running=false;break
   case 'pace':pace=pace===1?.5:pace===.5?.25:pace===.25?.1:1;break
   case 'change':checkpoint();return change(a,+v)
   case 'act':checkpoint();o.action?.(s,key.slice(4));break
   case 'record':{
    if(records.length>=12)return notify('最多保留 12 组，请先删除一组')
    let snap=copy(s);snap.running=false
    records.unshift({...readNow12(),state:snap,date:new Date().toLocaleTimeString('zh-CN',{hour12:false})})
    logs();persist();return notify('已记下这组数据，可在实验记录中恢复')
   }
   case 'load':checkpoint();s=copy(records[+a].state);$('#canvas').scrollIntoView({block:'start'});break
   case 'del':records.splice(+a,1);persist();return logs()
  }
  draw()
 }
 function logs(){
  $('#book summary span').textContent=records.length+' 组'
  $('#entries').innerHTML=records.map((r,j)=>'<div class="snapshot"><div><b>'+esc(r.date)+' '+esc(r.label||'')+'</b>　'+r.read.map(([k,v])=>'<span>'+esc(k)+' '+esc(v)+'</span>').join('')+'</div><div>'+button('恢复','load:'+j)+button('删除','del:'+j)+'</div></div>').join('')||'<p>点「记一组」保存当前读数和设置。改变条件再记一组，就能在这里比较。复位不会清除记录。</p>'
 }
 function notify(t){clearTimeout(clearTimer);$('#message').hidden=false;$('#message').textContent=t;clearTimer=setTimeout(()=>$('#message').hidden=true,2100)}
 function clock(){
  if(!s.running)prev=0
  if(frame||!s.running||!o.tick||document.hidden)return
  if(!prev)prev=performance.now();frame=requestAnimationFrame(run)
 }
 function run(time){
  if(!s.running||document.hidden){frame=prev=0;return}
  let dt=time-prev
  if(dt<(o.smooth?13:27)){frame=requestAnimationFrame(run);return}
  prev=time;frame=0;o.tick(s,Math.min(.075,dt*.001)*pace);draw(true)
 }
 function form(data){
  let code=JSON.stringify(data)
  if(code!==lastForm){
   let html=data.map(([type,key,t,a,b,step,unit],i)=>{
    if(type==='section'){
     if(!(key in collapsed))collapsed[key]=!a
     return '<button type="button" class="filterHead" data-op="section:'+key+'"><b>'+esc(t)+'</b><i>⌄</i></button>'
    }
    if(type==='button')return '<button data-op="act:'+esc(key)+'" data-ix="'+i+'">'+esc(t)+'</button>'
    let head='<label class="'+type+'"><span>'+esc(t)+'</span>'
    if(type==='choose'||type==='tools'){
     let short=type==='tools'||(a.length<=4&&a.join('').length<=15)||o.id==='wires'&&key==='tool'
     return head+(short?'<div class="seg">'+a.map((label,j)=>'<button data-op="change:'+key+':'+j+'" data-ix="'+i+'" data-val="'+j+'">'+esc(label)+'</button>').join('')+'</div>':'<select data-k="'+key+'">'+a.map((x,j)=>'<option value="'+j+'">'+esc(x)+'</option>').join('')+'</select>')+'</label>'
    }
    if(type==='text')return head+'<input type="text" maxlength="110" data-k="'+key+'" aria-label="'+esc(t)+'" autocomplete="off" placeholder="'+esc(a)+'"></label>'
    return head+'<output></output><input aria-label="'+esc(t)+'" type="range" data-k="'+key+'" min="'+a+'" max="'+b+'" step="'+step+'"></label>'
   }).join('')
   let root=$('#control')
   if(lastForm!==html){
    let d=document.createElement('div');d.innerHTML=html
    let children=Array.from(d.children)
    for(let j=0;j<children.length;j++){
     let n=children[j],old=root.children[j],shape=n.outerHTML
     if(!old)root.append(n)
     else if(old.dataset.shape!==shape){
      if(old.matches('label.range')&&n.matches('label.range')&&old.querySelector('input').dataset.k===n.querySelector('input').dataset.k){
       let a=old.querySelector('input'),b=n.querySelector('input')
       for(let q of ['min','max','step'])if(a[q]!==b[q])a[q]=b[q]
       old.querySelector('span').textContent=n.querySelector('span').textContent
      }else if(old.tagName==='BUTTON'&&n.tagName==='BUTTON'&&old.dataset.op===n.dataset.op)old.textContent=n.textContent
      else if(old.matches('label.text')&&n.matches('label.text')&&old.querySelector('input').dataset.k===n.querySelector('input').dataset.k){}
      else old.replaceWith(n)
     }
     root.children[j].dataset.shape=shape
    }
    while(root.children.length>children.length)root.lastChild.remove()
   }
   lastForm=code
  }
  let els=$('#control').children,hide=false
  data.forEach(([type,k,t,a,b,step,unit],i)=>{
   let el=els[i]
   if(type==='section'){el.hidden=false;hide=collapsed[k];el.setAttribute('aria-expanded',!hide);return}
   el.hidden=hide
   if(type==='button'){el.disabled=!!a;return}
   let input=el.querySelector('input,select')
   if(input&&(type!=='text'||input!==document.activeElement)&&input.value!==String(s[k]))input.value=s[k]??''
   if(type==='range')el.querySelector('output').textContent=String(typeof s[k]==='number'?+s[k].toFixed(3):s[k])+(unit||'')
   if((type==='choose'||type==='tools')&&!input)el.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===+s[k]))
  })
 }
 function fit(){
  let el=$('#formula'),eq=el?.querySelector('.katex')
  if(!eq)return
  el.style.fontSize=''
  let box=el.parentElement,w=box.clientWidth-12
  if(box.id!=='canvas'&&getComputedStyle(box).display==='flex')w=Math.min(w*.6,w-188)
  if(eq.scrollWidth>w||el.scrollWidth>w){
   let px=parseFloat(getComputedStyle(el).fontSize)
   el.style.fontSize=Math.max(13,Math.floor(w*px/Math.max(eq.scrollWidth,el.scrollWidth)))+'px'
  }
 }
 function draw(ticking=false){
  if(activeCase!==(s._case??-1)){
  $('#problem7').innerHTML=recipe&&recipe[0]===o.id?paperBanner():'';activeCase=s._case??-1;presentCase()}
  if(o.editor&&!s.running&&!at){clearTimeout(pendingSave);pendingSave=setTimeout(draft,450)}
  if(!orig8&&o.id==='thermal7')for(let k of ['play','step','pace'])$('[data-op='+k+']').hidden=s.kind>=3
  let d=o.draw(s),h=d.height||o.height||360
  last9=d
  if(svg.viewBox.baseVal.height!==h){svg.setAttribute('viewBox','0 0 600 '+h);svg.setAttribute('height',h)}
  if(d.kit&&(d.kitGroups||d.kit.length>12))rack7(d)
  else if(d.kit){
    if(!hotkey){$('#hotbar').innerHTML=d.kit.map((t,i)=>'<button data-kit="'+i+'" title="'+esc(t)+'">'+esc(t)+'</button>').join('')+(d.kit.length>9?button('更多','morekit'):'')+button('收起工具','foldkit');hotkey='yes'}
    if(hotkey!==String(s.tool)){hotkey=String(s.tool);$$('#hotbar [data-kit]').forEach((x,i)=>x.setAttribute('aria-pressed',i===s.tool))}
  }
  if($('#status').textContent!==(d.status||''))$('#status').textContent=d.status||''
  svg.innerHTML=d.svg
  let read=(d.read||[]).map(([a,b])=>'<div><small>'+esc(a)+'</small><strong>'+esc(number8(b))+'</strong></div>').join('')
  if(!ticking)$('#read .target10')?.classList.remove('target10')
  if(read!==lastRead){$('#read').innerHTML=read;lastRead=read}
  if($('#note').textContent!==d.note)$('#note').textContent=d.note||''
  if(lastFormula!==d.formula){
   $('#formula').innerHTML=d.formula?katex.renderToString(d.formula,{displayMode:false,throwOnError:false,strict:'ignore',output:'html'}):''
   lastFormula=d.formula;fit()
  }
  if(!ticking||o.id!=='bench'||!s.running||s.history.length<=2||lastForm!==JSON.stringify(d.controls))form(d.controls||[])
  let b=$('[data-op=play]')
  if(b){let t=s.running?'Ⅱ 暂停':'▶ 开始';if(b.textContent!==t)b.textContent=t;let v=$('[data-op=pace]');if(v.textContent!==pace+'×')v.textContent=pace+'×'}
  $('[data-op=undo]').disabled=!hist.length
  clock()
 }
 function rack7(d){
  let g=d.kitGroups||[],kit=d.kit,rt=$('#rack')
  if(rt.hidden){
   rt.innerHTML='<select id="group7" aria-label="选择器材分类">'+g.map(([n],i)=>'<option value="'+i+'">'+esc(n)+'</option>').join('')+'<option value="'+g.length+'">全部</option></select><input id="find7" placeholder="搜器材" type="search" aria-label="搜索元件或试剂">'+button('收起','fold7')
   $('#group7').onchange=e=>{rackGroup=+e.target.value;rackPage=0;rackQuery='';$('#find7').value='';rack7(o.draw(s))}
   $('#find7').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
   $('#find7').oninput=e=>{rackQuery=e.target.value.trim().toLowerCase();rackPage=0;rack7(o.draw(s))}
   rt.hidden=false
  }
  let key=JSON.stringify([kit,g,rackGroup,rackPage,rackQuery,s.tool])
  if(rack===key)return
  rack=key
  let ids=kit.map((_,i)=>i)
  if(rackQuery)ids=ids.filter(i=>String(kit[i]+' '+(d.aliases?.[i]||'')).normalize('NFKC').toLowerCase().includes(rackQuery.normalize('NFKC')))
  else if(g[rackGroup])ids=g[rackGroup][1].filter(i=>kit[i]!=null)
  let paged=ids.length>10,n=paged?8:10
  rackPage=Math.min(Math.max(0,rackPage),Math.max(0,Math.ceil(ids.length/n)-1))
  let bar=ids.slice(n*rackPage,n*(rackPage+1)).map(i=>'<button data-kit="'+i+'" aria-pressed="'+(s.tool===i)+'" title="'+esc(kit[i])+'">'+esc(kit[i])+'</button>')
  if(paged){
   if(rackPage)bar.unshift(button('‹ 上页','page7:-1'))
   else bar.unshift('<span>1 / '+Math.ceil(ids.length/n)+'</span>')
   if((rackPage+1)*n<ids.length)bar.push(button('下页 ›','page7:1'))
   else bar.push('<span>末页</span>')
  }
  $('#hotbar').innerHTML=bar.join('')||'<span>没有匹配的器材，试试名称中的一个字。</span>'
 }
 function picker(title,h){
  let dlg=$('#picker7')
  dlg.innerHTML='<div class="controlTitle"><h2>'+esc(title)+'</h2><button id="exit7">关闭</button></div>'+h
  $('#exit7').onclick=()=>dlg.close()
  dlg.showModal();dlg.scrollTop=0
 }
 function pickCase(){
  picker('选择实验','<input type="search" id="lookup7" placeholder="输入模型、仪器或知识点" aria-label="实验关键词"><div id="rows7"></div>')
  let run=()=>{$('#rows7').innerHTML=o.cases.map((c,i)=>(c[0]+c[2]).toLowerCase().includes($('#lookup7').value.trim().toLowerCase())?'<button data-op="pickcase:'+i+'"><b>'+esc(c[0])+'</b><small>'+esc(c[2])+'</small></button>':'').join('')||'没有匹配的实验。'}
  $('#lookup7').oninput=run;run()
 }
 function loadRecipe(){
  s=o.init();s.running=false
  if(orig8)return
  let j=recipe[1];if(j>=0&&o.cases?.[j]){o.action(s,o.cases[j][1]);s._case=j}
  if(recipe[2])Object.assign(s,recipe[2])
  s.running=false
 }
 function label7(u){
  let c=u[0]+'-'+u.split('-')[2].split('_')[0],q=LINKS[c].q[u]
  return [u.slice(2,6)+' '+(u[0]==='s'?'高考':'中考')+names[c.slice(2)]+' · '+q[0],q[1]]
 }
 function paperBanner(){
  let [k,title]=label7(paperId)
  const url=new URL(location.href);url.searchParams.set('extend',orig8?'1':'0')
  const tabs=entry8?'<div class="switch8"><b>'+ (orig8?'原题探究':'同原理变式')+'</b><a href="'+esc(url.href)+'">'+(orig8?'拓展变式 ›':'‹ 回到原题')+'</a></div>':''
  return '<div class="origin7"><div class="flex8"><b>'+esc(k)+'</b>'+tabs+'</div><div>'+esc(orig8?orig8.fact:title+' · 同原理变式')+'</div><div>'+(window.PUBLIC8?'':button('看原卷','scan7'))+button('重载条件','reload7')+button('换一题','paperlist')+'</div></div>'
 }
 function scan7(){
  let [id,idx]=paperId.slice(2).split('_'),hi=paperId[0]==='s',pg=recipe[3],last=recipe[4]
  picker(label7(paperId)[0],'<div class="pagebar">'+button('上一页','prev7')+'<span></span>'+button('下一页','next7')+button('放大','zoom7')+'</div><div id="img7"><img alt="广东试卷原页"></div>')
  let im=$('#img7 img'),wrap=$('#img7'),show=()=>{im.onload=()=>{wrap.scrollTop=pg===recipe[3]?Math.max(0,(window.Answers8?.[paperId]?.[3]||0)*im.clientHeight-16):0};im.src=(hi?'papers/':'scans/')+id+'-'+pg+'.webp';$('.pagebar span').textContent=pg+' / '+last;wrap.scrollTop=0;wrap.scrollLeft=0;$('[data-op=prev7]').disabled=pg<=1;$('[data-op=next7]').disabled=pg>=last}
  $('[data-op=prev7]').onclick=()=>{if(pg>1){pg--;show()}}
  $('[data-op=next7]').onclick=()=>{if(pg<last){pg++;show()}}
  $('[data-op=zoom7]').onclick=e=>{e.target.textContent=im.classList.toggle('large')?'缩小':'放大'}
  show()
 }
 function browse7(){
   Directory8($('#menu'),{mode:'q',level:paperId[0]||'s',sub:o.sub})
   $('dialog').showModal()
 }
 return {boot,add,all}
})()
