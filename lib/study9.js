'use strict';
window.Study9=(()=>{
 const esc=t=>String(t??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
 const rich=s=>String(s).split('$').map((t,i)=>i%2?katex.renderToString(t,{throwOnError:false,strict:'ignore',output:'html',trust:false}):esc(t).replace(/\n/g,'<br>')).join('')
 const $=s=>document.querySelector(s)
 function mount(id,query,initial,entry,isOriginal,current,applyTrial){
  const d=Lessons9[id],root=$('#study9'),compare=$('#compare9'),quick=$('#learn9')
  root.hidden=!d;quick.hidden=!d;root.innerHTML='';compare.innerHTML=''
  if(!d)return
  let [title,task,plain,rigor,question,steps,trap]=d,items=d.slice(7),open=initial&&query.has('study')
  const lev=query.get('lev')||entry[0]||Index8.guides.find(x=>x[2]===id)?.[0]?.[0]||'j'
  const rel=Index8.questions.filter(x=>x[2]===id&&x[0]!==entry)
  rel.sort((a,b)=>Number(b[0][0]===lev)-Number(a[0][0]===lev))
  const lessonLink='<a class="jump9" href="index.html?lab&lev='+esc(lev)+'&study=1#'+id+'">进入专题实验 ›</a>'
  const action=(k,t)=>'<button type="button" class="link9" data-act9="'+k+'">'+t+'</button>'
  if(isOriginal){
   const first=current()
   const trial=probe9(Cases8[entry])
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
     }
     card.querySelector('.resolve9').innerHTML='<p><b>'+(+bt.dataset.guess===trial.ans?'预测正确。':'再想一想。')+'</b>'+esc(trial.why)+'</p><small>按题设起点试算，切换条件会重载模型，可撤销。</small><br>'+action('trial','在图上验证')+action('restart','重新预测')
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
  const band=(t,s)=>'<div class="part9"><h4>'+t+'</h4><p>'+rich(s)+'</p></div>'
  root.innerHTML='<details id="learnpane"><summary><span>'+(entry?'实验台拓展':'专题讲练')+'</span><b>'+esc(title)+'</b><small id="mini9"></small></summary><div class="pad9">'+
   (entry?'<div class="notice9">这是同一实验台的另一个学习任务。操作、例题和自测均按下方条件进行。 '+lessonLink+'</div>':'')+
   '<div class="lead9"><b>先预测，再验证</b><p>'+rich(task)+'</p>'+(entry?'':action('go','去实验台试一试 ↑'))+'</div>'+
   '<div class="ex9">'+band('直观理解',plain)+band('原理与条件',rigor)+'</div>'+
   '<section class="solve9"><h4>例题</h4><p>'+rich(question)+'</p><details class="steps9"><summary>展开分步解答</summary><p>'+rich(steps)+'</p></details></section>'+
   '<div class="trap9"><b>别漏了这一步</b>　'+rich(trap)+'</div>'+
   '<div class="quizhead9"><h3>随堂自测</h3><span id="score9"></span></div><div id="tests9"></div><div id="save9" role="status"></div>'+
   '<div class="foot9">'+action('again','整组再练')+action('review','错题重练')+action('go','返回实验 ↑')+'</div>'+
   (rel.length?'<details class="rel9"><summary>同一实验台的真题 · '+rel.length+' 个小问</summary><div></div></details>':'')+'</div></details>'
  const pane=$('#learnpane'),target=$('#tests9')
  const update=()=>{
   const stat=Practice9.stats(id)
   $('#score9').textContent=stat.total?'首次答对 '+stat.first+' / '+stat.total+'　已通过 '+stat.pass+' / 2':'基础与提升各一题'
   $('#mini9').textContent=stat.wrong?'待订正 '+stat.wrong:stat.pass===2?'已通过':'例题与自测'
   $('#learn9').textContent=isOriginal?'预测':stat.wrong?'订正':'讲练'
  }
  const show=(i,choice)=>{
   const [q,opts,right,exp]=items[i],done=Number.isInteger(choice)
   const el=target.children[i],n='ABC'
   el.innerHTML='<h4>'+(i?'02　提升':'01　基础')+'</h4><p>'+rich(q)+'</p>'+
    '<div class="opts9">'+opts.map((x,j)=>'<button type="button" data-item="'+i+'" data-v="'+j+'" '+(done?'disabled':'')+' class="'+(done&&j===right?'yes9':done&&choice===j?'no9':'')+'"><b>'+n[j]+'</b><span>'+rich(x)+'</span><i>'+(done&&j===right?'✓':done&&choice===j?'×':'')+'</i></button>').join('')+'</div>'+
    '<div class="feedback9" role="status">'+(done?'<b>'+(choice===right?'答对了':'你选了 '+n[choice]+'，正确答案是 '+n[right])+'</b><p>'+rich(exp)+'</p>'+action('redo'+i,'单题重练')+(choice!==right?action('read','回看讲解 ↑'):''):'')+'</div>'
  }
  const reset=wrong=>{
   target.innerHTML='<section class="test9"></section><section class="test9"></section>'
   const prev=Practice9.load(id)
   for(let i=0;i<2;i++)show(i,wrong&&prev[i]?.correct?prev[i].v:undefined)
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
   if(btn.hasAttribute('data-v')){
    const i=Number(btn.dataset.item),v=Number(btn.dataset.v),correct=v===items[i][2]
    if(!Practice9.save(id,i,v,correct))$('#save9').textContent='当前环境未开放本地存储，结果仅在本页保留。'
    show(i,v);update()
    const fb=target.children[i].querySelector('.feedback9')
    if(fb.getBoundingClientRect().bottom>innerHeight)visit(fb,'nearest')
    return
   }
   const op=btn.dataset.act9
   if(op==='go')visit($('#canvas'))
   if(op==='read')visit($('.ex9'))
   if(op==='review'){Directory8($('#menu'),{mode:'practice',level:lev,filter:'wrong'});$('dialog').showModal();$('dialog').scrollTop=0}
   if(op==='again'){reset(false);visit($('.quizhead9'))}
   if(op?.startsWith('redo')){const i=Number(op.slice(-1));show(i);visit(target.children[i])}
  }
  reset(query.get('study')==='wrong');update()
  if(open)openStudy(query.get('study')==='wrong')
 }
 return {mount}
})()

