'use strict'
window.Motion=(()=>{
 const all={},active=new WeakMap
 const clean=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
 const names={math:'数学',phy:'物理',chem:'化学',bio:'生物学',cn:'语文',en:'英语',geo:'地理',his:'历史',pol:'政治与法治'}
 function add(o){if(all[o.id])throw Error(o.id);all[o.id]=o}
 function list(c,z,t,context){
  let g=LINKS[c];if(!g)return []
  let s=c.slice(2),n=g.nodes[z],b=g.books[z.slice(1)]
  let direct=t||n?.[0]||(z[0]==='l'?b?.[0]:g.atlas[z.slice(1)])||''
  let more=''
  if(!t&&z[0]==='l')more=Object.values(g.nodes).filter(a=>a[2].includes(z.slice(1))).map(a=>a[0]).join(' ')
  if(t&&n)more=n[0]
  let ranked=Object.values(all).filter(o=>o.subject===s&&(!o.levels||o.levels.includes(c[0]))).map(o=>[o,(o.keys?.includes(context)?6:0)+(o.pattern.test(direct)?3:o.pattern.test(more)?1:0)]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1])
  if(t&&ranked[0]?.[1]>=3)ranked=ranked.filter(a=>a[1]>=3)
  if(t&&s==='math'&&ranked[0]?.[1]===1)ranked=ranked.filter(([o])=>!['gd26t','decimal','ellipse','chasemath','sector','roots'].includes(o.id))
  return ranked.map(x=>x[0].id)
 }
 const name=v=>clean(v)
 function frame(keys,open=false){
  if(!keys.length)return ''
  const text=keys.length>1?'动态图解 · '+keys.length+' 个模型':'动态图解 · '+all[keys[0]].title
  return '<details class="diagram" data-graphs="'+keys.join(' ')+'" ontoggle="Motion.init(this)" '+(open?'open':'')+'><summary><span>'+name(text)+'</span></summary><div class="sceneBody"></div></details>'
 }
 function place(c,z,t='',context='',target=''){return labEntry(c,z,t,target||context)+frame(list(c,z,t,context),context==='open')}
 function init(el){
  if(!el.open)return stop(el)
  if(el.querySelector('.scenePlot'))return
  select(el,el.dataset.graphs.split(' ')[0])
 }
 function select(el,key){
  stop(el)
  let o=all[key],keys=el.dataset.graphs.split(' '),v=o.vars.map(p=>p[4])
  active.set(el,{o,v,anim:0})
  let menu=keys.length<=1?'':'<select aria-label="选择动态模型" onchange="Motion.select(this.closest(\'.diagram\'),this.value)">'+keys.map(k=>'<option value="'+k+'" '+(k===key?'selected':'')+'>'+name(all[k].title)+'</option>').join('')+'</select>'
  el.querySelector('.sceneBody').innerHTML=menu+'<div class="sceneTask">'+name(o.task)+'</div><div class="scenePlot"></div><div class="sceneMetric"></div><div class="sceneVars">'+o.vars.map(([label,min,max,step,def,unit],i)=>'<label><span>'+name(label)+'<output></output></span><input type="range" aria-label="'+name(label)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+def+'" oninput="Motion.set(this,'+i+')"></label>').join('')+'</div><div class="sceneTools"><button type="button" class="scenePlay" onclick="Motion.play(this.closest(\'.diagram\'))">▶ 演示</button><button type="button" onclick="Motion.reset(this.closest(\'.diagram\'))">复位</button></div><div class="sceneReason"></div>'
  update(el)
 }
 function update(el){
  const {o,v}=active.get(el),[svg,result,why]=o.draw([...v])
  el.querySelector('.scenePlot').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" aria-label="'+name(o.title)+'" role="img" viewBox="0 0 340 206" fill="#173c36" font-family="Arial, Microsoft Yahei, sans-serif" font-size="13">'+svg+'</svg>'
  el.querySelector('.sceneMetric').textContent=result
  el.querySelector('.sceneReason').textContent=why
  el.querySelectorAll('label').forEach((r,i)=>{
   let info=o.vars[i],value=info[6]?.[v[i]]??(v[i]+(info[5]||'')),input=r.querySelector('input')
   r.querySelector('output').textContent=value;input.value=v[i];input.setAttribute('aria-valuetext',value)
  })
 }
 function set(input,i){
  let el=input.closest('.diagram'),s=active.get(el)
  stop(el);s.v[i]=+input.value;update(el)
 }
 function stop(el){let s=active.get(el);if(!s)return
  cancelAnimationFrame(s.anim);s.anim=0
  const b=el.querySelector('.scenePlay');if(b)b.textContent='▶ 演示'
 }
 function reset(el){let s=active.get(el);stop(el);s.v=s.o.vars.map(p=>p[4]);update(el)}
 function play(el){
  let s=active.get(el);if(!s)return
  if(s.anim)return stop(el)
  let i=s.v.length-1,[label,min,max,step]=s.o.vars[i],N=Math.round((max-min)/step),pos=Math.round((s.v[i]-min)/step),start=performance.now(),last=0
  let impact=s.o.id==='collision'
  let speed=Math.max(5500,Math.min(12000,N*75))
  if(pos===N)pos=0
  let impactTime
  if(impact){
   const [a,b,t]=s.v,d=Math.PI*Math.sqrt(a*b/((a+b)*3000)),scale=1.55/d
   const warp=x=>x+(scale-1)*Math.max(0,Math.min(d,x-2))
   const startPos=pos===0?0:warp(t)
   impactTime=ms=>{
    let x=startPos+Math.max(0,ms)/1250
    return Math.min(max,x-(1-1/scale)*Math.max(0,Math.min(1.55,x-2)))
   }
  }
  el.querySelector('.scenePlay').textContent='Ⅱ 暂停'
  function frame(t){
   if(!el.isConnected||!el.open||document.hidden)return stop(el)
   if(t-last>(impact?13:40)){
    let p=impact?Math.round(impactTime(t-start)/step):Math.min(N,Math.floor(pos+(t-start)*N/speed))
    let val=+(min+p*step).toFixed(6)
    if(s.v[i]!==val){s.v[i]=val;update(el)}
    if(p>=N)return stop(el)
    last=t
   }
   s.anim=requestAnimationFrame(frame)
  }
  s.anim=requestAnimationFrame(frame)
 }
 function gallery(sub='math',key){
  let available=Object.keys(names).filter(n=>Object.values(all).some(o=>o.subject===n))
  if(!available.includes(sub))sub=available[0]
  let models=Object.values(all).filter(o=>o.subject===sub)
  if(!models.some(o=>o.id===key))key=models[0].id
  let h=topic('学科实验　/　'+Object.keys(all).length+' 个互动模型')+title('动态图解')
  h+='<div class="wfilters"><select aria-label="图解学科" onchange="go(\'models/\'+this.value,true)">'+available.map(k=>'<option value="'+k+'" '+(k===sub?'selected':'')+'>'+names[k]+'</option>').join('')+'</select><select aria-label="图解主题" onchange="go(\'models/'+sub+'/\'+this.value,true)">'+models.map(o=>'<option value="'+o.id+'" '+(o.id===key?'selected':'')+'>'+clean(o.title)+'</option>').join('')+'</select></div>'
  h+=labEntry('j-'+sub,'',models.find(o=>o.id===key).title,'gallery')+frame([key],true)
  let links=[]
  for(let stage of ['p','j','s']){
   let c=stage+'-'+sub,g=LINKS[c];if(!g)continue
   let matching=Object.entries(g.nodes).filter(([z,n])=>list(c,z).includes(key))
   links.push(...matching.slice(0,2).map(([z,n])=>row(({j:'初中',s:'高中',p:'小学'})[stage]+' · '+n[0],n[1],'node/'+c+'/'+z.slice(1).replace('-','/'))))
  }
  if(links.length)h+='<h2>回到知识点</h2>'+links.join('')
  let j=models.findIndex(o=>o.id===key)
  page('动态图解',h,'home',models.length>1?bar(btn('上一个','models/'+sub+'/'+models[(j+models.length-1)%models.length].id),btn('下一个','models/'+sub+'/'+models[(j+1)%models.length].id,'primary')):'')
 }
 return {add,place,init,select,set,stop,play,reset,gallery,list,all}
})()

