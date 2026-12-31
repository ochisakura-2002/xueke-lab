(function(){
 'use strict';
 function normalise(t){
  return String(t||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'")
   .replace(/\b([ap])\.\s*m\./g,'$1m').replace(/\b(won't|can't|cannot)\b/g,w=>w==="won't"?'will not':'can not')
   .replace(/n't\b/g,' not').replace(/\blet's\b/g,'let us').replace(/'ll\b/g,' will')
   .replace(/'m\b/g,' am').replace(/'d\b/g,' would').replace(/'re\b/g,' are').replace(/'ve\b/g,' have')
   .replace(/\b(there|what|who|where|that|here|he|she|it|name|season|this|today|how)'s\b/g,'$1 is')
   .replace(/\bfavourite\b/g,'favorite')
   .replace(/\b(?:(?:mom|mum)(?:my)?|mummy)\b/g,'mother').replace(/\bsoccer\b/g,'football')
   .replace(/\b(?:school ?bag|backpack)\b/g,'bag').replace(/\bfall\b(?= (?:is my|best|because))/g,'autumn')
   .replace(/\b(?:at )?(7|8):00\b/g,'at $1').replace(/\b7\b/g,'seven').replace(/\b8\b/g,'eight')
   .replace(/\b2\b/g,'two').replace(/\b6\b/g,'six')
   .replace(/\bforty\b/g,'40').replace(/\bthirty\b/g,'30')
   .replace(/\btwenty[- ]five\b/g,'25').replace(/\btwenty\b/g,'20')
   .replace(/([a-z])['’]s\b/g,'$1 s');
 }
 const simple=t=>t.replace(/[^a-z0-9\u4e00-\u9fff]+/g,' ').trim();
 function match(p,text){
  if(!p.e13)return null;
  const t=normalise(text),flat=simple(t),clauses=t.split(/[.?!。！？;\n]+/).map(simple).filter(Boolean);
  const rule=p.e13;
  if(rule==='rhymes'||rule==='rime'){
   const r=t.replace(/([bfrhmpsv])[\s_([*【]+at\b/g,'$1at');
   const words=new Set(r.match(/\b(?:bat|flat|fat|hat|mat|pat|rat|sat|chat|that|vat|spat|splat|brat|gnat|scat|slat|tat)\b/g)||[]);
   return rule==='rhymes'?words.size>=2:words.size>=1&&/\bat\b|[(_*【]at[)_*】]/.test(t);
  }
  if(rule==='three')return clauses.filter(x=>(x.match(/\b[a-z]+\b/g)||[]).length>=2).length>=3;
  if(rule==='core')return /主干|主谓|主语|谓语|subject|verb|core/.test(t)&&/birds sing|birds.{0,20}sing/.test(flat);
  const test=(s,x)=>new RegExp('(?:^|[^a-z0-9])(?:'+x+')(?:$|[^a-z0-9])').test(s);
  return rule.split('~').every(group=>{
   const parts=group.replace(/^[+@]/,'').split('&');
   return (group.startsWith('@')?[flat]:clauses).some(s=>
    (!group.startsWith('+')||!/\b(?:not|never|neither|incorrect|wrong)\b/.test(s))&&
    parts.every(pattern=>pattern.startsWith('!')?!test(s,pattern.slice(1)):test(s,pattern)));
  });
 }
 window.NewEn14={match};
})();

;
window.Figures14=(()=>{
 const g='#17695b',ink='#243f3d',b='#336887',o='#a34c1e',pale='#dceee4'
 const P=(d,c=g,w=2,dash='',fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+dash+'"/>'
 const T=(x,y,t,c=ink,z=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+z+'" fill="'+c+'">'+t+'</text>'
 const dot=(x,y,r=3,fill=o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'
 const box=(x,y,w,h,c=g,f=pale)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke="'+c+'" stroke-width="1.6" fill="'+f+'"/>'
 const arrow=(x,y,a,d,c=g)=>P('M'+x+' '+y+'L'+a+' '+d,c,2)+'<g transform="translate('+a+' '+d+') rotate('+(Math.atan2(d-y,a-x)*180/Math.PI)+')">'+P('M-7 -3L0 0L-7 3',c)+'</g>'
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const axes=(x,y,X,Y)=>arrow(20,y,X,y,ink)+arrow(x,161,x,Y,ink)
 const figs={
  'j-math:t0-3':sol=>['桥孔横截面',axes(160,141,305,10)+P('M52 141Q160 -75 268 141',g,2.6)+box(106,60,108,81,b,'#e2edf4')+T(160,102,'宽 4 m',b)+T(105,37,'拱线')+T(264,161,'水面')+dot(106,60)+dot(214,60)+(sol?T(160,82,'高 3 m',o):'')],
  'j-math:t1-3':()=>['仰角与观测点',P('M18 148H300M265 148V28',ink,2.6)+P('M25 136H265',ink,1,'4 4')+P('M25 148V136L265 16V28',g)+P('M115 148V136L265 16',b)+T(68,163,'12 m')+T(76,91,'tan α = 0.5',g)+T(196,105,'tan β = 0.8',b)+T(279,127,'1.5 m')+dot(25,136)+dot(115,136)],
  'j-math:t1-4':()=>['斜边上的高',P('M57 23L57 149H225ZM57 137H69V149',ink)+P('M57 149L117.48 68.36l9.6 7.2l-7.2 9.6l-9.6 -7.2',g)+T(46,18,'A')+T(238,155,'B')+T(44,155,'C')+T(125,58,'D')+T(39,90,'6')+T(139,165,'8')],
  'j-math:t2-4':()=>['不放回抽取',seq(5,i=>dot(52+54*i,48,16,i<3?'#ac4e3e':'#7a918f')+T(52+54*i,53,i<3?'红':'白','#fff'))+T(160,96,'第一次抽取')+arrow(124,100,87,129)+arrow(196,100,233,129)+T(87,151,'取红后剩 4 球')+T(233,151,'取白后剩 4 球')],
  'j-math:x0':sol=>['抛物线与直线围成的区域',axes(55,148,289,10)+P('M55 148Q151 -68 247 148',g,2.5)+P('M55 148L231 16',b)+P('M119 52V100',o,1.6,'5 4')+dot(119,52)+dot(183,52)+T(110,43,'P')+T(194,65,'B')+T(44,161,'O')+T(248,164,'A')+T(290,163,'x')+T(43,16,'y')+(sol?T(202,98,'B (4, 8)',b):'')],
  'j-math:x1':()=>['折叠后的对应关系',box(62,20,168,126,ink,'none')+P('M62 111L198.5 20',g,2,'6 4')+P('M62 111L146 146L198.5 20Z',b,1.7,'','#dfecf5')+P('M62 111L198.5 20',g,2,'6 4')+T(52,160,'A')+T(241,160,'B')+T(241,21,'C')+T(50,21,'D')+T(50,118,'E')+T(199,15,'F')+T(146,163,'P')],
  's-math:t0-3':sol=>['函数与水平直线的三个交点',axes(160,86,305,8)+P('M20 76H300',b,1.5,'5 4')+T(49,67,'y = 2',b)+P(seq(145,i=>{const x=i/20-3.6;return (i?'L':'M')+(160+33*x)+' '+(76-5*(x**3-9*x))}),g,2.3)+dot(160,76)+T(172,103,'O')+(sol?T(60,101,'−3',o)+T(263,101,'3',o):'')],
  's-math:t1-3':()=>['直线与抛物线相交',axes(68,124,280,10)+P(seq(147,i=>{const y=i/20-1.8;return (i?'L':'M')+(68+5*y*y)+' '+(124-20*y)}),g)+P('M46 166L202 10',b)+T(248,27,'y² = 4x')+T(286,137,'x')+T(56,15,'y')+T(214,70,'y = x − 1',b)],
  's-math:t2-3':()=>['相邻两天的状态转移',seq(2,i=>dot(60,40+i*86,18,g)+dot(257,40+i*86,18,b)+T(60,45+i*86,i?'B':'A','#fff')+T(257,45+i*86,i?'B':'A','#fff'))+arrow(80,40,236,40)+arrow(80,126,236,126)+arrow(77,49,239,117,b)+arrow(77,117,239,49,b)+T(160,29,'0.8')+T(160,147,'0.7')+T(103,61,'0.2')+T(103,115,'0.3')+T(60,166,'今天')+T(257,166,'明天')],
  's-math:x0':()=>['直三棱柱的点位关系',P('M54 48L215 65L256 26L54 48V143L215 160L256 121V26M215 65V160',ink)+P('M54 143L256 121',ink,1.5,'5 4')+dot(54,87)+dot(235.5,140.5)+P('M54 87L235.5 140.5',o,1.5,'5 4')+T(41,151,'A')+T(210,174,'B')+T(269,124,'C')+T(40,45,'A₁')+T(213,52,'B₁')+T(269,23,'C₁')+T(249,155,'M')+T(40,92,'P')],
  'j-phy:t0-3':()=>['漂浮状态',P('M35 18V152H285V18',ink)+box(36,60,248,91,b,'#ddedf3')+box(114,42,92,90,g,'#f3d7ad')+P('M34 60H286',b,1.2,'5 3')+T(160,95,'木块')+T(67,104,'水',b)+T(248,48,'露出 20%')],
  'j-phy:t1-3':()=>['高挡并联，低挡断开支路开关',P('M146 24H50V136H270V24H160M146 9V39M160 15V33M50 84H74M98 84H270',ink)+box(135,125,52,22)+box(135,73,52,22)+T(161,89,'12 Ω')+T(161,141,'24 Ω')+P('M74 84L96 68',o)+dot(74,84)+dot(98,84)+T(88,62,'S')+T(198,18,'24 V')],
  'j-phy:t2-4':()=>['速度与时间的关系',axes(42,136,305,14)+P('M42 40H162M162 136H192M192 72H282',g,3)+P('M162 40V136M192 72V136M282 72V136M42 72H192',b,1,'4 4')+T(47,12,'v / (m·s⁻¹)')+T(28,45,'6')+T(28,77,'4')+T(156,153,'120')+T(196,153,'150')+T(280,153,'240')+T(299,124,'t / s')],
  's-phy:t0-3':()=>['正碰粘合后平抛',P('M20 62H185V146H308',ink,2)+box(40,38,34,24)+box(118,30,49,32)+T(57,55,'1 kg')+T(142,51,'3 kg')+arrow(42,24,103,24)+arrow(122,18,143,18)+T(71,16,'6 m/s')+T(170,19,'2 m/s')+P('M185 62Q234 62 283 146',o,2,'4 4')+T(149,109,'1.25 m')],
  's-phy:t2-3':()=>['导轨与运动导体棒，磁场垂直纸面',P('M291 38H46V134H291',ink)+box(37,67,18,38)+T(81,90,'1.5 Ω')+P('M206 38V134',o,6)+T(206,23,'0.5 Ω')+arrow(218,88,291,88,b)+T(253,76,'4 m/s')+T(135,156,'间距 0.5 m')+T(142,90,'B = 2 T',g)],
  'j-phy:x0':()=>['杠杆与水中物块',P('M33 49H284M23 69L33 49L43 69Z',ink)+P('M93 49V101',g,3)+P('M38 89V158H148V89',ink)+box(40,101,106,55,b,'#dcecf5')+box(70,101,46,43,g,'#ecd2ad')+dot(93,49)+dot(273,49)+T(33,38,'O')+T(93,38,'A')+T(273,38,'B')+arrow(273,53,273,104,o)+T(256,92,'F',o)+T(198,68,'OB = 40 cm')],
  'j-chem:t2-4':()=>['累计产气量与所加溶液质量',axes(54,134,296,22)+P('M54 134L219 35H274',g,2.5)+seq(4,j=>dot(109+55*j,134-33*Math.min(j+1,3))+T(109+55*j,153,10*j+10))+seq(3,j=>T(35,106-33*j,[1.1,2.2,3.3][j]))+T(100,15,'二氧化碳质量 / g')+T(205,171,'所加溶液质量 / g')],
  'j-bio:t2-3':()=>['食物网中的取食关系',arrow(45,83,99,39)+arrow(45,87,99,131)+arrow(133,135,192,135)+arrow(122,130,269,89)+arrow(128,39,269,78)+arrow(223,130,270,92)+T(30,90,'草')+T(116,42,'兔')+T(116,140,'鼠')+T(207,140,'蛇')+T(287,89,'鹰')],
  's-bio:t2-3':()=>['样本中三类基因型的个体数',P('M30 145H290',ink)+[72,96,32].map((v,i)=>box(52+i*85,145-v,45,v)+T(74+i*85,136-v,v)+T(74+i*85,164,['AA','Aa','aa'][i])).join('')]
 }
 function show(c,id,sol){
  const draw=figs[c+':'+id]
  if(!draw)return ''
  const [title,s]=draw(sol)
  return '<figure class="scheme"><svg viewBox="0 0 320 180" role="img" aria-label="'+title+'">'+s+'</svg><figcaption>'+title+' · 示意</figcaption></figure>'
 }
 return {show}
})()

;
'use strict'
window.Review14=(()=>{
 const $=s=>document.querySelector(s),main=$('#desk'),bottom=$('#bottom'),sheet=$('#sheet')
 const bank={},memory={},names={cn:'语文',math:'数学',en:'英语',phy:'物理',chem:'化学',bio:'生物学',his:'历史',geo:'地理',pol:'思想政治'},stages={j:'中考',s:'高考'}
 const tabs=['考点','专题','整卷'],numbers=['一','二','三']
 const methods={
 math:['等价变形与取值范围','列出定义域和非零条件。平方或去分母后回代；枚举分类时逐项核对端点。','区分充分、必要与充要条件。先确定研究区间，单调性分段讨论，参数临界值单独检验。'],
 cn:['文本依据与表达效果','准确摘录关键词，说明语境义、描写对象及其变化。说明作用时落实到具体内容。','先界定论题、材料立场和设问范围。分清文本事实、作者评价与读者推断，每一判断均给出文本依据。'],
 en:['语篇证据与形式','定位题干关键词的同义表达，先确定指代，再检查人称、时态、数和固定搭配。','判断段落间的递进、转折、因果或例证关系。推断不得超出证据范围，写作检查交际对象与信息完整性。'],
 phy:['研究对象与过程边界','画出对象受力或电路连接，列明状态变化前后不变量，统一单位后列式。','分阶段确定研究系统。合外力冲量可忽略时才可近似使用动量守恒，机械能是否守恒另据做功判断。'],
 chem:['微粒与守恒关系','区分学科事实与实验推论。书写方程式需核对反应物、条件、生成物和原子个数。','以守恒关系核查推断，离子方程式同时满足原子守恒、电荷守恒。讨论平衡移动时明确外界条件。'],
 bio:['结构、功能与证据','写清结构层次与功能，先描述观察到的差异，再解释两者的关系。','限定研究层次和自变量，区别相关性与因果性。解释数据时检查基准、对照和结论边界。'],
 his:['时空范围与史料实证','按事件顺序定位时代，说明材料能直接证明的事实及其限度。区分原因、措施、影响。','先辨史料形成时间、作者立场和用途，再用独立史料互证。区分历史现象、变化机制和影响范围。'],
 geo:['区域尺度与过程分析','结合图例、方向和比例尺识别位置。描述分布要说明总体格局、变化方向和局部异常。','锁定时空尺度和比较基准。按自然条件、人类活动、过程及结果建立因果关系，数据须对应具体区域。'],
 pol:['主体、依据与材料','辨明主体及其权利、义务或职责。引用所学观点后结合材料行为说明原因、影响或可行措施。','先限定知识模块和行为主体，再对应原理、材料事实与作用机制。辨析题需交代成立条件和适用限度。']
 }
 let c,lv,sub,round,D,saved,key,sid,run,questions,meta,screen,timer,persist=true,notifyTimer,sourceStatus={}
 const esc=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]))
 const fmt=t=>String(t??'').split('$').map((x,i)=>i%2&&window.katex?katex.renderToString(x,{trust:false,output:'html',strict:'ignore',throwOnError:false}):esc(x).replace(/\n/g,'<br>')).join('')
 const name=()=>c==='j-pol'?'道德与法治':names[sub],title=()=>stages[lv]+name()
 const tag=(t,cl='')=>'<span class="tag '+cl+'">'+esc(t)+'</span>'
 const btn=(t,a,cl='',attr='')=>'<button type="button" class="'+cl+'" data-do="'+a+'" '+attr+'>'+esc(t)+'</button>'
 const anchor=(t,h,cl='btn')=>'<a class="'+cl+'" href="'+esc(h)+'">'+esc(t)+'</a>'
 const line=(t,n,h,num='')=>'<a class="line" href="'+esc(h)+'">'+(num?'<span class="index">'+esc(num)+'</span>':'')+'<div>'+esc(t)+(n?'<small>'+esc(n)+'</small>':'')+'</div></a>'
 const href=(n=round,part='')=>'#'+c+'/'+n+(part?'/'+part:'')
 const go=(hash,replace=false)=>{if(replace){history.replaceState(null,'',hash);load()}else if(hash===location.hash)load();else location.hash=hash}
 const read=(k,d={})=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}}
 function save(){
  memory[key]=saved
  try{localStorage.setItem(key,JSON.stringify(saved))}catch{if(persist){persist=false;notice('本机存储不可用，离开页面可能丢失记录。')}}
 }
 function notice(t){clearTimeout(notifyTimer);$('#notice').hidden=false;$('#notice').textContent=t;notifyTimer=setTimeout(()=>$('#notice').hidden=true,3200)}
 function modal(h){$('#pane').innerHTML=h;if(sheet.showModal)sheet.showModal();else sheet.setAttribute('open','')}
 function close(){if(sheet.open)sheet.close?sheet.close():sheet.removeAttribute('open')}
 function head(t,u='index.html',label='首页',side='广东'){
  $('#head').textContent=t;$('#up').href=u;$('#up').textContent='‹ '+label;$('#timing').textContent=side
 }
  const series='CDEFG'
 const fresh=k=>/^[C-G]$/.test(k)?D.fresh?.[series.indexOf(k)]:null
 const diff15=['','基础','综合','拔高']
 const round15=n=>Math.round(n*100)/100
 const exact15=v=>String(v??'').replace(/[²³⁴⁵⁶⁷⁸⁹]/g,x=>'^'+x.normalize('NFKC')).normalize('NFKC').replace(/[−–]/g,'-').replace(/[’‘]/g,"'").replace(/。+$/,'').trim()
 const maths15=v=>exact15(v).replace(/×|·|⋅/g,'*').replace(/÷/g,'/').replace(/>=/g,'≥').replace(/<=/g,'≤').replace(/、/g,',').replace(/√\s*([0-9]+)(?=[a-zA-Z])/g,'√($1)').replace(/sqrt|根号/g,'√').replace(/pi/g,'π').replace(/\s+/g,'')
 function equivalent15(raw,v,subject,label,text){
  const a=exact15(raw),b=exact15(v)
  if(a===b)return true
  if(subject==='en')return normalized(a)===normalized(b)
  if(subject==='cn')return a.replace(/[，,。！？、；：\s]/g,'')===b.replace(/[，,。！？、；：\s]/g,'')
  if(subject==='math'){
   let x=maths15(a),y=maths15(b)
   if(x===y)return true
   if(x.length>140||y.length>140)return false
   if(/分解因式/.test(text)&&!/\)[*]?\(/.test(y))return false
   if(/保留根式|保留.*π/.test(label+text)&&(/[√π]/.test(x)&&!/[√π]/.test(y)))return false
   if(/[;,，]/.test(x+y))return false
   const u=Stem13.evaluate(x),z=Stem13.evaluate(y)
   if(Number.isFinite(u)&&Number.isFinite(z))return Math.abs(u-z)<=1e-7*Math.max(1,Math.abs(u))
   return Stem13.algebra(x,y)
  }
  return a.replace(/\s/g,'')===b.replace(/\s/g,'')
 }
 function point15(p,v,rb){
  if(p.art15==='basis'){
   const standard=t=>maths15(t).replace(/[。,.，]/g,'')
   const words=standard(v)
   return !/不垂直|不平行|不能推出|不相等|不等于|不成立|并非|不正确/.test(words)&&p.keys15.every(g=>g.some(tok=>words.includes(standard(tok))))
  }
  if(p.art15==='wordCount'){
   let words=v.match(/[a-z]+(?:['’\-][a-z]+)*/gi)||[]
   return words.length>=p.minWords&&words.length<=p.maxWords&&new Set(words.map(s=>s.toLowerCase())).size>=Math.min(10,p.minWords/3)
  }
  if(p.e13)return NewEn14.match(p,v,rb)
  if(p.art13)return Arts13.match(p,v,rb)
  if(p.stem)return Stem13.match(p,v,rb)
  return false
 }
 function grade15(q,ans,max,manual,subject){
  const [text,opts,key,,pts,,,m]=q
  if(opts.length){
   const full=ans===key
   const some=m?.partial&&ans&&typeof ans==='string'&&ans.length<key.length&&[...new Set(ans)].length===ans.length&&[...ans].every(x=>key.includes(x))
   return {full,max,steps:[],earned:full?max:some?round15(m.partial*max/pts):0}
  }
  let steps=[],total=0,full=true
  key.forEach(([label,target,unit,solution,score],j)=>{
   const value=String(ans?.[j]??'').trim().slice(0,9000),rows=[]
   const badCopy=!!value&&[text,label,m?.passage||''].some(s=>s.length>=12&&normalized(s)===normalized(value))
   function add(t,ok,w=1,tip=''){
    const k=j+'-'+rows.length,initial=!!(value&&!badCopy&&ok),changed=typeof manual[k]==='boolean',pass=changed?manual[k]:initial
    rows.push({key:k,t,pass,initial,changed,tip,w})
    if(!pass)full=false
   }
   if(typeof target==='number'){
    const str=exact15(value),s=unit&&str.endsWith(exact15(unit))?str.slice(0,-exact15(unit).length).trim():str
    let z=Stem13.evaluate(maths15(s))
    const tol=Math.max(1e-12,Math.min(.0001,Math.abs(target)*.0001||1e-10))
    let ok=Number.isFinite(z)&&Math.abs(z-target)<=tol+1e-12
    if(!ok&&/精确到 0.001/.test(label))ok=Number.isFinite(z)&&Math.round(z*1000)/1000===target
    add(unit?'数值（'+unit+'）':'数值',ok,1,value?'复查代入、正负号和指定单位。':'这一步还没有作答。')
   }else if(Array.isArray(target))add('关键表达',target.some(s=>equivalent15(s,value,subject,label,text)),1,'请对照下方参考表达。其他合理写法可手动复核。')
   else for(const p of target.points)add(p.label,point15(p,value,target),p.weight||1,p.advice||p.tip||'对照解析检查该要点及材料依据。')
   const ref=typeof target==='number'?target+(unit?' '+unit:''):Array.isArray(target)?target[0]:target.sample
   const den=rows.reduce((a,r)=>a+r.w,0),hit=rows.reduce((a,r)=>a+(r.pass?r.w:0),0)
   const earned=hit===den?score:Math.min(Math.max(0,score-.5),Math.round(score*2*hit/den)/2)
   total+=earned
   steps.push({rows,ref,solution,badCopy,earned,score})
  })
  return {max,full,steps,earned:full?max:round15(total*max/pts)}
 }
 function paperDetails(paper){
  let bins={},diff=[0,0,0,0]
  for (const q of paper.questions){
   const v=bins[q[6]]??=[0,0]
   v[0]++;v[1]+=q[4];for(const [level,score]of q[7]?.bands||[[q[5],q[4]]])diff[level]+=score
  }
  return '<section class="card layout15"><h3>试卷结构</h3><div class="weights15">'+[1,2,3].map(i=>'<span style="flex:'+diff[i]+'"></span>').join('')+'</div><div class="levels15">'+[1,2,3].map(i=>'<span>'+diff15[i]+' '+diff[i]+' 分</span>').join('')+'</div><small>按小问与写作任务预估难度。题目标签标出整体难度，不代表实测得分率。</small><details><summary>题型、分值和命题说明</summary>'+Object.entries(bins).map(([t,[n,a]])=>'<div class="part15"><span>'+esc(t)+'</span><b>'+n+' 题 · '+a+' 分</b></div>').join('')+'<p>'+fmt(paper.note)+'</p><b>五年卷型对照 · 2022—2026</b><p>'+esc(paper.reference)+'</p></details></section>'
 }
 let audioElement=null,clip15='',reading15=null
 const recordings15={},loading15={}
 function attachAudio(){
  const host=$('#player15')
  if(!host||host.dataset.id!==clip15){audioElement?.pause();audioElement=null;clip15=''}
  if(!host)return
  const {id,file}=host.dataset
  if(audioElement){host.replaceChildren(audioElement);return}
  if(recordings15[id]){
   clip15=id;audioElement=document.createElement('audio')
   audioElement.controls=true;audioElement.preload='metadata';audioElement.setAttribute('aria-label','英语听力材料')
   audioElement.src='data:audio/mpeg;base64,'+recordings15[id]
   host.replaceChildren(audioElement);return
  }
  if(!/^[C-G]$/.test(file))return
  if(!loading15[file]){
   const s=document.createElement('script')
   s.src='lib/listen15-'+file+'.js?v=96';loading15[file]=true
   s.onload=()=>{if(recordings15[$('#player15')?.dataset.id])attachAudio()}
   s.onerror=()=>{delete loading15[file];let current=$('#player15');if(current?.dataset.file===file)current.innerHTML=btn('录音加载失败，点此重试','retry15','wide')}
   document.head.append(s)
  }
 }
 function material15(q,j,shown){
  const m=q[7];if(!m)return ''
  let body=''
  if(m.clip){
   const set=run.set.map((key,i)=>[i,questions[key]]).filter(([i,v])=>v[7]?.clip===m.clip)
   body+='<div id="player15" data-id="'+m.clip+'" data-file="'+run.set[j][0]+'"><small>读取录音中…</small></div>'
   if(set.length>1)body+='<div class="siblings15">'+set.map(([i,v])=>btn((i+1)+(has(run,i)?' ✓':''),'jump:'+i,i===j?'solid':'')).join('')+'<small>同一段录音</small></div><details class="read15"><summary>预览本段 '+set.length+' 道题</summary>'+set.map(([i,v])=>'<p><b>'+(i+1)+'. </b>'+fmt(v[0])+'<br>'+v[1].map((s,n)=>'ABCDEFG'[n]+'. '+fmt(s)).join('　')+'</p>').join('')+'</details>'
   if(shown)body+='<details class="read15"><summary>听力原文</summary><p>'+esc(m.audio)+'</p></details>'
  }
  if(m.passage){
   const prev=questions[run.set[j-1]]?.[7]?.passage===m.passage
   body+='<details class="read15" id="pass15" '+(!prev||!reading15||reading15!==m.passage?'open':'')+'><summary>'+(prev?'同组材料':'阅读材料')+'</summary><div>'+fmt(m.passage)+'</div></details>'
   reading15=m.passage
  }else reading15=null
  const sketch=plot15(q,j,shown)
  if(sketch)body+=sketch
  else if(m.svg)body+='<button type="button" class="drawing15" aria-label="放大试题配图" data-do="zoom15">'+m.svg+'<small>点图放大</small></button>'
  return body
 }
 function countWriting15(){
  for(const el of main.querySelectorAll('[data-limit]')){
   const field=$('#f'+el.dataset.limit),s=field?.value||''
   if(!field)continue
   el.textContent=sub==='en'?((s.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[]).length+' 词 · 按英文单词估算'):(s.replace(/\s/g,'').length+' 字 · 含标点')
   field.classList.add('essaybox15')
  }
 }

 // Touch targets are in the 340 × 184 coordinate system of each diagram.
 const diagrams15={
  C:{tasks:['重力','支持力','摩擦力'],origin:[169,86],ends:[[169,24,'甲'],[249,86,'乙'],[169,148,'丙'],[87,86,'丁']]},
  D:{tasks:['法线','反射光线'],origin:[170,130],ends:[[170,20,'甲'],[247,20,'乙'],[300,76,'丙']]},
  E:{tasks:['动力','动力臂','阻力臂'],origin:[168,103],ends:[[168,30,'向上'],[168,165,'向下']],arms:[[168,82,'OB'],[305,82,'OA']]},
  F:{tasks:['折射光线'],origin:[170,49],ends:[[80,90,'A'],[260,90,'B'],[170,90,'O']]},
  G:{tasks:['外部场向'],origin:[170,53],ends:[[103,53,'向左'],[237,53,'向右']]}
 }
 function plot15(q,j,shown){
  const id=run.set[j],k=id[0],d=diagrams15[k]
  if(c!=='j-phy'||!d||!id.endsWith('.14'))return ''
  const key=n=>k==='G'?1:n
  const val=n=>q[2][key(n)][1]
  const correct=n=>val(n)[0]
  const answer=n=>{
   const s=String(run.a[j]?.[key(n)]||'').trim()
   return val(n).includes(s)?correct(n):s
  }
  const base=q[7].svg.replace(/<\/svg>$/,'').replace('x="168" y="92">B','x="155" y="94">B').replace('M18 49L154 49','M18 49L170 49')
  const arrows=['#8e3f09','#2b609e','#83376b']
  const figure=(sample=false)=>{
   let s=''
   d.tasks.forEach((v,n)=>{
    const code=sample?correct(n):answer(n)
    if(!code)return
    const arms=k==='E'&&n>0
    const pt=(arms?d.arms:d.ends).find(p=>p[2]===code)
    if(!pt)return
    let [x,y]=pt,[x0,y0]=d.origin,color=arrows[n]
    const dash=k==='D'&&!n
    if(arms){
     const b=n===1?64:30
     s+='<path d="M30 '+(b+6)+'v-12m0 6H'+x+'m0 -6v12" stroke="'+color+'" stroke-width="2.5"/><text x="'+((x+30)/2)+'" y="'+(b-5)+'" fill="'+color+'" text-anchor="middle" font-size="14">'+v+'</text>'
     return
    }
    if(k==='E'&&n===0&&y<100)y=44
    if(k==='F'&&x>x0){x=311;y=49+(x-170)*41/90}
    if(k==='D'&&n===1&&!sample&&/^(?:指向|指向O|朝向)/.test(run.a[j]?.[3]||'')){[x0,x]=[x,x0];[y0,y]=[y,y0]}
    const a=Math.atan2(y-y0,x-x0)*180/Math.PI
    s+='<g fill="none" stroke="'+color+'" stroke-width="3.3"><path d="M'+x0+' '+y0+'L'+x+' '+y+'" '+(dash?'stroke-dasharray="5 4"':'')+'/>'+(dash?'':'<path transform="translate('+x+' '+y+') rotate('+a+')" d="M-10 -5L0 0L-10 5"/>')+'</g>'
    if(k==='C')s+='<text x="'+((x+x0)/2+9)+'" y="'+((y+y0)/2-6)+'" fill="'+color+'" font-size="15" stroke="white" stroke-width="2" paint-order="stroke">'+['G','N','f'][n]+'</text>'
   })
   if(sample&&k==='F')s+='<path d="M25 30L170 90L310 148M300 138L310 148L295 149" stroke="#2b609e" stroke-width="2" fill="none"/>'
   if(sample&&k==='G')s+='<g fill="#8e3f09" font-size="16"><text x="42" y="128">S</text><text x="122" y="35">N</text><text x="207" y="35">S</text></g>'
   return s
  }
  if(shown)return '<div class="model15"><b>参考作图</b>'+base+figure(true)+'</svg></div>'
  const tabs=d.tasks.map((t,n)=>'<button type="button" class="tool15" data-mode="'+n+'" style="color:'+arrows[n]+'" aria-pressed="'+(!n)+'">'+t+'</button>').join('')
  const help={C:'选力，再从 O 向目标方向拖动或点箭头。',D:'选线，再点候选线。箭头指向在下方填写。',E:'选动力后点 B 的上方或下方。选力臂后点端点 B 或 A。',F:'点选折射光线经过的点 A、B 或 O。',G:'点弧线中点左侧或右侧，标出磁场方向。'}
  return '<div class="model15" id="model15" data-k="'+k+'"><div class="siblings15">'+tabs+'</div><small>'+help[k]+'其余小问在下方完成。</small>'+base+'<g id="ink15">'+figure()+'</g></svg><div class="flex"><small id="message15">图上操作会同步填入答案。</small>'+btn('清除当前','erase15','smallbtn')+'</div></div>'
 }
 function bindPlot15(){
  const wrap=$('#model15');if(!wrap)return
  const j=run.at,k=wrap.dataset.k,d=diagrams15[k],paperQ=questions[run.set[j]]
  let n=0
  const svg=wrap.querySelector('svg')
  const select=mode=>{n=mode;wrap.querySelectorAll('.tool15').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.mode===n)))}
  const show=()=>{
   const el=document.createElement('div');el.innerHTML=plot15(paperQ,j,false)
   $('#ink15').innerHTML=el.querySelector('#ink15').innerHTML
   const info=d.tasks.map((t,i)=>t+' '+(run.a[j]?.[k==='G'?1:i]||'—')).join('　')
   $('#message15').textContent=info
  }
  const fill=s=>{
   if(run.done||run.shown[j]||run.at!==j||run.end&&Date.now()>=run.end)return
   const f=$('#f'+(k==='G'?1:n));f.value=s;f.dispatchEvent(new Event('input',{bubbles:true}))
   if(s&&n+1<d.tasks.length)select(n+1)
  }
  wrap.querySelectorAll('.tool15').forEach(el=>el.onclick=()=>select(+el.dataset.mode))
  wrap.querySelector('[data-do=erase15]').onclick=e=>{e.stopPropagation();fill('')}
  main.querySelectorAll('[data-field]').forEach(el=>el.addEventListener('input',()=>requestAnimationFrame(()=>{if(wrap.isConnected)show()})))
  svg.onpointerdown=e=>{if(e.isPrimary){e.preventDefault();svg.setPointerCapture(e.pointerId)}}
  svg.onpointerup=e=>{
   if(!e.isPrimary)return
   const box=svg.getBoundingClientRect(),x=(e.clientX-box.left)*340/box.width,y=(e.clientY-box.top)*184/box.height
   let options=d.ends
   const dx=x-d.origin[0],dy=y-d.origin[1]
   let score=([a,b])=>((a-x)**2+(b-y)**2)
   if(k==='E'&&n>0){options=d.arms;score=([a])=>Math.abs(a-x)}
   else if(k!=='F'){
    if(Math.hypot(dx,dy)<15)return
    score=([a,b])=>-((a-d.origin[0])*dx+(b-d.origin[1])*dy)/Math.hypot(a-d.origin[0],b-d.origin[1])
   }
   const point=options.slice().sort((p,q)=>score(p)-score(q))[0]
   fill(point[2])
  }
  if(has(run,j))show()
 }

 function paint(h,bar=''){
  const previous=audioElement,keep=previous&&!previous.paused
  main.innerHTML=h;bottom.innerHTML=bar;bottom.hidden=!bar;scrollTo(0,0);attachAudio();if(keep&&audioElement===previous)audioElement.play().catch(()=>{})
 }
 function status(k){let x=saved.runs[k];return x?x.done?'已交卷 · '+reportSum(x).value+' 分':'继续作答 · '+x.set.filter((q,j)=>has(x,j)).length+'/'+x.set.length:''}
 const select=(id,label,options,value)=>'<select id="'+id+'" aria-label="'+label+'">'+Object.entries(options).map(([k,v])=>'<option value="'+k+'" '+(k===value?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'
 function cover(){
  const illustration='<svg viewBox="0 0 116 86" aria-hidden="true"><g fill="none" stroke="#337565" stroke-width="1.6" stroke-linejoin="round"><path d="M14 74H106M18 12V77M24 70L54 16L94 70Z" stroke-dasharray="3 3"/><path d="M24 70Q49 39 64 52T102 20" stroke-width="2.6"/><circle cx="64" cy="52" r="4" fill="#e9ae5d"/><path d="M54 17V70M19 52H94" stroke="#92afa4"/><path d="M24 70L94 70L54 16Z" fill="#b6dccc" fill-opacity=".25"/><circle cx="54" cy="16" r="3" fill="#126558"/></g></svg>'
  return '<div class="flex">'+select('stage','学段',stages,lv)+select('course','学科',{...names,pol:lv==='j'?'道德与法治':'思想政治'},sub)+'</div><div class="steps">'+tabs.map((t,j)=>anchor(numbers[j]+'轮 · '+t,href(j+1),j+1===round?'on':'')).join('')+'</div>'+
   '<div class="lead">'+illustration+'<span class="minor">'+title()+'　/　第'+numbers[round-1]+'轮</span><h1>'+['考点与条件','跨模块综合','限时整卷'][round-1]+'</h1><p>'+(D.public?['核对定义和适用范围，用例题检查推理。','按专题完成模拟题，分步对照得分点。','五套独立命题模拟卷，限时作答，交卷后逐题复盘。']:['核对定义和适用条件，再定位对应真题。','比较历年设问，完成跨模块模拟题。','先完成整卷，再按得分点和考点复盘。'])[round-1]+'</p></div>'
 }
 function actual(z,u,no,topic,also){
  const dest=lv==='s'?'exam.html':'index.html',s=sourceStatus?.linkGrades?.[u]
  return line(u.slice(2,6)+' 年 · 第 '+no+' 题',(s===1?'已掌握 · ':s===0?'待订正 · ':'')+(also?'关联考点 · ':'')+topic,dest+'#task/'+u+'/'+c+'/'+z+'/all/all/all')
 }
 function node(i,j,n){
  const [t,info,stem,ans,ids]=n,z='n'+i+'-'+j
  const next= D.public?'study.html#'+c+'/1/'+z:'index.html#node/'+c+'/'+i+'/'+j
  const items=ids.slice().reverse().map(u=>actual(z,...u)).join('')
  return '<details class="concept" data-name="'+esc(t+' '+ids.map(u=>u[2]).join(' '))+'"><summary>'+esc(t)+(ids.length?'<small>'+ids.length+' 项</small>':'')+'</summary><div class="rule">'+fmt(info)+'</div><b>典型设问</b><p>'+fmt(stem)+'</p><details><summary>核对解答</summary><p>'+fmt(ans)+'</p></details>'+
  (items?'<details><summary>历年真题 · 按年份选练</summary><div class="rowset">'+items+'</div></details>':'')+'<div class="actions">'+anchor('知识点详解',next)+(ids.length?anchor('连续练真题','index.html#drill/'+c+'/'+z):'')+'</div></details>'
 }
 function outline(){
  const m=methods[sub]
  return '<section class="card"><h3>'+m[0]+'</h3>'+m[lv==='j'?1:2]+'</section><div class="flex"><h2 style="margin:0">考点索引</h2><small>'+D.routes.reduce((v,r)=>v+r[1].length,0)+' 个知识点</small></div><input id="query" type="search" placeholder="查考点或题型" aria-label="查考点或题型" style="margin:10px 0">'+D.routes.map(([t,nodes],i)=>'<details class="group first" '+(!i?'open':'')+'><summary>'+esc(t)+'</summary>'+nodes.map((n,j)=>node(i,j,n)).join('')+'</details>').join('')+'<small id="empty" hidden>没有匹配的考点，请换个关键词。</small>'+anchor('进入二轮专题',href(2),'wide btn solid')
 }
 function grouped(){
  const real=D.public?'':'<h2>历年真题对照</h2><div class="caption">同一考点按年份归类，可连续作答。</div>'+D.routes.map(([t,nodes],i)=>{
   const body=nodes.map(([title,,,,ids],j)=>{
    if(!ids.length)return ''
    const z='n'+i+'-'+j,years=new Set(ids.map(q=>q[0].slice(2,6)))
    return '<details><summary>'+esc(title)+'<small>'+years.size+' 年 · '+ids.length+' 项</small></summary>'+anchor('连续练习 ›','index.html#drill/'+c+'/'+z,'thin')+ids.slice().reverse().map(q=>actual(z,...q)).join('')+'</details>'
   }).join('')
   return body?'<details class="group"><summary>'+esc(t)+'</summary>'+body+'</details>':''
  }).join('')
  return '<h2>专题训练</h2><div class="rowset">'+D.groups.map(([t,rule,skill,qs],i)=>line(t,status('t'+i)||qs.length+' 题 · 考点归纳与分步作答',href(2,'t'+i),'0'+(i+1))).join('')+'</div>'+real+
    (D.public?'':anchor('原专题与实验模型',lv==='j'?'index.html#zk/'+c+'/2':'exam.html#models2/'+sub,'btn wide'))+anchor('进入三轮整卷',href(3),'btn solid wide')
 }
 function years(){
  if(D.public)return ''
  return '<h2 id="real">历年真题</h2><div class="caption">2022—2026 · 广东'+(sub==='en'&&lv==='s'?'英语笔试':'')+'　按原卷顺序作答</div><div class="rowset">'+D.real.map((n,j)=>{
   const y=2022+j,paper=y+'-'+sub,records=lv==='s'?sourceStatus.gd?.tests?.[paper]:sourceStatus.realPapers?.[paper+'_test']
   return line(y+' 年　'+name(),n+' 项 · '+(records?.done||records?.finish?'查看报告':records?'继续考试':'原卷与整卷计时'),lv==='s'?'exam.html#paper/'+paper:'index.html#zintro/'+paper)
  }).reverse().join('')+'</div>'
 }
 function makeSet(k){
  if(fresh(k))return fresh(k).questions.map((q,i)=>k+'.'+i)
  if(k==='wrong')return Object.keys(saved.misses).filter(id=>questions[id])
  if(k.startsWith('t'))return D.groups[+k.slice(1)][3].map((q,i)=>k+'-'+i)
  const side=k==='A'?0:1,out=[]
  for(const [i,g]of D.groups.entries()){
   let counts=[0,0]
   g[3].forEach((q,j)=>{const kind=q[1].length?0:1;if((counts[kind]++ + i)%2===side)out.push('t'+i+'-'+j)})
  }
  for(const [n]of D.extra?.[side]||[])out.push('d'+n)
  if(questions['x'+side])out.push('x'+side)
  const weight=id=>questions[id][1].length?questions[id][2].length===1?0:1:id.startsWith('d')?2:id.startsWith('x')?4:3
  return out.sort((a,b)=>weight(a)-weight(b))
 }
 function minutes(k){
  if(fresh(k))return fresh(k).minutes
  if(!['A','B'].includes(k))return 0
  let n=makeSet(k).reduce((v,id)=>v+(questions[id][1].length?1.6:id.startsWith('d')?4:7),0)
  return 5*Math.ceil(n/5)
 }
 const setName=k=>k==='wrong'?'错题重练':k.startsWith('t')?D.groups[+k.slice(1)][0]:'综合模拟 '+k+' 卷'
 function papers(){
  const blocks=(D.fresh||[]).map((p,i)=>{
   const k=series[i],v=status(k),n=p.questions.length
   return line('综合模拟 '+k+' 卷',n+' 题 · '+p.total+' 分 · '+p.minutes+' 分钟'+(v?'　'+v:''),href(3,k),k)
  }).join('')
  return (D.public?'':'<div class="actions">'+btn('综合模拟卷','scrollMock')+btn('历年真题','scrollReal')+'</div>')+(blocks?'<h2 id="mocks">新编综合模拟卷</h2><div class="rowset fresh15">'+blocks+'</div>':'')+years()+'<h2>原有组合练习</h2><div class="rowset">'+['A','B'].map(k=>line(setName(k),status(k)||makeSet(k).length+' 题 · '+minutes(k)+' 分钟 · 100 分',href(3,k),k)).join('')+'</div>'+
  '<p class="caption">'+(D.public?'公开版为缩编训练。':'组合专题新题与原题库选题。')+'每卷另设一道独立综合题。两卷题目互不重复，含二轮专题复现。时长和配分供训练使用。</p>'+
  (!D.public?'<div class="rowset">'+(D.classic?line('原有'+(lv==='s'?'高三综合卷':'省卷题型模拟卷'),'保留原作答记录','index.html#prep/'+c+'/'+D.classic):'')+line('历年真题错题本','按考点定位未掌握的题目','index.html#drill/'+c+'/all/all/all/bad')+'</div>':'')
 }
 function home(){
  head('三轮复习')
  let h=cover()
  const active=Object.entries(saved.runs).find(([k,v])=>v.end&&!v.done)
  if(active)h+='<div class="rowset">'+line(setName(active[0]),active[1].end<=Date.now()?'计时已结束，查看报告':'计时中 · 继续作答',href(3,active[0]+'/go'))+'</div>'
  const count=Object.keys(saved.misses).length
  if(count)h+='<div class="rowset">'+line('模拟错题重练',count+' 道待订正',href(round,'wrong'))+'</div>'
  h+=[outline,grouped,papers][round-1]()
  h+='<div class="actions">'+anchor('课本与脉络',D.public?'study.html#'+c+'/1':'index.html#path/'+c+'/0')+(D.public?anchor('笔答练习','study.html#'+c+'/2'):anchor('五年真题库','index.html#bank/'+c))+'</div>'
  paint(h)
  $('#stage').onchange=$('#course').onchange=()=>go('#'+$('#stage').value+'-'+$('#course').value+'/'+round)
  if($('#query'))$('#query').oninput=ev=>{
   let query=ev.target.value.trim().toLowerCase(),count=0
   main.querySelectorAll('.first').forEach((group,i)=>{
    let hits=0
    for(const el of group.querySelectorAll('[data-name]')){
     el.hidden=!(D.routes[i][0]+el.dataset.name).toLowerCase().includes(query)
     hits+=Number(!el.hidden)
    }
    count+=hits;group.hidden=!hits;group.open=!!query||!i
   })
   $('#empty').hidden=!!count
  }
 }

 function intro(){
  run=saved.runs[sid]
  if(sid==='wrong'&&run?.done&&makeSet(sid).length)run=null
  const timed=minutes(sid),set=run?.set||makeSet(sid),m=set.filter(id=>questions[id][1].length).length,t=sid.startsWith('t')&&D.groups[+sid.slice(1)]
  head(title(),href(),'目录',timed?'限时':'练习')
  if(!set.length)return paint('<h2>暂无待订正题目</h2>'+anchor('返回复习',href(),'btn wide'))
  const paper=fresh(sid)
  let h='<div class="tagline">'+tag(t?'二轮 · 专题':timed?'三轮 · 模拟':'复习记录')+tag(set.length+' 题')+tag(paper?paper.total+' 分 · '+timed+' 分钟':'训练分 100','blue')+'</div><h1>'+esc(setName(sid))+'</h1>'
  if(t)h+='<section class="card"><h3>考点与条件</h3><p>'+fmt(t[1])+'</p><div class="rule"><b>解题规范</b><p>'+fmt(t[2])+'</p></div></section>'
  if(paper)h+=paperDetails(paper)
  else if(timed)h+='<section class="card"><h3>试卷范围</h3><p>'+D.groups.map(g=>esc(g[0])).join('、')+'。</p><small>跨专题组合训练，含二轮复现'+(D.public?'。':'和原题库选题。')+'不对应官方题量或配分。</small></section>'
  if(t&&!D.public){
   const links=D.related[+sid.slice(1)]
   if(links?.length)h+='<details class="group"><summary>对应真题 · '+links.length+' 个年份</summary>'+links.map(([u,no,name,z])=>actual(z,u,no,name,false)).join('')+'</details>'
  }
  h+='<section class="card"><div class="flex"><b>选择题 '+m+' 道</b><b>书面题 '+(set.length-m)+' 道</b></div><p>'+(timed?'限时 '+timed+' 分钟。切换页面后继续计时，到时停止作答，重新打开时结算。交卷后显示答案。':'可逐题检查或整组交卷。先尝试独立作答，核对后本题锁定。')+'</p><div class="caption">'+(paper?'本卷为原创模拟。':'')+'分步题按得分点估分，证明和写作等开放作答请对照解析复核。作答保存在当前设备。</div>'
  if(run&&!run.done)h+='<b>已作答 '+run.set.filter((_,i)=>has(run,i)).length+' / '+run.set.length+'</b>'
  h+=btn(run?(run.done?'查看成绩与解析':'继续作答'):timed?'开始计时':'开始练习','begin','wide solid')
  if(run?.done)h+=btn('重新作答','again','wide')
  h+='</section>'
  if(saved.history[sid]?.length)h+='<details class="group"><summary>最近成绩</summary>'+saved.history[sid].map(v=>'<div class="line"><small>'+new Date(v[0]).toLocaleString()+'</small><b>'+v[1]+' 分</b></div>').join('')+'</details>'
  paint(h)
 }
 function prepare(){
  const set=makeSet(sid),timed=minutes(sid)
  if(!set.length)return go(href())
  const weights=set.map(id=>weight(questions[id])),sum=weights.reduce((s,v)=>s+v,0)
  let total=0
  const max=fresh(sid)?set.map(id=>questions[id][4]):weights.map(w=>{let old=total;total+=w;return Math.round(total*100/sum)-Math.round(old*100/sum)})
  run=saved.runs[sid]={set,max,at:0,a:{},flags:{},shown:{},changed:{},start:Date.now(),end:timed?Date.now()+timed*60000:0}
  save();go(href(round,sid+'/go'),true)
 }
 const weight=q=>q[1].length?(q[2].length===1?2:3):Math.min(9,3+q[2].reduce((n,v)=>n+(v[1]?.points?.length||1),0))
 const normalized=t=>String(t??'').normalize('NFKC').toLowerCase().replace(/[−–]/g,'-').replace(/[’‘]/g,"'").trim().replace(/[。.,!?！？；;、，]+$/g,'').replace(/\s+/g,' ').trim()
 function numeric(text,value,unit){
  let s=normalized(text).replace(/(\d)\s*×\s*10\^([+-]?\d+)$/,'$1e$2')
  if(unit&&s.endsWith(normalized(unit)))s=s.slice(0,-normalized(unit).length).trim()
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(s))return false
  const [x,y=1]=s.split('/').map(Number),n=x/y
  return Number.isFinite(n)&&Math.abs(n-value)<=Math.max(.0001,Math.abs(value)*.0001)+1e-12
 }
 function grade(q,ans,max,manual={},subject=sub){
  if(q.length>=7)return grade15(q,ans,max,manual,subject)
  const [text,options,correct]=q
  if(options.length)return {earned:ans===correct?max:0,max,full:ans===correct,steps:[]}
  let denominator=0,numerator=0,steps=[]
  correct.forEach(([label,target,unit,solution],j)=>{
   const v=String(ans?.[j]||'').trim(),badCopy=[label,text].some(x=>x.length>=12&&normalized(x)===normalized(v)),rows=[]
   function add(t,ok,w=1,tip=''){
    const key=j+'-'+rows.length
    const initial=!!(v&&!badCopy&&ok),changed=typeof manual[key]==='boolean',pass=changed?manual[key]:initial
    denominator+=w;if(pass)numerator+=w
    rows.push({key,t,pass,initial,changed,tip,w})
   }
   if(typeof target==='number')add('数值与单位',numeric(v,target,unit))
   else if(Array.isArray(target))add('关键表达',target.some(t=>normalized(t)===normalized(v)))
   else {
    const rb=target
    if(rb.points[0].e13){
     for(const point of rb.points)add(point.label,window.NewEn14.match(point,v.slice(0,9000),rb),point.weight||1)
    }else{
     const uid='r-'+subject+'_trial'
     window.Rubrics13??={}
     window.Rubrics13[uid]=rb
     const g=Mark13.score(uid,v,0,text)
     for(const [i,p]of rb.points.entries())add(p.label,g?.rows[i].ok,p.weight||1,g?.rows[i].advice)
    }
   }
   const ref=typeof target==='number'?target+(unit?' '+unit:''):Array.isArray(target)?target[0]:target.sample||''
   steps.push({rows,ref,solution,badCopy})
  })
  const full=numerator===denominator
  return {earned:full?max:Math.min(max-.5,Math.round(2*max*numerator/denominator)/2),max,full,steps}
 }
 function has(x,j){const a=x.a[j];return typeof a==='string'?!!a:Object.values(a||{}).some(s=>s.trim())}
 function current(i=run.at,x=run){return grade(questions[x.set[i]],x.a[i],x.max[i],x.changed[i]||{})}
 function reportSum(x=run){
  const rows=x.set.map((_,i)=>current(i,x))
  return {rows,value:round15(rows.reduce((v,z)=>v+z.earned,0))}
 }
 function recordAt(i){
  const id=run.set[i]
  if(current(i).full)delete saved.misses[id]
  else saved.misses[id]=Date.now()
 }
 function syncScore(){
  let h=saved.history[sid]??=[]
  if(h[0]?.[0]===run.done)h[0][1]=reportSum().value
  else h.unshift([run.done,reportSum().value])
  h.length=Math.min(h.length,6);save()
 }
 function finish(auto=false){
  if(run.done)return
  close();clearInterval(timer)
  run.done=Date.now();run.auto=auto
  run.set.forEach((_,i)=>recordAt(i));syncScore()
  go(href(round,sid+'/report'),true)
 }
 function clock(){
  if(!run||!run.end||run.done)return
  const sec=Math.ceil((run.end-Date.now())/1000)
  if(sec<=0)return finish(true)
  $('#timing').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
  $('#timing').style.color=sec<180?'#a13e1f':''
 }
 function navDots(){
  return '<div class="dots">'+run.set.map((id,i)=>{
   const g=run.done||run.shown[i]?current(i):null
   const cls=g?g.full?'chosen':g.earned?'blue':!has(run,i)?'omit15':'warn':has(run,i)?'chosen':''
   const state=g?g.full?'满分':g.earned?'部分得分':!has(run,i)?'未答':'未得分':has(run,i)?'已答':'未答'
   return btn(i+1,'jump:'+i,cls+(run.flags[i]?' flag':'')+(screen==='go'&&i===run.at?' active':''),'aria-label="第 '+(i+1)+' 题，'+state+'"')
  }).join('')+'</div>'
 }
 function sheetView(){
  modal('<h2>'+(run.done?'逐题复盘':'答题卡')+'</h2><p class="caption">'+(run.done?'绿为满分，蓝为部分得分，橙为未得分，灰为未答。':'已作答 '+run.set.filter((_,i)=>has(run,i)).length+' / '+run.set.length+'。圆点表示标记。')+'</p>'+navDots()+(run.done?btn('返回成绩','report','wide'):btn('检查并交卷','submit','wide solid')))
 }
 function submit(){
  const pending=run.set.filter((_,i)=>!has(run,i)).length
  const incomplete=run.set.filter((id,j)=>!questions[id][1].length&&has(run,j)&&questions[id][2].some((v,k)=>!run.a[j]?.[k]?.trim())).length
  modal('<h2>确认交卷</h2><p>'+(pending?'尚有 '+pending+' 题未作答。':'每题已有作答。')+(incomplete?'另有 '+incomplete+' 题未答完全部小问。':'')+'交卷后可查阅分步解析，不能再更改答案。</p>'+btn('确认交卷','finish','wide solid')+btn('返回答题卡','card','wide'))
 }
 function answerBlock(q,j,computed,shown){
  const [text,options,ans,why]=q,reply=run.a[j],tip=shown?'<div class="tagline">'+tag('得分 '+computed.earned+' / '+computed.max,computed.full?'':'warm')+'</div>':''
  let h=material15(q,j,shown)+'<p>'+fmt(text)+'</p>'+window.Figures14.show(c,run.set[j],shown)
  if(options.length){
   h+=options.map((v,i)=>{
    const letter='ABCDEFG'[i],picked=reply?.includes(letter),right=ans.includes(letter)
    return '<button class="choice '+(shown?(right?'chosen':picked?'warn':''):'')+'" data-do="pick:'+letter+'" aria-pressed="'+!!picked+'" '+(shown?'disabled':'')+'><span class="index">'+letter+'</span><div>'+fmt(v)+(shown&&right?'　✓':'')+'</div></button>'
   }).join('')
   if(shown&&computed.earned&&!computed.full)h+='<small>选对部分选项且无错选，计入部分分。</small>'
   if(shown)h+=tip+'<b>答案 '+ans+'　</b><small>你的选择 '+esc(reply||'未选')+'</small>'
  }else{
   h+=tip+(shown?'<small>核对依据后，点标记可补计或扣除得分点，再点还原。开放作答请复核。</small>':'')
   ans.forEach(([label,target,unit,note],i)=>{
    const v=reply?.[i]||'',long=target.points||Array.isArray(target)&&target.some(s=>String(s).length>24)
    h+='<div class="field"><label for="f'+i+'">'+(ans.length>1?'（'+(i+1)+'）':'')+fmt(label)+(q[6]&&sid!=='wrong'?'<small>　'+(shown?computed.steps[i].earned+' / ':'')+ans[i][4]+' 分</small>':'')+'</label>'
    if(shown){
     const z=computed.steps[i]
     h+='<p class="answer"><small>作答　</small>'+esc(v||'未答')+'</p>'+(z.badCopy?'<small>作答与设问相同，请给出依据和结论。</small>':'')
     h+=z.rows.map(row=>'<button class="check '+(row.pass?'':'warn')+'" data-do="adjust:'+row.key+'"><b>'+(row.changed?(row.pass?'已补计':'已扣除'):row.pass?'✓ 得分':'待核对')+'</b>　'+fmt(row.t)+(!row.pass&&row.tip?'<small>'+fmt(row.tip)+'</small>':'')+'</button>').join('')
     if(target?.essay15)h+='<details class="read15 essay15"><summary>参考习作与点评</summary><div>'+fmt(z.ref)+'</div><p class="rule">'+esc(target.comment15)+'</p></details>'
     else if(z.ref&&z.ref!==note&&!note.includes(z.ref))h+='<p><b>参考　</b>'+fmt(z.ref)+'</p>'
     h+='<p class="answer">'+fmt(note)+'</p>'
    }else{
     const attrs=' id="f'+i+'" data-field="'+i+'" autocomplete="off"'
     h+='<div class="fill">'+(long?'<textarea maxlength="9000"'+attrs+' placeholder="'+(sub==='en'?'Write your answer here.':'分点写出依据和结论')+'">'+esc(v)+'</textarea>':'<input'+attrs+' maxlength="500" placeholder="'+(typeof target==='number'?'填数值或分数':'填写答案')+'" value="'+esc(v)+'">')+(unit?'<span>'+fmt(unit)+'</span>':'')+'</div>'
    }
    if(!shown&&(target.essay15||target?.points?.some(p=>p.art15==='wordCount')))h+='<small data-limit="'+i+'" class="count15"></small>'
    h+='</div>'
   })
  }
  if(shown&&why&&(options.length||!ans.some(v=>v[3]===why)))h+='<div class="solution"><h3>专业解析</h3>'+fmt(why)+'</div>'
  return h
 }
 function item(preserve=false){
  const y=scrollY,j=run.at,id=run.set[j],q=questions[id],info=meta[id],shown=run.done||run.shown[j],g=shown?current():null
  const choice=q[1].length>0,multi=choice&&q[2].length>1
  head(run.done?'逐题复盘':title(),href(round,run.done?sid+'/report':sid),run.done?'成绩':'退出',run.done?'已交卷':'练习')
  let h='<div class="flex"><b>'+esc(setName(sid))+'</b><small>第 '+(j+1)+' / '+run.set.length+' 题</small></div><div class="track"><i style="width:'+((j+1)*100/run.set.length)+'%"></i></div>'
  h+='<div class="flex"><div class="tagline">'+tag(choice?multi?'多选':'单选':q[2].length>1?'分步作答':'书面作答')+tag(run.max[j]+' 分','blue')+'</div>'+(run.done?'':btn(run.flags[j]?'★ 已标记':'☆ 标记','flag','smallbtn'))+'</div>'
  if(q[6])h+='<div class="type15">'+esc(q[6])+'　·　'+diff15[q[5]]+(q[7]?.no&&q[7].no!=j+1?'　·　第 '+esc(q[7].no)+' 题':'')+(q[7]?.partial?'　·　少选无错 '+q[7].partial+' 分':'')+'</div>'
  h+='<article class="card question">'+answerBlock(q,j,g,shown)+'</article>'
  if(!run.done&&!run.end&&!shown)h+=btn('核对本题','check','wide')
  if(shown){
   h+='<div class="caption">'+esc(info[0])+'</div>'
   if(info[1])h+='<details class="group"><summary>回看考点与易错处</summary><p>'+fmt(info[1])+'</p><p>'+fmt(info[2])+'</p></details>'
   if(id.startsWith('t')&&!D.public){
    const refs=D.related[+id.slice(1).split('-')[0]]
    if(refs?.length)h+='<details class="group"><summary>同类真题</summary>'+refs.map(([u,no,name,z])=>actual(z,u,no,name,false)).join('')+'</details>'
   }
   if(info[3])h+=anchor('对应课本与例题','books.html#lesson/'+info[3].replace('_','/')+'/0','wide btn')
  }
  paint(h,btn('上一题','prev','',''+(!j?'disabled':''))+btn('答题卡','card')+btn(j===run.set.length-1?run.done?'看成绩':'交卷':'下一题','next','solid'))
  bindPlot15();countWriting15()
  if(preserve)scrollTo(0,y)
  clock()
 }

 function report(){
  head('复盘报告',href(),'目录','估分')
  const {rows,value}=reportSum(),seconds=Math.max(0,Math.min(run.done,run.end||run.done)-run.start)/1000
  let table={}
  run.set.forEach((id,i)=>{
   const topic=meta[id][0],v=table[topic]??=[0,0,-1]
   v[0]+=rows[i].earned;v[1]+=rows[i].max
   if(!rows[i].full&&v[2]<0)v[2]=i
  })
  let h='<div class="tagline">'+tag(title())+tag(run.auto?'到时交卷':'已交卷')+'</div><h1>'+esc(setName(sid))+'</h1>'+
   '<section class="card"><div class="flex"><div class="score">'+value+'<small> / '+(fresh(sid)?.total||100)+' 分</small></div><small>用时 '+Math.floor(seconds/60)+' 分 '+Math.floor(seconds%60)+' 秒</small></div><div class="track"><i style="width:'+(value*100/(fresh(sid)?.total||100))+'%"></i></div>'+
   '<b>满分题 '+rows.filter(v=>v.full).length+' / '+rows.length+'</b><div class="legend15">'+tag('满分 '+rows.filter(v=>v.full).length)+tag('部分分 '+rows.filter(v=>!v.full&&v.earned).length,'blue')+tag('未得分 '+rows.filter((v,i)=>!v.earned&&has(run,i)).length,'warm')+tag('未答 '+rows.filter((v,i)=>!v.earned&&!has(run,i)).length,'omit15')+'</div><p class="caption">书面答案按得分点估分。点题号查看依据，复核后自动更新。</p>'+navDots()+'</section>'+
   '<h2>分项得分</h2><div class="rowset">'+Object.entries(table).map(([t,[a,b,j]])=>'<button class="line" data-do="jump:'+(j===-1?run.set.findIndex(id=>meta[id][0]===t):j)+'"><div>'+esc(t)+'</div>'+tag(round15(a)+' / '+b,a===b?'':'warm')+'</button>').join('')+'</div>'
  h+=btn('从第一题复盘','jump:0','wide solid')+btn('重新作答','again','wide')
  if(Object.keys(saved.misses).length)h+=anchor('模拟错题重练',href(round,'wrong'),'wide btn')
  paint(h)
 }
 function jump(j){
  if(!Number.isInteger(j)||j<0||j>=run.set.length)return
  run.at=j;save()
  if(screen!=='go')return go(href(round,sid+'/go'),true)
  item()
 }
 function handle(b){
  const [a,v]=b.dataset.do.split(':')
  close()
  if(run&&!run.done&&run.end&&Date.now()>=run.end)return finish(true)
  if(a==='scrollReal'||a==='scrollMock')return $(a==='scrollReal'?'#real':'#mocks').scrollIntoView()
  if(a==='again')return modal('<h2>重新作答</h2><p>会保留最近成绩，替换本卷上次的答案和复核记录。</p>'+btn('重新开始','fresh','wide solid'))
  if(a==='begin')return run?go(href(round,sid+'/'+(run.done?'report':'go')),true):prepare()
  if(a==='fresh')return prepare()
  if(!run)return
  if(a==='report')return go(href(round,sid+'/report'),true)
  if(a==='card')return sheetView()
  if(a==='zoom15')return modal('<div class="zoom15">'+questions[run.set[run.at]][7].svg+'</div><small>左右滑动查看细节</small>')
  if(a==='retry15')return attachAudio()
  if(a==='jump')return jump(+v)
  if(a==='prev')return jump(run.at-1)
  if(a==='next'&&run.at<run.set.length-1)return jump(run.at+1)
  if(a==='next'||a==='submit')return run.done?go(href(round,sid+'/report'),true):submit()
  if(a==='finish')return finish()
  let j=run.at
  if(a==='adjust'&&(run.done||run.shown[j])){
   const row=current().steps.flatMap(v=>v.rows).find(r=>r.key===v)
   if(!row)return
   const scores=run.changed[j]??={}
   if(row.changed)delete scores[v];else scores[v]=!row.initial
   recordAt(j);if(run.done)syncScore();else save()
   item(true);notice('本题得分 '+current().earned+' / '+run.max[j]);return
  }
  if(run.done)return
  if(a==='flag'){run.flags[j]=!run.flags[j];b.textContent=run.flags[j]?'★ 已标记':'☆ 标记';save();return}
  if(run.shown[j])return
  if(a==='pick'){
   let old=run.a[j]||'',multi=questions[run.set[j]][2].length>1
   run.a[j]=old.includes(v)?old.replace(v,''):multi?[...old,v].sort().join(''):v
   main.querySelectorAll('.choice').forEach(el=>el.setAttribute('aria-pressed',String(run.a[j].includes(el.dataset.do.split(':')[1]))))
   save()
  }
  if(a==='check'&&!run.end){
   if(!has(run,j))return notice('请先作答。')
   run.shown[j]=true;recordAt(j);save();item()
  }
 }
 main.addEventListener('input',ev=>{
  const t=ev.target
  if(!t.hasAttribute('data-field')||!run||run.done||run.shown[run.at])return
  if(run.end&&run.end<=Date.now())return finish(true)
  ;(run.a[run.at]??={})[t.dataset.field]=t.value;save();countWriting15()
 })
 document.addEventListener('click',ev=>{
  const b=ev.target.closest?.('[data-do]')
  if(b&&b.isConnected&&!b.disabled)handle(b)
 })
 function open(){
  D=bank[c]
  if(!D)return
  key=(D.public?'xueke-lab:':'edu:')+'review14:'+c
  saved=memory[key]||read(key,{runs:{},history:{},misses:{}})
  sourceStatus=D.public?{}:read(lv==='j'?'xueke-lab:settings':'gd-study-26-exam')
  questions={};meta={}
  D.fresh?.forEach((p,i)=>p.questions.forEach((q,j)=>{
   const id=series[i]+'.'+j;questions[id]=q;meta[id]=[q[6]]
  }))
  D.groups.forEach(([t,rule,tip,qs],i)=>qs.forEach((q,j)=>{
   let id='t'+i+'-'+j;questions[id]=q;meta[id]=[t,rule,tip]
  }))
  for(const [n,q,ref]of D.extra?.flat()||[]){questions['d'+n]=q;meta['d'+n]=['跨章节选题','','',ref]}
  D.caps?.forEach((q,i)=>{questions['x'+i]=q;meta['x'+i]=['整卷综合应用']})
  for(const k of Object.keys(saved.misses))if(!questions[k])delete saved.misses[k]
  if(!sid||!fresh(sid)&&!['A','B','wrong'].includes(sid)&&!(/^t\d+$/.test(sid)&&D.groups[+sid.slice(1)]))return home()
  run=saved.runs[sid]
  if(run?.end&&!run.done&&run.end<=Date.now())return finish(true)
  if(!run||!['go','report'].includes(screen))return intro()
  if(run.done&&screen==='report')return report()
  screen='go';item()
  if(run.end&&!run.done)timer=setInterval(clock,400)
 }
 function load(){
  clearInterval(timer);close();$('#notice').hidden=true
  const [code,r,k,f]=location.hash.slice(1).split('/')
  c=/^[js]-(cn|math|en|his|pol|geo|chem|phy|bio)$/.test(code)?code:'s-math'
  ;[lv,sub]=c.split('-')
  round=['1','2','3'].includes(r)?+r:1;sid=k;screen=f;run=undefined
  $('#timing').style.color=''
  if(bank[c])return open()
  paint('<p class="caption">正在读取复习资料…</p>')
  const s=document.createElement('script'),expected=c
  s.src='lib/round-'+c+'.js?v=96'
  s.onerror=()=>{if(expected===c)paint('<p>资料未能加载。请检查本地网页版文件是否完整，或重新载入。</p>')}
  document.head.append(s)
 }
 window.addEventListener('hashchange',load)
 window.addEventListener('pageshow',e=>{if(e.persisted)load()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&screen==='go')clock()})
 return {listen(v){Object.assign(recordings15,v)},add(code,data){bank[code]=data;if(code===c)open()},load,grade,numeric,makeSet}
})()
Review14.load()
