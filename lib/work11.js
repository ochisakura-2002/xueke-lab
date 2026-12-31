'use strict';
window.Work11=(()=>{
 const $=q=>document.querySelector(q)
 const esc=t=>String(t??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
 window.addEventListener?.('pageshow',e=>{if(e.persisted&&$('#home8'))cache.clear()})
 const key=id=>(window.PUBLIC8?'xueke-lab:':'guide:')+ 'writing12:'+id
 const cache=new Map()
 function get(id){
  if(cache.has(id))return cache.get(id)
  let state=[],old=null
  try{const raw=localStorage.getItem(key(id));if(!raw)old=JSON.parse(localStorage.getItem(key(id).replace('writing12:','writing11:'))||'[]');else state=JSON.parse(raw)}catch{}
  if(!Array.isArray(state))state=[]
  state=Array.from({length:12},(_,j)=>state[j]&&typeof state[j]==='object'?state[j]:{})
  if(Array.isArray(old))for(const [j,a]of old.entries()){
   if(!a||j>=4)continue
   state[j*3+1]=j<2?{...a,answers:[a.value||''],score:a.done?+!!a.pass:undefined,max:1}:{scratch:a.value||'',shots:a.shots,prior:a.done?a.points?.filter(Boolean).length:undefined}
  }
  cache.set(id,state);return state
 }
 const total=id=>{
  const s=Practice9.stats(id),w=get(id)
  return {...s,total:s.total+w.filter(a=>a.done).length,pass:s.pass+w.filter(a=>a.pass).length,wrong:s.wrong+w.filter(a=>a.done&&!a.pass).length}
 }
 const normalize=x=>String(x).normalize('NFKC').replace(/[−﹣]/g,'-').trim()
 // A bounded arithmetic grammar. Never run student input as code.
 function parseNumber(input){
  const s=normalize(String(input).replace(/([0-9])([⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,'$1^$2')).replace(/×/g,'*').replace(/÷/g,'/').replace(/√/g,'sqrt').replace(/(\d)\s*(?=π|pi|sqrt|\()/gi,'$1*').replace(/\s+/g,' ').trim()
  if(!s||s.length>145||/[^0-9+*/.πeEipqsrt^()\s-]/.test(s))return NaN
  const a=s.match(/\d*\.?\d+(?:[eE][+-]?\d+)?|pi|π|sqrt|[^\s]/gi)||[]
  let i=0
  const eat=x=>a[i]===x?(i++,true):false
  function atom(){
   if(eat('(')){let n=sum();return eat(')')?n:NaN}
   if(eat('sqrt'))return Math.sqrt(atom())
   if(eat('pi')||eat('π'))return Math.PI
   return Number(a[i++])
  }
  function exponent(){
   if(eat('-'))return -exponent()
   if(eat('+'))return exponent()
   const n=atom()
   if(!Number.isFinite(n))return NaN
   if(!eat('^'))return n
   const e=exponent()
   return Math.abs(e)>308||(!n&&e<=0)?NaN:n**e
  }
  function prod(){
   let x=exponent()
   while(eat('*')||eat('/')){const div=a[i-1]==='/';const y=exponent();if(!Number.isFinite(y)||div&&!y)return NaN;x=div?x/y:x*y}
   return x
  }
  function sum(){
   let x=prod()
   while(eat('+')||eat('-')){const minus=a[i-1]==='-';const y=prod();x+=minus?-y:y}
   return x
  }
  const n=sum()
  return i===a.length&&Number.isFinite(n)?n:NaN
 }
 function valueOf(input,unit){
  let s=String(input).trim(),u=normalize(unit)
  if(u&&normalize(s).endsWith(u)){
   let j=s.length;while(j>0&&normalize(s.slice(j))!==u)j--
   s=s.slice(0,j).trim()
  }
  return parseNumber(s)
 }
 function judge(input,answer,unit=''){
  if(!normalize(input))return false
  if(Array.isArray(answer)){
   const norm=x=>normalize(x).replace(/\s+/g,' ').replace(/([\u4e00-\u9fa5]) (?=[\u4e00-\u9fa5])/g,'$1').replace(/[。.!！]$/,'')
   return answer.some(v=>norm(v)===norm(input))
  }
  const n=valueOf(input,unit)
  return Number.isFinite(n)&&Math.abs(n-answer)<=Math.max(answer===0?1e-12:0,Math.abs(answer)*1e-8)
 }
 function compare(a,b){
  const rows=[]
  for(let section of ['params','read']){
   const l=new Map(a?.[section]||[]),r=new Map(b?.[section]||[])
   for(let k of new Set([...l.keys(),...r.keys()]))rows.push({section,k,a:l.get(k)??'—',b:r.get(k)??'—',diff:String(l.get(k))!==String(r.get(k))})
  }
  return rows
 }
 function delta(rows){
  for(const {section,k,a,b,diff} of rows){
   if(section!=='read'||!diff)continue
   const parse=s=>normalize(s).match(/^([+-]?\d+(?:\.\d{1,5})?)\s*([a-zA-Z0-9Ωμ°℃%²³千克毫升厘米米秒次格份个牛帕焦克天倍/·]+)?$/)
   const x=parse(a),y=parse(b)
   if(x&&y&&x[2]===y[2]&&+x[1]!==+y[1]&&Math.max(Math.abs(+x[1]),Math.abs(+y[1]))<1e6){
    let unit=x[2]||''
    return {k,unit:unit==='%'?'个百分点':unit,n:+(+y[1]-x[1]).toFixed(5),ex:y[1]+' − ('+x[1]+')'}
   }
  }
  return null
 }

 const checks={
  mixture8:['候选数',null,'待测样品'],
  ionshift8:['电场方向',null,'观察进度|场强大小|阳离子迁移率|阴离子迁移率'],
  measure:['浸入体积占比',[50,100],'物块体积|材料密度|初始水量'],
  water8:['浸入比例',[25,100],'原水量|石块体积'],
  fraction8:['每格再分',[2,4],'平均分成|涂色份数'],
  volume8:['每行个数',[2,4],'每层行数'],
  gaslaw:['末体积 / 初体积',[.5,2],'初温|初始压强'],
  exturn:['弯道半径',[20,40],'最大静摩擦因数|路面倾角'],
  exincline:['初速',[8,16],'坡角|发射仰角|起点竖直高度|空气阻力'],
  exrail:['电阻',null,'质量|外力|磁场|轨距'],
  ph8single:['缝宽',[.1,.2],'屏距|波长'],
  ph8ice:['有效功率',[100,200],'冰的质量'],
  ph8resonate:['测点位置',[25,50],'阶数|弦张力|线密度|弦长'],
  ph8bell:['线圈电流',[-1,1],'绕组匝数|距右端|线圈长'],
  galvan:['等效电流',[.5,1],'每个半池体积|初始铜离子浓度|初始锌离子浓度|观察总时长|观察进度'],
  thermal7:['水量',[100,150],'时间|有效热功率|探头位置|散热条件'],
  colorcell8:['样品光程',[1,2],'样品浓度|背景吸光度|样品空白校正'],
  chemsalt:['水的质量',[100,110],'盐的总量|水温'],
  eqshift8:['催化倍率',null,'平衡常数|A 初始浓度|B 初始浓度'],
  meniscus8:['视线高出液面',null,'实际液体体积'],
  flaskerror8:['实际体积与刻度之差',[-5,0],'容量瓶|试样纯度|转移损失'],
  chemtitrate:['酸的种类',null,'初始酸浓度（mol/L）|已加入'],
  chemco:['计算方式',null,'通入本杯|接收液']
 }
 const number=v=>parseFloat(normalize(v))
 function guidance(id,a,b,rows){
  const rule=checks[id]
  if(!a||!b)return ''
  if(id==='impact'){
   const val=(s,k)=>number(new Map(s.read).get(k))
   const peak=s=>val(s,'接触力大小')>0&&val(s,'甲速度')===val(s,'乙速度')
   const end=s=>val(s,'接触力大小')===0&&val(s,'乙的冲量')>0
   if(!(peak(a)&&end(b)||peak(b)&&end(a)))return '再检查时刻。用「最大压缩」和「刚分离」各记一组，留意接触力与速度。'
   if(rows.some(r=>r.section==='params'&&r.diff&&/质量|初速度|恢复系数|接触刚度/.test(r.k)))return '两次初始条件不同。请用同一场碰撞比较两个时刻。'
   return '已读到共速受压与接触力归零两个时刻。再看看总动量是否守恒。'
  }
  if(!rule)return ''
  const [k,want,fixed]=rule,variable=rows.find(r=>r.k===k)
  if(!variable)return '从实验台重新采集可同时记录操作条件。'
  const change=rows.filter(r=>r.diff&&fixed.split('|').includes(r.k)&&r.a!=='—'&&r.b!=='—')
  if(change.length)return '还改变了「'+change[0].k+'」。请保持它不变，只比较「'+k+'」。'
  if(!variable.diff)return '两组「'+k+'」相同，试着改变它再记录。'
  if(want){
   const values=[number(variable.a),number(variable.b)].sort((a,b)=>a-b)
   if(values.some((v,i)=>v!==want[i]))return '检查「'+k+'」。按题设分别取 '+want.join(' 和 ')+'（单位同控件）再比较。'
  }
  if(id==='meniscus8'&&number(variable.a)*number(variable.b)>=0)return '请分别记录高于液面和低于液面两种视线。'
  return '已记录两种「'+k+'」。请根据下方读数解释观察结果。'
 }

 const levels=['基础','综合','拔高']
 function inspect(id,field,shots){
  let [a,b]=shots||[],rows=compare(a,b),changes=rows.filter(r=>r.diff&&r.a!=='—'&&r.b!=='—')
  const need=window.Rules12?.[id]||{},tip=guidance(id,a,b,rows)
  const norm=x=>normalize(x).replace(/\s/g,'')
  let ok=true,errors=[]
  if(!a||!b){ok=false;errors.push('按题意先后记下甲、乙两组。')}
  else{
   for(const [k,required]of Object.entries(need)){
    const vals=Array.isArray(required)?required:[required,required]
    for(let i=0;i<2;i++){
     const v=vals[i],rec=shots[i],cur=k==='预设'?rec.label:[...rec.params,...rec.read].find(x=>x[0]===k)?.[1]
     if(v!=null&&(cur==null||(typeof v==='number'?!(Math.abs(number(cur)-v)<1e-7):norm(cur)!==norm(v)))){
       errors.push((i?'乙':'甲')+'组「'+k+'」'+(cur==null?'未记录，检查预设或读数模式':'应为 '+(v===''?'空':v)+'，记录为 '+(cur||'空'))+'。')
     }
    }
   }
   const reader=(s,k)=>number(new Map(s.read).get(k))
   const requireRecord=(ok,msg)=>{if(!ok)errors.push(msg)}
   if(id==='chemstudio')requireRecord(Math.abs(reader(a,'固体')-63.5)<.01&&Math.abs(reader(b,'固体')-107.9)<.01,'分别从铁与铜盐预设重新开始，向两组各加入 5 份对应的金属。')
   if(id==='chembench')requireRecord(reader(a,'管内累计')>0&&reader(b,'管内累计')===0&&reader(b,'全台逸出')>0,'两组都要实际加入试剂，比较管内累计量和全台逸出量。')
   if(id==='chemco')requireRecord(reader(a,'通入本杯')>0&&reader(b,'通入本杯')>0,'两次都需将气体实际通入接收液。')
   if(id==='chemcaco')requireRecord(reader(a,'收集滤渣')>0&&reader(b,'杯内沉淀')>0,'先过滤并保留滤液，再补加钙离子，检查是否重新产生沉淀。')
   if(id==='chembench')requireRecord(!changes.some(r=>r.k==='单次加样或转移'),'请保持两次的单次加样量相同。')
   if(id==='airratio8')requireRecord(reader(a,'气体温度')>reader(b,'气体温度')&&changes.some(r=>r.k==='观察进度'&&number(r.b)===100),'先记耗氧刚结束的高温读数，再将进度移到 100% 等待冷却。')
   if(!changes.some(r=>r.k===field)&&!errors.length)errors.push('请改变或观察「'+field+'」'+(id==='chembench'?'，先将读数切到气路':'')+'，检查两组是否有不同读数。')
   if(tip&&!tip.startsWith('已')&&!errors.length)errors.push(tip)
   ok=!errors.length
  }
  let data=null
  if(a&&b){
   const d=delta(changes.filter(r=>r.k===field))||delta(changes)
   if(d)data=['用表中显示值算「'+d.k+'」的变化量（乙 − 甲），含正负号。',d.n,d.unit,d.ex+' = '+d.n+' '+d.unit+'。相减时保持单位一致。']
   else{
    let r=changes.find(r=>r.section==='read'&&String(r.b).length<=24)||changes.find(r=>r.k===field)||changes[0]
    if(r&&String(r.b).length<=26&&!String(r.b).includes('$'))data=['从对照表读取乙组「'+r.k+'」的完整显示值。',[String(r.b)],'','从甲的「'+r.a+'」变为乙的「'+r.b+'」。']
    else data=['对照表中有几行数据发生变化？不计未变化的行。',rows.filter(r=>r.diff).length,'行','逐行比较甲乙两列，把显示不同的项目各计一次。']
   }
  }
  return {ok,rows,data,msg:errors.slice(0,3).join(' ')||'两组记录符合本题核对条件。'}
 }
 function taskFor(id,i,shots){
  let v=Learn12[id],bank=Written11[id],l=i%3
  if(i<6)return {steps:[[v[3],bank[0],v[4],v[5],bank[1],v[6]][i]]}
  if(i>=9){
   let [stem,steps]=[v[7],[bank[3][0],v[8]],v[9]][l]
   return {stem,steps,solution:l===1?bank[3][1]:''}
  }
  const [field,e,m,h]=v[10],evidence=inspect(id,field,shots)
  return {stem:bank[2][0],steps:[...(evidence.data?[evidence.data]:[]),...[ [e],m,h ][l]],evidence,solution:bank[2][1]}
 }
 function scoreTask(task,answers){
  const results=task.steps.map(([q,v,u],j)=>judge(answers[j]??'',v,u))
  return {results,score:results.filter(Boolean).length+Number(!!task.evidence?.ok),max:results.length+Number(!!task.evidence)}
 }
 function diagnostic(val,answer,unit){
  if(!String(val??'').trim())return '这一步还没填。'
  if(Array.isArray(answer))return '短答未匹配。请对照题目指定的词或句式。'
  const v=valueOf(val,unit)
  if(!Number.isFinite(v))return '未识别算式。用数字、分数或四则运算，单位已标在框外。'
  if(answer!==0&&Math.abs(v+answer)<=Math.abs(answer)*1e-8)return '大小正确，检查正负号或相减的先后顺序。'
  if(answer&&v&&Math.abs(Math.log10(Math.abs(v/answer))%1)<1e-8)return '检查小数点、百分数和单位换算。'
  if(answer&&Math.abs(v/answer-1)<.001)return '结果很接近，检查题目要求的精度，可直接输入分数或算式。'
  return v>answer?'结果偏大，检查代入的量。':'结果偏小，检查代入的量。'
 }
 function mount({id,entry,current,records,rich,task,query,initial,lev,visit}){
  const bank=window.Written11?.[id],area=$('#other11'),modes=$('#modes11'),bar=$('#capture11'),mc=$('#mc11')
  if(!bank||!window.Learn12?.[id])return ()=>{}
  const state=get(id),labels=['选择','填空',typeof bank[1][1]==='number'?'计算':'应用','探究','大题']
  const button=(op,label,cls='')=>'<button type="button" data-w11="'+op+'" class="'+cls+'">'+label+'</button>'
  const start=initial?query.get('study'):''
  let mode=start==='lab'?3:start==='write'?1:0,focus=state.findIndex(a=>a.done&&!a.pass),warn=false
  const diffs=[0,0,0,0,0]
  for(let j=1;j<5;j++){
   const group=state.slice(3*j-3,3*j)
   diffs[j]=Math.max(0,group.findIndex(a=>!a.pass))
  }
  if(start==='wrong'&&!Practice9.stats(id).wrong&&focus>=0){mode=1+Math.floor(focus/3);diffs[mode]=focus%3}
  if(start==='lab'&&[0,1,2].includes(+query.get('tier'))&&query.has('tier'))diffs[3]=+query.get('tier')
  const index=()=>3*(mode-1)+diffs[mode]
  const save=()=>{
   try{localStorage.setItem(key(id),JSON.stringify(state))}catch{warn=true}
   if(warn&&$('#warn11'))$('#warn11').textContent='本设备未提供足够存储，答案只在本页保留。'
  }
  const head=()=>{
   const t=total(id),p=Practice9.stats(id)
   $('#allscore11').textContent='通过 '+t.pass+' / 21'+(t.wrong?'　待订正 '+t.wrong:'')
   $('#mini9').textContent=t.wrong?'待订正 '+t.wrong:t.pass===21?'已通过':'讲练 '+t.pass+'/21'
   if(!entry)$('#learn9').textContent=t.wrong?'订正':'讲练'
   modes.innerHTML=labels.map((text,i)=>{
    const g=state.slice(3*i-3,3*i),sub=i===0?p.pass+'/9':g.some(a=>a.done&&!a.pass)?'订正':g.filter(a=>a.pass).length+'/3'
    return '<button type="button" data-mode11="'+i+'" aria-pressed="'+(mode===i)+'">'+text+'<small>'+sub+'</small></button>'
   }).join('')
  }
  const notice=t=>{const e=$('#err11');if(e){e.textContent=t;visit(e,'nearest')}}
  const shotView=(s,j,a)=>{
   const choice=records().map((r,n)=>'<option value="'+n+'">'+esc(r.date)+' · '+esc(r.label)+'</option>').join('')
   return '<section class="shot11"><b>'+['甲','乙'][j]+'</b> '+(s?esc(s.label)+'<small>'+esc(s.date)+'</small>':'未记录')+
    '<div>'+(a.done?'':button('s'+j,s?'替换为当前':'记下当前'))+
    (!a.done&&choice?'<select aria-label="从记录中选取'+(j?'乙':'甲')+'" data-log11="'+j+'"><option value="">取旧记录</option>'+choice+'</select>':'')+'</div></section>'
  }
  const settings=()=>{
   if(entry)return ''
   const names=new Set(['预设',...current().params.map(row=>row[0])])
   const show=x=>x==null?'—':x===''?'留空':x
   const fields=Object.entries(Rules12[id]||{}).filter(([k])=>names.has(k)&&!['连通河段','入选项目'].includes(k))
   if(!fields.length)return ''
   return '<details class="params12"><summary>核对操作条件</summary><small>依次记录甲、乙，单位同面板。切换预设后再检查。</small>'+fields.map(([k,v])=>'<div><span>'+esc(k)+'</span><b>'+esc(Array.isArray(v)?v.map(show).join(' → '):show(v))+'</b></div>').join('')+'</details>'
  }
  const pairUI=a=>{
   let [x,y]=a.shots||[]
   const rows=compare(x,y),tip=x&&y?inspect(id,Learn12[id][10][0],a.shots).msg:"",dif=rows.filter(r=>r.diff),d=x&&y?delta(rows):null
   const table=arr=>'<table><thead><tr><th>对照项目</th><th>甲</th><th>乙</th></tr></thead><tbody>'+arr.map(r=>'<tr><th>'+esc(r.k)+'</th><td>'+esc(r.a)+'</td><td>'+esc(r.b)+'</td></tr>').join('')+'</tbody></table>'
   return '<div class="lab11">'+settings()+'<details><summary>回顾本节实验</summary><p>'+rich(task)+'</p></details>'+
    (entry?'<p>请用完整专题实验台采集数据。已填写的文字会保留。</p><a class="jump9" href="index.html?lab&study=lab&tier='+diffs[3]+'&lev='+esc(lev)+'#'+id+'">进入专题实验台 ›</a>':
    (a.done?'':'<div class="line11">'+button('do','去实验台采集','main11')+'<small>改变条件前后各记一组</small></div>')+'<div class="pair11">'+shotView(x,0,a)+shotView(y,1,a)+'</div>')+
    (tip&&!a.done?'<p class="tip11">'+esc(tip)+'</p>':'')+
    (x||y?'<div class="sheet11">'+table(x&&y&&dif.length?dif:rows)+(x&&y&&dif.length&&rows.length>dif.length?'<details><summary>未变化项目</summary>'+table(rows.filter(r=>!r.diff))+'</details>':'')+'</div>':'')+
    (x?.info||y?.info?'<small>甲　'+esc(x?.info||'—')+'<br>乙　'+esc(y?.info||'—')+'</small>':'')+
    '</div>'
  }
  function draw(){
   head();area.hidden=!mode;mc.hidden=!!mode
   if(mode!==3)bar.hidden=true
   if(!mode){area.innerHTML='';return}
   const i=index(),a=state[i],l=diffs[mode],q=taskFor(id,i,a.shots),grade=scoreTask(q,a.answers||[]),off=a.done
   const name=mode===3?'实验探究':mode===4?'综合大题':labels[mode]
   const marker=(ok)=>'<span class="mark12 '+(ok?'ok12':'no12')+'">'+(ok?'✓ 1 分':'待订正 · 0 分')+'</span>'
   let body='<div class="tiers12">'+levels.map((t,j)=>{
    const b=state[3*(mode-1)+j]
    return '<button type="button" data-tier12="'+j+'" aria-pressed="'+(l===j)+'">'+t+(b.done?' <small>'+b.score+'/'+b.max+'</small>':b.answers?.some(Boolean)||b.shots?.length?' ·':'')+'</button>'
   }).join('')+'</div><div class="task11">'
   if(q.stem)body+='<h4>'+name+' · '+levels[l]+'</h4><p>'+rich(q.stem)+'</p>'
   if(mode===3){
    if(id==='chembench')body+='<p>把「读数」切换到「气路」后再记录。</p>'
    const old=state.slice(6,9).find(v=>v!==a&&v.shots?.[0]&&v.shots[1]&&inspect(id,Learn12[id][10][0],v.shots).ok)
    if(old&&!off&&!a.shots?.some(Boolean))body+=button('copy','沿用本专题的两组记录')
    body+=pairUI(a)
   }
   if(off)body+='<div class="sol11 '+(a.pass?'':'miss12')+'" role="status"><b>'+a.score+' / '+a.max+' 分　'+(a.pass?'全部正确':a.score?'保留已得分的步骤':'逐步查看提示')+'</b></div>'
   if(off&&q.evidence)body+='<div class="step12"><b>操作与条件</b>'+marker(q.evidence.ok)+'<p>'+esc(q.evidence.msg)+'</p></div>'
   q.steps.forEach(([prompt,ans,u,why],j)=>{
    const numeric=typeof ans==='number',ok=grade.results[j],answer=numeric?+ans.toPrecision(11):ans[0],value=a.answers?.[j]??''
    const label=q.steps.length===1?'':mode===3&&j===0&&q.evidence.data?'读数与比较':'第 '+(j+1)+' 步'
    body+='<section class="step12"><b>'+(label||name+' · '+levels[l])+'</b>'+(off?marker(ok):'')+
    '<label><span class="prompt12">'+rich(prompt)+'</span><span class="line11"><input class="field12" data-a12="'+j+'" autocomplete="off" maxlength="150" placeholder="'+(numeric?'数字、分数或算式':'按题意填简短答案')+'" value="'+esc(value)+'" '+(off?'readonly':'')+'><span>'+esc(u)+'</span></span></label>'
    if(off)body+='<div class="feedback12 '+(ok?'':'no12')+'">'+(ok?'':'<b>'+diagnostic(value,ans,u)+'</b><p>参考　'+esc(answer)+' '+esc(u)+'</p>')+'<div>'+rich(why)+'</div></div>'
    body+='</section>'
   })
   body+='<details'+(!off&&a.scratch?' open':'')+'><summary>演算与思路（草稿，不计分）</summary><textarea id="scratch11" aria-label="草稿" rows="3" maxlength="2200" placeholder="记下推导或用自己的话作答">'+esc(a.scratch)+'</textarea>'+(a.prior!=null?'<small>上一版自评 '+a.prior+'/3，另行保留。</small>':'')+'</details><div role="status" id="err11"></div><div id="warn11"></div>'
   if(!off)body+=button('send','提交批改','main11')+'<small class="hint11">'+(mode===3?'两组记录、读数和各小问独立计分。':'每个答题框对应一个得分点。')+'短答按指定词语和已收录同义写法核对。</small>'
   else body+=(q.solution?'<details open class="whole12"><summary>完整思路</summary><p>'+rich(q.solution)+'</p></details>':'')+'<div class="line11">'+button('redo',a.pass?'重练此题':'订正错步',a.pass?'':'main11')+button('read','回看讲解')+(i<11?button('next',l===2?'下一题型 →':levels[l+1]+' →',a.pass?'main11':''):'')+'</div>'
   area.innerHTML=body+'</div>'
   if(warn)save()
  }
  function dock(){
   const shots=state[index()].shots||[]
   bar.hidden=false
   bar.innerHTML='<details><summary>探究任务 · '+(shots.filter(Boolean).length)+' / 2 组</summary><p>'+rich(bank[2][0])+'</p>'+settings()+'</details><div class="line11">'+button('s0',shots[0]?'重记甲':'记下甲')+button('s1',shots[1]?'重记乙':'记下乙')+button('return','返回作答','main11')+'</div><small role="status" id="dockmsg11"></small>'
  }
  function take(j,record){
   const a=state[index()],v=record||current(),rows=arr=>(arr||[]).slice(0,60).map(([x,y])=>[String(x),String(y)])
   const shot={audit:v.audit,label:v.label,params:rows(v.params),read:rows(v.read),info:v.info,date:v.date||new Date().toLocaleTimeString('zh-CN',{hour12:false})}
   if(!shot.params.length&&!shot.read.length&&!shot.info)return notice('这组还没有可用的记录。请先运行实验。')
   a.shots??=[]
   const other=a.shots[1-j]
   if(other&&other.label===shot.label&&other.info===shot.info&&!compare(other,shot).some(r=>r.diff)){
    const msg='两组读数相同，请先改变条件或让实验向前运行。'
    if(!bar.hidden)$('#dockmsg11').textContent=msg
    else notice(msg)
    return
   }
   if(other&&a.answers?.length){
    if(a.shots[j])a.answers[0]=''
    else a.answers.unshift('')
   }
   a.shots[j]=shot
   a.done=a.pass=false;save();draw()
   if(!bar.hidden){dock();$('#dockmsg11').textContent='已记录'+(j?'乙':'甲')+'组。'+(other?inspect(id,Learn12[id][10][0],a.shots).msg:'改变条件再记另一组。')}
  }
  function act(e){
   if(!mode)return
   const tier=e.target.closest('[data-tier12]')?.dataset.tier12
   if(tier!=null){diffs[mode]=+tier;bar.hidden=true;draw();return}
   const op=e.target.closest('[data-w11]')?.dataset.w11
   if(!op)return
   const i=index(),a=state[i],q=taskFor(id,i,a.shots)
   if(op==='do'){dock();visit($('.workspace'));return}
   if(op==='return'){bar.hidden=true;draw();visit(area);return}
   if(op==='s0'||op==='s1'){take(+op[1]);return}
   if(op==='copy'){
    let old=state.slice(6,9).find(v=>v!==a&&v.shots?.[0]&&v.shots[1]&&inspect(id,Learn12[id][10][0],v.shots).ok)
    if(old){a.shots=old.shots.slice();a.answers=['',...(a.answers||[])];save();draw()}
    return
   }
   if(op==='send'){
    if(mode===3&&(!a.shots?.[0]||!a.shots?.[1]))return notice('先在实验台取得甲、乙两组记录。')
    const values=Array.from(area.querySelectorAll('[data-a12]'),el=>el.value.trim())
    if(!values.some(Boolean))return notice('请至少填写一个得分点。')
    const {score,max}=scoreTask(q,values)
    Object.assign(a,{answers:values,pass:score===max,done:true,score,max});a.initial??=a.pass
    bar.hidden=true;save();draw();visit($('.sol11'))
   }
   if(op==='read')visit($('.ex9'))
   if(op==='redo'){
    const {results}=scoreTask(q,a.answers||[])
    a.answers=results.map((ok,j)=>!a.pass&&ok?a.answers[j]:'')
    a.pass=a.done=false;save();draw()
    if(mode===3&&!q.evidence.ok)visit(area)
    else visit(Array.from(area.querySelectorAll('[data-a12]')).find(el=>!el.value)?.closest('.step12')||area)
   }
   if(op==='next'&&i<11){mode=1+Math.floor((i+1)/3);diffs[mode]=(i+1)%3;draw();visit($('.quizhead9'))}
  }
  modes.onclick=e=>{const b=e.target.closest('[data-mode11]');if(b){mode=+b.dataset.mode11;draw()}}
  area.onclick=bar.onclick=act
  area.oninput=e=>{
   if(!mode)return
   const a=state[index()],t=e.target
   if(t.hasAttribute('data-a12')){a.answers??=[];a.answers[+t.dataset.a12]=t.value}
   else if(t.id==='scratch11')a.scratch=t.value
   else return
   save()
  }
  area.onchange=e=>{const el=e.target;if(el.hasAttribute('data-log11')&&el.value!=='')take(+el.dataset.log11,records()[+el.value])}
  area.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.matches('[data-a12]')){
    const next=area.querySelector('[data-a12="'+(+e.target.dataset.a12+1)+'"]')
    if(next)next.focus()
    else area.querySelector('[data-w11=send]')?.click()
  }}
  draw();return head
 }
 return {mount,total,judge,get,delta,inspect,taskFor,scoreTask,parseNumber}
})()
