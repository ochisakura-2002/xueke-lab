;(function(){
'use strict'
const G='#17695b', B='#375e91', O='#b66228', K='#183d37', pale='#e2f2ee', paleB='#e7eff9', paleO='#ffeddc', line='#a7c8c0', W='#fff'
const fmt=(n,k=1)=>+n.toFixed(k)
const text=(x,y,s,color=K,size=13,anchor='middle',bold=false)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${bold?'700':'400'}" fill="${color}">${s}</text>`
const rect=(x,y,w,h,col,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${col}"/>`
const circ=(x,y,r,fill,stroke='none',width=1.25)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
const path=(d,col,sw=1.6,fill='none',dash='')=>`<path stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}" d="${d}"${dash?' stroke-dasharray="'+dash+'"':''}/>`
function arrow(x,y,x2,y2,col,sw=2){
 const a=Math.atan2(y2-y,x2-x),tip=q=>`${x2-7*Math.cos(a+q)} ${y2-7*Math.sin(a+q)}`
 return path(`M${x} ${y}L${x2} ${y2} M${tip(.5)}L${x2} ${y2} ${tip(-.5)}`,col,sw)
}
const many=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('')
const curve=(n,pt,col)=>path(many(n+1,i=>(i?'L':'M')+pt(i/n).map(a=>fmt(a,2)).join(' ')),col,2.5)
const chip=(x,y,w,h,s,fg=G,bg=pale,sz=13)=>rect(x,y,w,h,bg,8)+text(x+w/2,y+h/2+sz*.34,s,fg,sz,'middle',true)
const key=(x,y,col,txt)=>circ(x,y-4,4,col)+text(x+9,y,txt,col,12,'start')
// 仅提供课程中的常见主族元素与典型简单离子，以免暗示可任意增减电子得到稳定离子。
const atoms=[['氧','O',8,-2],['氟','F',9,-1],['钠','Na',11,1],['镁','Mg',12,2],['铝','Al',13,3],['硫','S',16,-2],['氯','Cl',17,-1]]
Motion.add({id:'atom',subject:'chem',title:'原子与离子的电子层',pattern:/原子结构|原子序数|原子与离子|核外电子|元素周期|元素与化学式|化学符号|原子模型|核电荷|带电粒子/,
 task:'从钠切换到镁。它们形成常见离子后，电子排布和核内质子数分别怎样变化？',
 vars:[['粒子形态',0,1,1,1,'',['中性原子','常见离子']],['元素',0,6,1,2,'',atoms.map(a=>a[0])]],
 draw([ion,i]){
  const [name,s,z,q]=atoms[i],e=z-q*ion,net=z-e
  const layers=[2,Math.min(e-2,8),Math.max(0,e-10)].filter(Boolean)
  const sym=s+(ion?(['','','²','³'][Math.abs(q)]+(q>0?'⁺':'⁻')):'')
  let svg=circ(91,93,20,G)+text(91,98,'+'+z,W,15,'middle',true)
  layers.forEach((n,j)=>{
   const r=34+22*j
   svg+=circ(91,93,r,'none',line)+many(n,k=>{
    const a=2*Math.PI*k/n-Math.PI/2
    return circ(fmt(91+r*Math.cos(a)),fmt(93+r*Math.sin(a)),4.3,B,W,1)
   })
  })
  svg+=text(253,41,sym,G,27,'middle',true)+text(253,64,name+(net>0?'离子 · 阳离子':net<0?'离子 · 阴离子':'原子'))
   +chip(183,78,140,28,'质子数  '+z)+chip(183,112,140,28,'电子数  '+e,B,paleB)
   +text(253,164,'各层电子  '+layers.join(' · '),K,13)+key(24,194,B,'电子')+key(95,194,G,'原子核')
   +text(247,194,'分层示意，非运动轨迹',K,12)
  return [svg,ion?`${name}原子${net>0?'失去':'得到'} ${Math.abs(q)} 个电子，形成 ${sym}。`:`${name}原子含 ${z} 个质子和 ${e} 个电子，整体不带电。`,'质子数决定元素种类。以一个元电荷为单位，粒子带电数等于质子数减电子数。']
 }})
Motion.add({id:'solubility',subject:'chem',title:'溶解度与溶质质量分数',pattern:/溶解度|溶解与质量分数|饱和溶液|饱和与结晶|溶液饱和|结晶|溶质质量分数|第九单元 溶液/,
 task:'保持水量和溶解度不变，一直加固体。什么时候杯底开始有剩余，质量分数还会变吗？',
 vars:[['水的质量',50,150,10,100,' g'],['每百克水的溶解度',10,60,5,40,' g'],['加入固体',0,120,2,56,' g']],
 draw([m,s,a]){
  const cap=m*s/100,d=Math.min(a,cap),left=a-d,w=100*d/(m+d)
  const y=117-(m+d)*.30,h=left?Math.min(23,3+left*.17):0
  let svg=rect(20,y,116,155-y,paleB,0)+path(`M20 ${y}H136`,B,2)+path('M19 23V156H137V23',G,2.5)
  const dots=Math.ceil(d/2),cols=Math.max(1,Math.ceil(Math.sqrt(1.7*dots))),rows=Math.ceil(dots/cols)
  svg+=many(dots,k=>circ(20+(k%cols+.5)*116/cols,y+(Math.floor(k/cols)+.5)*(155-h-y)/rows,2,B))
  if(left)svg+=rect(20,155-h,116,h,'#f3c79d',0)+many(Math.min(17,Math.ceil(left/3)),k=>circ(27+(k%9)*12,154-(k%2)*h*.5,2.1,O))
  svg+=text(78,181,'示意图，液面非刻度',K,12)+chip(159,12,168,29,a<cap?'未饱和':left?'饱和 · 有剩余':'恰好饱和',left?O:G,left?paleO:pale)
  svg+=text(165,64,'溶解上限',K,12,'start')+text(319,64,cap+' g',G,14,'end',true)
  svg+=rect(165,75,154,12,pale,4)+rect(165,75,154*d/cap,12,B,4)
   +key(169,111,B,'已溶解')+text(319,111,d+' g',B,14,'end',true)
   +key(169,135,O,'未溶解')+text(319,135,left+' g',O,14,'end',true)
   +path('M165 146H319',line)+text(165,170,'溶液质量',K,12,'start')+text(319,170,(m+d)+' g',K,14,'end',true)
  return [svg,`溶质质量分数 ≈ ${fmt(w,2)}%，还可溶解 ${cap-d} g。`,'固定温度下，上限等于水的质量乘溶解度再除以 100。质量分数用已溶解的质量除以溶液质量，杯底固体不计入。']
 }})
const molecule=(x,y,type)=>{
 const H=(x,y)=>circ(x,y,5.2,paleB,B),Oa=(x,y)=>circ(x,y,7.1,O)
 return type===0?H(x-5,y)+H(x+5,y):type===1?Oa(x-7,y)+Oa(x+7,y):Oa(x,y-2)+H(x-7,y+6)+H(x+7,y+6)
}
Motion.add({id:'atomBalance',subject:'chem',title:'原子守恒与反应比例',pattern:/质量守恒|化学方程式|守恒与方程式|配平|微观反应|微观图|微观示意|微观模型|限量试剂|水的组成|计量关系/,
 task:'每次把足够的分子凑成完整一组。若要恰好用完 3 个氧分子，氢分子应有几个？',
 vars:[['氧分子',1,3,1,2,' 个'],['氢分子',0,6,1,3,' 个']],
 draw([o,h]){
  const n=Math.min(o,Math.floor(h/2)),oh=o-n,hh=h-n*2
  const group=(x,y,count,type,cols)=>many(count,k=>molecule(x+37*(k%cols),y+28*Math.floor(k/cols),type))
  let svg=chip(8,7,141,25,'反应前')+chip(191,7,141,25,'反应后',B,paleB)
  svg+=rect(8,38,141,108,'#f1f8f6')+rect(191,38,141,108,'#f0f5fa')+arrow(155,92,184,92,G,2)
   +group(42,54,h,0,3)+group(42,121,o,1,3)+group(225,54,2*n,2,3)
  const rem=Array(hh).fill(0).concat(Array(oh).fill(1))
  svg+=many(rem.length,k=>molecule(262+(k-(rem.length-1)/2)*31,121,rem[k]))
   +text(78,163,`氢气 ${h} · 氧气 ${o}`,K,12)+text(261,163,`水 ${2*n} · 剩余 ${rem.length}`,K,12)
   +circ(22,188,5,paleB,B)+text(34,193,'氢原子',B,12,'start')+circ(91,188,6,O)+text(103,193,'氧原子',O,12,'start')
   +text(241,193,'2H₂ + O₂ → 2H₂O',G,14,'middle',true)
  return [svg,`生成 ${2*n} 个水分子，还剩 ${hh} 个氢分子、${oh} 个氧分子。`,`按完整分子组计数，不足一组的保留。反应前后各有 ${2*h} 个氢原子、${2*o} 个氧原子，改变的是原子的组合方式。图中只表示计量关系。`]
 }})
Motion.add({id:'equil',subject:'chem',levels:'s',title:'可逆反应的动态平衡',pattern:/动态平衡|平衡转化率|化学平衡|速率与平衡|平衡常数|平衡组成|平衡移动/,
 task:'观察 A ⇌ B。当浓度曲线变平时，正、逆反应是否停止？改变速率常数再比较两条曲线的高度。',
 vars:[['正反应速率常数',.1,.8,.1,.4,' /s'],['逆反应速率常数',.1,.8,.1,.2,' /s'],['经过时间',0,30,.2,4,' s']],
 draw([f,r,t]){
  const b=x=>f/(f+r)*(1-Math.exp(-(f+r)*x)),B0=b(t),A0=1-B0,v=f*A0,u=r*B0
  const X=x=>36+280*x/30,Y=y=>137-100*y
  let svg=key(48,17,G,'A 浓度')+key(122,17,O,'B 浓度')+text(319,17,'单位 mol/L',K,12,'end')
  for(let i=0;i<=2;i++)svg+=text(29,Y(i/2)+4,i/2,K,12,'end')+path('M36 '+Y(i/2)+'H316',line,1,'none','3 5')
  for(let i=0;i<=3;i++)svg+=text(X(i*10),154,i*10+(i===3?' s':''),K,12)
  svg+=path('M36 33V137H319',K,1.25)+curve(100,p=>[X(p*30),Y(1-b(p*30))],G)+curve(100,p=>[X(p*30),Y(b(p*30))],O)
  svg+=path(`M${X(t)} 35V137`,B,1.5,'none','3 3')+circ(X(t),Y(A0),4.5,G,W)+circ(X(t),Y(B0),4.5,O,W)
  svg+=text(15,180,'正速率',G,12,'start')+text(15,199,'逆速率',O,12,'start')
  for(const [i,val] of [v,u].entries())svg+=rect(65,170+19*i,122,10,pale)+rect(65,170+19*i,val*152.5,10,i?O:G)+text(197,180+19*i,val.toFixed(4)+' mol/(L·s)',K,12,'start')
  return [svg,`当前 A 为 ${A0.toFixed(3)} mol/L，B 为 ${B0.toFixed(3)} mol/L。`,'示例为恒温定容的一步可逆反应，初始只有 A。正、逆速率分别等于各自速率常数乘反应物浓度。达到平衡时速率相等，浓度可以不相等。']
 }})
Motion.add({id:'photosyn',subject:'bio',title:'光合、呼吸与净积累',pattern:/光合|呼吸作用|呼吸与净积累|补光|光照与产量|植物干重|光质|物质积累|光响应|碳氧平衡|碳－氧平衡/,
 task:'拖动光照，找出与外界没有净气体交换的点。若呼吸增强，需要的光照怎样变？',
 vars:[['呼吸速率',1,5,1,3,''],['光照强度',0,14,.25,4,'']],
 draw([r,l]){
  const gross=Math.min(l,10),net=gross-r,X=x=>30+14*x,Y=y=>116-y*8.5
  let svg=key(32,16,G,'净光合速率')+text(319,16,'示例 · 相对单位',K,12,'end')
  svg+=rect(30,30,196,86,pale,0)+rect(30,116,196,48,paleO,0)
  for(const n of [-5,0,5,10])svg+=text(25,Y(n)+4,n,K,12,'end')+path(`M30 ${Y(n)}H226`,n?line:K,n?1:1.3)
  svg+=path('M30 29V164',K,1.2)+path(`M30 ${Y(-r)}L170 ${Y(10-r)}H226`,G,2.8)
  svg+=path(`M${X(l)} 30V164`,B,1.5,'none','4 4')+circ(X(r),116,5,W,O,2)+circ(X(l),Y(net),4,B,W)
  svg+=text(30,180,0,K,12)+text(100,180,5,K,12)+text(170,180,10,K,12)+text(226,180,14,K,12)
   +key(41,199,O,'光补偿点')+key(132,199,B,'当前光照')+text(315,199,'横轴 · 光强',K,12,'end')
  const leaf=path('M250 97Q236 50 300 40Q318 105 250 97Z',G,1.5,'#b7e3c4')+path('M242 108L293 52 M258 89L258 68 M266 80L288 80 M275 70L275 55',G,1.6)
  svg+=leaf
  if(net>0)svg+=arrow(322,60,305,75,G,2.4)
  if(net<0)svg+=arrow(305,75,322,60,O,2.4)
  svg+=text(282,125,'二氧化碳',K,12)+chip(239,135,88,29,net>0?'净吸收':net<0?'净释放':'净交换为零',net<0?O:G,net<0?paleO:pale,12)
  return [svg,`净光合速率 = ${gross} − ${r} = ${fmt(net,2)}，光补偿点为 ${r}。`,'这里用折线近似光合速率随光照增强而逐渐饱和的过程，假定呼吸速率不变。光补偿点处光合固定量恰好抵消呼吸释放量，两种过程仍在进行。']
 }})
const gt=['aa','Aa','AA']
Motion.add({id:'singleTrait',subject:'bio',title:'一对相对性状的遗传',pattern:/分离定律|相对性状|显性性状|隐性性状|基因分离|性状与遗传变异|孟德尔|遗传因子的发现|常染色体隐性|遗传与性状/,
 task:'保持一方为 Aa，改变另一方的基因型。四个等可能组合里，哪些能表现隐性性状？',
 vars:[['父本基因型',0,2,1,1,'',gt],['母本基因型',0,2,1,1,'',gt]],
 draw([p,m]){
  let tally=[0,0,0]
  let svg=text(128,16,'父本配子',B,12)+text(27,37,'母本',G,12)+text(27,52,'配子',G,12)
  for(let i=0;i<2;i++)svg+=chip(55+75*i,26,71,29,gt[p][i],B,paleB,15)+chip(9,60+61*i,41,57,gt[m][i],G,pale,15)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   const ix=Number(gt[m][i]==='A')+Number(gt[p][j]==='A')
   tally[ix]++
   svg+=chip(55+75*j,60+61*i,71,57,gt[ix],ix?G:O,ix?pale:paleO,19)
  }
  svg+=text(270,35,'子代基因型',K,13,'middle',true)
  for(const [k,ix] of [2,1,0].entries()){
   const y=63+k*42,col=ix?G:O
   svg+=text(221,y,gt[ix],col,14,'start',true)+text(319,y,tally[ix]*25+'%',K,13,'end')
    +rect(221,y+8,98,9,'#e6eeec')+rect(221,y+8,24.5*tally[ix],9,col)
  }
  svg+=key(24,198,G,'显性表现')+key(127,198,O,'隐性表现')+text(318,198,'每格概率 ¼',K,12,'end')
  return [svg,`${gt[p]} × ${gt[m]}，子代显性概率 ${100-25*tally[0]}%，隐性概率 ${25*tally[0]}%。`,'假定常染色体上一对等位基因完全显性，配子随机结合。相同的格子也要分别计数。每个子代都服从该概率，少数子代的实际比例可能偏离。']
 }})
Motion.add({id:'energyFlow',subject:'bio',title:'食物链上的能量流动',pattern:/能量流动|能量传递效率|营养级|食物链|食物网|食物关系|生态因素与系统|生态系统及其稳定性|生态系统中的角色/,
 task:'让两个环节的传递效率相同，比较每一步传给下一级的能量。再只调高第二步的效率。',
 vars:[['草的同化量',500,2000,100,1000,''],['草到蝗虫',10,20,1,15,'%'],['蝗虫到鸟',10,20,1,15,'%']],
 draw([q,a,b]){
  const p=q*a/100,t=p*b/100
  let svg=text(170,17,'各营养级的同化量  ·  kJ/(m²·年)',K,13)
  for(const [i,name,val] of [[0,'草',q],[1,'蝗虫',p],[2,'食虫鸟',t]]){
   const x=48+122*i
   svg+=circ(x,65,34,i===2?paleO:i===1?paleB:pale)
   svg+=text(x,118,name,K,13)+text(x,140,fmt(val,2),[G,B,O][i],16,'middle',true)
  }
  svg+=path('M48 88Q39 56 17 60Q46 86 48 88Q45 47 53 40L52 76Q61 52 77 53Q57 72 48 88Z',G,1.6,'#78b298')
   +path('M33 89H64',G,2)+path('M145 63L186 60L158 75Z',B,1.7,'#7ba2c7')
   +circ(188,61,6,B)+circ(190,60,1.5,W)+path('M189 55L196 46 M186 55L186 47 M176 68L158 51L145 81H137 M179 67L187 79H195 M171 68L180 85H188',B,2)
   +path('M264 61L279 65Q288 48 301 55Q311 42 318 58L325 61L317 64Q313 85 289 82Q275 77 264 61Z',O,1.5,'#e8a670')
   +path('M306 66Q297 54 277 68Q296 83 306 66Z',O,1.5,'#f8d3a4')+circ(312,57,1.6,K)
   +path('M296 83L294 89H299 M304 82L303 89H308',O,1.8)
  for(let j=0;j<2;j++)svg+=arrow(90+j*122,70,128+j*122,70,G,2.4)+text(109+j*122,57,[a,b][j]+'%',G,13,'middle',true)
  svg+=chip(16,157,308,34,`到达第三级的比例  ${a}% × ${b}% = ${fmt(a*b/100,2)}%`)
  return [svg,`在这条食物链中，食虫鸟同化的能量为 ${fmt(t,2)} kJ/(m²·年)。`,'假定每个营养级只有图中这一种生物。每一步都从上一级同化量算起，传递效率要相乘。其余能量还会用于呼吸、流向分解者或暂时留在本级。']
 }})
Motion.add({id:'osmosis',subject:'bio',title:'水的双向移动与净渗透',pattern:/渗透|跨膜运输|物质的输入和输出|根吸水|植物细胞的吸水|细胞失水|半透膜/,
 task:'让两侧溶质浓度先相等再反转。水的净移动方向怎样改变？两边都有水分子在移动吗？',
 vars:[['左侧溶质浓度',1,10,1,3,''],['右侧溶质浓度',1,10,1,8,'']],
 draw([a,b]){
  const dir=Math.sign(b-a)
  let svg=text(87,18,'左侧 · '+a,G,14,'middle',true)+text(253,18,'右侧 · '+b,G,14,'middle',true)
   +rect(15,30,310,104,'#e8f4fa',1)+path('M15 25V134H325V25',G,2)+path('M15 30H325',B,1.5)
   +path('M170 25V134',G,3,'none','5 4')
  const xy=[[0,0],[3,2],[1,4],[2,1],[0,3],[3,0],[1,2],[3,4],[0,1],[2,3]]
  for(let k=0;k<2;k++){
   const x=k?206:33
   svg+=many(12,i=>circ(x+10+(i%4)*30,53+Math.floor(i/4)*30,3,W,B,1))
    +many(k?b:a,i=>circ(x+xy[i][0]*30,42+xy[i][1]*20,4.8,O))
  }
  svg+=arrow(140,65,200,65,B,dir>0?3.6:1.7)+arrow(200,97,140,97,B,dir<0?3.6:1.7)
   +key(28,154,O,'溶质')+circ(94,150,3,W,B)+text(103,154,'水',B,12,'start')+text(170,154,'半透膜',G,12)+text(318,154,'浓度用相对值',K,12,'end')
  if(dir)svg+=arrow(170-95*dir,181,170+95*dir,181,G,3)+text(170,199,'水的初始净移动',G,12)
  else svg+=chip(78,167,184,29,'双向速率相等')
  return [svg,dir>0?'开始时水净移向右侧。':dir<0?'开始时水净移向左侧。':'两侧浓度相同，水仍双向移动，净移动为零。','示例中两侧同温、初始液面等高，溶质相同且不能透膜，水可透膜。只比较初始趋势，箭头粗细表示方向上的相对差异，不代表实际流速。']
 }})
})();
