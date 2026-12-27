;(function(){
'use strict'
const R=(x,d=2)=>+x.toFixed(d), range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const saltData=[[28,34.2,40.1,45.8,51.3],[35.7,35.9,36.4,37.1,38]]
const saltName=['氯化钾','氯化钠']
function solubility(k,t){
 const a=saltData[k],j=Math.min(3,Math.floor(t/20))
 return R(a[j]+(a[j+1]-a[j])*(t-20*j)/20,6)
}
function acidPH(acid,base,vol){
 // Ideal monovalent pair. Use the majority ion to avoid cancellation.
 const c=(acid*20-base*vol)/(20+vol)
 const p=-Math.log10((Math.abs(c)+Math.hypot(c,2e-7))/2)
 return c>=0?p:14-p
}
function crystals(k,t,w,g){
 const sol=solubility(k,t),capacity=R(w*sol/100,5),diss=Math.min(g,capacity)
 return {sol,capacity,diss,solid:R(g-diss,5),pct:100*diss/(w+diss)}
}

const K='#19292c',A='#0c7068',B='#285e91',O='#b0472d',G='#607477',L='#cbd9dd',W='#fff',WATER='#dfedf1'
const txt=(x,y,t,c=K,anchor='middle',size=21)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+c+'">'+t+'</text>'
const lin=(x,y,X,Y,c=K,w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>'
const rec=(x,y,w,h,fill=W,c='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>'
const cir=(x,y,r,fill=A,c='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>'
const d=(p,c=K,fill='none',w=2)=>'<path d="'+p+'" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" fill="'+fill+'" stroke-width="'+w+'"/>'
const group=(k,s)=>'<g data-hit="'+k+'" style="cursor:pointer">'+s+'</g>'
const hot=(k,x,y,w,h)=>group(k,rec(x,y,w,h,'transparent'))
const btn=(k,x,y,w,t,c=A)=>group(k,rec(x,y,w,48,W,c,6)+txt(x+w/2,y+31,t,c))
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
const drop=(x,y,c)=>d('M'+x+' '+y+'q-15 21 0 21q15 0 0 -21',c,c)
function chart(x0,y0,w,h,xmax,ymax,xticks,yticks,xlabel,ylabel){
 let X=x=>x0+w*x/xmax,Y=y=>y0-h*y/ymax
 let shape=yticks.map(y=>lin(x0,Y(y),x0+w,Y(y),L)+txt(x0-10,Y(y)+7,y,G,'end',19)).join('')
 shape+=xticks.map(x=>lin(X(x),y0,X(x),y0+6)+txt(X(x),y0+28,x,G,'middle',19)).join('')
 shape+=lin(x0,y0,x0+w+5,y0)+lin(x0,y0+1,x0,y0-h-7)+txt(x0,y0-h-22,ylabel,K,'start',20)+txt(x0+w,y0+58,xlabel,K,'end',20)
 return {X,Y,shape}
}
// Screen-only relative-quantity model. One pulse of gas is followed from source to receiver.
function gasInit(){
 return {solid:0,doses:0,formed:0,caught:0,a:0,b:0,cap:false,tipX:319,tipY:185,drag:false,msg:'',running:false,t:0,auto:false,speed:1}
}
function gasReady(s){return s.cap&&s.tipX>402&&s.tipX<536&&s.tipY>216&&s.tipY<331}
function cloudMass(s){return s.b===1?0:Math.max(0,3-Math.abs(s.caught-3))}
function gasAct(s,k){
 s.msg=''
 if(s.running){if(k==='flow'&&s.auto){s.auto=false;s.msg='当前这一份结束后，停止连续滴加。'}return}
 if(k==='load'){
  if(s.cap){s.msg='瓶塞盖住了瓶口。先点瓶塞把它提起。';return}
  if(!s.solid&&s.doses<8)s.solid=8
  return
 }
 if(k==='cap'){
  if(!s.solid&&!s.cap){s.msg='瓶子还空着。点瓶身放入虚拟石灰石。';return}
  s.cap=!s.cap;return
 }
 if(k==='tube'){
  if(gasReady(s)){s.tipX=319;s.tipY=185}
  else {s.tipX=468;s.tipY=290;if(!s.cap)s.msg='导管末端已经入水，源头的瓶塞还没有就位。'}
  return
 }
 if(k==='fresh'){s.caught=0;return}
 if(k==='pulse'||k==='flow'){
  if(!s.solid){s.msg='瓶中没有石灰石。请先放入，或复位重试。';return}
  if(!s.cap){s.msg='点瓶塞让虚拟装置就位。';return}
  if(s.doses>=8){s.msg='虚拟储液器已用完。复位可以重新对照。';return}
  s.doses++;s.auto=k==='flow';s.running=true;s.t=0
 }
}
function gasTubePath(s){
 let top=58,x=s.tipX,y=s.tipY,start=s.cap?185:145
 return {start,top,x,y,side:x-177,len:start-top+x-177+y-top}
}
function tubePoint(t,s){
 const {start,top,x,y,side,len}=gasTubePath(s)
 let z=clamp(t,0,1)*len
 if(z<start-top)return [177,start-z]
 z-=start-top
 if(z<side)return [177+z,top]
 return [x,top+z-side]
}
function gasBottle(s){
 let shape='',c=s.cap?146:106,level=283-4*s.doses
 // Stopper, virtual reservoir, glass outline, stone chips.
 shape+=d('M94 146H106V212L39 324Q34 337 47 337H254Q268 337 261 324L195 212V146H206')
 if(s.doses){
  let x=106-(level-212)*.592
  shape+=d('M'+x+' '+level+'H'+(301-x)+'L259 325Q264 335 253 335H48Q38 335 41 325Z','none',WATER)
  shape+=lin(x,level,301-x,level,B)
 }
 shape+=range(s.solid,i=>{
  let x=64+i*24,y=322+(i%3)*2
  return d('M'+(x-10)+' '+(y+6)+'l-1 -10 8 -6 12 2 2 13Z',K,'#e6dfcd')
 })
 shape+=hot('load',58,240,182,108)
 if(!s.solid&&!s.doses)shape+=btn('load',65,265,170,'放入石灰石')
 shape+=group('cap',rec(13,c-30,204,57,'transparent')+d('M99 '+(c-9)+'H202L192 '+(c+16)+'H109Z',K,'#d8d8cf')+lin(142,c+4,87,c+4,G)+txt(76,c+10,s.cap?'提塞':'落塞',A,'end'))
 let k=c-74
 shape+=group('pulse',rec(87,k-23,79,75,'transparent')+rec(101,k-16,42,47,W,K,8)+rec(103,k-14+5*(s.doses),38,40-5*s.doses,s.a?WATER:'#ffdbb3','none',6)+rec(118,k+31,8,66,W,K)+lin(110,k+41,134,k+41,O,5)+cir(122,k+41,7,W,O))
 shape+=txt(78,k+13,s.a?'水':'盐酸',s.a?B:O,'end')
 if(s.running&&s.t<.2)shape+=drop(122,172+s.t*5*(level-192),B)
 if(s.running&&s.t>=.2&&s.t<.69&&!s.a)shape+=range(16,i=>{
  let v=((s.t-.2)*4+(i*31%16)/16)%1
  return cir(94+(i*29%112),314-(314-level-7)*v,2+i%3,W,B)
 })
 return shape
}
function receiver(s){
 const z=cloudMass(s),water=s.b===1
 let v=d('M384 146L398 157V326Q398 337 409 337H528Q539 337 539 326V146H550')+rec(400,209,137,125,'#c3dfe9')+lin(399,209,537,209,B)
 if(z)v+='<g opacity="'+(.208*z)+'">'+rec(400,211,137,122,W)+'</g>'
 v+=range(19*z,i=>cir(409+i*37%120,218+(79*i)%111,2+i%2,W,'#d5dad9'))
 if(s.tipX<380)v+=txt(475,116,water?'清水对照':'石灰水',G)
 if(s.running&&s.t>.77&&!s.a&&gasReady(s)){
  v+=range(5,j=>{
   let u=clamp(((s.t-.77)/.23-j*.08)*1.5,0,1)
   return u>0&&u<1?cir(s.tipX+Math.sin(j+u*8)*7,s.tipY-u*(s.tipY-209),4+(j%2)*2,W,B):''
  })
 }
 if(!gasReady(s)&&!s.drag)v+=cir(468,290,21,'none',A)+txt(468,297,'+',A)
 return v
}
Lab.add({
 id:'chemco',sub:'chem',title:'二氧化碳与石灰水',ask:'为什么同一杯石灰水，先变浑浊，后来却又变清？',
 hint:'点瓶身和瓶塞，再把导管圆环拖入右杯。点储液器跟踪气泡。对比导管悬空、接入清水的结果。',
 pattern:/二氧化碳|石灰水|碳单质|碳和碳的氧化物|气体制取|碳酸钙|气体检验|碳酸盐/,
 refs:[['英国皇家化学会 · 石灰水与过量二氧化碳','https://edu.rsc.org/experiments/separating-salts-from-seawater/484.article'],['英国皇家化学会 · 碳酸盐的检验','https://edu.rsc.org/experiments/what-are-the-dissolved-solids-in-seawater/1785.article']],
 height:410,manual:true,init:gasInit,
 action:gasAct,
 change(s,k,v){
  if(k==='speed'){s.speed=v;return}
  if(k==='a'){
   if(s.doses)Object.assign(s,{doses:0,formed:0,solid:8,caught:0})
   s.msg='更换了虚拟试剂与样品。观察新的一份能否产生气泡。'
  }
  if(k==='b'){if(s.running&&s.t<.2)s.doses--;s.caught=0;s.msg='换好了一杯新液体，接收量从零开始。'}
  s.t=0;s.running=false;s.auto=false;s[k]=v
 },
 pointer(s,k,x,y,phase){
  if(k==='tip'){
   if(s.running)return
   s.msg='';s.drag=phase!=='up'
   s.tipX=clamp(x,270,571);s.tipY=clamp(y,102,318)
   if(phase==='up'){
    if(x>380&&x<555&&y>206){s.tipX=468;s.tipY=290}
    else if(x>380&&x<555){s.tipX=468;s.tipY=180}
    else{s.tipX=319;s.tipY=185}
   }
  }else if(phase==='down')gasAct(s,k)
 },
 tick(s,dt){
  const old=s.t;s.t+=dt*[.30,.56,1.1][s.speed]
  if(old<.2&&s.t>=.2&&!s.a){s.solid--;s.formed++}
  if(old<.9&&s.t>=.9&&!s.a&&gasReady(s))s.caught++
  if(s.t>=1){
   s.t=0;s.running=false
   if(s.auto&&s.doses<8&&s.solid)gasAct(s,'flow')
   else s.auto=false
  }
 },
 draw(s){
  const inside=gasReady(s),z=cloudMass(s),{start,top,x,y}=gasTubePath(s)
  let svg=gasBottle(s)+receiver(s)
  let path='M177 '+start+'V'+top+'H'+x+'V'+y
  svg+=d(path,K,'none',13)+d(path,W,'none',9)
  if(s.running&&s.t>=.26&&s.t<.87&&!s.a){
   svg+=range(4,j=>{
    let f=(s.t-.26-j*.029)/.52
    return f>0&&f<1?cir(...tubePoint(f,s),4,A):''
   })
  }
  svg+=group('tip',cir(x,y,31,'transparent')+cir(x,y,13,'none',A)+cir(x,y,4,A))
  if(!inside&&!s.drag&&x<375)svg+=txt(x,232,'拖动',A)
  svg+=txt(365,29,s.running?s.t<.2?'液滴下落':s.a?'未见气泡':s.t<.8?'气体通过导管':inside?'气体进入液体':'气体逸出':inside?'气路已接入':'将导管口移入液面下',inside?A:K)
  svg+=txt(150,375,'石灰石剩余 '+s.solid+' 份',G)
  let label=s.b?'清水':'石灰水'
  svg+=txt(454,375,label+' · '+(z?'有白色沉淀':s.caught>=6&&!s.b?'重新澄清':'澄清'),z?O:A)
  let note=s.msg||(!s.doses?(s.b?'右杯里是清水，对比石灰水能不能看到白色沉淀。':'右杯起始含 3 份氢氧化钙。导管中的青点代表无色气体的运动。'):s.a?'用水作对照，石灰石没有明显气泡，接收液保持澄清。':!inside?'导管口在液面上方，气体直接逸出。这里只统计通入液体的份数。':s.b?'清水也能溶解部分二氧化碳，但没有钙离子形成白色沉淀。':!s.caught?'观察左瓶的气泡和青色示踪点，气体到达右杯后再看浑浊度。':s.caught<3?'每通入 1 份二氧化碳，生成 1 份碳酸钙，悬浮的小颗粒让液体变浑。':s.caught===3?'恰好用完 3 份氢氧化钙，沉淀量最大。预测继续通气会发生什么。':s.caught<6?'多余的二氧化碳与水、碳酸钙形成可溶的碳酸氢钙，沉淀减少。':'过量的二氧化碳使沉淀溶解，液体重新澄清。两次澄清的成分一样吗？')
  let f='\\mathrm{CaCO_3+2HCl\\to CaCl_2+H_2O+CO_2\\uparrow}'
  if(s.a)f='\\mathrm{CaCO_3(s)}'
  else if(s.caught&&inside&&!s.b)f=s.caught<=3?'\\mathrm{CO_2+Ca(OH)_2\\to CaCO_3\\downarrow+H_2O}':'\\mathrm{CaCO_3+H_2O+CO_2\\to Ca(HCO_3)_2}'
  return {svg,read:[['生成 CO₂',s.formed+' 份'],['通入本杯',s.caught+' 份'],['右杯沉淀',z+' 份'],['余下液滴',8-s.doses+' 份']],note:note+' 仅为虚拟等量演示，忽略气路残留与溶解平衡。',
   controls:[['button','load','放石灰石',!!s.solid||s.running||s.doses>=8],['button','cap',s.cap?'提起瓶塞':'盖好瓶塞',s.running],['button','tube',inside?'提起导管':'导管入水',s.running],['button','pulse','滴入一份',s.running||s.doses>=8],['button','flow',s.auto?'停止连滴':'连续滴加',s.running&&!s.auto||s.doses>=8],['button','fresh','换右杯',s.running],['choose','a','左瓶试剂（换样重置）',['盐酸','水']],['choose','b','接收液',['石灰水','清水']],['choose','speed','演示速度',['慢','中','快']]],
   formula:f}
 }
})

const titURL='https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Equilibria/Acid-Base_Equilibria/pH_Titration_Curves'
function titact(s,k){
 if(k==='fresh'){s.v=0;s.running=false;s.fall=0;return}
 if(k==='tap'){s.running=s.v<40&&!s.running;if(!s.running)s.v=Math.round(s.v*20)/20;s.fall=0;return}
 s.v=R(Math.min(40,s.v+(k==='one'?0.05:k==='ml'?1:5)))
 s.fall=0;s.running=false
}
Lab.add({
 id:'chemtitrate',height:385,sub:'chem',title:'让一滴碱改变颜色',ask:'接近中和时，为什么多一滴就会变色？',
 hint:'点旋钮放液，再点停止。靠近突变区时改用一滴。拖动图上的竖线回看，可切换指示剂。',
 pattern:/滴定|中和|酸和碱|酸碱|pH|电离|水溶液中的离子|指示剂/,
 refs:[['LibreTexts · 酸碱滴定曲线',titURL],['LibreTexts · 指示剂与终点',titURL.replace('pH_Titration_Curves','6._Acid-Base_Indicators')]],
 init:()=>({v:0,a:1,i:0,fall:0,running:false}),
 manual:true,
 action:titact,
 change(s,k,v){s[k]=v;if(k==='a')titact(s,'fresh')},
 pointer(s,k,x,y,phase){
  if(k==='tap'&&phase==='down')titact(s,'tap')
  if(k==='curve'){s.running=false;s.v=clamp(Math.round((x-309)*800/256)/20,0,40)}
 },
 tick(s,dt){
  let eq=(s.a+1)*10
  s.fall=(s.fall+dt*3)%1
  let stopAt=s.v<eq-0.25?eq-0.25:40
  s.v=Math.min(stopAt,s.v+dt*(Math.abs(eq-s.v)<1.2?.35:4))
  if(s.v>=stopAt)s.running=false
 },
 draw(s){
  let acid=[.05,.1,.15][s.a],eq=(s.a+1)*10,v=Math.round(s.v*20)/20,pH=x=>acidPH(acid,.1,x),p=pH(v)
  let color=s.i===0?p<6?'#f3d560':p<=7.6?'#78c69a':'#5c9bdd':p<8.2?WATER:p<10?'#fbb7d5':'#e666a4'
  let label=s.i===0?p<6?'黄色':p<=7.6?'过渡色':'蓝色':p<8.2?'无色':p<10?'浅粉':'粉红'
  let h=14+v*.88,y=331-h,left=48+h*.75,right=202-h*.75
  let svg=txt(125,26,'NaOH  0.10 mol/L',K,'middle',20)
  svg+=rec(113,40+v*2.25,24,90-v*2.25,WATER)+d('M113 38V130L122 145V181H128V145L137 130V38')
  svg+=range(9,j=>lin(113,40+11.25*j,j%2?121:126,40+11.25*j,G))
  svg+=txt(105,48,'0',G,'end',19)+txt(105,136,'40',G,'end',19)+lin(113,40+v*2.25,137,40+v*2.25,B,3)
  svg+=txt(18,93,'mL',G,'start',19)+txt(183,99,v.toFixed(2),B)
  svg+=group('tap',rec(58,134,138,50,'transparent')+lin(81,156,169,156,A,7)+cir(125,156,16,W,A)+(s.running?lin(125,145,125,167,A,4):lin(114,156,136,156,A,4))+txt(183,165,s.running?'停':'开',A,'start'))
  svg+=d('M101 203H149M105 203V254L48 331Q45 338 55 338H195Q205 338 202 331L145 254V203')
  svg+=d('M'+left+' '+y+'H'+right+'L200 331Q204 337 195 337H55Q46 337 50 331Z','none',color)+lin(left,y,right,y,G)
  svg+=txt(125,367,'起始盐酸 20 mL',K,'middle',20)
  if(s.running)svg+=drop(125,181+s.fall*63,B)
  const {X,Y,shape}=chart(309,279,256,212,40,14,[0,10,20,30,40],[0,3,7,11,14],'加碱体积 / mL','pH')
  const points=Array.from({length:161},(_,i)=>i/4).concat([eq-.05,eq-.005,eq-.0001,eq+.0001,eq+.005,eq+.05]).sort((a,b)=>a-b)
  svg+=shape+d(points.map((a,i)=>(i?'L':'M')+X(a)+' '+R(Y(pH(a)))).join(' '),B,'none',3)
  svg+=lin(X(v),Y(14),X(v),Y(0),O,2,'6 5')+cir(X(v),Y(p),7,O,W)+txt(570,45,'pH '+p.toFixed(2),O,'end')+hot('curve',294,47,296,252)
  let note=v===eq?'恰好中和，pH 为 7。'+(s.i?'酚酞仍无色，继续一滴看变化。':'再加一滴，观察颜色。'):v===eq-.25?'已在中和前暂停。再点五次「一滴」，逐次记录 pH。':v<eq?'酸过量。每滴加入的 OH⁻ 先消耗 H⁺，剩余的 H⁺ 越少，pH 越容易跳变。':'碱过量。拖回陡段顶部和底部，比较两点相差多少毫升。'
  return {svg,read:[['已加入',v.toFixed(2)+' mL'],['pH',p.toFixed(2)],['指示剂',label],['恰好中和',eq+' mL']],
   controls:[['button','tap',s.running?'关闭旋钮':'打开旋钮',v>=40],['button','one','一滴 0.05 mL',v>=40],['button','ml','加 1 mL',v>39],['button','five','加 5 mL',v>35],['button','fresh','换一瓶酸',false],['choose','a','初始盐酸浓度（mol/L）',['0.05','0.10','0.15']],['choose','i','指示剂',['溴麝香草酚蓝','酚酞']]],
   note:note+' 设 25 ℃、充分混匀，颜色仅作示意。',formula:String.raw`\mathrm{H^++OH^-\to H_2O}\quad c_{\rm a}V_{\rm a}=c_{\rm b}V_{\rm b}`}
 }
})

function saltMove(s,k){
 s.drag=false
 if(k==='add')s.g=Math.min(60,s.g+5)
 if(k==='water')s.w=Math.min(140,s.w+10)
 if(k==='evap')s.w=Math.max(50,s.w-10)
 if(k==='cool'||k==='warm'){
  if(s.running&&s.dir===(k==='cool'?-1:1)){s.running=false;return}
  s.dir=k==='cool'?-1:1;s.running=true;s.clock=0
 }
}
function crystalsSVG(n){
 return range(n,i=>{
  let j=(i*7)%17,x=76+j*9,y=297-9*Math.floor(i/17)
  return '<g transform="translate('+x+' '+y+') rotate('+(i%5-2)*9+')">'+rec(-4,-4,8,8,W,'#77898f',1)+'</g>'
 })
}
Lab.add({
 id:'chemsalt',sub:'chem',title:'让盐从水中回来',ask:'同样是降温，哪一杯析出的晶体更多？',
 hint:'拖温度计或点「降温」，再点药匙加盐。比较相同水量下的两种盐，试试蒸发或补水。',
 pattern:/结晶|溶解|饱和与|溶液|质量分数|蒸发|溶质|海水中的|溶剂/,
 refs:[['LibreTexts · 温度与溶解度数据表','https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Chemistry_for_Allied_Health_%28Soult%29/07%253A_Solids_Liquids_and_Gases/7.07%253A_Solubility'],['科罗拉多大学 PhET · 浓度','https://phet.colorado.edu/en/simulations/concentration']],
 init:()=>({k:0,t:60,g:45,w:100,dir:-1,running:false,clock:0,drag:false}),
 action:saltMove,
 change(s,k,v){s.running=false;s.drag=false;s[k]=v},
 pointer(s,k,x,y,phase){
  if(k==='heat'){s.running=false;s.t=clamp(Math.round((282-y)/2.65),0,80)}
  if(k==='spoon'){
   if(phase==='down'){s.drag=true;s.x=x;s.y=y;s.move=false}
   if(phase==='move'){s.x=x;s.y=y;if(y>78)s.move=true}
   if(phase==='up'){s.drag=false;if(!s.move||x>65&&x<235&&y>80&&y<309)saltMove(s,'add')}
  }
 },
 manual:true,
 tick(s,dt){
  s.clock+=dt*8
  let n=Math.floor(s.clock);s.clock-=n;s.t=clamp(s.t+n*s.dir,0,80)
  if((s.t===80&&s.dir===1)||(s.t===0&&s.dir===-1))s.running=false
 },
 draw(s){
  let {k,t,g,w}=s,{sol,capacity,diss,solid,pct}=crystals(k,t,w,g)
  let level=304-1.04*w-.26*diss,y=282-t*2.65
  let svg=txt(31,40,t+'°',O)+rec(25,62,14,240,W,K,7)+rec(29,y,6,302-y,O)+cir(32,302,12,O,K)
  svg+=range(9,j=>lin(39,282-j*26.5,j%2?46:52,282-j*26.5,G))+lin(20,y,52,y,O,3)+hot('heat',0,48,65,275)
  svg+=d('M57 110L67 123V295Q67 306 78 306H220Q231 306 231 295V110H244')+rec(69,level,160,303-level,WATER)+lin(69,level,229,level,B)
  svg+=range(6,j=>lin(68,286-j*27,j%2?82:92,286-j*27,G))
  svg+=crystalsSVG(Math.ceil(solid*1.32))
  svg+=txt(149,135,'水 '+w+' g',K)+txt(149,339,solid?'杯底 '+R(solid)+' g':capacity===g?'恰好饱和':'未饱和',solid?O:A)
  let Xs=s.drag?s.x:110,Ys=s.drag?s.y:62
  svg+=txt(153,27,saltName[k]+'　'+g+' g',A)
  svg+=group('spoon','<g transform="translate('+Xs+' '+Ys+')">'+rec(-32,-27,140,55,'transparent')+d('M24 -5L106 -17Q119 -14 108 -8L25 5Z',A,'#e3f4f0')+d('M-26 0Q0 -32 26 0Z',G,W)+d('M-27 0Q0 26 27 0Z',A,'#bce0d8')+'</g>')
  const {X,Y,shape}=chart(311,272,256,206,80,60,[0,20,40,60,80],[0,20,40,60],'温度 / ℃','溶解度（g / 100 g 水）')
  svg+=shape
  for(let q of [1-k,k]){
   let c=q===0?A:B
   svg+=d(saltData[q].map((z,j)=>(j?'L':'M')+X(j*20)+' '+R(Y(z))).join(' '),c,'none',q===k?4:2)
   
  }
  svg+=lin(X(t),Y(0),X(t),Y(sol),O,2,'6 5')+cir(X(t),Y(sol),7,O,W)
  svg+=rec(320,95,62,24,W)+txt(351,114,'KCl',A)+rec(468,159,65,24,W)+txt(500,178,'NaCl',B)
  let status=g>capacity?'已饱和。杯底剩下 '+R(solid)+' g，再加盐会怎样？':g<capacity?'还能溶解约 '+R(capacity-g)+' g。':'刚好饱和，杯底还看不到晶体。'
  return {svg,read:[['最多溶解',R(capacity)+' g'],['已经溶解',R(diss)+' g'],['杯底固体',R(solid)+' g'],['质量分数',pct.toFixed(2)+'%']],
   controls:[['choose','k','对照样品',saltName],['range','t','水温',0,80,1,' ℃'],['range','g','盐的总量',0,60,1,' g'],['range','w','水的质量',50,140,5,' g'],['button','cool',s.running&&s.dir<0?'暂停降温':'降温',t===0],['button','warm',s.running&&s.dir>0?'暂停升温':'升温',t===80],['button','add',g===60?'盐量已满':'加盐 '+Math.min(60-g,5)+' g',g>=60],['button','evap','蒸发 10 g',w<60],['button','water','加水 10 g',w>130]],
   note:status+' 曲线用表值线性插值。按瞬时平衡估算，溶质质量分数只算溶液中的盐，液面高度为示意。',formula:'m_{\\max}=m_{\\rm water}\\times S/100'}
 }
})

function mixAct(s,k){
 s.drag=''
 if(k==='filter'){
  s.filt=Math.min(s.ca,s.co)
  s.flow=1;s.running=true;return
 }
 if(k==='stir'){s.cloud=1;s.running=true;return}
 if(!['ca','co'].includes(k)||s[k]>=10)return
 let last=Math.min(s.ca,s.co)
 s[k]++;s.drop=k;s.z=0;s.running=true
 if(Math.min(s.ca,s.co)>last)s.cloud=1
}
function pipette(x,y,color){
 return '<g transform="translate('+x+' '+y+')">'+rec(-37,-16,74,110,'transparent')+rec(-13,0,26,32,color,K,10)+d('M-8 25V66L-3 75V84H3V75L8 66V25Z',K,W)+rec(-6,39,12,26,WATER)+range(4,j=>lin(-8,34+j*8,-1,34+j*8,K))+'</g>'
}
function ionBalance(s){
 let formed=Math.min(s.ca,s.co)
 return {ca:s.ca-formed,co:s.co-formed,na:s.co*2,cl:s.ca*2,formed,inside:formed-s.filt}
}
Lab.add({
 id:'chemcaco',sub:'chem',title:'混合、沉淀与过滤',ask:'为什么继续加同一种溶液，白色沉淀不再增加？',
 hint:'点移液管或把它拖到烧杯中放手。先加一种溶液，再逐份加另一种。点漏斗收集沉淀，试试向滤液再加一份。',
 pattern:/沉淀|过滤|离子反应|盐 化肥|碳酸|分子、原子与离子|守恒与方程式|化学方程式|溶度积|变化与证据|复分解/,
 refs:[['LibreTexts · 沉淀反应与净离子方程式','https://chem.libretexts.org/Courses/Lansing_Community_College/LCC%3A_CHEM_161_-_General_Chemistry_Lab_I/Experiment_5%3A_Reactions'],['LibreTexts · 沉淀条件与反应限度','https://chem.libretexts.org/Courses/Valley_City_State_University/Chem_122/Chapter_7%3A_Solubility_Equilibrium/7.4%3A_Criteria_for_Precipitation_and_its_Completeness']],
 init:()=>({ca:0,co:0,filt:0,cloud:0,drop:'',z:0,flow:0,drag:'',running:false}),
 manual:true,
 action:mixAct,
 pointer(s,k,x,y,phase){
  if(k==='filter'){if(phase==='down'&&Math.min(s.ca,s.co)>s.filt)mixAct(s,k);return}
  if(phase==='down'){s.drag=k;s.move=false;s.x=x;s.y=y}
  if(phase==='move'&&s.drag){s.x=x;s.y=y;if(y>130)s.move=true}
  if(phase==='up'&&s.drag){s.drag='';if(!s.move||x>45&&x<245&&y>125&&y<327)mixAct(s,k)}
 },
 tick(s,dt){
  if(s.drop){s.z+=dt*3.5;if(s.z>=1)s.drop=''}
  if(!s.drop)s.cloud=Math.max(0,s.cloud-dt*.45)
  s.flow=Math.max(0,s.flow-dt*.72)
  s.running=!!(s.flow||s.cloud||s.drop)
 },
 draw(s){
  let {ca,co,na,cl,formed,inside}=ionBalance(s),level=264-5.3*(s.ca+s.co)
  let svg=txt(93,26,'CaCl₂',A)+txt(202,26,'Na₂CO₃',B)
  svg+=d('M34 133L48 145V306Q48 319 61 319H230Q241 319 241 305V134H254')
  svg+=rec(50,level,189,314-level,'#c8dfe9')+lin(50,level,239,level,B)+range(6,j=>lin(49,288-25*j,63,288-25*j,G))
  if(s.drop)svg+=drop(s.drop==='ca'?93:202,122+Math.max(0,level-142)*s.z,B)
  if(inside){
   svg+=range(inside*10,i=>{
    let x=57+((31*i+25)%176),y=311-4.2*Math.floor(i/18),phase=(i*71)%101/101
    y-=s.cloud*(y-level-5)*phase
    return cir(x,y,3+i%3,W,'#a9b9be')
   })
  }
  svg+=txt(144,347,s.flow?'滤液已回杯':inside?(s.cloud>.4?'白色浑浊':'杯底有白色固体'):'澄清溶液',inside?O:G)
  svg+=txt(295,28,'液相离子 / mmol',K,'start')
  let vals=[['Ca²⁺',ca,A],['CO₃²⁻',co,B],['Na⁺',na,G],['Cl⁻',cl,G]]
  vals.forEach(([k,n,c],i)=>{
   let y=60+i*33
   svg+=txt(348,y+6,k,c,'end',20)+rec(363,y-9,176,18,'#eff2f3')+rec(363,y-9,8.8*n,18,c)+txt(579,y+7,n,c,'end')
  })
  svg+=lin(279,187,579,187,L)
  let f=s.filt
  svg+=group('filter',rec(275,205,142,140,'transparent')+d('M278 210H412L352 275V315H338V275Z')+d('M293 216L345 270L397 216',G))
  if(f){
   let z=8+3.6*f
   svg+=d('M'+(345-z)+' '+(270-z)+'L345 270L'+(345+z)+' '+(270-z)+'Q345 '+(259-z)+' '+(345-z)+' '+(270-z),G,'#f0f2ef')
  }
  if(s.flow)svg+=drop(345,315+(s.flow*100)%22,B)
  svg+=txt(500,237,'累计滤渣',G)+txt(500,274,(f*.1).toFixed(2)+' g',K,'middle',26)+btn('filter',440,293,120,'过滤',inside?A:G)
  for(let k of ['ca','co']){
   let x=k==='ca'?93:202
   if(s.drag!==k)svg+=group(k,pipette(x,33,s[k]===10?G:k==='ca'?A:B))
  }
  if(s.drag)svg+=pipette(s.x,s.y-45,s.drag==='ca'?A:B)
  let state=s.ca===10&&s.co===10?'两管已用完，反应离子一一配对。点击过滤，比较收集质量和理论值。':!s.ca&&!s.co?'杯里有 20 mL 水。每管每次加入 5 mL 溶液，含 1 mmol 对应的盐。':!formed?'只加了一种盐，缺少能与它结合的另一种离子。':ca?'碳酸根先用完。再加氯化钙也不会多出沉淀。':co?'钙离子先用完。试着再加一份氯化钙。':'两种反应离子刚好配对，钠离子和氯离子仍在水里。'
  return {svg,read:[['加入 CaCl₂',s.ca+' mmol'],['加入 Na₂CO₃',s.co+' mmol'],['杯内沉淀',(inside*.1).toFixed(2)+' g'],['累计生成',(formed*.1).toFixed(2)+' g']],
   note:state+' 每份 1 mmol，按瞬时完全反应估算，忽略微量溶解与过滤损失。取碳酸钙摩尔质量 100 g/mol。',
   controls:[['button','ca','加氯化钙',s.ca>=10],['button','co','加碳酸钠',s.co>=10],['button','stir','搅拌',!inside],['button','filter','过滤并回收滤液',!inside]],
   formula:'\\mathrm{Ca^{2+}+CO_3^{2-}\\rightarrow CaCO_3\\downarrow}'}
 }
})

const red='#cb4359',blue='#226faf',violet='#714297'
const inks=[['红',red],['蓝',blue],['样品',violet]]
const inkMix=[[0,1],[0],[1]]
const rfData=[[.30,.75],[.70,.40]]
function paperClear(s){
 s.d=0;s.ruler=0;s.running=false;s.msg=''
}
function inkAct(s,k){
 if(k==='again'){paperClear(s);s.spots=[false,false,false];return}
 if(k==='run'){
  if(s.running){s.running=false;return}
  if(!s.spots.some(Boolean)){s.msg='滤纸上还没有样品。点基线处的圆圈，给相应位置点样。';return}
  if(s.depth===1){s.msg='液面淹没了点样处，色素会直接进入液体。调低液面，再展开。';return}
  if(s.d>=80)paperClear(s)
  s.running=true;s.msg='';return
 }
 if(/^spot[012]$/.test(k)){
  if(s.d>0){s.msg='这张纸已经展开。若要换点样位置，请先换新纸。';return}
  let i=+k[4];s.spots[i]=!s.spots[i];s.msg=''
 }
}
function targetSpots(s){
 let on=[s.spots[0]||s.spots[2]&&s.ink!==2,s.spots[1]||s.spots[2]&&s.ink!==1]
 return rfData[s.sol].map((m,i)=>on[i]?m*s.d:-100)
}
function moveRule(s,x,auto){
 let nearest=targetSpots(s).find(t=>Math.abs(t-x)<=1.6)
 s.ruler=clamp(auto&&nearest!==undefined?R(nearest,3):Math.round(x*2)/2,0,80)
}
Lab.add({
 id:'chempaper',sub:'chem',title:'分开墨水里的颜色',ask:'一滴深色墨水中，能找到几种色素？',
 hint:'点基线上三个圆圈分别点样，再让溶剂展开。拖右侧标尺对准色斑中心，比较斑点与前沿的路程。',
 pattern:/色谱|层析|分离|提纯|水、杂质|自然界的水|研究方法|混合物|走进化学世界/,
 refs:[['英国皇家化学会 · 纸色谱','https://edu.rsc.org/mixtures-and-separation/paper-chromatography-practical-videos-14-16-years/4018537.article'],['英国皇家化学会 · 色谱测距与比移值','https://edu.rsc.org/download?ac=531296#page=10']],
 init:()=>({sol:0,ink:0,d:0,spots:[true,true,false],depth:0,ruler:0,speed:1,running:false,msg:''}),
 manual:true,action:inkAct,
 change(s,k,v){
  if(k==='ruler'){s.running=false;moveRule(s,v,false);return}
  if(k!=='speed')paperClear(s)
  s[k]=v
 },
 pointer(s,k,x,y,phase){
  if(k==='rule'){s.running=false;moveRule(s,(277-y)/2.55,true)}
  if(phase==='down'&&k!=='rule')inkAct(s,k)
 },
 tick(s,dt){
  s.d=Math.min(80,Math.sqrt(s.d*s.d+dt*[350,800,1600][s.speed]))
  if(s.d>=80)s.running=false
 },
 draw(s){
  let Y=m=>277-2.55*m,Yf=Y(s.d),yr=Y(s.ruler),lev=s.depth?258:301
  let svg=rec(25,51,303,278,'#f8fafb',K,9)+rec(27,lev,299,326-lev,WATER)+rec(62,62,237,259,'#fffdf7',G)+rec(64,Yf,233,319-Yf,'#edf6f6')
  svg+=rec(16,40,321,13,W,K,4)+lin(63,277,298,277,G,2,'4 5')
  if(s.d)svg+=lin(63,Yf,298,Yf,B,3)
  svg+=range(3,j=>{
   let x=103+77*j,k='spot'+j
   let v=txt(x,29,inks[j][0],inks[j][1])
   if(!s.d)v+=cir(x,277,19,'none',inks[j][1])+(!s.spots[j]?txt(x,284,'+',inks[j][1]):'')
   if(s.spots[j]){
    const vals=j===2?inkMix[s.ink]:[j]
    if(s.d<3)v+=cir(x,277,10,vals.length>1?violet:inks[vals[0]][1])
    else v+=vals.map(i=>'<ellipse cx="'+x+'" cy="'+Y(rfData[s.sol][i]*s.d)+'" rx="'+(9+s.d*.035)+'" ry="'+(6+s.d*.055)+'" fill="'+inks[i][1]+'" opacity=".88"/>').join('')
   }
   if(!s.d)v+=hot(k,x-32,243,64,67)
   return v
  })
  svg+=rec(26,lev,299,327-lev,'#61b0d028')+lin(26,lev,326,lev,B)
  svg+=txt(177,355,s.depth?'液面超过基线':'液面低于基线',s.depth?O:G,'middle',20)
  svg+=txt(380,34,'mm',G)+lin(349,68,349,280,K)+range(17,j=>lin(349,Y(j*5),j%2?360:368,Y(j*5),G)+(j%4?'':txt(377,Y(j*5)+7,j*5,K,'start')))
  svg+=txt(506,63,'溶剂前沿',B)+txt(506,98,s.d.toFixed(1)+' mm',B,'middle',24)
  svg+=lin(441,124,572,124,L)+txt(506,159,'游标距离',O)+txt(506,194,R(s.ruler,1)+' mm',O,'middle',24)
  svg+=btn('run',433,233,148,s.running?'暂停':s.d>=80?'再次展开':s.d?'继续':'开始展开')
  svg+=btn('again',433,296,148,'换新纸',G)
  svg+=lin(53,yr,346,yr,O,1.8,'5 6')+d('M343 '+yr+'l-16 -9v18Z',O,O)
  svg+=hot('rule',309,47,110,258)
  let ratio=s.d>0&&s.ruler<=s.d+.001?(s.ruler/s.d).toFixed(2):'待测'
  let note=s.msg||(!s.d?'基线是测距零点。红、蓝是参照，样品点可在右边一列添加。':s.d<15?'溶剂沿纸向上移动。几种色素对纸和溶剂的亲和程度不同，移动距离逐渐拉开。':s.ruler>s.d?'游标已越过溶剂前沿。把它移回色斑中心。':'拖动标尺对准色斑，读取比移值。与参照斑点同高只能提供线索，不能单凭这一点确认成分。')
  return {svg,read:[['前沿距离',s.d.toFixed(1)+' mm'],['游标距离',R(s.ruler,1)+' mm'],['距离比',ratio]],
   controls:[['button','spot0',s.spots[0]?'去掉红点':'点红样',!!s.d],['button','spot1',s.spots[1]?'去掉蓝点':'点蓝样',!!s.d],['button','spot2',s.spots[2]?'去掉样品':'点未知样',!!s.d],['button','run',s.running?'暂停':s.d>=80?'再次展开':s.d?'继续':'开始展开',false],['button','again','换新纸',false],['range','ruler','游标距离',0,80,.5,' mm'],['choose','depth','液位',['低于基线','淹没基线']],['choose','ink','未知样品',['甲','乙','丙']],['choose','sol','流动相',['溶剂 A','溶剂 B']],['choose','speed','演示速度',['慢','中','快']]],
   note:note+' 数据为示意，换样或换溶剂会回到起点。',formula:'R_{\\rm f}=d_{\\rm spot}/d_{\\rm front}'}
 }
})

})()
