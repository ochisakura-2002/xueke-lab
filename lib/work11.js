'use strict';
window.Work11=(()=>{
 const $=q=>document.querySelector(q)
 const esc=t=>String(t??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
 window.addEventListener?.('pageshow',e=>{if(e.persisted&&$('#home8'))cache.clear()})
 const key=id=>(window.PUBLIC8?'xueke-lab:':'guide:')+'writing11:'+id
 const cache=new Map()
 function get(id){
  if(cache.has(id))return cache.get(id)
  let state=[]
  try{state=JSON.parse(localStorage.getItem(key(id))||'[]')}catch{}
  if(!Array.isArray(state))state=[]
  state=Array.from({length:4},(_,j)=>state[j]&&typeof state[j]==='object'?state[j]:{})
  cache.set(id,state);return state
 }
 const total=id=>{
  const s=Practice9.stats(id),w=get(id)
  return {...s,total:s.total+w.filter(a=>a.done).length,pass:s.pass+w.filter(a=>a.pass).length,wrong:s.wrong+w.filter(a=>a.done&&!a.pass).length}
 }
 const normalize=x=>String(x).normalize('NFKC').replace(/[−﹣]/g,'-').trim()
 function parseNumber(input){
  const s=normalize(input).replace(/\s*([/×÷*])\s*/g,'$1').replace('÷','/').replace(/(?:×|\*)10\^([+\-]?\d+)$/i,'e$1')
  const parts=s.split('/')
  if(parts.length>2||parts.some(x=>!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(x)||!Number.isFinite(+x)))return NaN
  return +parts[0]/+(parts[1]??1)
 }
 function judge(input,answer,unit=''){
  let s=normalize(input)
  if(!s)return false
  if(Array.isArray(answer)){
   const norm=x=>normalize(x).replace(/\s+/g,' ').replace(/[。.!！]$/,'')
   return answer.some(v=>norm(v)===norm(s))
  }
  const u=normalize(unit)
  if(u&&s.endsWith(u))s=s.slice(0,-u.length).trim()
  const n=parseNumber(s)
  return Number.isFinite(n)&&Math.abs(n-answer)<=Math.max(1e-14,Math.abs(answer)*1e-8)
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
 // Compare recorded instrument values, never infer whether an explanation is correct.
 const checks={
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
 function mount({id,entry,current,records,rich,task,query,initial,lev,visit}){
  const bank=window.Written11?.[id],area=$('#other11'),modes=$('#modes11'),bar=$('#capture11'),mc=$('#mc11')
  if(!bank)return ()=>{}
  const state=get(id),labels=['选择','填空',typeof bank[1][1]==='number'?'计算':'应用','探究','大题']
  const button=(op,label,cls='')=>'<button type="button" data-w11="'+op+'" class="'+cls+'">'+label+'</button>'
  const start=initial?query.get('study'):''
  let mode=start==='lab'?3:start==='write'?1:0,focus=state.findIndex(a=>a.done&&!a.pass),warn=false
  if(start==='wrong'&&!Practice9.stats(id).wrong&&focus>=0)mode=focus+1
  const save=()=>{
   try{localStorage.setItem(key(id),JSON.stringify(state))}catch{warn=true}
   if(warn&&$('#warn11'))$('#warn11').textContent='本设备未提供足够存储，答案只在本页保留。'
  }
  const head=()=>{
   const t=total(id),p=Practice9.stats(id)
   $('#allscore11').textContent='通过 '+t.pass+' / 13'+(t.wrong?'　待订正 '+t.wrong:'')
   $('#mini9').textContent=t.wrong?'待订正 '+t.wrong:t.pass===13?'已通过':'讲练 '+t.pass+'/13'
   if(!entry)$('#learn9').textContent=t.wrong?'订正':'讲练'
   modes.innerHTML=labels.map((text,i)=>{
    const a=state[i-1],sub=i===0?p.pass+'/9':a.pass?'已通过':a.done?'待订正':a.value||a.shots?.length?'继续':['','基础','综合','综合','拔高'][i]
    return '<button type="button" data-mode11="'+i+'" aria-pressed="'+(mode===i)+'">'+text+'<small>'+sub+'</small></button>'
   }).join('')
  }
  const notice=t=>{const e=$('#err11');if(e){e.textContent=t;visit(e,'nearest')}}
  const shotView=(s,j)=>{
   const choice=records().map((r,n)=>'<option value="'+n+'">'+esc(r.date)+' · '+esc(r.label)+'</option>').join('')
   return '<section class="shot11"><b>'+['甲','乙'][j]+'</b> '+(s?esc(s.label)+'<small>'+esc(s.date)+'</small>':'未记录')+
    '<div>'+button('s'+j,s?'替换为当前':'记下当前')+
    (choice?'<select aria-label="从记录中选取'+(j?'乙':'甲')+'" data-log11="'+j+'"><option value="">取旧记录</option>'+choice+'</select>':'')+'</div></section>'
  }
  const pairUI=a=>{
   let [x,y]=a.shots||[]
   const rows=compare(x,y),tip=guidance(id,x,y,rows),dif=rows.filter(r=>r.diff),d=x&&y?delta(rows):null
   const table=arr=>'<table><thead><tr><th>对照项目</th><th>甲</th><th>乙</th></tr></thead><tbody>'+arr.map(r=>'<tr><th>'+esc(r.k)+'</th><td>'+esc(r.a)+'</td><td>'+esc(r.b)+'</td></tr>').join('')+'</tbody></table>'
   return '<div class="lab11"><details><summary>查看操作步骤</summary><p>'+rich(task)+'</p></details>'+
    (entry?'<p>请用完整专题实验台采集数据。已填写的文字会保留。</p><a class="jump9" href="index.html?lab&study=lab&lev='+esc(lev)+'#'+id+'">进入专题实验台 ›</a>':
    '<div class="line11">'+button('do','去实验台采集','main11')+'<small>改变条件前后各记一组</small></div><div class="pair11">'+shotView(x,0)+shotView(y,1)+'</div>')+
    (tip?'<p class="tip11">'+esc(tip)+'</p>':'')+
    (x||y?'<div class="sheet11">'+table(x&&y&&dif.length?dif:rows)+(x&&y&&dif.length&&rows.length>dif.length?'<details><summary>未变化项目</summary>'+table(rows.filter(r=>!r.diff))+'</details>':'')+'</div>':'')+
    (x?.info||y?.info?'<small>甲　'+esc(x?.info||'—')+'<br>乙　'+esc(y?.info||'—')+'</small>':'')+
    (d?'<div class="calc11"><b>用你的数据算一算</b><p>按表中读数，「'+esc(d.k)+'」乙减甲是多少'+(d.unit?'（'+esc(d.unit)+'）':'')+'？</p><div class="line11"><input id="delta11" autocomplete="off" aria-label="乙与甲的差值" maxlength="36" placeholder="含正负号" value="'+esc(a.delta||'')+'">'+button('diff','核对差值')+'</div><small role="status" id="check11">'+esc(a.deltaMsg)+'</small></div>':'')+'</div>'
  }
  function draw(){
   head();area.hidden=!mode;mc.hidden=!!mode
   if(mode!==3)bar.hidden=true
   if(!mode){area.innerHTML='';return}
   const i=mode-1,a=state[i],d=bank[i],essay=i>=2,locked=essay?a.reveal:a.done
   const label=['基础填空','综合'+labels[2],'实验探究','综合大题'][i]
   const text=(name,val,ph,rows)=>'<textarea id="'+name+'" aria-label="'+ph+'" rows="'+rows+'" maxlength="2200" placeholder="'+ph+'" '+(locked?'readonly':'')+'>'+esc(val)+'</textarea>'
   let body='<div class="task11"><h4>'+label+'</h4><p>'+rich(d[0])+'</p>'+(i===2?pairUI(a):'')
   if(essay)body+=text('written11',a.value,i===2?'写下两组现象、证据与结论':'按小问写出过程和结论',5)
   else{
    if(i===1&&typeof d[1]==='number')body+='<details'+(a.scratch?' open':'')+'><summary>写下演算过程（选填）</summary>'+text('scratch11',a.scratch,'演算步骤',3)+'</details>'
    body+='<label class="line11"><input id="written11" autocomplete="off" maxlength="125" aria-label="答案" placeholder="'+(typeof d[1]==='number'?'可填小数或分数':'填写答案')+'" value="'+esc(a.value)+'" '+(locked?'readonly':'')+'><span>'+esc(d[2])+'</span></label>'
   }
   body+='<div role="status" id="err11"></div><div id="warn11"></div>'
   if(!locked)body+=button('send',essay?'提交并对照评分点':'提交答案','main11')
   else{
    body+='<section class="sol11"><b>'+(essay?'参考解答':a.pass?'回答正确':'再检查一下')+'</b>'
    if(!essay)body+='<p>参考答案　<strong>'+esc(Array.isArray(d[1])?d[1][0]:d[1])+' '+esc(d[2])+'</strong></p>'
    body+='<p>'+rich(essay?d[1]:d[3])+'</p>'
    if(essay)body+='<fieldset><legend>逐项自评 · 选出已写到的要点</legend>'+d[2].map((t,n)=>'<label><input type="checkbox" data-point11="'+n+'" '+(a.points?.[n]?'checked':'')+'>'+rich(t)+'</label>').join('')+'</fieldset>'+button('grade',a.done?'更新自评':'保存自评','main11')+'<span id="grade11" role="status">'+(a.done?' 自评 '+a.points.filter(Boolean).length+' / 3':'')+'</span>'
    body+='</section><div class="line11">'+button('redo','重新作答')+button('read','回看讲解')+(mode<4?button('next','下一题 ›'):'')+'</div>'
   }
   area.innerHTML=body+'<small class="hint11">'+(essay?'开放题按三个要点自评，全部勾选并保存后记为通过。':'根据所填答案自动核对。')+' 作答保存在本设备。</small></div>'
   if(warn)save()
  }
  function dock(){
   const shots=state[2].shots||[]
   bar.hidden=false
   bar.innerHTML='<details><summary>探究任务 · '+(shots.filter(Boolean).length)+' / 2 组</summary><p>'+rich(task)+'</p><b>'+rich(bank[2][0])+'</b></details><div class="line11">'+button('s0',shots[0]?'重记甲':'记下甲')+button('s1',shots[1]?'重记乙':'记下乙')+button('return','返回作答','main11')+'</div><small role="status" id="dockmsg11"></small>'
  }
  function take(j,record){
   const a=state[2],v=record||current(),rows=arr=>(arr||[]).slice(0,60).map(([x,y])=>[String(x),String(y)])
   const shot={label:v.label,params:rows(v.params),read:rows(v.read),info:v.info,date:v.date||new Date().toLocaleTimeString('zh-CN',{hour12:false})}
   if(!shot.params.length&&!shot.read.length&&!shot.info)return notice('这组还没有可用的记录。请先运行实验。')
   a.shots??=[]
   const other=a.shots[1-j]
   if(other&&other.label===shot.label&&other.info===shot.info&&!compare(other,shot).some(r=>r.diff)){
    const msg='两组读数相同，请先改变条件或让实验向前运行。'
    if(!bar.hidden)$('#dockmsg11').textContent=msg
    notice(msg);return
   }
   a.shots[j]=shot;delete a.delta;delete a.deltaMsg
   a.done=a.pass=a.reveal=false;a.points=[]
   save();draw()
   if(!bar.hidden){dock();$('#dockmsg11').textContent='已记录'+(j?'乙':'甲')+'组。'+(other?'可以返回作答。':'改变条件再记另一组。')}
  }
  function act(e){
   const op=e.target.closest('[data-w11]')?.dataset.w11
   if(!op||!mode)return
   const a=state[mode-1],d=bank[mode-1]
   if(op==='do'){dock();visit(bar);return}
   if(op==='return'){bar.hidden=true;draw();visit(area);return}
   if(op==='s0'||op==='s1'){take(+op[1]);return}
   if(op==='diff'){
    const s=delta(compare(...a.shots)),v=$('#delta11').value
    if(!s||!v.trim())return notice('请先写出两组读数的差。')
    a.delta=v;a.deltaMsg=(judge(v,s.n,s.unit)?'正确。':'注意先乙后甲。')+s.ex+' = '+s.n+' '+s.unit
    $('#check11').textContent=a.deltaMsg;$('#err11').textContent='';save();return
   }
   if(op==='send'){
    a.value=$('#written11').value.trim()
    if(mode===3&&(!a.shots?.[0]||!a.shots?.[1]))return notice('请先从专题实验台取得甲、乙两组记录。')
    if(!a.value)return notice('请先填写自己的答案。')
    if(mode<3){a.pass=judge(a.value,d[1],d[2]);a.done=true;a.initial??=a.pass}
    else a.reveal=true
    save();draw();visit(area.querySelector('.sol11'),'nearest')
   }
   if(op==='grade'){
    a.points=Array.from(area.querySelectorAll('[data-point11]'),b=>b.checked)
    a.pass=a.points.every(Boolean);a.done=true
    save();draw();visit($('#grade11'),'nearest')
   }
   if(op==='read')visit($('.ex9'))
   if(op==='redo'){
    state[mode-1]={shots:a.shots,initial:a.initial};save();draw();visit(area)
   }
   if(op==='next'&&mode<4){mode++;draw();visit($('.quizhead9'))}
  }
  modes.onclick=e=>{const b=e.target.closest('[data-mode11]');if(b){mode=+b.dataset.mode11;draw()}}
  area.onclick=bar.onclick=act
  area.oninput=e=>{
   if(!mode)return
   const a=state[mode-1],t=e.target
   if(t.id==='written11')a.value=t.value
   else if(t.id==='scratch11')a.scratch=t.value
   else if(t.hasAttribute('data-point11')){
    a.points??=[false,false,false];a.points[+t.dataset.point11]=t.checked
    a.done=a.pass=false;$('#grade11').textContent=' 尚未保存自评';head()
   }else return
   save()
  }
  area.onchange=e=>{const el=e.target;if(el.hasAttribute('data-log11')&&el.value!=='')take(+el.dataset.log11,records()[+el.value])}
  area.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.matches('input#written11'))area.querySelector('[data-w11=send]')?.click()}
  draw();return head
 }
 return {mount,total,judge,get,delta}
})()
