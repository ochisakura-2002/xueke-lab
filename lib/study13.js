'use strict'
window.Study13=(()=>{
 const stages={p:'小学',j:'初中',s:'高中'},names={cn:'语文',math:'数学',en:'英语',phy:'物理',chem:'化学',bio:'生物',pol:'政治',his:'历史',geo:'地理'}
 const bag={},modes=['按年级','学科脉络','笔答练习'],main=document.querySelector('#main'),format=Teach13.fmt
 let c,mode,selection
 const route=(l='',n=mode,code=c)=>'#'+code+'/'+n+(l?'/'+l:'')
 const sel=(id,entries,value)=>'<select id="'+id+'" aria-label="'+(id==='stage'?'学段':'学科')+'">'+Object.entries(entries).map(([key,name])=>'<option value="'+key+'" '+(value===key?'selected':'')+'>'+name+'</option>').join('')+'</select>'
 function menu(){
  const [lv,s]=c.split('-')
  main.innerHTML='<div class="views13">'+modes.map((t,i)=>'<a class="'+(mode===i?'current':'')+'" href="'+route('',i)+'">'+t+'</a>').join('')+'</div><div class="search13">'+sel('stage',stages,lv)+sel('sub',lv==='p'?{cn:'语文',math:'数学',en:'英语'}:names,s)+'<input id="find" type="search" aria-label="搜索课节" placeholder="搜索课节"></div><div id="list13"></div>'
  const stage=document.querySelector('#stage'),sub=document.querySelector('#sub')
  stage.onchange=sub.onchange=()=>location.hash=route('',mode,stage.value+'-'+(stage.value==='p'&&!['cn','math','en'].includes(sub.value)?'math':sub.value))
  const list=query=>{
   const groups=mode===2?[[stages[lv]+names[s]+' · 分点作答','写出推理过程和结论。按要点离线估分，开放表述请自行复核。',bag[c][2].map(([t],i)=>['a'+(i+1),{t}])]]:bag[c][mode]
   let loc=0,count=0
   const html=groups.map(([title,detail,rows])=>{
    const view=rows.filter(([id,n])=>!query||(title+n.t).toLowerCase().includes(query.toLowerCase()))
    if(!view.length)return ''
    count+=view.length
    return '<details class="list13" '+(!loc++||query?'open':'')+'><summary>'+format(title)+' <small>'+view.length+' 项</small></summary><p class="caption">'+format(detail)+'</p>'+view.map(([id,n],j)=>'<a href="'+route(id)+'"><small>'+String(j+1).padStart(2,'0')+'</small>'+format(n.t)+'</a>').join('')+'</details>'
   }).join('')
   document.querySelector('#list13').innerHTML='<small>'+stages[lv]+names[s]+' · '+count+' 项</small>'+(html||'<p>没有匹配的课节，换个关键词试试。</p>')
  }
  document.querySelector('#find').oninput=ev=>list(ev.target.value.trim());list('')
 }
 function practice(index){
  const [t,[q,a]]=bag[c][2][index-1],uid=c+'_'+(index+90000)
  main.innerHTML='<a href="'+route()+'">‹ 回到练习目录</a><h1>'+format(t)+'</h1><section class="prompt13">'+format(q)+'<textarea aria-label="我的作答" placeholder="试着用自己的话回答"></textarea><button class="go13">按要点批改</button><div class="answer13" aria-live="polite"></div></section><a href="atlas.html#'+c+'/'+index+'">回到对应知识图 ›</a>'
  const box=main.querySelector('textarea'),out=main.querySelector('.answer13'),btn=main.querySelector('.go13')
  btn.onclick=()=>{
   if(box.readOnly){box.readOnly=false;out.innerHTML='';btn.textContent='按要点批改';box.focus();return}
   if(!box.value.trim()){out.textContent='先试着写下一步。';return}
   out.innerHTML=Mark13.panel(uid,box.value,0,q)+'<b>参考思路</b><p>'+format(a)+'</p>'
   box.readOnly=true;btn.textContent='重新作答';out.scrollIntoView({block:'nearest'})
  }
 }
 function render(){
  if(!bag[c])return
  scrollTo(0,0);if(!selection)return menu()
  if(mode===2){const i=Number(selection.slice(1));if(Number.isInteger(i)&&bag[c][2][i-1])return practice(i);return menu()}
  const rows=bag[c][mode].flatMap(([title,ver,arr])=>arr.map(r=>[...r,title,ver])),i=rows.findIndex(x=>x[0]===selection)
  if(i<0)return menu()
  const [z,n,a,title,ver]=rows[i]
  main.innerHTML='<a href="'+route()+'">‹ '+modes[mode]+'</a><p class="caption">'+format(title)+(mode?'':'　'+format(ver))+'</p><h1>'+format(n.t)+'</h1>'+Teach13.make(c,z,n,format,a,Fig13.show(c,z,n,a))+'<footer>'+(i?'<a href="'+route(rows[i-1][0])+'">上一节</a>':'')+'<a href="'+route('' ,2)+'">笔答练习</a>'+(rows[i+1]?'<a href="'+route(rows[i+1][0])+'">下一节 ›</a>':'')+'</footer>'
  main.querySelector('h1')?.insertAdjacentHTML('afterend',window.Portal16?.(c,z)||'')
  const fig=main.querySelector('.fig13')
  if(fig)fig.parentElement.addEventListener('click',ev=>{
   const tab=ev.target.closest('[data-flip13]')
   if(tab)tab.closest('.fig13').outerHTML=Fig13.show(c,z,n,a,+tab.dataset.flip13)
  })
 }
 function load(){
  const [code,m,key]=location.hash.slice(1).split('/')
  c=Object.prototype.hasOwnProperty.call(LINKS,code)?code:'s-math'
  mode=m==='1'?1:m==='2'?2:0;selection=key
  if(bag[c])return render()
  main.textContent='正在读取课节…'
  const s=document.createElement('script');s.src='lib/learn-'+c+'.js?v=94';s.onerror=()=>main.textContent='课节未加载，请重新打开。';document.head.append(s)
 }
 window.addEventListener('hashchange',load)
 return {load,receive(code,items){bag[code]=items;if(code===c)render()}}
})()
Study13.load()
