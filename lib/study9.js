'use strict';
window.Study9=(()=>{
 const esc=t=>String(t??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
 const rich=s=>String(s).split('$').map((t,i)=>i%2?katex.renderToString(t,{throwOnError:false,strict:'ignore',output:'html',trust:false}):esc(t).replace(/\n/g,'<br>')).join('')
 const $=s=>document.querySelector(s)
 function mount(id,query,initial,entry,isOriginal,current,applyTrial,records){
  const d=Lessons9[id],root=$('#study9'),compare=$('#compare9'),quick=$('#learn9')
  root.hidden=!d;quick.hidden=!d;root.innerHTML='';compare.innerHTML=''
  $('#capture11').hidden=true;$('#capture11').innerHTML=''
  $('#rail12')?.remove();document.body.classList.remove('learning12')
  if(!d)return
  let [title,task,plain,rigor,question,steps,trap]=d,items=d.slice(7),open=initial&&query.has('study')
  const lev=query.get('lev')||entry[0]||Index8.guides.find(x=>x[2]===id)?.[0]?.[0]||'j'
  const rel=Index8.questions.filter(x=>x[2]===id&&x[0]!==entry)
  rel.sort((a,b)=>Number(b[0][0]===lev)-Number(a[0][0]===lev))
  const lessonLink='<a class="jump9" href="index.html?lab&lev='+esc(lev)+'&study=1#'+id+'">进入专题实验 ›</a>'
  const action=(k,t)=>'<button type="button" class="link9" data-act9="'+k+'">'+t+'</button>'
  if(isOriginal){
   const first=current()
   const trial=probe9(Cases8[entry],entry)
   compare.innerHTML='<details class="comp9"><summary>读数对照　初始条件与当前设置</summary><div></div></details>'
   let pane=compare.firstChild
   const card=document.createElement('section')
   card.className='trial9'
   compare.prepend(card)
   const resetTrial=()=>{
    card.innerHTML='<b>先猜，再验证</b><p>'+(trial?'从初始条件出发，'+esc(trial.prompt):esc('观察「'+first.read[0][0]+'」的初始显示：'+first.read[0][1]+'。'+(first.params.length?'改变「'+first.params[0][0]+'」':'尝试另一种操作')+'，预测哪些信息会变。再打开下方对照表检验，想想原因。'))+'</p>'+
     (trial?'<div class="guess9">'+trial.opts.map((t,i)=>'<button data-guess="'+i+'">'+esc(t)+'</button>').join('')+'</div><div class="resolve9" role="status"></div>':'')
   }
   resetTrial()
   card.onclick=e=>{
    let bt=e.target.closest('button')
    if(!bt)return
    if(bt.dataset.act9==='restart'){resetTrial();return}
    if(bt.dataset.act9==='trial'){applyTrial(trial);$('#canvas').scrollIntoView({block:'start'});if(pane.open)snap();return}
    if(bt.hasAttribute('data-guess')){
     for(let b of card.querySelectorAll('[data-guess]')){
      b.disabled=true
      if(+b.dataset.guess===trial.ans)b.classList.add('true9')
      else if(b===bt)b.classList.add('miss10')
     }
     card.querySelector('.resolve9').innerHTML='<p><b>'+(+bt.dataset.guess===trial.ans?'预测正确。':'再看一遍，正确选项是「'+esc(trial.opts[trial.ans])+'」。')+'</b>'+esc(trial.why)+'</p><small>验证时会从起点重算并标出对应读数，操作可撤销。</small><br>'+action('trial','在图上验证')+action('restart','重新预测')
    }
   }
   let snap=()=>{
    const after=current(),row=(k,a,b)=>'<tr><th>'+esc(k)+'</th><td>'+esc(a)+'</td><td'+(String(a)===String(b)?'':' class="diff9"')+'>'+esc(b)+'</td></tr>'
    const table=(key,t)=>{let a=new Map(first[key]),b=new Map(after[key]),keys=[...new Set([...a.keys(),...b.keys()])]
      if(!keys.length)return ''
      return '<table><thead><tr><th>'+t+'</th><th>初始</th><th>当前</th></tr></thead><tbody>'+keys.map(k=>row(k,a.get(k)??'—',b.get(k)??'—')).join('')+'</tbody></table>'
    }
    pane.querySelector('div').innerHTML='<p>橙色标出变化。初始设置中也可能有示意值，请对照题设。下表记录打开时的读数。</p>'+table('params','可调条件')+table('read','结果')+action('refresh','刷新对照')+action('go','返回实验 ↑')
   }
   pane.ontoggle=()=>{if(pane.open)snap()}
   pane.onclick=e=>{const a=e.target.closest('button')?.dataset.act9;if(a==='refresh')snap();if(a==='go')$('#canvas').scrollIntoView({block:'start'})}
  }
  const guide11=Index8.models?.[id]
  const band=(t,s)=>'<div class="part9"><h4>'+t+'</h4><p>'+rich(s)+'</p></div>'
  const unit=Learn12[id]
  const refs=id==='fun12'?['https://www.tup.tsinghua.edu.cn/upload/books/yz/109849-01.pdf#page=1','函数的概念与表示']:id==='change12'?['https://www.ccdi.gov.cn/yaowenn/202404/t20240416_341368_m.html','量变与质变的辩证关系']:null
  const textbook=unit?'<section id="text12"><div class="head12"><h3>回到教材</h3>'+action('recall','遮住定义')+'</div>'+
   '<div class="mapping12">'+unit[1].map(([ob,ab])=>'<div><b>'+rich(ob)+'</b><i aria-hidden="true">→</i><span>'+rich(ab)+'</span></div>').join('')+'</div>'+
   '<div class="definition12"><b>规范表述</b><p>'+rich(unit[0])+'</p></div><p class="recall12" hidden>试着用上面的条件和关键词，把这个知识点完整地说一遍。</p>'+
   '<div class="tips12"><b>解题技巧</b>　'+rich(unit[2])+'</div>'+
   (refs?'<details class="references12"><summary>延伸阅读</summary><a rel="noopener noreferrer" href="'+refs[0]+'" target="_blank">'+refs[1]+'（联网查看）</a></details>':'')+'</section>':''
  root.innerHTML='<details id="learnpane"><summary><span>'+(entry?'实验台拓展':'专题讲练')+'</span><b>'+esc(title)+'</b><small id="mini9"></small></summary><div class="pad9">'+
   (entry?'<div class="notice9">这是同一实验台的另一个学习任务。操作、例题和自测均按下方条件进行。 '+lessonLink+'</div>':'')+
   '<div class="lead9"><b>先预测，再验证</b><p>'+rich(task)+'</p>'+(entry?'':action('go','去实验台试一试 ↑'))+'</div>'+
   (guide11?'<details class="model11"><summary>模型对照　'+esc(guide11[0])+'</summary><p>'+rich(guide11[1])+'</p><p>'+rich(guide11[2])+'</p>'+(entry?lessonLink:action('go','去实验台对照 ↑'))+'</details>':'')+
   '<div class="ex9">'+band('直观理解',plain)+band('原理与条件',rigor)+'</div>'+textbook+
   '<section class="solve9"><h4>例题</h4><p>'+rich(question)+'</p><details class="steps9"><summary>展开分步解答</summary><ol>'+steps.split(/\n+/).map(t=>'<li>'+rich(t.replace(/^[①②③④⑤⑥⑦⑧⑨]\s*/,''))+'</li>').join('')+'</ol></details></section>'+
   '<div class="trap9"><b>别漏了这一步</b>　'+rich(trap)+'</div>'+
   '<div class="quizhead9"><h3>随堂自测</h3><span id="allscore11"></span></div><div id="modes11"></div><div id="other11" hidden></div><div id="mc11"><div id="score9"></div><div id="levels10" aria-label="自测难度"></div><p id="hint10"></p><div id="tests9"></div><div id="next10"></div><div id="save9" role="status"></div>'+
   '<div class="foot9">'+action('again','整组再练')+action('review','错题重练')+action('go','返回实验 ↑')+'</div></div>'+
   (rel.length?'<details class="rel9"><summary>同一实验台的真题 · '+rel.length+' 个小问</summary><div></div></details>':'')+'</div></details>'
  const pane=$('#learnpane'),target=$('#tests9')
  const levels=['基础','综合','拔高'],tips=['辨认概念，试一次直接运用。','把两个条件联系起来，分步求解。','换个条件，检验推理还能否成立。']
  let level=0,missed=null
  const visible=i=>missed?missed.includes(i):Math.floor(i/3)===level
  let refresh11=()=>{}
  const update=()=>{
   const state=Practice9.load(id)
   $('#levels10').innerHTML=levels.map((t,j)=>'<button type="button" data-level10="'+j+'" aria-pressed="'+(!missed&&level===j)+'">'+t+' <small>'+state.slice(j*3,j*3+3).filter(x=>x?.correct).length+'/3</small></button>').join('')
   $('#hint10').textContent=missed?'本轮只练 '+missed.length+' 道错题。选择上方难度可回到全部题目。':tips[level]
   $('#next10').innerHTML=missed?action('next','回到分级练习'):level<2?action('next','下一组 · '+levels[level+1]+' →'):''
   for(let i=0;i<items.length;i++)target.children[i].hidden=!visible(i)

   const stat=Practice9.stats(id)
   $('#score9').textContent=stat.total?'首次答对 '+stat.first+' / '+stat.total+'　已通过 '+stat.pass+' / 9':'每档 3 题，共 9 题'
   $('#mini9').textContent=stat.wrong?'待订正 '+stat.wrong:stat.pass===9?'已通过':'例题与自测'
   $('#learn9').textContent=isOriginal?'预测':stat.wrong?'订正':'讲练'
   refresh11()
  }
  const show=(i,choice)=>{
   const [q,opts,right,exp]=items[i],done=Number.isInteger(choice)
   const el=target.children[i],n='ABC'
   el.innerHTML='<h4>'+(levels[Math.floor(i/3)]+'　'+(i%3+1)+' / 3')+'</h4><p>'+rich(q)+'</p>'+
    '<div class="opts9">'+opts.map((x,j)=>'<button type="button" data-item="'+i+'" data-v="'+j+'" '+(done?'disabled':'')+' class="'+(done&&j===right?'yes9':done&&choice===j?'no9':'')+'"><b>'+n[j]+'</b><span>'+rich(x)+'</span><i>'+(done&&j===right?'✓':done&&choice===j?'×':'')+'</i></button>').join('')+'</div>'+
    '<div class="feedback9" role="status">'+(done?'<b>'+(choice===right?'答对了':'你选了 '+n[choice]+'，正确答案是 '+n[right])+'</b><p>'+rich(exp)+'</p>'+action('redo'+i,'单题重练')+(choice!==right?action('read','回看讲解 ↑'):''):'')+'</div>'
  }
  const reset=wrong=>{
   target.innerHTML='<section class="test9"></section>'.repeat(items.length)
   const prev=Practice9.load(id)
   missed=wrong?items.map((x,i)=>i).filter(i=>prev[i]?.correct===false):null
   if(!missed?.length)missed=null
   const first=items.findIndex((q,i)=>!prev[i]?.correct)
   level=Math.floor((missed?.[0]??Math.max(first,0))/3)
   for(let i=0;i<items.length;i++)show(i,wrong&&!missed?.includes(i)?prev[i]?.v:undefined)
  }
  const visit=(to,align='start')=>to.scrollIntoView({block:align})
  const openStudy=(quiz=false)=>{pane.open=true;requestAnimationFrame(()=>visit(quiz?$('.quizhead9'):root))}
  quick.onclick=()=>{if(isOriginal)visit(compare);else openStudy(false)}
  const r=$('.rel9')
  if(r)r.ontoggle=()=>{
   if(!r.open||r.querySelector('a'))return
   r.querySelector('div').innerHTML=rel.map(([uid,sub,m,num,topic])=>'<a href="index.html?lab&q='+uid+'#'+m+'"><small>'+uid.slice(2,6)+' '+(uid[0]==='s'?'高考':'中考')+' · '+esc(num)+'</small>'+esc(topic)+' ›</a>').join('')
  }
  root.onclick=e=>{
   const btn=e.target.closest('button')
   if(!btn||btn.disabled)return
   if(btn.hasAttribute('data-level10')){missed=null;level=+btn.dataset.level10;update();return}
   if(btn.hasAttribute('data-v')){
    const i=Number(btn.dataset.item),v=Number(btn.dataset.v),correct=v===items[i][2]
    if(!Practice9.save(id,i,v,correct))$('#save9').textContent='当前环境未开放本地存储，结果仅在本页保留。'
    show(i,v);update()
    const fb=target.children[i].querySelector('.feedback9')
    if(fb.getBoundingClientRect().bottom>innerHeight)visit(fb,'nearest')
    return
   }
   const op=btn.dataset.act9
   if(op==='recall'){
    const box=$('.definition12')
    box.hidden=!box.hidden;$('.recall12').hidden=!box.hidden
    btn.textContent=box.hidden?'核对表述':'遮住定义'
   }
   if(op==='go')visit($('#canvas'))
   if(op==='read')visit($('.ex9'))
   if(op==='review'){Directory8($('#menu'),{mode:'practice',level:lev,filter:'wrong'});$('dialog').showModal();$('dialog').scrollTop=0}
   if(op==='next'){if(!missed)level=Math.min(2,level+1);missed=null;update();visit($('.quizhead9'))}
   if(op==='again'){reset(false);level=0;update();visit($('.quizhead9'))}
   if(op?.startsWith('redo')){const i=Number(op.slice(-1));show(i);visit(target.children[i])}
  }
  reset(query.get('study')==='wrong');update()
  refresh11=Work11.mount({id,entry,current,records,rich,task,query,initial,lev,visit})
  refresh11()
  const rail=document.createElement('div')
  rail.id='rail12';rail.setAttribute('aria-label','专题导航');rail.setAttribute('role','navigation')
  const sections=[['实验','#canvas','M8 3H16M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16'],['理解','.ex9','M9 18H15M10 21H14M9 15C9 13 5 12 5 8A7 6 0 1 1 19 8C19 12 15 13 15 15Z'],['教材','#text12','M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20'],['练习','.quizhead9','M18 4L20 6 10 16 6 17 7 13ZM13 4H4V21H20V12']]
  rail.innerHTML=sections.map(([t,s,d],i)=>'<button type="button" data-jump12="'+i+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'+t+'</button>').join('')
  document.body.append(rail);document.body.classList.add('learning12')
  rail.onclick=e=>{
   const n=e.target.closest('[data-jump12]')?.dataset.jump12
   if(n==null)return
   if(+n)pane.open=true
   const target=$(sections[n][1]);if(target)visit(target)
   rail12Update()
  }
  rail12Update()
  if(open&&query.get('study')==='book'){pane.open=true;requestAnimationFrame(()=>{if($('#text12'))visit($('#text12'))})}
  else if(open)openStudy(['wrong','lab','write'].includes(query.get('study')))
 }
 let pending=false
 function rail12Update(){
  if(pending)return
  pending=true;requestAnimationFrame(()=>{
   pending=false
   const rail=$('#rail12');if(!rail)return
   const i=$('#learnpane')?.open?['.quizhead9','#text12','.ex9'].reduce((v,s,k)=>v||($(s)?.getBoundingClientRect().top<Math.min(160,innerHeight*.27)?3-k:0),0):0
   for(let j=0;j<4;j++)rail.children[j].setAttribute('aria-current',String(i===j))
  })
 }
 window.addEventListener?.('scroll',rail12Update,{passive:true})
 return {mount}
})()

