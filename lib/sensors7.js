;(function(){
'use strict'
const {abs,min,max,PI,cos,sin,round}=Math,f=(x,n=2)=>+x.toFixed(n),cl=(v,a,b)=>max(a,min(v,b)),A='#086d63',K='#1a3033',R='#a7462b',G='#607271',L='#c4d5cf',B='#315982'
const seg=(x,y,u,v,c=K,w=2.6,d='none')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'" stroke-linecap="round"/>'
const t=(x,y,z,c=K,n=19,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+n+'" text-anchor="'+a+'">'+z+'</text>'
const rect=(x,y,w,h,c=L,b='white',r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" stroke="'+c+'" stroke-width="1.8" fill="'+b+'"/>'
const dot=(x,y,r,c=K,b='white')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+b+'" stroke="'+c+'" stroke-width="2.2"/>'
const g=(x,y,z,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+z+'</g>'
const hit=(k,s)=>'<g data-hit="'+k+'">'+s+'</g>',seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rng=(k,n,a,b,d=1,u='')=>['range',k,n,a,b,d,u],btn=(k,n,d=false)=>['button',k,n,d],choose=(k,n,...a)=>['choose',k,n,a]
const sw=(x,y,on,name,key='toggle')=>hit(key,g(x,y,seg(-29,0,29,on?0:-18,on?A:R,3.5)+dot(-29,0,4)+dot(29,0,4)+t(0,27,name,on?A:R,18)+rect(-42,-27,84,60,'none','transparent')))
const block=(x,y,v,w=92)=>rect(x-w/2,y-16,w,32,K,'#faf8ef',2)+t(x,y+7,v,K,18)
const node=(x,y)=>dot(x,y,3,K,K)
const smallMeter=(x,y,v)=>dot(x,y,23,K)+t(x,y+7,v,A,20)
const heading=(x,y,v,c=K)=>t(x,y,v,c,19,'start')
function gauge(x,y,val,cap,unit,scale=1,color=R){
 let ratio=cl(val/cap,0,1),point=(u,r)=>[r*sin((u-.5)*1.84),-r*cos((u-.5)*1.84)]
 let z=rect(-134,-151,268,170,L,'#fcfdfb',9)
 let outer=max(cap,cap*scale),inner=min(cap,cap*scale)
 z+=seq(31,i=>{
  let a=i/30,major=i%10===0
  return seg(...point(a,99),...point(a,major?119:i%5?107:113),K,major?2.4:1.4)+(major?t(...point(a,136).map((v,j)=>v+(j?6:0)),f(outer*a,2),cap===outer?A:G,18):'')
 })
 if(scale!==1)z+=seq(4,i=>t(...point(i/3,79).map((v,j)=>v+(j?6:0)),f(inner*i/3,1),cap===inner?A:G,17))
 z+=t(0,-28,unit,K,20)+seg(0,0,...point(ratio,106),color,2.7)+dot(0,0,5,K,A)
 if(val>cap+1e-7)z+=t(63,-14,'超量程',R,17)
 return g(x,y,z)
}
function knob(x,y,w,z,v,name){
 let u=x+w*cl(v,0,1)
 return hit(z,seg(x,y,x+w,y,L,7)+seg(x,y,u,y,A,7)+dot(u,y,10,A,'white')+t(x+w*.5,y+38,name,G,18)+rect(x-19,y-24,w+38,60,'none','transparent'))
}
function frame(h1,h2){
 return heading(18,26,h1)+t(579,26,h2,G,17,'end')+seg(18,42,582,42,L,1.3)
}
const cases=[
 ['23 · 分流','2023 广东高考第 12 题。点 S₂，比较毫安表与样品池的电流。能用两次读数消去未知电源电压吗？'],
 ['24 · 追光','2024 广东高考第 12 题。拖动光源，比较两块光敏电阻分到的电压。光源偏到另一侧，电机应如何转？'],
 ['25 · 磁场','2025 广东高考第 12 题。选量程，读电流，再从 B–I 拟合线上取两个相距较远的点求斜率。'],
 ['26 · 替代','2026 广东高考第 12 题。先读电阻箱，记下基准电流。断开 S₂，再调电阻箱使指针回到原处。'],
 ['中考 · 控制变量','2025 广东中考第 18 题。更换定值电阻后，怎样让分到的电压保持不变？试试 20 Ω 和 1.5 V。']
].map(([n,q],j)=>[n,'s'+j,q])
const init=(n=0)=>({_case:n,show:1,running:false,...[
 {closed:0,rx:100,U:30},
 {bias:43,total:2.77,scale:0},
 {r:5.25,scale:0,slope:30,y0:.4},
 {r:29000,ref:29000,rx:5000,closed:1,place:0},
 {r:10,stepR:0,target:2,closed:1}
][n]})
function act(s,k){
 if(/^s\d+$/.test(k)){for(let key of Object.keys(s))delete s[key];Object.assign(s,init(+k[1]));return}
 if(k==='restore')return act(s,'s'+s._case)
 if(k==='toggle')s.closed=1-s.closed
 if(k==='recover')s.r=s.ref-s.rx
 if(k==='ref'){s.ref=s.r;s.closed=0}
 if(k==='align')s.bias=0
 if(k==='other')s.bias=-s.bias||-43
 if(k==='zero')s.total=0
 if(k==='fine')s.r=5.25
 if(k==='max')s.r=100
 if(k==='min')s.r=0
 if(k==='blocked'){s.r=50;s.stepR=3;s.target=1.5;s.closed=1}
 if(k==='match'){s.r=min(50,f((6/s.target-1)*[5,10,15,20][s.stepR],2));s.closed=1}
 if(k==='plus'||k==='minus')s.r=f(cl(s.r+(k==='plus'?1:-1)*10**(4-s.place),0,99999.9),1)
}
function ptr(s,k,x,y,phase){
 if(k==='rx')s.rx=cl(round((x-35)/240*300/5)*5,0,300)
 if(k==='bias')s.bias=cl(round((x-446)/1.25),-96,96)
 if(k==='mag')s.r=f(cl(round((x-38)/242*400)/4,0,100))
 if(k==='jun')s.r=f(cl(round((x-35)/242*500)/10,0,50))
 if(k.startsWith('dial')&&phase==='down'){
  s.place=+k.slice(4)
  let h=10**(4-s.place),d=Math.floor((s.r+.001)/h)%10
  s.r=f(s.r+(d===9?-9:1)*h,1)
 }
 if(k==='toggle'&&phase==='down')act(s,k)
}
function salt(s){
 let r=s.closed?250:500,I=s.U*1000/(r+150+s.rx),am=I/4,I1=s.U*1000/(650+s.rx),I2=s.U*1000/(400+s.rx)
 let z=frame('样品池 · 分流测阻','S₁ 已闭合　/　点 S₂ 切换')
 z+=seg(35,87,200,87)+block(121,87,'样品池',106)+seg(200,87,200,75)+seg(200,75,425,75)+seg(200,87,200,148)+seg(200,148,425,148)+block(315,75,'200 Ω')+block(355,148,'600 Ω')+smallMeter(257,148,'mA')+node(200,87)
 z+=seg(425,75,425,148)+seg(425,113,554,113)+node(425,113)+seg(554,113,554,294)+seg(554,294,425,294)
 z+=seg(425,248,425,334)+seg(425,248,206,248)+seg(425,334,206,334)+seg(206,248,206,334)+block(323,248,'500 Ω')+block(364,334,'500 Ω')+sw(256,334,s.closed,'S₂')
 z+=node(425,294)+node(206,294)+seg(206,294,35,294)+seg(35,294,35,204)+seg(35,87,35,191)+seg(14,191,56,191,K,3.5)+seg(24,204,46,204,K,5)+t(81,204,'电源',G,17)
 z+=heading(207,201,'R₃　电流表支路',A)+t(491,99,s.show?f(I,1)+' mA':'I',R,17)
 z+=knob(35,407,240,'rx',s.rx/300,'拖动改变样品池电阻')+t(441,406,'量程 15 mA',G,18)
 z+=seg(321,428,563,428,L,7)+seg(321,428,321+242*cl(am/15,0,1),428,am>15+1e-8?R:A,7)
 return {svg:z,read:[['表中电流',am.toFixed(1)+' mA'],['样品池电流',I.toFixed(1)+' mA'],['分流电阻','150 Ω'],['待测电阻',s.rx+' Ω']],controls:[btn('toggle',s.closed?'断开 S₂':'闭合 S₂'),rng('rx','样品池电阻',0,300,5,' Ω'),rng('U','等效电源电压',5,36,.5,' V')],status:am>15+1e-8?'超过 15 mA 量程，请增大电阻。':'S₂ '+(s.closed?'已闭合':'已断开')+' · 下方电阻部分等效为 '+r+' Ω',formula:'I=4I_{\\rm A},\\quad I_1(R_x+650)=I_2(R_x+400)',note:'两支路电压相等，200 Ω 支路的电流是 600 Ω 支路的 3 倍。相加才是流过样品池的电流。原题两次表读数 10.0、15.0 mA 对应总电流 40.0、60.0 mA，消去电源电压可得 100 Ω。默认的 30 V 由读数反推。当前开关断开与闭合时的总电流分别为 '+f(I1,2)+'、'+f(I2,2)+' mA。'}
}
function light(s){
 const u1=s.total*(277+s.bias)/554,u2=s.total-u1,scale=s.scale?15:3,b=s.bias/96,sx=446+120*b
 let z=frame('光敏分压 · 追踪光源','拖动橙色光源')
 z+=gauge(157,211,u1,scale,'V',s.scale?.2:5)+t(157,257,'V₁　'+scale+' V 挡',G,19)
 z+=seg(313,226,577,226,K,6)+rect(336,199,92,25,A,'#d8ebe8')+rect(464,199,92,25,A,'#d8ebe8')+seg(446,138,446,222,G,7)
 z+=t(383,218,'RG₁',K,16)+t(509,218,'RG₂',K,16)
 for(let u of [382,509])z+=seg(sx,88,u,188,'#c1882e',2.6,'6 5')
 z+=hit('bias',seg(326,88,566,88,L,6)+dot(sx,88,16,R,'#ffd894')+rect(305,53,283,65,'none','transparent'))
 z+=t(446,258,s.total===0?'无输出':!b?'正对光源':b>0?'向右调节　↻':'向左调节　↺',A,18)
 for(let j=0;j<2;j++){
  let v=j?u2:u1,y=314+j*57
  z+=t(50,y+6,j?'U₂':'U₁',K,21)+seg(92,y,534,y,'#edf1ee',17)+seg(92,y,92+v/3*442,y,j?B:A,17)
  if(s.show)z+=t(560,y+6,v.toFixed(2),K,16)
 }
 z+=t(300,432,'遮挡越多，电阻越大，串联时分压越多',G,18)
 return {svg:z,status:s.total===0?'滑片在 b 端，输出为零，暂不能判断朝向。':s.bias===0?'U₁ = U₂，电机应停止。':s.bias>0?'U₁ ＞ U₂，RG₁ 受光较弱。':'U₁ ＜ U₂，按题图应逆时针转动。',controls:[btn('other','切换光照侧'),btn('align','模拟对准'),btn('zero','滑到 b 端'),choose('scale','V₁ 量程','3 V','15 V'),rng('bias','光源相对位置',-96,96),rng('total','滑片输出电压',0,3,.01,' V')],read:[['U₁',u1.toFixed(2)+' V'],['U₂',u2.toFixed(2)+' V'],['串联分压',s.total.toFixed(2)+' V'],['R₁ / R₂',f((277+s.bias)/(277-s.bias),3)]],note:'3 V 电源下选 3 V 挡能看清小变化。原图 30 小格，每格 0.10 V，第 16 格为 1.60 V。两块光敏电阻串联，电流相同。默认按 1.60∶1.17 还原阻值比。光源位置是演示用的相对刻度，滑片直接设定负载两端电压。',formula:'U_1/U_2=R_1/R_2'}
}


function magnetic(s){
 let I=15/(26+s.r),B0=s.y0+s.slope*I,scale=s.scale?3:.6
 let z=frame('电磁铁 · 电流与磁感应强度','点选量程，拖动滑片')
 z+=gauge(155,213,I,scale,'A',s.scale?.2:5)+t(155,260,'电流表　'+scale+' A 挡',G,19)
 let X=x=>346+(x-.1)*434,Y=v=>272-(v-3)*11.8
 z+=seq(6,i=>seg(X(.1+i*.1),71,X(.1+i*.1),272,L,1)+t(X(.1+i*.1),295,f((i+1)*.1),G,15))
 z+=seq(5,i=>seg(X(.1),Y(3+i*4),X(.6),Y(3+i*4),L,1)+t(333,Y(3+i*4)+6,3+i*4,G,15,'end'))
 z+=seg(346,272,570,272)+seg(346,272,346,64)+t(385,63,'B / mT',K,16)+t(551,319,'I / A',K,16)
 let hi=min(.6,(19.5-s.y0)/s.slope),lo=max(.1,(3-s.y0)/s.slope)
 z+=seg(X(lo),Y(s.y0+s.slope*lo),X(hi),Y(s.y0+s.slope*hi),B,3)
 z+=seg(X(I),272,X(I),Y(B0),R,1.6,'4 4')+seg(346,Y(B0),X(I),Y(B0),R,1.6,'4 4')+dot(X(I),Y(B0),5,R,R)
 z+=knob(38,355,242,'mag',s.r/100,'滑变接入 '+s.r+' Ω')+t(440,361,'R₀　10 Ω',G,18)+t(440,392,'线圈　16 Ω',G,18)
 z+=t(300,442,'15 V 电源 · 最大电流约 0.58 A',G,18)
 return {svg:z,controls:[choose('scale','电流表量程','0.6 A','3 A'),btn('max','滑到 b 端'),btn('min','滑到 a 端'),btn('fine','回到题图读数'),rng('r','接入阻值',0,100,.25,' Ω'),rng('slope','拟合斜率',25,32,.5,' mT/A')],status:s.scale?'3 A 挡每小格 0.1 A，指针偏转较小。':'0.6 A 挡每小格 0.02 A。先数格，再估读。',read:[['电流',I.toFixed(2)+' A'],['拟合磁场',B0.toFixed(1)+' mT'],['刻度格数',f(30*I/scale,1)+' 格'],['拟合斜率',s.slope+' mT/A']],formula:'I=\\frac{15}{26+R_P},\\quad k=\\frac{\\Delta B}{\\Delta I}',note:'电源、线圈、定值电阻和滑变串联。滑变最大时电流最小，滑片移向 a 时电流增加。原图读数为 0.48 A，反推滑变接入 5.25 Ω。图线按题图近似拟合，截距取 0.4 mT。用相距较远的两点算斜率，ΔI = 0.40 A 对应 ΔB 约 '+f(.4*s.slope,1)+' mT。'}
}
function cotton(s){
 let U=3,r0=1000,ref=U*1e6/(s.ref+r0),I=U*1e6/(s.r+r0+(s.closed?0:s.rx)),ok=abs(s.ref-s.r-s.rx)<.04
 let z=frame('电阻箱 · 等效替代','点旋钮进一位，9 后归 0')
 let labels=['×10⁴','×10³','×100','×10','×1','×0.1']
 for(let i=0;i<6;i++){
  let d=Math.floor((s.r+.001)/10**(4-i))%10,x=51+i*99
  z+=hit('dial'+i,g(x,103,dot(0,0,35,s.place===i?R:G,s.place===i?'#fff2e5':'#f7faf8')+seq(10,j=>seg(26*cos(j*PI/5-PI/2),26*sin(j*PI/5-PI/2),32*cos(j*PI/5-PI/2),32*sin(j*PI/5-PI/2),j===d?R:G,j===d?4:1.5))+t(0,9,d,K,27)+t(0,62,labels[i],G,17)))
 }
 z+=seg(30,223,560,223)+block(96,223,'R 箱',82)+block(243,223,'R₀',68)+block(392,223,'Rₑ',72)+smallMeter(510,223,'μA')+seg(30,223,30,331)+seg(560,223,560,331)
 z+=seg(321,223,321,296)+seg(465,223,465,296)+seg(321,296,364,296)+sw(393,296,s.closed,'S₂')+seg(422,296,465,296)+node(321,223)+node(465,223)
 z+=seg(30,331,165,331)+seg(176,331,560,331)+seg(165,312,165,350,K,3)+seg(176,321,176,341,K,5)+t(218,315,'S₁ 闭合',G,16)
 let c=cl(I/ref,0,2)
 z+=seg(58,400,542,400,L,8)+seg(300,381,300,416,K,2.5)+dot(58+242*c,400,9,A,A)+t(59,440,'0',G,17)+t(300,440,'基准电流',G,18)+t(542,440,'2 倍',G,17)
 let status=s.closed?'S₂ 闭合，棉花被短接。读出 R₁ 后点「记为基准」。':ok?'电流已恢复，Rₑ = R₁ − R₂ = '+f(s.ref-s.r,1)+' Ω。':I<ref?'电流偏小，请调小电阻箱。':'电流偏大，请调大电阻箱。'
 return {svg:z,status,controls:[btn('ref','记为基准并断开',!s.closed||s.r<s.rx),btn('toggle',s.closed?'断开 S₂':'闭合 S₂'),choose('place','调节位',...labels),btn('minus','减一格'),btn('plus','加一格'),btn('recover','自动匹配',s.closed||s.ref<s.rx),rng('rx','示例棉花电阻',1000,18000,500,' Ω')],read:[['电阻箱 R',s.r.toFixed(1)+' Ω'],['基准电流',ref.toFixed(2)+' μA'],['当前电流',I.toFixed(2)+' μA'],['电流比',f(I/ref,3)]],formula:'R_1+R_0=R_2+R_0+R_e',note:'原题电阻箱的六个旋钮表示 2、9、0、0、0、0，合计 29000.0 Ω。图中 S₂ 断开才接入棉花。调到相同电流，就能消去固定电阻和电源。这里以 3 V、R₀ = 1000 Ω、可调样品电阻演示，原题只要求表达式。'}
}
function junior(s){
 let r=[5,10,15,20][s.stepR],I=s.closed?6/(r+s.r):0,U=I*r,need=r*(6/s.target-1),same=abs(U-s.target)<.002
 let z=frame('控制变量 · 电流与电阻','电源 6 V　/　滑变最大 50 Ω')
 z+=seg(47,110,557,110)+seg(47,110,47,239)+seg(557,110,557,239)+seg(47,239,136,239)+seg(148,239,557,239)+seg(136,217,136,261,K,3.5)+seg(148,228,148,250,K,5)
 z+=block(145,110,r+' Ω')+block(344,110,s.r+' Ω',110)+smallMeter(489,110,'A')+sw(357,239,s.closed,'S')
 z+=seg(68,110,68,179)+seg(221,110,221,179)+seg(68,179,221,179)+smallMeter(145,179,'V')+node(68,110)+node(221,110)
 let x=292+s.r/50*104
 z+=seg(x,90,x,66,R,3)+seg(x-7,82,x,90,R,3)+seg(x+7,82,x,90,R,3)+t(141,290,'6 V',G)
 z+=knob(35,344,242,'jun',s.r/50,'滑变接入 '+s.r+' Ω')
 z+=t(453,318,'电压 / V',G,17)+seg(344,349,561,349,L,9)+seg(344,349,344+U/6*217,349,A,9)
 let d=344+s.target/6*217
 z+=seg(d,329,d,373,R,3)+t(453,397,'红线为目标 '+s.target+' V',R,17)
 z+=t(300,445,same?'已达控制电压，可以记一组。':'更换电阻后，请先把电压调回目标。',same?A:G,18)
 return {svg:z,status:!s.closed?'开关断开。可先将滑变接入最大值。':need>50?'无法达到目标，需要 '+f(need)+' Ω，超出滑变上限。':same?'已匹配。请记录本组电阻和电流。':U>s.target?'定值电阻上的电压偏高，调大滑变。':'定值电阻上的电压偏低，调小滑变。',controls:[choose('stepR','定值电阻','5 Ω','10 Ω','15 Ω','20 Ω'),rng('r','滑变接入',0,50,.01,' Ω'),rng('target','控制电压',1.5,3,.5,' V'),btn('toggle',s.closed?'断开开关':'闭合开关'),btn('match','调至目标'),btn('blocked','试 1.5 V 与 20 Ω')],read:[['定值电阻',r+' Ω'],['电压表',U.toFixed(2)+' V'],['电流表',I.toFixed(3)+' A'],['所需滑变',f(need)+' Ω']],note:'串联时，总电压由两段电阻分担。5 Ω 定值电阻分到 2 V 时，电流是 0.4 A，滑变承担 4 V，接入 10 Ω。保持 1.5 V 时，滑变应为定值电阻的 3 倍。换成 20 Ω 就需要 60 Ω，超出 50 Ω 的上限。忽略电表与电源内阻。',formula:'I=\\frac{U_R}{R},\\quad R_P=R\\left(\\frac{6}{U_R}-1\\right)'}
}
function draw(s){
 let d=[salt,light,magnetic,cotton,junior][s._case](s)
 d.controls.push(btn('restore','恢复本题条件'),choose('show','数据','先读表','看读数'))
 if(!s.show){
  d.read=d.read.map(([k,v])=>[k,'？']);d.note='先估读，再切回「看读数」核对。记录时也会保留当前显示方式。';d.formula=''
 }
 return d
}
Lab.add({id:'sensors7',sub:'phy',title:'广东真题 · 电学读表与实验',ask:'按原题读表，换一个条件再验证',height:468,pattern:/光敏|电流表|电阻箱|电压表|电路测量|电磁铁|电导率|控制变量|电学实验|多用表|电流与电阻/,hint:'拖动图中的绿点、光源，或点开关、旋钮。切到「先读表」可隐藏参考读数。图按原题原理重新绘制，示例参数在说明中标出。',refs:[['OpenStax · 电路与仪表','https://openstax.org/books/university-physics-volume-2/pages/10-summary']],cases,init:()=>init(),action:act,pointer:ptr,draw})
})()

