;(function(){
'use strict'
// Amounts are stored in integer units of 0.1 mL. Solutions A and B each have
// formal concentration 0.100 M. The two cups do not exchange material.
const names=['白醋','小苏打水','食盐水','纯水','紫甘蓝汁']
const cols=['#b0472d','#285e91','#526871','#30828b','#7b4c96']
const K='#19292c',G='#627478',A='#0c7068',O='#b0472d',B='#285e91',W='#fff'
const text=(x,y,t,c=K,size=21)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+size+'">'+t+'</text>'
const ln=(x,y,u,v,c=K,w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const box=(x,y,w,h,fill=W,c='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>'
const circle=(x,y,r,fill,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="1.7"/>'
const path=(d,c=K,fill='none',w=2)=>'<path d="'+d+'" stroke-linecap="round" stroke-linejoin="round" stroke="'+c+'" fill="'+fill+'" stroke-width="'+w+'"/>'
const hit=(k,data)=>'<g data-hit="'+k+'" style="cursor:pointer">'+data+'</g>'
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const empty=()=>({v:[0,0,0,100,0],bub:0,added:0,pulse:0,shade:0})
const amount=c=>c.v.reduce((a,b)=>a+b,0)
const released=c=>Math.min(c.v[0],c.v[1])
const volume=n=>+(n/10).toFixed(1)
const gas=n=>(n/100).toFixed(2)
const label=k=>k?'乙':'甲'
function equilibrium(c){
 // After complete escape of the stoichiometric CO₂, solve the charge balance
 // H + Na = OH + Ac + HCO3 + 2*CO3. The NaCl terms cancel on both sides.
 const total=amount(c)
 const ac=.1*c.v[0]/total,na=.1*c.v[1]/total,carbon=.1*(c.v[1]-released(c))/total
 const ka=1.8e-5,k1=4.3e-7,k2=4.7e-11
 let l=0,r=14
 for(let j=0;j<50;j++){
   let p=(l+r)/2,h=10**(-p)
   let diff=h+na-1e-14/h-ac*ka/(h+ka)-carbon*k1*(h+2*k2)/(h*h+k1*h+k1*k2)
   if(diff>0)l=p;else r=p
 }
 let p=(l+r)/2
 let [shade,desc]=!c.v[4]?['#d9e9f1','无色']:p<3.5?['#df3c68','红色']:p<5.5?['#bb4585','紫红']:p<7.4?['#75449c','紫色']:p<8.2?['#356cc3','蓝色']:['#11888e','蓝绿']
 return {p,shade,desc}
}
function bottle(i,x,y,angle=0){
 let color=cols[i]
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+path('M-14 -21V-11Q-28 -4 -28 4V27Q-28 33 -21 33H21Q28 33 28 27V4Q28 -4 14 -11V-21Z',K,W)+box(-26,1,52,30,i===4?color:'#dae8ed','none',4)+box(-17,-32,34,13,color,K,2)+ln(-17,7,-17,24,W,4)+text(3,24,'ABCDE'[i],i===4?W:color,20)+'</g>'
}
function drawCup(s,j,m){
 let c=s.cups[j],left=39+299*j,b=left+222,x=left+111,y=328-amount(c)*.235
 let selected=s.target===j,hover=s.drag&&s.y>146&&s.x>=0&&s.x<=600&&(s.x<300?0:1)===j
 let size=c.v[4]?Math.min(.95,.24+2.2*Math.sqrt(c.v[4]/amount(c))):1
 let v=box(left-25,154,272,243,hover?'#edf8f4':W,hover||selected?A:'#dbe4e4',9)
 v+=text(x,182,label(j)+'杯　'+volume(amount(c))+' mL',selected?A:G)
 v+=path('M'+(left-12)+' 194L'+left+' 206V320Q'+left+' 330 '+(left+10)+' 330H'+(b-10)+'Q'+b+' 330 '+b+' 320V194H'+(b+10),K)
 v+='<g opacity="'+size+'">'+box(left+2,y,218,328-y,m.shade,'none',3)+'</g>'+ln(left+1,y,b-1,y,m.shade)
 v+=seq(5,k=>ln(left,328-(k+1)*23.5,left+(k%2?12:23),328-(k+1)*23.5,G))
 if(c.pulse>0){
   let z=187+(1-c.pulse)*(y-201)
   v+=path('M'+x+' '+z+'q-13 17 0 17q13 0 0 -17',cols[c.shade],c.shade===4?cols[4]:'#bfdeee')
 }
 if(c.bub>0)v+=seq(Math.min(28,5+Math.round(c.added/3)),i=>{
   let x0=left+25+i*73%179+Math.sin(c.bub*14+i)*4,t=(i*.618+(1-c.bub)*(1.6+i%4*.25))%1
   return circle(x0,323-(318-y)*t,2+i%4,W,B)
 })
 v+=text(x,359,m.desc+'　pH ≈ '+m.p.toFixed(2),c.v[4]?m.shade:G)
 v+=text(x,385,'CO₂ 累计 '+gas(released(c))+' mmol',c.bub?O:K,20)
 return hit('cup'+j,v)
}
function add(s,ids,dose){
 if(ids.some(j=>amount(s.cups[j])+dose>600)){s.msg='杯中剩余空间不足。请调小添加量，或另换一杯。';return}
 s.msg=''
 for(let j of ids){
  let c=s.cups[j],old=released(c)
  c.v[s.pick]+=dose
  let added=released(c)-old
  c.pulse=1;c.shade=s.pick
  if(added){c.bub=1;c.added=added}
  s.running=true
 }
}
function action(s,k){
 s.msg=''
 if(k==='pour')add(s,[s.target],s.dose*10)
 if(k==='drop')add(s,[s.target],1)
 if(k==='both')add(s,[0,1],s.dose*10)
 if(k==='clear')s.cups[s.target]=empty()
 if(k==='pair'){
  s.cups=[empty(),empty()]
  for(let c of s.cups)c.v[4]=10
  s.cups[0].v[0]=50;s.cups[1].v[3]=150;s.pick=1;s.target=0;s.dose=5
  s.msg='两杯各有 1 mL 紫甘蓝汁。甲加过 5 mL 白醋，乙加过等量水。点「两杯等量加」，比较气泡和颜色。'
 }
}
Lab.add({
 id:'mix',sub:'chem',title:'双杯自由混合台',height:411,ask:'两杯都变色，为什么只有一杯冒气泡？',
 hint:'拖瓶子到杯里放手，或点瓶子、点目标杯后按「滴加」。点「新建对照」可从相同体积的两杯开始。',
 pattern:/酸碱|酸和碱|酸碱性与中和|走进化学世界|化学与生活|变化与证据|指示剂|化学反应的证据|离子反应|电离、水解|碳酸氢|醋酸/,
 refs:[['美国化学会 · 紫甘蓝指示剂','https://www.acs.org/education/activities/red-cabbage-indicator.html'],['美国化学会 · 反应物用量与产物','https://www.acs.org/content/dam/acsorg/msc/downloads/chapter-6/ch6-student-reading.pdf#page=4'],['OpenStax · 弱酸电离常数','https://openstax.org/books/chemistry/pages/h-ionization-constants-of-weak-acids']],
 init:()=>({cups:[empty(),empty()],pick:4,dose:2,target:0,drag:false,running:false,msg:''}),
 manual:true,action,
 change(s,k,v){s.msg='';s[k]=v},
 pointer(s,k,x,y,phase){
  if(k.startsWith('cup')){if(phase==='down'){s.target=+k[3];s.msg=''}return}
  if(phase==='down'){s.pick=+k[4];s.msg='';s.drag=false}
  if(phase==='move'&&y>105){s.drag=true;s.x=x;s.y=y}
  if(phase==='up'){
   s.drag=false
   if(y>=148&&y<=404&&x>=0&&x<=600){s.target=x<300?0:1;add(s,[s.target],s.dose*10)}
  }
 },
 tick(s,dt){
  for(let c of s.cups){
   c.pulse=Math.max(0,c.pulse-4.5*dt)
   if(!c.pulse)c.bub=Math.max(0,c.bub-.51*dt)
  }
  s.running=s.cups.some(c=>c.bub>0||c.pulse>0)
 },
 draw(s){
  let c=s.cups[s.target],ms=s.cups.map(equilibrium)
  let svg=seq(5,i=>{
   let x=66+117*i
   return hit('pick'+i,box(x-55,5,110,111,s.pick===i?'#edf8f4':W,s.pick===i?A:'none',6)+bottle(i,x,48)+text(x,106,names[i],s.pick===i?A:K,20))
  })
  svg+=text(300,141,'当前　'+names[s.pick]+'　每次 '+s.dose+' mL　→　'+label(s.target)+'杯',A,20)
  svg+=drawCup(s,0,ms[0])+drawCup(s,1,ms[1])
  if(s.drag)svg+=bottle(s.pick,Math.max(44,Math.min(554,s.x)),Math.min(363,s.y-32),-83)
  let status=s.msg||(released(c)?(c.v[0]===c.v[1]?'两者等量反应，气体逸出后乙酸钠水解，溶液略显碱性。':c.v[0]>c.v[1]?'小苏打已经耗尽。再添白醋能产生更多气体吗？':'乙酸已经耗尽。再添小苏打能产生更多气体吗？'):c.v[4]?'紫甘蓝中的花青素随酸碱性变色。试着让两杯只差一种试剂。':'紫甘蓝汁可作指示剂。试试向两杯加入相同体积的紫甘蓝汁。')
  let list=c.v.map((n,i)=>n?names[i]+volume(n):'').filter(Boolean).join('、')
  let note=label(s.target)+'杯配方（mL）　'+list+'。'+status+' 屏幕模拟按 25 ℃ 计算，白醋与小苏打水均简化为 0.10 mol/L。设反应生成的 CO₂ 全逸出，食盐与指示剂不改变酸碱平衡，色调仅示意。'
  let formula=released(c)?'\\small\\begin{gathered}\\mathrm{CH_3COOH+HCO_3^-}\\\\\\mathrm{\\to CH_3COO^-+H_2O+CO_2\\uparrow}\\end{gathered}':c.v[0]?'\\small\\mathrm{CH_3COOH\\rightleftharpoons CH_3COO^-+H^+}':c.v[1]?'\\mathrm{NaHCO_3\\to Na^++HCO_3^-}':c.v[2]?'\\mathrm{NaCl\\to Na^++Cl^-}':''
  return {svg,read:[['甲杯 pH',ms[0].p.toFixed(2)],['乙杯 pH',ms[1].p.toFixed(2)],['甲杯 CO₂',gas(released(s.cups[0]))+' mmol'],['乙杯 CO₂',gas(released(s.cups[1]))+' mmol']],
   controls:[['choose','pick','瓶中试剂',names],['choose','target','目标杯',['甲杯','乙杯']],['range','dose','每次添加量',1,10,1,' mL'],['button','pour','加入 '+s.dose+' mL',false],['button','drop','滴加 0.1 mL',false],['button','both','两杯等量加',false],['button','clear','更换'+label(s.target)+'杯',false],['button','pair','新建对照',false]],note,formula}
 }
})
})()

