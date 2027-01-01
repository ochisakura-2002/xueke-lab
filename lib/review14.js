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
  if(p.terms17)return terms17(v,p)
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
    const k=j+'-'+rows.length,initial=!!(value&&!badCopy&&ok),changed=!m?.buttons?.[j]&&typeof manual[k]==='boolean',pass=changed?manual[k]:initial
    rows.push({key:k,t,pass,initial,changed,tip,w})
    if(!pass)full=false
   }
   if(m?.buttons?.[j])add('选项判断',value===target[0])
   else if(typeof target==='number'){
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
  if(!/^[C-GVR]$/.test(file))return
  if(!loading15[file]){
   const s=document.createElement('script')
   s.src='lib/listen15-'+file+'.js?v=98';loading15[file]=true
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
   body+='<div id="player15" data-id="'+m.clip+'" data-file="'+(m.new17?'R':run.set[j][0])+'"><small>读取录音中…</small></div>'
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

// Each family uses a bounded grid. Stable coordinates let an offline attempt survive a page reload.
function grid16(c){
 const out={}
 for(let seed=0;seed<12;seed++){
  const a=2+seed%4,b=3+Math.floor(seed/4),n=seed+4
  function task(k,text,first,last){
   const rows=[first,last].map(([label,v,unit,why])=>[label,v,unit,why,2])
   ;(out[k]??=[]).push([text,[],rows,first[3]+' '+last[3],4,seed<4?1:seed<8?2:3,'参数变式',{}])
  }
  if(c==='j-math'){
   task('linear','蓄水池已有 '+(3*b)+' 吨水。注水口每分钟进水 '+(a+2)+' 吨，排水口每分钟排水 2 吨。同时打开，水池足够大。',
    ['每分钟水量增加多少',a,'吨','同时进出要算净增量，'+(a+2)+'−2＝'+a+'。'],
    ['第 8 分钟末有多少水',3*b+8*a,'吨','把最初的水也算上，水量为 '+(3*b)+'＋8×'+a+'。'])
   task('stat','五名同学读书的页数依次为 '+[n,n+b,n+2*b,n+3*b,n+4*b].join('、')+'。登记时，最后一人多报了 5 页。',
    ['原记录的中位数',n+2*b,'页','从小到大排列后中间读数为 '+(n+2*b)+'。'],
    ['更正后的平均数',n+2*b-1,'页','原数据均匀分布，平均数等于中间值。总量减 5，五人的平均数减少 1。'])
   task('prob','把 '+a+' 张绿签和 '+b+' 张蓝签分别编号，混匀后依次抽两张，每次等可能且不放回。',
    ['按先后次序共有多少种编号结果',(a+b)*(a+b-1),'种','第一次可从全部签中选，第二次少一张，两次数量相乘。'],
    ['两张颜色不同的概率，用分数表示',2*a*b/((a+b)*(a+b-1)),'','先绿后蓝与先蓝后绿各有 '+a*b+' 种，用两种顺序的总数除以样本总数。'])
   task('cost','某场馆甲方案收固定费用 '+(a*b)+' 元，另收每小时 3 元。乙方案无固定费用，每小时 '+(a+3)+' 元。按整小时收费。',
    ['两种费用相等时的时长',b,'小时','乙每小时比甲多 '+a+' 元，累计差额抵消固定费用时刚好相等。'],
    ['使用 9 小时选甲可节省',a*(9-b),'元','超过临界时间后，每小时省 '+a+' 元，共超出 '+(9-b)+' 小时。'])
   task('sample','随机抽查 '+(20*n)+' 件产品，合格品有 '+(19*n)+' 件。该批产品共计 '+(300*n)+' 件。',
    ['样本中不合格品数量',n,'件','从抽查总数中减去合格数。'],
    ['估计整批不合格的数量',15*n,'件','不合格频率为 1/20。乘总量所得是估计值，不保证等于实际数量。'])
  }
  if(c==='s-math'){
   task('set','某班 '+(20+n)+' 人，'+(a+9)+' 人参加合唱，'+(b+9)+' 人参加摄影，其中 '+a+' 人两项均参加。',
    ['至少参加一项的人数',b+18,'人','两项人数之和减去重叠人数，得到并集大小。'],
    ['恰好参加一项的人数',b+18-a,'人','并集中再去掉同时参加两项的 '+a+' 人。'])
   task('seq','某展馆第 1 排有 '+(b+7)+' 个座位，往后每一排比上一排多 '+a+' 个。共有 10 排。',
    ['第 10 排座位数',b+7+9*a,'个','10 排之间有 9 个增量，末项为首项加 9 倍公差。'],
    ['十排总座位数',5*(2*(b+7)+9*a),'个','首尾配对，每对之和相同，共有 5 对。'])
   task('dot','平面向量 u＝('+a+',1)，v＝(2,'+b+')。',
    ['数量积 u·v',2*a+b,'','对应坐标相乘后相加，得 2×'+a+'＋'+b+'。'],
    ['向量 u＋v 的模的平方',(a+2)**2+(b+1)**2,'','先把两个向量相加，再将新坐标分别平方后相加。'])
   task('complex','设 z＝('+a+'＋i)('+b+'−i)，其中 i 为虚数单位。',
    ['z 的实部',a*b+1,'','常数项和 −i² 相加，得 '+a+'×'+b+'＋1。'],
    ['z 的模的平方',(a*a+1)*(b*b+1),'','乘积模的平方等于各因子模的平方之积，亦可把实部和虚部平方相加验证。'])
   task('cond','共有 '+(3*n)+' 个零件，其中 '+(2*n)+' 个来自甲厂、'+n+' 个来自乙厂。甲厂有 2 个次品，乙厂有 1 个次品。随机取一个。',
    ['取到合格品的概率，用分数表示',(3*n-3)/(3*n),'','全部零件中剔除 3 个次品，再除以总数。'],
    ['已知合格，它来自甲厂的条件概率，用分数表示',2/3,'','样本空间缩小至合格品。甲厂合格数为 '+(2*n-2)+'，全部合格数为 '+(3*n-3)+'。'])
  }
  if(c==='j-phy'){
   task('ohm','恒温条件下，定值电阻接 '+(a*b)+' V 电源时电流为 '+a+' A。把电源换成 '+(b*6)+' V。',
    ['原电阻阻值',b,'Ω','R＝U/I＝'+(a*b)+'/'+a+'，阻值不会因换电源而改变。'],
    ['换电源后的电功率',36*b,'W','电流变为 6 A，用新电压乘新电流。'])
   task('mass','一块均匀实心材料质量为 '+(a*b*10)+' g，体积为 '+(b*10)+' cm³。切下体积为 10 cm³ 的一块。',
    ['材料密度',a,'g/cm³','均匀材料的密度为质量除以体积。'],
    ['剩余材料质量',a*(b*10-10),'g','切割不改变密度，剩余体积是 '+(b*10-10)+' cm³。'])
   task('speed','自行车以 '+a+' m/s 骑行 '+(b*10)+' s，再停留 10 s，此后以 6 m/s 骑行 20 s。',
    ['总路程',a*b*10+120,'m','把两段运动的路程相加，停留阶段路程为零。'],
    ['含停留的全程平均速度，可填分数',(a*b*10+120)/(b*10+30),'m/s','总路程除以包括停留的总时间 '+(b*10+30)+' s。'])
   task('press','水平桌面上有质量 '+a+' kg 的长方体，接触面积 '+(10*b)+' cm²。取 g＝10 N/kg。',
    ['对桌面的压力',a*10,'N','无其他竖直外力，压力大小等于重力。'],
    ['压强，不能整除时填分数',10000*a/b,'Pa','接触面积换为 '+b+'/1000 m²，再用压力除以接触面积。'])
   task('heat','一根 '+b+' Ω 的电热丝在通恒定电流 '+a+' A 后工作 20 s。忽略阻值变化。',
    ['发热功率',a*a*b,'W','纯电阻发热功率为电流平方乘电阻。'],
    ['20 秒内产生的热量',20*a*a*b,'J','电功率恒定，热量等于发热功率乘通电时间。'])
   task('work','用 '+(10*a)+' N 的水平拉力使箱子沿水平地面匀速前进 '+b+' m，历时 5 s。',
    ['拉力做的功',10*a*b,'J','拉力和位移同向，功为二者大小的乘积。'],
    ['拉力平均功率',2*a*b,'W','用拉力做的功除以所用时间。'])
  }
  if(c==='s-phy'){
   task('projectile','小球以 '+(b+1)+' m/s 从平台水平抛出，飞行 '+a+' s 后落地。忽略空气阻力，g＝10 m/s²。',
    ['平台离地高度',5*a*a,'m','竖直初速度为零，下落高度等于 5 乘飞行时间的平方。'],
    ['落地瞬间速度大小的平方',100*a*a+(b+1)**2,'m²/s²','水平速度不变，竖直速度大小为 '+(10*a)+' m/s。两分量垂直，平方相加。'])
   task('crash','在光滑直轨上，质量 '+a+' kg 的滑块以 '+(a+b)+' m/s 撞上静止的 '+b+' kg 滑块，碰后粘在一起。',
    ['共同速度的大小',a,'m/s','系统水平方向动量守恒。初动量除以总质量，方向与来向相同。'],
    ['系统损失的动能',a*b*(a+b)/2,'J','碰前只有第一块运动，碰后总动能为总质量乘共同速率平方的一半。两者相减。'])
   task('accel','一质点沿正方向匀加速，初速度 '+b+' m/s，4 s 后速度增至 '+(b+4*a)+' m/s。',
    ['加速度',a,'m/s²','在速度时间图上取斜率，用速度差除以 4 s。'],
    ['4 秒内的位移',4*b+8*a,'m','梯形面积等于首末速度平均值乘 4 s。'])
   task('rail','长度 '+a+' m 的导体棒沿平行导轨以 '+b+' m/s 匀速滑动。磁场垂直导轨平面，磁感应强度 1 T，棒与速度垂直，回路总电阻 2 Ω。',
    ['动生电动势大小',a*b,'V','棒、速度与磁场两两垂直，电动势大小为 BLv。'],
    ['回路发热功率',a*a*b*b/2,'W','匀速时电流恒定，整个回路的发热功率为电动势平方除以总电阻。'])
   task('circle','质量 '+a+' kg 的质点在水平面上做半径 '+b+' m 的匀速圆周运动，角速度为 2 rad/s。',
    ['向心加速度大小',4*b,'m/s²','半径乘角速度平方，方向指向圆心。'],
    ['合力大小',4*b*a,'N','匀速圆周运动的合力提供向心力，用质量乘向心加速度。'])
  }
  if(c==='j-chem')task('sat','某盐在高、低两个温度下的溶解度分别为 '+(10*n)+' g 和 20 g。将含有 200 g 水的高温饱和溶液降至低温，水无损失，晶体不含结晶水。',
   ['降温前溶质质量',20*n,'g','溶解度的基准是 100 g 水。此处水的质量是基准的两倍。'],
   ['析出的晶体质量',20*n-40,'g','低温时 200 g 水能保留 40 g 溶质。原有溶质减去仍溶解的部分。'])
  if(c==='s-chem')task('mol','一份 '+(b*100)+' mL 的 NaCl 溶液含 '+(a*5.85).toFixed(2)+' g NaCl。已知 NaCl 的摩尔质量为 58.5 g/mol。',
   ['NaCl 的物质的量',a/10,'mol','物质的量等于质量除以摩尔质量。'],
   ['物质的量浓度，用分数或有限小数表示',a/b,'mol/L','将体积换成升后，用物质的量除以溶液体积。'])
  if(c==='j-geo')task('scale','比例尺为 1∶'+(n*100000)+' 的平面图上，有长 6 cm、宽 4 cm 的矩形研究区域。忽略投影变形。',
   ['区域实际长度',6*n,'km','图上每厘米代表实地 '+n+' km。'],
   ['区域实际面积',24*n*n,'km²','长和宽都要换算。实际面积为 '+6*n+' km 乘 '+4*n+' km。'])
  if(c==='s-bio'||c==='j-bio')task('sample','在面积为 '+(100*n)+' m² 的草地中随机取五个各 2 m² 的样方，一种植物株数分别为 '+[n,n+1,n+2,n+3,n+4].join('、')+'。',
   ['估计每平方米平均株数',(n+2)/2,'株','调查总株数除以五个样方的总面积 10 m²。'],
   ['估计整片草地该植物的总株数',50*n*(n+2),'株','用抽样所得密度乘总面积。个体若成团分布，宜增加样方数检验估计。'])
 }
 return out
}

 // Integrated question index. Standalone practice and timed attempts use distinct keys.
 const own16=(a,k)=>Object.prototype.hasOwnProperty.call(a||{},k)
 const units16=()=>D.coach.units
 const binding16=id=>D.coach?.bindings?.[id]
 const primary16=id=>binding16(id)?.[0][0]||(/^V/.test(id)?id.slice(1).split('.')[0]:D.coach?.older[id])
 const exam16=k=>/^[A-G]$/.test(k)
 const practice16=k=>!!D.coach&&(isSet17(k)||k==='boost'||k?.startsWith('V')&&own16(units16(),k.slice(1))||k?.startsWith('Q')&&own16(D.coach.bindings,k.slice(1)))
 const variable16=k=>practice16(k)&&!k.startsWith('Q')
 const label16=k=>isSet17(k)?setLabel17(k):k==='boost'?'薄弱点组练':k[0]==='V'?units16()[k.slice(1)][0]+' · 变式':qname16(k.slice(1))
 const qname16=id=>id[0]+' 卷 · 第 '+(+id.split('.')[1]+1)+' 题'
 const date16=ts=>new Date(ts).toLocaleDateString('zh-CN')
 const total16=()=>practice16(sid)?round15(run.max.reduce((a,b)=>a+b,0)):fresh(sid)?.total||100
 const unitHref=k=>href(3,'V'+k)
 const point16=z=>{const [i,j]=z.slice(1).split('-');return D.routes[i][1][j][0]}
 function index16(){
  if(!D.coach)return
  if(!D.grid16){
   D.grid16=grid16(c)
   for(const [k,items]of Object.entries(D.grid16)){
    if(units16()[k])units16()[k][5].push(...items)
   }
  }
  for(const [k,[title,z,b,lab,tip,vs]] of Object.entries(units16())){
   vs.forEach((q,i)=>{const id='V'+k+'.'+i;questions[id]=q;meta[id]=[title]})
  }
  saved.log16??=[];saved.trained16??={};saved.seen16??={}
  planCache17=null;register17()
  let changed=false
  for(const [k,x] of Object.entries(saved.runs)){
   if(!x.set?.every(id=>questions[id]))continue
   if(x.done&&(!x.logged16&&!x.calculated17||D.learning&&!x.calculated17)){
    log16(k,x);changed=true
   }
  }
  if(changed)save()
 }
 function log16(k,x){
  if(!D.coach)return
  const rows=reportSum(x).rows
  capture17(k,x,rows)
  if(k==='wrong')return
  if(variable16(k)){
   for(const [i,id]of x.set.entries()){
    const point=primary16(id),r=rows[i],hist=saved.trained16[point]??=[]
    const ix=hist.findIndex(q=>q[0]===x.done&&q[1]===id)
    if(ix>=0)hist.splice(ix,1)
    if(has(x,i)||r.earned)hist.unshift([x.done,id,r.earned,r.max])
    hist.sort((a,b)=>b[0]-a[0]);hist.length=Math.min(12,hist.length)
   }
   return
  }
  const entries=x.set.map((id,i)=>[id,rows[i].earned,rows[i].max,Number(has(x,i)||!!rows[i].earned),has(x,i)||rows[i].earned?bundle17(marks17(id,rows[i],x.a[i])):[]])
  saved.log16=[[k,x.done,entries],...saved.log16.filter(a=>a[0]!==k||a[1]!==x.done)].sort((a,b)=>b[1]-a[1]).slice(0,60)
  x.logged16=true
 }
 function source16(){
  const board=[],seen=new Set()
  function add(title,ts,rows,kind,k){
   const key=kind+'-'+k+'-'+ts
   if(!ts||seen.has(key)||!rows.length)return
   seen.add(key);board.push({title,ts,rows,kind,k})
  }
  for(const [k,ts,entries]of saved.log16)if(exam16(k)||practice16(k)||/^t\d+$/.test(k)&&D.groups[+k.slice(1)]){
   add(setName(k),ts,entries.map(([id,a,m,ok,bits])=>[primary16(id),a,m,ok,id,null,null,bits]),'review',k)
  }
  if(!D.public&&window.Snapshot16){
   const local=lv==='j'?sourceStatus:read('xueke-lab:settings')
   const snapshots=[]
   for(const [key,r]of Object.entries(local.records||{}))if(key.startsWith(c+'~')&&r.finish)snapshots.push(Snapshot16(c,key.split('~')[1],r,true))
   for(let y=2022;y<=2026;y++){
    const key=y+'-'+sub,r=lv==='j'?sourceStatus.realPapers?.[key+'_test']:sourceStatus.gd?.tests?.[key]
    if(r?.finish||r?.done)snapshots.push(Snapshot16(c,key,r,false))
   }
   for(const [kind,key,ts,a,opt]of snapshots.concat(read('edu:archive16:'+c,[]))){
    if(kind==='school'&&own16(D.coach.school,key)){
     const [name,order]=D.coach.school[key]
     add(name,ts,order.map(([qi,m],i)=>{
      const [topic,good]=D.coach.info[qi],[ans,v,ok]=a[i]||[],picked=ans||[]
      return [topic,good?Number(picked.length===good.length&&good.every(x=>picked.includes(x)))*m:v??null,m,ok||v>0,'',i+1,i,a[i]?.[3]]
     }),kind,key)
    }else if(kind==='paper'&&/^\d{4}-[a-z]+$/.test(key)){
     add(key.slice(0,4)+' 年真题',ts,Object.keys(D.coach.past).filter(u=>u.startsWith(key+'_')).flatMap(u=>{
      const i=u.split('_')[1],part=D.coach.optional[key]?.[i],v=a[i]?.[1]
      return part&&opt&&part!==opt?[]:[[D.coach.past[u],v,1,a[i]?.[2]||v>0,'',D.coach.nos[u],i,a[i]?.[3]]]
     }),kind,key)
    }
   }
  }
  return board.sort((a,b)=>b.ts-a.ts)
 }
 function analysis16(){
  const board=source16(),map=new Map(),inferred=new Map()
  let partial=0,blank=0,pending=0,miss=0,graded=0,unknown=0
  board.forEach((x,index)=>{
   x.earned=x.total=x.bad=x.empty=x.wait=0
   x.rows.forEach(([k,s,m,ok,id,no,sourceIndex],i)=>{
    if(!ok){blank++;x.empty++;return}
    if(s==null||!Number.isFinite(s)||!m){pending++;x.wait++;return}
    x.earned+=s;x.total+=m;graded++
    const f=Math.max(0,Math.min(1,s/m)),lost=f<1
    if(lost){miss++;x.bad++;if(s>0)partial++}
    if(!binding16(id)){
     const ref=x.kind+'~'+(id||x.k+'_'+sourceIndex),original=k
     if(own16(saved.class16,ref))k=saved.class16[ref]
     if(lost&&!inferred.has(ref))inferred.set(ref,{ref,k,original,title:x.title+' · 第 '+(no||i+1)+' 题',ts:x.ts,source:x,ix:sourceIndex,id})
    }
    if(!k||!own16(units16(),k)){if(lost)unknown++;return}
    if(!map.has(k))map.set(k,{k,n:0,bad:0,partial:0,a:0,m:0,low:0,mass:0,errors:[],last:0,approx:0})
    const r=map.get(k),w=(.22+.78*Math.pow(.86,index))*Math.min(3,Math.sqrt(m))
    r.n++;r.a+=s;r.m+=m;r.mass+=w;r.low+=w*(1-f)
    if(lost){
     r.last=Math.max(r.last,x.ts);r.bad++;if(s>0)r.partial++
     if(!binding16(id)&&!own16(saved.class16,x.kind+'~'+(id||x.k+'_'+sourceIndex)))r.approx++
     r.errors.push([x.title+(x.k[0]==='Q'?'':' · 第 '+(no||i+1)+' 题'),id,x.ts,s,m,x.kind,x.k,sourceIndex])
    }
   })
  })
  const all=[...map.values()]
  for(const r of all){
   const attempts=saved.trained16[r.k]||[]
   r.training=attempts.filter(x=>x[0]>=r.last).slice(0,6)
   r.streak=0
   for(const v of r.training){if(v[2]<v[3])break;r.streak++}
   r.priority=r.low/(r.mass+1.3)*(1+.16*Math.min(4,r.bad-1))*(r.streak>=3?.3:r.streak>=2?.62:1)
  }
  return {board,inferred:[...inferred.values()].sort((a,b)=>Number(!!a.k)-Number(!!b.k)),ranked:all.filter(r=>r.bad).sort((a,b)=>b.priority-a.priority||b.last-a.last),partial,blank,pending,miss,graded,unknown}
 }
 function choose16(k){
  if(k.startsWith('Q'))return [k.slice(1)]
  if(D.learning)return choose17(k)
  const focus=k==='boost'?analysis16().ranked.slice(0,3):[{k:k.slice(1)}],picked=[]
  for(const r of focus){
   const ids=units16()[r.k][5].map((_,j)=>'V'+r.k+'.'+j)
   const freshCount=ids.filter(id=>!saved.seen16[id]).length
   const take=Math.min(focus.length===1?3:2,freshCount||Math.max(2,Math.floor(ids.length/2)))
   const tries=saved.trained16[r.k]||[]
   const goal=tries.length&&tries[0][2]===tries[0][3]?3:r.n&&r.a/r.m>.5?2:1
   // Choose unseen first, then the least recently served. Rotate levels within a set.
   for(let i=0;i<take;i++){
    const desired=Math.min(3,goal+i)
    const score=id=>Math.abs(questions[id][5]-desired)+((questions[id][6]==='参数变式')!==(i===1)?5:0)
    const sorted=ids.filter(id=>!picked.includes(id)).sort((a,b)=>(saved.seen16[a]||0)-(saved.seen16[b]||0)||score(a)-score(b))
    if(sorted[0])picked.push(sorted[0])
   }
  }
  return picked
 }
 function validRoute16(){
  if(!D.coach)return false
  if(D.learning&&sid==='plan'){calendar17();return true}
  if(sid==='weak'){weak16();return true}
  if(sid==='hub'){hub16(screen||'');return true}
  if(sid==='lab'&&own16(units16(),screen)&&units16()[screen][3].cases){experiment16(screen);return true}
  if(practice16(sid)){
   if(sid.startsWith('Q')){
    const k=sid[1],x=saved.runs[k]
    if(x&&!x.done){
     head('模拟题单练',href(3),'目录')
     paint('<h2>本卷计时中</h2><p>交卷后开放本卷单题练习和解析。</p>'+anchor('继续 '+k+' 卷',href(3,k+'/go'),'wide solid btn'));return true
    }
   }
   const prev=saved.runs[sid]
   if(sid===daily17&&!screen&&(!prev||prev.done)){
    if(!choose16(sid).length){calendar17();return true}
    prepare();return true
   }
   if(variable16(sid)&&prev?.done&&!screen){
    head('考点变式',href(3,'weak'),'分析')
    const next=choose16(sid)
    paint('<h1>'+esc(setName(sid))+'</h1><section class="card"><p>上次得分 '+reportSum(prev).value+' / '+round15(prev.max.reduce((a,b)=>a+b,0))+'</p>'+anchor('查看上次作答',href(3,sid+'/report'),'btn wide')+(next.length?btn('生成下一组 · '+next.length+' 题','fresh','solid wide'):'')+'<small>优先选择未练题。同一考点的题目用完后按练习时间轮换。</small></section>');return true
   }
  }
  return false
 }
 function spots16(id){
  const [ks,book]=binding16(id)||[[primary16(id)],null]
  return ks.filter(Boolean).flatMap((k,i)=>{
   const [,z,b,lab]=units16()[k]
   return ['k'+k,z,'l'+b,'l'+(!i&&book||b),lab.cases?'p'+k:'m'+lab[3]]
  })
 }
 function hub16(filter){
  const rows=Object.keys(D.coach.bindings).filter(id=>!filter||spots16(id).includes(filter)||filter[0]==='a'&&D.coach.atlas?.[filter]?.some(z=>spots16(id).includes(z)))
  head('同考点模拟题',href(3),'整卷')
  const tags=[...new Set(rows.flatMap(id=>binding16(id)[0]))]
  const title=filter.startsWith('l')?D.coach.books[filter.slice(1)]?.[0]:filter.startsWith('n')&&rows.length?point16(filter):filter.startsWith('k')?units16()[filter.slice(1)]?.[0]:'按考点选题'
  let h='<div class="tagline">'+tag(stages[lv]+name())+tag(rows.length+' 题','blue')+'</div><h1>'+esc(title)+'</h1>'
  if(!filter){
   h+='<input type="search" id="search16" aria-label="搜索考点" placeholder="搜索考点、课本或实验"><div class="rowset">'+tags.map(k=>line(units16()[k][0],D.coach.books[units16()[k][2]][0]+' · '+rows.filter(id=>binding16(id)[0].includes(k)).length+' 题',href(3,'hub/k'+k))).join('')+'</div><small id="no16" hidden>没有匹配的考点。</small>'
   paint(h)
   $('#search16').oninput=e=>{
    const t=e.target.value.trim().toLowerCase();let n=0
    main.querySelectorAll('.rowset a').forEach((a,i)=>{const u=units16()[tags[i]];a.hidden=!(a.textContent+point16(u[1])+u[4]+(u[3].title||u[3][0])).toLowerCase().includes(t);n+=!a.hidden})
    $('#no16').hidden=n
   }
   return
  }
  h+='<small>单独练习不更改整卷得分，限时考试期间暂停本卷单练。</small><div class="rowset">'+rows.map(id=>{
   const q=questions[id],x=saved.runs[id[0]],i=Number(id.slice(2))
   const stat=x?.done?(current(i,x).full?'已掌握':'待复习'):x?'计时中':saved.runs['Q'+id]?.done?'已单练':diff15[q[5]]
   return line(qname16(id)+'　'+stat,binding16(id)[0].map(k=>units16()[k][0]).join(' · ')+'　'+q[4]+' 分',href(3,'Q'+id))
  }).join('')+'</div>'
  if(filter[0]==='k'&&rows.length)h+=resources16(filter.slice(1))
  paint(h+anchor('全部考点',href(3,'hub'),'btn wide'))
 }
 function resources16(k,override,hideLab=false){
  const [title,z,b,lab,tip]=units16()[k],book=override||b,[chapter,vol]=D.coach.books[book]
  const lesson=D.public?'study.html#'+c+'/0/l'+book:'books.html#lesson/'+book.replace('_','/')+'/0'
  const node=D.public?'study.html#'+c+'/1/'+z:'index.html#node/'+c+'/'+z.slice(1).replace('-','/')
  const labUrl=lab.cases?href(3,'lab/'+k):'index.html?lab&lev='+lv+(lab[2]>=0?'&case='+lab[2]:'')+'&via16='+c+'~'+lab[3]+'#'+lab[1]
  return '<div class="rowset paths16">'+line('课本 · '+chapter,vol,lesson,'课')+line('脉络 · '+point16(z),title,node,'图')+(hideLab?'':line('实验 · '+(lab.title||lab[0]),tip,labUrl,'探'))+'</div>'
 }
 function next16(id){
  if(!D.coach||!binding16(id)&&!id.startsWith('V'))return ''
  const [ks,b]=binding16(id)||[[primary16(id)],null]
  return '<section class="follow16"><h2>回到知识点</h2>'+ks.map((k,j)=>{
   const block=resources16(k,j?null:b)+(!variable16(sid)?anchor('练变式 · '+units16()[k][0],unitHref(k),'btn wide solid'):'')
   return j?'<details class="group"><summary>关联 · '+esc(units16()[k][0])+'</summary>'+block+'</details>':'<h3>'+esc(units16()[k][0])+'</h3>'+block
  }).join('')+'</section>'
 }
 function experiment16(k){
  const [title,,,lab,tip]=units16()[k]
  head('学科实验室',href(3,'hub/k'+k),'模拟题','对照')
  const controls=lab.cases.map(([label],i)=>'<button aria-pressed="'+(!i)+'" data-case16="'+i+'">'+esc(label)+'</button>').join('')
  paint('<div class="tagline">'+tag(name())+tag('条件对照','blue')+'</div><h1>'+esc(lab.title)+'</h1><section class="card"><p>'+fmt(tip)+'</p><div class="switch16">'+controls+'</div><div id="ob16" aria-live="polite"></div><div id="compare16"></div></section>'+anchor('练变式 · '+title,unitHref(k),'wide btn solid')+anchor('回到同考点模拟题',href(3,'hub/k'+k),'btn wide')+resources16(k,null,true))
  const reveal=new Set()
  function set(i){
   const [label,text,answer]=lab.cases[i]
   main.querySelectorAll('[data-case16]').forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.onclick=()=>set(j)})
   $('#ob16').innerHTML='<div class="scene16"><small>条件 '+(i+1)+' / '+lab.cases.length+'</small><p>'+fmt(text)+'</p></div>'+(reveal.has(i)?'<div class="rule">'+fmt(answer)+'</div>':'<small>想一想，条件改变后能得出什么结论？</small><button class="wide" id="reveal16">检验推断</button>')
   if($('#reveal16'))$('#reveal16').onclick=()=>{reveal.add(i);set(i)}
   if(reveal.size>=2)$('#compare16').innerHTML='<h3>已验证的条件</h3>'+[...reveal].map(n=>'<p><b>'+esc(lab.cases[n][0])+'</b>　'+fmt(lab.cases[n][1])+'<br>→ '+fmt(lab.cases[n][2])+'</p>').join('')
  }
  set(0)
 }
 function overview16(){
  if(!D.coach)return ''
  return '<div class="quick16">'+anchor('薄弱分析与组练',href(3,'weak'))+anchor('按考点选模拟题',href(3,'hub'))+'</div>'
 }
 function weak16(){
  const {board,inferred,ranked,partial,miss,blank,graded,unknown,pending}=analysis16()
  head('薄弱分析',href(3),'整卷',stages[lv]+name())
  const schoolBase=D.public?{}:lv==='j'?sourceStatus:read('xueke-lab:settings')
  function sourceLink(kind,key,ts,id,ix){
   const live=kind==='school'?schoolBase.records?.[c+'~'+key]?.finish:lv==='j'?sourceStatus.realPapers?.[key+'_test']?.finish:sourceStatus.gd?.tests?.[key]?.done
   if(kind==='review'&&saved.runs[key]?.done===ts)return href(3,key+'/at'+saved.runs[key].set.indexOf(id))
   if(live===ts&&kind==='school'&&own16(D.coach.school,key))return 'index.html#check/'+c+'/'+key+'/'+ix
   if(live===ts&&kind==='paper')return (lv==='j'?'index.html':'exam.html')+'#checked/'+lv+'-'+key+'_'+ix
   return ''
  }
  const recent=board.filter(x=>x.total>0)
  let h='<div class="tagline">'+tag(title())+tag('本机记录','blue')+'</div><h1>薄弱考点</h1>'
  const v=saved.runs.boost,active=v&&!v.done
  if(!board.length){
   h+=strip17()
   paint(h+'<section class="card"><h3>从一份试卷开始</h3><p>完成模拟卷或专题练习后，这里会列出失分考点，自动准备同考点的新题。'+(D.public?'':'本机的章节、期中、期末、学年和真题整卷记录也会计入。')+'</p>'+anchor('选择一份模拟卷',href(3),'wide solid btn')+anchor('按考点单练',href(3,'hub'),'btn wide')+'</section>')
   return
  }
  const top=ranked.slice(0,3)
  h+=strip17()+'<section class="card stats16"><div class="measures16">'+[[board.length,'场记录'],[graded,'题已批'],[miss,'题失分']].map(([n,t])=>'<div><strong>'+n+'</strong><small>'+t+'</small></div>').join('')+'</div><p class="caption">含部分得分 '+partial+' 题。另有 '+blank+' 题未答、'+pending+' 题待批，不计入薄弱排名。</p>'
  if(recent.length>1){
   h+='<small>近 '+Math.min(6,recent.length)+' 场已作答得分率 · 从早到晚</small><div class="bars16">'+recent.slice(0,6).reverse().map(x=>{
    const rate=Math.round(x.earned*100/x.total)
    return '<div title="'+esc(x.title)+'"><span>'+rate+'%</span><i style="height:'+Math.max(2,Math.round(rate*.48))+'px"></i><small>'+esc(x.kind==='review'&&exam16(x.k)?x.k+' 卷':date16(x.ts).split('/').slice(-2).join('/'))+'</small></div>'
   }).join('')+'</div>'
  }
  if(top.length||active){
   h+='<h3>'+(active?'上次组练还没完成':'本次优先巩固')+'</h3><p>'+esc((active?[...new Set(v.set.map(primary16))]:top.map(r=>r.k)).map(k=>units16()[k][0]).join('　·　'))+'</p>'+anchor(active?'继续组练':'自动组练 · '+choose16('boost').length+' 题',href(3,active?'boost/go':'boost'),'wide solid btn')
  }else h+='<p>'+(miss?'暂时缺少可细分的考点，请先查看原卷。':graded?'已批题目全部得分，可以继续挑战其他考点。':'先完成作答与复核，再来看分析。')+'</p>'+anchor('按考点选题',href(3,'hub'),'btn wide')
  h+='</section><details class="group"><summary>如何分析和组题</summary><p>每题仅按主考点统计一次。计入实际作答和复核得分，部分得分按失分比例计算。近期、反复和高分值失误优先，样本少时降低权重。单练与考试分开计分，变式连续答对后下调优先级。</p><p>按最近失分和练习结果，从最多三个考点挑选新情境、新设问或新数据，优先未练题。用完后轮换已练变式。原题重做仍在错题本。</p><p>模拟卷 C 至 G 逐题关联。其他记录依据章目和题意推荐，标为“关联推定”。'+(D.public?'':'真题按每小问等权折算，折算结果仅供练习。')+'保存最近 60 场复习摘要。早期只有总分的场次无法定位考点。'+(unknown?'另有 '+unknown+' 道失分题未作可靠归类。':'')+'</p></details>'
  if(inferred.length)h+='<details class="group" id="class16"><summary>校准旧题考点'+(unknown?' · '+unknown+' 题未归类':'')+'</summary><p>同一道旧题只需调整一次，组练会按新考点重新推荐，考试分数保持原样。</p><label>选择失分题<select id="miss16">'+inferred.map((v,i)=>'<option value="'+i+'">'+(!v.k?'未归类 · ':'')+esc(v.title)+'</option>').join('')+'</select></label><div id="map16"></div></details>'
  if(ranked.length)h+='<h2>按复习优先级排列</h2><small>展开考点，查看失分来源和对应课本。</small>'
  for(const [i,r]of ranked.entries()){
   const {k,training}=r,score=Math.round(r.a*100/r.m)
   h+='<details class="group weak16" '+(!i?'open':'')+'><summary><b>'+esc(units16()[k][0])+'</b><div class="track"><i style="width:'+score+'%"></i></div><small>得分率 '+score+'%　'+r.n+' 题中 '+r.bad+' 题失分'+(r.partial?' · 部分分 '+r.partial+' 题':'')+'</small></summary><div class="tagline">'+tag(r.n===1?'仅一次样本':r.bad>=2?'多次失分':'继续观察','warm')+(r.approx?tag('关联推定 '+r.approx+' 题','blue'):'')+(r.streak>=2?tag('连续答对 '+r.streak+' 题'):'')+'</div>'
   if(training.length)h+='<p class="caption">最近失分后已练 '+training.length+' 题变式，满分 '+training.filter(v=>v[2]===v[3]).length+' 题。</p>'
   if(D.learning)h+='<div class="rowset">'+explanation17(k)+'</div>'
   h+=anchor('针对练习 · 换材料与设问',unitHref(k),'wide btn solid')
   h+='<div class="rowset">'+r.errors.slice(0,5).map(([title,id,ts,a,b,kind,key,ix])=>{
    const label=date16(ts)+'　'+round15(a)+' / '+b+(kind==='paper'?' 折算':' 分')
    const url=sourceLink(kind,key,ts,id,ix)||(binding16(id)?href(3,'Q'+id):'')
    return url?line(title,label,url):'<div class="line"><div>'+esc(title)+'<small>'+label+' · 历史摘要</small></div></div>'
   }).join('')+'</div>'+resources16(k)+'</details>'
  }
  h+='<details class="group"><summary>历次记录 · '+board.length+' 场</summary><small>仅列已作答且已批部分，与整卷总分可能不同。</small>'+board.map(x=>'<p><b>'+esc(x.title)+'</b><br><small>'+date16(x.ts)+'　'+(x.total?round15(x.earned)+' / '+round15(x.total)+(x.kind==='paper'?' 折算':' 分'):'暂无计分')+' · 未答 '+x.empty+' · 待批 '+x.wait+'</small></p>').join('')+'</details>'
  paint(h+anchor('按考点选模拟题',href(3,'hub'),'btn wide'))
  if(inferred.length){
   const form=()=>{
    const {ref,k,original,title,ts,source,ix,id}=inferred[+$('#miss16').value]
    const url=sourceLink(source.kind,source.k,ts,id,ix)
    $('#map16').innerHTML='<p>'+esc(title)+'<br><small>'+date16(ts)+'　'+(url?anchor('查看原答卷',url,''):'历史摘要')+'</small></p><label>本题考点<select id="topic16"><option value="">不参与推荐</option>'+Object.entries(units16()).map(([x,u])=>'<option value="'+x+'" '+(x===k?'selected':'')+'>'+esc(u[0])+'</option>').join('')+'</select></label><small>自动匹配 · '+esc(units16()[original]?.[0]||'证据不足')+'</small><div class="quick16"><button id="save16">应用考点</button><button id="reset16">恢复自动匹配</button></div>'
    const update=reset=>{
     saved.class16??={}
     if(reset)delete saved.class16[ref]
     else saved.class16[ref]=$('#topic16').value
     save();weak16();notice('已重新计算薄弱考点')
    }
    $('#save16').onclick=()=>update(false);$('#reset16').onclick=()=>update(true)
   }
   $('#miss16').onchange=form;form()
  }
 }

 // Targeted practice. IDs encode curriculum key, scenario index and selected prompts.
 const daily17='due'
 const detailsId17=k=>/^F([A-Za-z0-9_-]+)\.(\d+)$/.exec(k)
 const prompt17=(k,i)=>href(3,'F'+k+'.'+i)
 const isSet17=k=>!!D.learning&&(k===daily17||isSkill17(k))
 function isSkill17(k){
  const m=detailsId17(k)
  return !!m&&own16(D.learning,m[1])&&!!D.learning[m[1]].skills[+m[2]]
 }
 function setLabel17(k){
  if(k===daily17)return '今日复习'
  const [,point,i]=detailsId17(k)
  return D.learning[point].skills[+i][0]+' · 分步练习'
 }
 const normal17=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()
 function terms17(s,p){
  const words=normal17(s)
  return p.terms17.some(t=>{
   let key=normal17(t)
   if(!key)return false
   if(words.includes(key)&&!normal17(p.example).includes(words)){
    const denied=/(?:并非|没有|不是|不会|不应|不能|不再|无法|否认|绝非|不能证明|无须|否定了|未能|不|未|\bnot |\bnever |\bno )$/
    if(!/^(?:不|没|未|无|非|否)/.test(key)&&words.split(key).slice(0,-1).every(prefix=>denied.test(prefix)))return false
   }
   if(/^[a-z0-9][a-z0-9' -]*$/.test(key)&&key.length<4)return (' '+words.replace(/[^a-z0-9]+/g,' ')+' ').includes(' '+key+' ')
   return words.includes(key)||words.replace(/\s/g,'').includes(key.replace(/\s/g,''))
  })
 }
 function make17(k,ci,indexes){
  const [m,parts]=D.learning[k].cases[ci],passage=typeof m==='string'?m:m.text||''
  const prompts=indexes.map(j=>parts[j])
  const meta={new17:true,ci,passage,tags:prompts.map(p=>p[0]),indexes,buttons:[]}
  if(m.clip){meta.clip=m.clip;meta.audio=m.audio}
  let [skill,text,opts,key,why]=prompts[0]
  if(prompts.length===1&&opts.length)return [text,opts,key,why,2,1,'单项辨析',meta]
  let points=0
  const tasks=prompts.map(([s,label,choices,v,explanation,unit],i)=>{
   let target=v,score=2
   if(choices.length){
    target=[v];meta.buttons[i]=[choices,v.length]
    explanation='答案 '+v+'。'+explanation
   }else if(v.groups){
    score=Math.max(2,v.groups.length)
    target={sample:v.sample,points:v.groups.map((g,j)=>({label:v.labels?.[j]||('要点 '+(j+1)),terms17:g,example:v.sample,advice:'结合材料补充这个要点，其他合理表述可手动复核。'}))}
   }
   points+=score
   return [label,target,unit||'',explanation,score]
  })
  return [prompts.length>1?'根据同一份材料，分步完成下列任务。':'根据材料完成下列任务。',[],tasks,'',points,prompts.length>1?2:1,prompts.length>1?'分步迁移':'定向作答',meta]
 }
 const id17=(k,j,ns)=>'V'+k+'.p'+j+'_'+ns.join('_')
 function register17(){
  if(!D.learning)return
  for(const history of Object.values(saved.runs))for(const id of history.set||[])bake17(id)
  for(const id of Object.keys(saved.misses||{}))bake17(id)
  for(const [k,b]of Object.entries(D.learning)){
   for(const [j,row]of b.cases.entries()){
    const ix=row[1].map((_,i)=>i)
    for(const nums of [...ix.map(i=>[i]),ix]){
     const id=id17(k,j,nums)
     questions[id]=make17(k,j,nums)
     meta[id]=[units16()[k][0]]
    }
   }
  }
 }
 function choiceStep17(choices,i,v,shown,expect){
  return choices.map((label,j)=>{
   const ch='ABCDEFG'[j],yes=expect.includes(ch),on=String(v).includes(ch)
   return '<button class="choice '+(shown?(yes?'chosen':on?'warn':''):'')+'" aria-pressed="'+on+'" data-do="part17:'+i+'_'+ch+'" '+(shown?'disabled':'')+'><span class="index">'+ch+'</span><div>'+fmt(label)+(shown&&yes?'　✓':'')+'</div></button>'
  }).join('')
 }
 function stepPick17(v){
  const j=run.at
  if(run.done||run.shown[j])return
  const [i,ch]=v.split('_'),limit=questions[run.set[j]][7].buttons[i][1],data=run.a[j]??={},old=data[i]||''
  data[i]=old.includes(ch)?old.replace(ch,''):limit>1?[...old,ch].sort().join(''):ch
  main.querySelectorAll('[data-do^="part17:'+i+'_"]').forEach(el=>el.setAttribute('aria-pressed',String(data[i].includes(el.dataset.do.split('_').pop()))))
  save()
 }
 // Score each row against its own action and any linked secondary concepts.
 function match17(keys,fields,pos=0,count=1){
  const text=fields.map(normal17),all=[]
  for(const [idx,k]of keys.entries()){
   const item=D.learning[k];if(!item)continue
   item.skills.forEach(([title,rules],i)=>{
    const parts=[...new Set(rules.split('|').filter(Boolean).map(normal17))]
    let score=0
    for(const word of parts){
     const weight=Math.min(5,word.length+1)
     const h=text.findIndex(s=>s.includes(word))
     if(h>=0)score+=weight*[6,4,2,1][Math.min(3,h)]
    }
    const near=Math.min(item.skills.length-1,Math.floor(pos*item.skills.length/Math.max(1,count)))
    all.push([k,i,score+(near===i?.3:0)-idx*.4])
   })
  }
  all.sort((a,b)=>b[2]-a[2])
  return all[0]||[keys[0],0,0]
 }
 const action17=(k,s)=>D.learning?.[k]?.skills[s]?.[0]||'先分步定位'
 const status17=(a,b)=>a>=b?2:a>0?1:0
 function marks17(id,r,reply){
  if(!D.learning)return []
  const q=questions[id],m=q[7],ids=binding16(id)?.[0]||[primary16(id)],key=ids[0]
  if(!D.learning[key])return []
  const out=[]
  if(q[1].length){
   const [k,s,score]=match17(ids,[q[0],q[3],q[6]])
   const tag=m?.new17?m.tags[0]:score>=6?s:-1
   out.push([k,tag,status17(r.earned,r.max),r.full?'':m?.new17?action17(k,tag):'选项判断',-1])
  }else{
   for(const [i,step]of r.steps.entries()){
    const [label,target,,why]=q[2][i]
    const rows=step.rows
    for(const [j,v]of rows.entries()){
     const [k,sk]=m?.new17?[key,m.tags[i]]:match17(ids,[target.points?v.t:label,label,v.tip||'',why+' '+q[0]],r.steps.length===1?j:i,r.steps.length===1?rows.length:r.steps.length)
     const short=(target.points?v.t:label).replace(/\s+/g,' ').slice(0,44)
     const point=(r.steps.length>1?'第 '+(i+1)+' 步 · ':'')+short
     out.push([k,sk,v.pass?2:0,v.pass?'':point,target.points?(m?.piece??j):-1])
    }
   }
  }
  return out
 }
 // Combine attempts by skill per submission. A bad follow-up cannot be hidden by an easier correct step.
 function bundle17(rows){
  const map=new Map()
  for(const [k,s,rate,title,part]of rows){
   const id=k+'.'+s
   if(!map.has(id))map.set(id,[k,s,0,0,'',-1])
   const v=map.get(id);v[2]+=rate;v[3]+=2
   if(rate<2&&!v[4]){v[4]=title;v[5]=part}
  }
  return [...map.values()].map(([k,s,a,b,t,n])=>[k,s,status17(a,b),t,n])
 }
 function ref17(x,id){return x.start+'~'+id}
 function store17(x,rows,all=true){
  if(!D.learning)return
  const record=saved.steps17??={}
  for(const [j,id]of x.set.entries()){
   if(!all&&!x.shown[j])continue
   const key=ref17(x,id)
   if(!has(x,j)&&!rows[j]?.earned){delete record[key];continue}
   const result=marks17(id,rows[j],x.a[j])
   if(questions[id][7]?.new17){
    const u=primary16(id),m=questions[id][7],prev=saved.seen17??={}
    for(const i of [m.ci,m.pair])if(i!=null)prev[u+'.'+i]=Math.max(prev[u+'.'+i]||0,x.done||Date.now())
   }
   if(result.length)record[key]=[x.done||record[key]?.[0]||Date.now(),bundle17(result)]
  }
  const refs=Object.keys(record)
  if(refs.length>360)for(const r of refs.sort((a,b)=>record[b][0]-record[a][0]).slice(360))delete record[r]
  planCache17=null
 }
 function capture17(k,x,rows){
  if(!D.learning)return
  x.calculated17=true
  if(k==='wrong'||variable16(k))store17(x,rows)
  else{
   for(const id of x.set)delete (saved.steps17||{})[ref17(x,id)]
  }
  planCache17=null
 }
 let planCache17=null
 function day17(ts=Date.now()){
  const d=new Date(ts)
  return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
 }
 const showDay17=n=>{const d=new Date(n*86400000);return (d.getUTCMonth()+1)+' 月 '+d.getUTCDate()+' 日'}
 const gaps17=[1,3,7,14,30,60]
 function replay17(events,today=day17()){
  const map=new Map()
  for(const [ts,values]of events.sort((a,b)=>a[0]-b[0])){
   const day=day17(ts)
   for(const [k,s,value,detail,part]of values){
    if(!D.learning?.[k]||s>=D.learning[k].skills.length)continue
    const id=k+'.'+s
    if(s!==-1&&map.has(k+'.-1')){
     const d=map.get(k+'.-1')
     if(!map.has(id))map.set(id,{...d,history:d.history.slice(),s,id})
     map.delete(k+'.-1')
    }
    const r=map.get(id)||{id,k,s,level:0,due:day,errors:0,history:[],reason:'',piece:-1,lastDay:-1}
    if(value<2){
     r.errors++;r.lastMiss=ts;r.reason=detail||action17(k,s);r.piece=part
     r.level=0;r.due=day+(value===1?1:0);r.lastDay=-1
    }else{
     if(!r.errors)continue
     if(r.due<=day&&r.lastDay!==day){
      r.due=day+gaps17[Math.min(r.level,gaps17.length-1)]
      r.level=Math.min(r.level+1,gaps17.length);r.lastDay=day
     }
    }
    r.latest=ts;r.history.push([day,value]);r.history=r.history.slice(-5);r.result=value
    map.set(id,r)
   }
  }
  const list=[...map.values()].sort((a,b)=>a.due-b.due||b.errors-a.errors||b.latest-a.latest)
  return {today,list,due:list.filter(r=>r.due<=today),future:list.filter(r=>r.due>today)}
 }
 function schedule17(){
  const day=day17()
  if(planCache17?.today===day)return planCache17
  const events=[],prior=new Map()
  if(!D.learning)return replay17([])
  for(const x of source16().reverse()){
   const points=[]
   for(const [orig,a,m,tried,id,no,ix,bits]of x.rows){
    if(!tried||!Number.isFinite(a)||!m)continue
    const ref=x.kind+'~'+(id||x.k+'_'+ix)
    const k=own16(saved.class16,ref)?saved.class16[ref]:orig
    if(!k||!D.learning[k])continue
    if(x.kind==='review'&&bits?.length&&orig===k)points.push(...bits)
    else if(a>=m){
     for(const s of prior.get(ref)||[-1])points.push([k,s,2,'',-1])
    }
    else {
     if(x.kind!=='review'&&bits?.length){
      if(!prior.has(ref))prior.set(ref,new Set())
      for(const [j,label]of bits.entries()){
       const [,i]=match17([k],[label],j,bits.length)
       prior.get(ref).add(i)
       points.push([k,i,status17(a,m),label,j])
      }
     }else points.push([k,-1,status17(a,m),'需分步定位',-1])
    }
   }
   if(points.length)events.push([x.ts,bundle17(points)])
  }
  const grouped=new Map()
  for(const [id,[ts,bits]]of Object.entries(saved.steps17||{})){
   const ref=id.split('~')[0]+'~'+ts
   if(!grouped.has(ref))grouped.set(ref,[ts,[]])
   grouped.get(ref)[1].push(...bits)
  }
  for(const [ts,bits]of grouped.values())events.push([ts,bundle17(bits)])
  planCache17=replay17(events,day)
  const calendar=planCache17.list.map(v=>v.due)
  if(JSON.stringify(saved.calendar17||[])!==JSON.stringify(calendar)){
   saved.calendar17=calendar; save()
  }
  return planCache17
 }
 function planUnit17(k){return schedule17().list.filter(r=>r.k===k)}
 function choose17(k){
  if(!D.learning)return null
  const mode=k===daily17?'daily':isSkill17(k)?'step':k==='boost'?'boost':'general'
  const today=schedule17(),out=[],used=new Set()
  let targets=[]
  if(mode==='daily')targets=today.due
  else if(mode==='step'){
   const [,unit,j]=detailsId17(k)
   targets=[today.list.find(r=>r.k===unit&&r.s===+j)||{k:unit,s:+j}]
  }else if(mode==='boost'){
   const weak=analysis16().ranked
   targets=today.due.concat(weak.map(r=>today.list.find(t=>r.k===t.k)||{k:r.k,s:-1}))
  }else{
   const unit=k.slice(1)
   targets=planUnit17(unit)
   if(!targets.length)targets=[{k:unit,s:0}]
  }
  function select(r,both,position){
   const {k:key,s}=r,b=D.learning[key],pool=[]
   const last=saved.seen17||{}
   for(const [j,[material,parts]]of b.cases.entries()){
    if(used.has(key+'.'+j))continue
    const all=parts.map((p,i)=>i)
    const matching=all.filter(n=>s===-1||parts[n][0]===s)
    if(!matching.length)continue
    for(const nums of (both||s===-1)?[all]:matching.map(n=>[n])){
     const id=id17(key,j,nums),tags=questions[id][7].tags
     const piece=r.piece
     const sameRubric=nums.some(n=>piece>=0&&parts[n][3].groups?.[piece])
     const prev=last[key+'.'+j]||0
     const desired=Math.abs((j+position)%b.cases.length)
     pool.push([id,prev,saved.seen16[id]||0,sameRubric?0:1,desired,j,tags])
    }
   }
   pool.sort((a,b)=>Number(!!a[1])-Number(!!b[1])||Number(!!a[2])-Number(!!b[2])||a[3]-b[3]||a[1]-b[1]||a[2]-b[2]||a[4]-b[4])
   if(!pool.length)return
   const [id,,,,,j]=pool[0]
   used.add(key+'.'+j);out.push(id)
  }
  const done=new Set()
  for(const r of targets){
   if(done.has(r.k)||!D.learning[r.k])continue
   const multi=targets.filter(t=>t.k===r.k&&t.s!==r.s)
   const whole=r.s===-1||multi.length>0||r.level>=2
   let specific=''
   if(!multi.length&&r.piece>=0&&r.result!==2)specific=alternate17(r,'b',used)
   if(!specific&&!multi.length&&r.level>=1&&mode!=='general')specific=alternate17(r,'x',used)
   if(specific)out.push(specific);else select(r,whole,0)
   if(mode==='step'||mode==='general'){
    const compare=mode==='step'&&!specific&&alternate17(r,'x',used)
    if(compare)out.push(compare);else select(r,specific?true:!whole,1)
   }
   if(mode==='general'){
    const vs=units16()[r.k][5]
    const ids=vs.map((_,j)=>'V'+r.k+'.'+j).sort((a,b)=>(saved.seen16[a]||0)-(saved.seen16[b]||0))
    const target=ids.find(id=>!saved.seen16[id]&&match17([r.k],[questions[id][0],questions[id][3]])[1]===r.s)
    if(target||ids.length)out.push(target||ids[0])
   }
   if(mode==='boost'&&out.length<6)select(r,!whole,1)
   done.add(r.k)
   if(done.size>=(mode==='daily'?4:3))break
  }
  return out
 }
 function seen17(ids){
  const when=Date.now()
  for(const id of ids){
   const m=questions[id][7]
   if(!m?.new17)continue
   ;(saved.seen17??={})[primary16(id)+'.'+m.ci]=when
   if(m.pair!=null)saved.seen17[primary16(id)+'.'+m.pair]=when
  }
 }
 function activity17(q,i){
  const m=q[7]
  if(!m?.new17)return ''
  const k=primary16(run.set[i]),b=D.learning[k],target=[...new Set(m.tags.map(t=>b.skills[t][0]))]
  return '<div class="aim17"><small>本次练习</small><b>'+esc(target.join(' → '))+'</b></div>'
 }
 function advice17(id,grade){
  if(!D.learning||!grade||grade.full||!has(run,run.at))return ''
  const bits=marks17(id,grade,run.a[run.at]).filter(p=>p[2]<2)
  if(!bits.length)return ''
  const groups=new Set()
  let h=''
  for(const [k,i,,label]of bits){
   const uniq=k+'.'+i
   if(groups.has(uniq))continue
   groups.add(uniq)
   if(!run.done&&((i>=0&&'F'+uniq===sid)||(i<0&&'V'+k===sid))){
    h+='<p class="caption">'+esc(action17(k,i))+' · 先完成本组，再根据得分点练新题。</p>'
    continue
   }
   h+=line(action17(k,i),i<0?'先做一组有两个步骤的新题，区分失分原因。':label+' · '+units16()[k][0],i<0?unitHref(k):prompt17(k,i),'练')
  }
  return '<div class="repair17"><h3>按失分点巩固</h3><small>按本次作答推荐。先查看解析，再做新材料。</small><div class="rowset">'+h+'</div></div>'
 }
 function recap17(){
  if(!D.learning)return ''
  const bits=bundle17(run.set.flatMap((id,i)=>!has(run,i)?[]:marks17(id,current(i),run.a[i])))
  const lost=bits.filter(v=>v[2]!==2),plan=schedule17()
  const relevant=plan.list.filter(r=>bits.some(b=>b[0]===r.k&&(b[1]===r.s||b[1]===-1)))
  const boot=lost.length?'这次需要巩固':'复习安排'
  if(!lost.length&&!relevant.length)return ''
  return '<section class="card recap17"><h3>'+boot+'</h3>'+lost.slice(0,3).map(([k,s,,t])=>line(action17(k,s),units16()[k][0]+(s<0?'':' · '+t),s<0?unitHref(k):prompt17(k,s))).join('')+'<p>'+(relevant.length?'本次涉及的步骤有 '+relevant.filter(r=>r.due<=plan.today).length+' 项可在今天复习。'+(relevant.some(r=>r.due>plan.today)?'下次复习在 '+showDay17(relevant.find(r=>r.due>plan.today).due)+'。':''):'本次记录已更新。')+'</p>'+anchor('查看间隔复习',href(3,'plan'),'btn wide')+'</section>'
 }
 function strip17(){
  if(!D.learning)return ''
  const {due,future}=schedule17(),today=due.length
  const active=saved.runs.due&&!saved.runs.due.done
  return '<a class="strip17" href="'+href(3,'plan')+'"><span><small>间隔复习</small><b>'+(active?'继续上次复习':today?'今日待练 '+today+' 项':future.length?'下次 · '+showDay17(future[0].due):'查看复习安排')+'</b></span><span>'+(today?'开始复习':'学习日程')+'　›</span></a>'
 }
 function explanation17(k){
  if(!D.learning)return ''
  return planUnit17(k).map(r=>line(action17(k,r.s),(r.due<=day17()?'今日待练':showDay17(r.due))+' · '+r.reason,r.s===-1?unitHref(k):prompt17(k,r.s))).join('')
 }
 function calendar17(){
  const {today,list,due,future}=schedule17()
  head('间隔复习',href(3),'整卷',title())
  let h='<div class="tagline">'+tag(title())+tag('本机日程','blue')+'</div><h1>今天复习什么</h1>'
  const active=saved.runs.due&&!saved.runs.due.done
  const start=active||due.length
  const num=active?saved.runs.due.set.length:choose17('due').length
  h+='<section class="card today17"><div class="flex"><strong>'+due.length+' <small>项待练</small></strong><small>'+future.length+' 项已安排</small></div><p>'+(active?'有一组练习尚未交卷，进度已保存。':due.length?'先练到期最久、反复失分的步骤。相同材料中的多个步骤可以一起练。':future.length?'今天的复习已完成，下次是 '+showDay17(future[0].due)+'。':'完成一次考试或变式练习，失分步骤会出现在这里。')+'</p>'
  h+=start?anchor((active?'继续复习':'开始今日复习')+' · '+num+' 题',href(3,active?'due/go':'due'),'btn wide solid'):anchor('按考点练习',href(3,'hub'),'btn wide')
  h+='</section>'
  const days=Array.from({length:7},(_,i)=>list.filter(r=>i===0?r.due<=today:r.due===today+i).length)
  h+='<h2>未来一周</h2><div class="week17">'+days.map((n,i)=>'<div class="'+(i===0?'now':'')+'"><small>'+(i?new Date((today+i)*86400000).getUTCDate()+'日':'今天')+'</small><b>'+n+'</b></div>').join('')+'</div>'
  const tile=r=>{
   const n=r.history.length
   return '<article class="card tile17"><div class="flex">'+tag(r.due<=today?(r.due<today?'已到期':'今天'):showDay17(r.due),r.due<=today?'warm':'blue')+'<small>'+esc(units16()[r.k][0])+'</small></div><h3>'+esc(action17(r.k,r.s))+'</h3><p>'+esc(r.reason)+'</p><div class="flex"><span aria-label="最近 '+n+' 次作答">'+r.history.map(([d,v])=>'<span class="try17 t'+v+'" title="'+showDay17(d)+'">'+['错','半','对'][v]+'</span>').join('')+'</span>'+anchor(r.due<=today?'专项练习':'提前练',r.s<0?unitHref(r.k):prompt17(r.k,r.s))+'</div></article>'
  }
  if(due.length)h+='<h2>到期步骤</h2>'+due.slice(0,8).map(tile).join('')+(due.length>8?'<details class="group"><summary>其余 '+(due.length-8)+' 项</summary>'+due.slice(8).map(tile).join('')+'</details>':'')
  if(future.length)h+='<details class="group" '+(due.length?'':'open')+'><summary>后续安排 · '+future.length+' 项</summary>'+future.map(tile).join('')+'</details>'
  h+=otherSubjects17(today)
  h+='<details class="group"><summary>为什么安排在这一天</summary><p>按本地日期计算。未答、待批的整题不进入日程。部分得分明天再测，未得分今天可以订正。选择题或早期只存总分的单题先用分步任务定位。</p><p>到期后答对，依次间隔 1、3、7、14、30、60 天。提前练对不会跳级，重新失分会缩短间隔。保留最近 360 条逐题巩固记录用于排期，成绩复核后自动重算。同一场内同一步合并判断。</p><p>“半”表示部分得分。得分点来自答题记录，练习方向按设问、判分依据和解题顺序推荐。材料用完后会轮换。记录仅保存在本机，打开页面时更新。</p></details>'+anchor('查看历次薄弱分析',href(3,'weak'),'btn wide')
  paint(h)
 }
 // Assemble a cloze for one missing rubric element, or compare two different settings.
 function fill17(k,j,p,g){
  const b=D.learning[k],v=b.cases[j][1][p][3]
  const word=v.groups[g].slice().sort((a,b)=>b.length-a.length).find(x=>v.sample.toLowerCase().includes(x.toLowerCase()))
  if(!word||word.length>32||v.sample.includes('$')||v.sample.length<=word.length+3)return null
  const q=make17(k,j,[p]),row=q[2][0],r=new RegExp(word.replace(/[.*+?^{}$()|[\]\\]/g,'\\$&'),'gi')
  row[0]=row[0]+'\n请补全论述中的空缺，只写缺少的内容。\n'+v.sample.replace(r,'________')
  row[1]={sample:word,points:[row[1].points[g]]}
  row[3]=v.sample+'　'+(row[3]===v.sample?'':row[3]);row[4]=2
  q[4]=2;q[6]='得分点补写';q[7].piece=g
  return q
 }
 function contrast17(k,j,p,z,w){
  const question=make17(k,j,[p]),other=make17(k,z,[w])
  const a=question[7],b=other[7]
  if(a.audio||b.audio||a.passage===b.passage)return null
  const m={new17:true,ci:j,pair:z,tags:[a.tags[0],b.tags[0]],indexes:[p,w],buttons:[],
   passage:'【材料甲】'+a.passage+'\n\n【材料乙】'+b.passage}
  const tasks=[question,other].map((q,i)=>{
   const label='材料'+'甲乙'[i]+'　'
   if(q[1].length){
    m.buttons[i]=[q[1],q[2].length]
    return [label+q[0],[q[2]],'','答案 '+q[2]+'。'+q[3],2]
   }
   const [ask,v,unit,why,n]=q[2][0]
   return [label+ask,v,unit,why,n]
  })
  const same=tasks[0][0].slice(4)===tasks[1][0].slice(4)
  if(same&&tasks[0][2]===tasks[1][2]&&tasks.every(t=>typeof t[1]==='number')){
   const [x,y]=tasks.map(t=>t[1]),ch=x>y?'A':x===y?'B':'C'
   m.buttons[2]=[['甲较大','相等','乙较大'],1]
   m.tags.push(a.tags[0])
   tasks.push(['比较两种条件下所求的量。',[ch],'','分别代入两组材料并统一单位，再确定大小关系。'+m.buttons[2][0]['ABC'.indexOf(ch)]+'。',1])
  }
  return ['对照材料中的条件，独立判断两种情形。',[],tasks,'',tasks.reduce((n,t)=>n+t[4],0),3,'跨材料比较',m]
 }
 function bake17(id){
  if(questions[id])return questions[id]
  const hit=/^V([A-Za-z0-9_-]+)\.([xb])(\d+)_(\d+)_(\d+)(?:_(\d+))?$/.exec(id)
  if(!hit||!own16(D.learning,hit[1]))return null
  const [,k,mode,i,p,z,w]=hit
  try{
   const q=mode==='x'?contrast17(k,+i,+p,+z,+w):fill17(k,+i,+p,+z)
   if(q){questions[id]=q;meta[id]=[units16()[k][0]]}
   return q
  }catch{return null}
 }
 function alternate17(r,style,used){
  const k=r.k,unit=D.learning[k],flags=[]
  for(const [j,[m,rows]] of unit.cases.entries())for(const [p,[s,,,v]] of rows.entries()){
   if(r.s!==s||used.has(k+'.'+j))continue
   if(style==='b'&&v.groups?.[r.piece])flags.push(['V'+k+'.b'+j+'_'+p+'_'+r.piece,j])
   if(style==='x'&&typeof m==='string')for(const [t,[n,arr]]of unit.cases.entries()){
    if(j>=t||typeof n!=='string'||used.has(k+'.'+t))continue
    for(const [w,[skill]]of arr.entries())if(s===skill)flags.push(['V'+k+'.x'+j+'_'+p+'_'+t+'_'+w,j,t])
   }
  }
  const time=a=>Math.max(...a.slice(1).map(t=>saved.seen17?.[k+'.'+t]||0))
  flags.sort((a,b)=>(saved.seen16[a[0]]||0)-(saved.seen16[b[0]]||0)||time(a)-time(b))
  for(const [id,...ids]of flags)if(bake17(id)){
   for(const t of ids)used.add(k+'.'+t)
   return id
  }
  return ''
 }
 function otherSubjects17(today){
  const result=[]
  for(const stage of [lv,lv==='s'?'j':'s'])for(const [subject,subjectName]of Object.entries(names)){
   const code=stage+'-'+subject
   if(code===c)continue
   const calendar=read((D.public?'xueke-lab:':'edu:')+'review14:'+code).calendar17
   if(!Array.isArray(calendar)||!calendar.length)continue
   const count=calendar.filter(d=>d<=today).length
   result.push([count,line(stages[stage]+(code==='j-pol'?'道德与法治':subjectName),count?'今日待练 '+count+' 项':'下次 '+showDay17(calendar[0]),'#'+code+'/3/plan')])
  }
  return result.length?'<details class="group"><summary>其他学科 · '+result.reduce((n,t)=>n+t[0],0)+' 项到期</summary><small>各科上次打开时的安排，进入后会按最新成绩更新。</small>'+result.sort((a,b)=>b[0]-a[0]).map(t=>t[1]).join('')+'</details>':''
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
  if(practice16(k))return choose16(k)
  if(fresh(k))return fresh(k).questions.map((q,i)=>k+'.'+i)
  if(k==='wrong')return Object.keys(saved.misses).filter(id=>questions[id]&&(!binding16(id)||!saved.runs[id[0]]||saved.runs[id[0]].done)).sort((a,b)=>saved.misses[a]-saved.misses[b]).slice(0,20)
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
 const setName=k=>practice16(k)?label16(k):k==='wrong'?'错题重练':k.startsWith('t')?D.groups[+k.slice(1)][0]:'综合模拟 '+k+' 卷'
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
  let h=cover()+overview16()+strip17()
  const active=Object.entries(saved.runs).find(([k,v])=>v.end&&!v.done)
  if(active)h+='<div class="rowset">'+line(setName(active[0]),active[1].end<=Date.now()?'计时已结束，查看报告':'计时中 · 继续作答',href(3,active[0]+'/go'))+'</div>'
  const count=Object.keys(saved.misses).length
  if(count)h+='<div class="rowset">'+line('模拟错题重练',count+' 道待订正 · 每组至多 20 题',href(round,'wrong'))+'</div>'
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
  let h='<div class="tagline">'+tag(t?'二轮 · 专题':timed?'三轮 · 模拟':'复习记录')+tag(set.length+' 题')+tag(practice16(sid)?set.reduce((a,id)=>a+questions[id][4],0)+' 分':paper?paper.total+' 分 · '+timed+' 分钟':'训练分 100','blue')+'</div><h1>'+esc(setName(sid))+'</h1>'
  if(practice16(sid))h+='<p class="caption">'+(variable16(sid)?'按本机练习记录优先选取未练变式。题组不会改变原卷成绩。':'单题作答与整卷分开保存。')+'</p>'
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
  if(run?.done&&!variable16(sid))h+=btn('重新作答','again','wide')
  h+='</section>'
  if(saved.history[sid]?.length)h+='<details class="group"><summary>最近成绩</summary>'+saved.history[sid].map(v=>'<div class="line"><small>'+new Date(v[0]).toLocaleString()+'</small><b>'+v[1]+' 分</b></div>').join('')+'</details>'
  paint(h)
 }
 function prepare(){
  const set=makeSet(sid),timed=minutes(sid)
  if(!set.length)return go(sid===daily17?href(3,'plan'):href())
  const weights=set.map(id=>weight(questions[id])),sum=weights.reduce((s,v)=>s+v,0)
  let total=0
  seen17(set)
  if(variable16(sid))for(const id of set)saved.seen16[id]=Date.now()
  const max=(practice16(sid)||fresh(sid))?set.map(id=>questions[id][4]):weights.map(w=>{let old=total;total+=w;return Math.round(total*100/sum)-Math.round(old*100/sum)})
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
  if(!has(run,i)&&!current(i).earned)return
  if(current(i).full)delete saved.misses[id]
  else saved.misses[id]=Date.now()
 }
 function syncScore(){
  log16(sid,run)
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
    const buttons=q[7]?.buttons?.[i]
    if(buttons)h+=choiceStep17(buttons[0],i,v,shown,ans[i][1][0])
    if(shown){
     const z=computed.steps[i]
     h+='<p class="answer"><small>作答　</small>'+esc(v||'未答')+'</p>'+(z.badCopy?'<small>作答与设问相同，请给出依据和结论。</small>':'')
     if(buttons)h+='<p class="answer">'+(z.earned===z.score?'✓ 选择正确':'选择未得分')+'</p>'
     else h+=z.rows.map(row=>'<button class="check '+(row.pass?'':'warn')+'" data-do="adjust:'+row.key+'"><b>'+(row.changed?(row.pass?'已补计':'已扣除'):row.pass?'✓ 得分':'待核对')+'</b>　'+fmt(row.t)+(!row.pass&&row.tip?'<small>'+fmt(row.tip)+'</small>':'')+'</button>').join('')
     if(target?.essay15)h+='<details class="read15 essay15"><summary>参考习作与点评</summary><div>'+fmt(z.ref)+'</div><p class="rule">'+esc(target.comment15)+'</p></details>'
     else if(z.ref&&z.ref!==note&&!note.includes(z.ref))h+='<p><b>参考　</b>'+fmt(z.ref)+'</p>'
     h+='<p class="answer">'+fmt(note)+'</p>'
    }else if(!buttons){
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
  if(q[6])h+='<div class="type15">'+esc(q[6])+'　·　'+(id.startsWith('V')?(choice?'判断与辨析':q[2].length>1?'分步迁移':'独立作答'):diff15[q[5]])+(q[7]?.no&&q[7].no!=j+1?'　·　第 '+esc(q[7].no)+' 题':'')+(q[7]?.partial?'　·　少选无错 '+q[7].partial+' 分':'')+'</div>'
  h+=activity17(q,j)+'<article class="card question">'+answerBlock(q,j,g,shown)+'</article>'
  if(!run.done&&!run.end&&!shown)h+=btn('核对本题','check','wide')
  if(shown){
   h+='<div class="caption">'+esc(info[0])+'</div>'
   h+=advice17(id,g)+next16(id)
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
   '<section class="card"><div class="flex"><div class="score">'+value+'<small> / '+total16()+' 分</small></div><small>用时 '+Math.floor(seconds/60)+' 分 '+Math.floor(seconds%60)+' 秒</small></div><div class="track"><i style="width:'+(value*100/total16())+'%"></i></div>'+
   '<b>满分题 '+rows.filter(v=>v.full).length+' / '+rows.length+'</b><div class="legend15">'+tag('满分 '+rows.filter(v=>v.full).length)+tag('部分分 '+rows.filter(v=>!v.full&&v.earned).length,'blue')+tag('未得分 '+rows.filter((v,i)=>!v.earned&&has(run,i)).length,'warm')+tag('未答 '+rows.filter((v,i)=>!v.earned&&!has(run,i)).length,'omit15')+'</div><p class="caption">书面答案按得分点估分。点题号查看依据，复核后自动更新。</p>'+navDots()+'</section>'+
   recap17()+(D.coach?overview16():'')+'<h2>分项得分</h2><div class="rowset">'+Object.entries(table).map(([t,[a,b,j]])=>'<button class="line" data-do="jump:'+(j===-1?run.set.findIndex(id=>meta[id][0]===t):j)+'"><div>'+esc(t)+'</div>'+tag(round15(a)+' / '+b,a===b?'':'warm')+'</button>').join('')+'</div>'
  if(sid===daily17)h+=anchor('返回今日复习',href(3,'plan'),'btn wide solid')
  else if(variable16(sid))h+=btn('生成下一组变式','fresh','wide solid')
  h+=btn('从第一题复盘','jump:0','wide solid')+(variable16(sid)?'':btn('重新作答','again','wide'))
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
   if(questions[run.set[j]][7]?.buttons?.[+v.split('-')[0]])return
   const row=current().steps.flatMap(v=>v.rows).find(r=>r.key===v)
   if(!row)return
   const scores=run.changed[j]??={}
   if(row.changed)delete scores[v];else scores[v]=!row.initial
   recordAt(j);if(run.done)syncScore();else{store17(run,reportSum().rows,false);save()}
   item(true);notice('本题得分 '+current().earned+' / '+run.max[j]);return
  }
  if(run.done)return
  if(a==='flag'){run.flags[j]=!run.flags[j];b.textContent=run.flags[j]?'★ 已标记':'☆ 标记';save();return}
  if(run.shown[j])return
  if(a==='part17')return stepPick17(v)
  if(a==='pick'){
   let old=run.a[j]||'',multi=questions[run.set[j]][2].length>1
   run.a[j]=old.includes(v)?old.replace(v,''):multi?[...old,v].sort().join(''):v
   main.querySelectorAll('.choice').forEach(el=>el.setAttribute('aria-pressed',String(run.a[j].includes(el.dataset.do.split(':')[1]))))
   save()
  }
  if(a==='check'&&!run.end){
   if(!has(run,j))return notice('请先作答。')
   run.shown[j]=true;recordAt(j);store17(run,reportSum().rows,false);save();item()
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
  index16()
  if(validRoute16())return
  for(const k of Object.keys(saved.misses))if(!questions[k])delete saved.misses[k]
  if(!sid||!practice16(sid)&&!fresh(sid)&&!['A','B','wrong'].includes(sid)&&!(/^t\d+$/.test(sid)&&D.groups[+sid.slice(1)]))return home()
  run=saved.runs[sid]
  if(run?.end&&!run.done&&run.end<=Date.now())return finish(true)
  if(run?.done&&/^at\d+$/.test(screen)&&+screen.slice(2)<run.set.length)return jump(+screen.slice(2))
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
  s.src='lib/round-'+c+'.js?v=98'
  s.onerror=()=>{if(expected===c)paint('<p>资料未能加载。请检查本地网页版文件是否完整，或重新载入。</p>')}
  document.head.append(s)
 }
 window.addEventListener('hashchange',load)
 window.addEventListener('pageshow',e=>{if(e.persisted)load()})
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return
  if(screen==='go')clock()
  else if(D?.learning&&planCache17&&day17()!==planCache17.today&&(!sid||sid==='plan'||sid==='weak'))load()
 })
 return {listen(v){Object.assign(recordings15,v)},add(code,data){bank[code]=data;if(code===c)open()},load,grade,numeric,makeSet}
})()
Review14.load()
