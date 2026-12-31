'use strict'
window.Directory8=function(host,settings={}){
 const e=x=>String(x??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]))
 const {labs,questions,maps,guides}=Index8
 const stages={p:'小学',j:'初中',s:'高中'},subjects={sci:'科学',phy:'物理',chem:'化学',math:'数学',bio:'生物',geo:'地理',cn:'语文',en:'英语',his:'历史',pol:'道德与法治'}
 const route=location.hash.slice(1).split('/'),page=host.id==='home8'
 const sel=page?route[1]:settings.level||new URLSearchParams(location.search).get('lev')
 const state={mode:settings.mode||(page?route[0]:'lab'),level:Object.prototype.hasOwnProperty.call(stages,sel)?sel:'j',sub:settings.sub||'',kind:'',filter:settings.filter||'',year:'',q:'',limit:24}
 const modes={lab:'实验目录',practice:'例题自测',q:'真题探究',maps:'知识地图'}
 const icon=(id)=>{
  const d={phy:'M5 23L15 5L26 23ZM10 16H26M14 12L21 23M20 8L22 4',math:'M5 5V26H27M8 21Q17 -7 25 21M13 14H21',chem:'M10 4H20M12 4V12L5 24Q4 27 8 27H23Q27 27 25 24L18 12V4M10 17H21M15 21H16',bio:'M5 25L19 12M8 22Q1 8 26 5Q27 28 8 22ZM13 17V12M14 16H20',geo:'M5 15a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M6 15H24M15 5Q5 15 15 25Q25 15 15 5',his:'M4 11L15 4L26 11ZM5 25H25M9 14V22M15 14V22M21 14V22',sci:'M8 23L12 18M9 7L22 20L18 24L5 11ZM13 5L24 16M9 19Q4 25 11 26H25'}
  return '<svg class="sym8" width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="'+(d[id]||'M4 6Q11 5 15 9Q19 5 26 6V22Q18 21 15 25Q11 21 4 22ZM15 9V25')+'" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"/></svg>'
 }
 let root
 const name=k=>k==='pol'&&state.level==='s'?'思想政治':subjects[k]
 const build=()=>{
  const {mode,level}=state
  if(!(Object.keys(modes).includes(mode)))state.mode='lab'
  if(state.mode==='q'&&level==='p')state.mode='lab'
  if(mode!==state.mode)return build()
  subjects.pol=level==='s'?'思想政治':'道德与法治'
  let options=mode==='maps'?maps.filter(x=>x[0]===level):mode==='q'?questions.filter(x=>x[0][0]===level):labs.filter(x=>x[0].includes(level))
  if(mode==='lab'&&window.Labs16)options=options.concat(window.Labs16.filter(x=>x[0]===level))
  if(mode==='practice')options=guides.filter(x=>x[0].includes(level))
  if(['practice','lab'].includes(mode)&&level==='p')options=options.map(x=>['phy','chem','geo','bio'].includes(x[1])?[x[0],'sci',...x.slice(2)]:x)
  const subs=Object.keys(subjects).filter(k=>options.some(x=>x[1]===k))
  if(!subs.includes(state.sub))state.sub=''
  let pick=(obj,key)=>Object.entries(obj).map(([k,v])=>'<button data-filter="'+key+'" data-code="'+k+'" aria-pressed="'+(state[key]===k)+'">'+v+'</button>').join('')
  host.innerHTML='<section class="index8"><div class="band8"><div class="stage8">'+pick(stages,'level')+'</div><div class="modes8">'+pick(level==='p'?{lab:'实验目录',practice:'例题自测',maps:'知识地图'}:modes,'mode')+'</div></div><div class="search8"><input type="search" placeholder="'+(mode==='q'?'搜题号、题设或知识点':mode==='maps'?'搜学科或知识点':'搜实验、器材或知识点')+'" aria-label="搜索目录" value="'+e(state.q)+'">'+(mode==='q'?'<select id="year8" aria-label="试卷年份"><option value="">全部年份</option>'+[2026,2025,2024,2023,2022].map(y=>'<option '+(state.year==y?'selected':'')+'>'+y+'</option>').join('')+'</select>':'')+'</div><div class="topics8">'+pick(Object.fromEntries([['','全部'],...subs.map(k=>[k,name(k)])]),'sub')+'</div>'+(mode==='q'?'<div class="topics8">'+pick({'':'全部方式','可调数值':'可调数值','条件辨析':'条件辨析'},'kind')+'</div>':'')+(mode==='practice'?'<div class="topics8 filters9">'+pick({'':'全部进度','wrong':'待订正','next':'未完成','done':'已通过',...(level==='p'?{}:{model:'模型对照'})},'filter')+'</div>':'')+'<div class="num8" aria-live="polite"></div><section class="list8"></section><section class="tail8"></section></section>'
  root=host.querySelector('.index8')
  const canon=t=>t.toLowerCase().normalize('NFKC').replace(/\s/g,'')
  const run=()=>{
   const query=canon(state.q)
   const summary=new Map()
   function fit(row){
    if(mode!=='practice')return true
    let stat=Work11.total(row[2]);summary.set(row[2],stat)
    if(state.filter==='model')return !!Index8.models[row[2]]
    return !state.filter||(state.filter==='wrong'?stat.wrong>0:state.filter==='done'?stat.pass===21:stat.pass<21)
   }
   const rows=options.filter(x=>fit(x)&&(!state.sub||state.sub===x[1])&&(mode!=='q'||(x[0].includes(state.year)&&(!state.kind||x[8]===state.kind)))&&canon(name(x[1])+x.slice(2).join(' ')).includes(query))
   const matches=[]
   for(const row of rows.slice(0,state.limit)){
    const [id,sub,a,b,c,hint,keys]=row
    let url,title,subtitle,kind=''
    if(mode==='lab'){
     url=a.startsWith('review.html#')?a:'index.html?lab&lev='+level+(b>=0?'&case='+b:'')+'#'+a;title=c;subtitle=hint;kind=keys
    }else if(mode==='practice'){
     let stat=summary.get(a)
     url='index.html?lab&study='+(state.filter==='wrong'?'wrong':'1')+'&lev='+level+(b>=0?'&case='+b:'')+'#'+a
     title=c;subtitle=(stat.wrong?'待订正 '+stat.wrong+' 题':stat.pass===21?'已通过':stat.total?'继续练习':'例题 · 21 道自测')+'　'+hint
     if(state.filter==='model')subtitle='模型对照　'+Index8.models[a][0]
     kind=stat.total?'已通过 '+stat.pass+' / 21　分步批改':'选择 · 填空 · 应用 · 探究 · 大题'
    }else if(mode==='q'){
     const path=(level==='s'?'exam':'index')+'.html#task/'+id+'/'+level+'-'+sub+'/all/all/all/all'
     url='index.html?lab&q='+id+(window.PUBLIC8?'':'&back='+encodeURIComponent(path))+'#'+a;title=c;subtitle=id.slice(2,6)+' '+(level==='s'?'高考':'中考')+' · 第 '+b+' 题';kind=hint
    }else{
     const match=query&&b.find(([num,n])=>canon(n).includes(query))
     url='atlas.html#'+level+'-'+sub+(match?'/'+match[0]:'');title=match?match[1]:stages[level]+name(sub);subtitle=b.length+' 个知识点';kind=match?'返回脉络可看前后联系':a
    }
    matches.push('<a class="row8" href="'+e(url)+'"><span class="seal8" data-code="'+sub+'">'+icon(sub)+'<i>'+name(sub)+'</i></span><span class="tx8"><small>'+e(subtitle)+'</small><b>'+e(title)+'</b>'+(kind?'<em>'+e(kind)+'</em>':'')+'</span><span aria-hidden="true">›</span></a>')
   }
   root.querySelector('.num8').textContent=stages[level]+' · '+rows.length+(mode==='q'?' 个小问　调节前先读题设':mode==='maps'?' 张学科图':mode==='practice'?' 个专题 · 每组 9 道选择和 12 道笔答':' 项探究')
   root.querySelector('.list8').innerHTML=matches.join('')||'<span class="empty8">'+(mode==='practice'&&state.filter==='wrong'?'当前范围没有待订正的题。':'没有匹配项。换个关键词，或试试其他学段。')+'</span>'
   root.querySelector('.tail8').innerHTML=rows.length>state.limit?'<button data-more>再看 '+Math.min(24,rows.length-state.limit)+' 项 ↓</button>':''
  }
  root.onclick=ev=>{
   let b=ev.target.closest('button')
   if(!b)return
   if(b.hasAttribute('data-more')){state.limit+=24;run();return}
   let {filter,code}=b.dataset;if(!filter)return
   state[filter]=code;state.limit=24
   if(filter!=='sub'&&filter!=='filter'){if(filter!=='kind'){state.filter='';state.sub='';state.year='';state.q='';state.kind=''}}
   if(state.mode==='q'&&state.level==='p'){
    if(filter==='level')state.mode='lab'
    else state.level='j'
   }
   if(page)history.replaceState(null,'','#'+state.mode+'/'+state.level)
   build()
  }
  root.querySelector('input').oninput=ev=>{state.q=ev.target.value;state.limit=24;run()}
  if(mode==='q')root.querySelector('#year8').onchange=ev=>{state.year=ev.target.value;state.limit=24;run()}
  run()
 }
 build()
}

window.addEventListener("pageshow",e=>{if(e.persisted&&document.getElementById("home8"))Directory8(document.getElementById("home8"))})
