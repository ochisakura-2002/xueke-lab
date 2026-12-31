(()=>{
'use strict'
const {PI,sin,cos,hypot,atan2,exp,sqrt,min,max,abs,round}=Math,d=PI/180,r=(n,k=1)=>+n.toFixed(k),cl=(v,a,b)=>max(a,min(b,v)),arr=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const C='#0c7068',R='#b0472d',B='#285e91',I='#19292c',G='#657477',L='#cfdad5',W='white',F='#dcedea',Y='#f2b643'
const line=(x,y,u,v,c=I,w=2,ds='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(ds?'stroke-dasharray="'+ds+'"':'')+'/>'
const txt=(x,y,t,c=I,size=20,align='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" text-anchor="'+align+'">'+t+'</text>'
const circ=(x,y,radius,c=C,bg=c,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+bg+'"/>'
const box=(x,y,w,h,c=L,bg='none',radius=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke="'+c+'" fill="'+bg+'" stroke-width="2" rx="'+radius+'"/>'
const path=(p,c,w=2,bg='none',ds='')=>'<path d="'+p+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+bg+'" stroke-linejoin="round" stroke-linecap="round" '+(ds?'stroke-dasharray="'+ds+'"':'')+'/>'
const plot=(n,fn)=>Array.from({length:n+1},(_,i)=>(i?'L':'M')+fn(i/n).map(x=>r(x,2)).join(' ')).join('')
const hit=(k,body)=>'<g data-hit="'+k+'">'+body+'</g>'
const handle=(k,x,y,c=C)=>hit(k,circ(x,y,11,c,W,3)+circ(x,y,5,c)+circ(x,y,25,'none','transparent'))
const range=(k,l,a,b,q,u='')=>['range',k,l,a,b,q,u]
const btn=(k,l)=>['button',k,l,false]
const TAU=2*PI
function arrow(x,y,u,v,c=C,w=2.6){
 let D=hypot(u-x,v-y)
 if(D<1)return ''
 const a=atan2(v-y,u-x),b=min(9,D*.48)
 return line(x,y,u,v,c,w)+arr(2,j=>line(u,v,u-b*cos(a+.55*(2*j-1)),v-b*sin(a+.55*(2*j-1)),c,w))
}
const source=(volume,page)=>'https://openstax.org/books/university-physics-volume-'+volume+'/pages/'+page
const sign=q=>q?'−':'+'
function particle(s){
 const q=s.q?-1:1,E=s.mode===0?0:s.E,H=s.mode===1?0:s.H
 const w=q*.1*H,a=q*E,u=s.v*cos(s.angle*d),v=s.v*sin(s.angle*d),drift=w?a/w:0
 function pos(t){
   if(!w)return [u*t,v*t+.5*a*t*t,u,v+a*t]
   let c=cos(w*t),p=sin(w*t),U=u-drift
   return [drift*t+(U*p+v*(1-c))/w,(U*(c-1)+v*p)/w,drift+U*c+v*p,v*c-U*p]
 }
 return {E,H,w,pos}
}
Lab.add({
id:'phycharge',sub:'phy',title:'电场和磁场怎样改变轨迹？',ask:'如何让同一个带电粒子在匀强场中走圆弧、抛物线或直线？',hint:'拖动橙色发射箭头改方向，拖下图读速度。试试交叉场中的直行预设，再单独反转磁场。',height:477,pattern:/电场|洛伦兹力|带电粒子|速度选择器|磁场|匀速圆周|比荷/,
refs:[['OpenStax · 带电粒子在磁场中的运动',source(2,'11-3-motion-of-a-charged-particle-in-a-magnetic-field')],['OpenStax · 电场',source(2,'5-4-electric-field')]],
init:()=>({mode:0,q:0,v:2,angle:0,H:10,E:1,t:1.6}),
draw(s){
 const {E,H,w,pos}=particle(s),ts=8,[px,py,vx,vy]=pos(s.t),speed=hypot(vx,vy)
 let a=0,b=0,l=0,h=0,Z=1
 for(let j=0;j<=180;j++){
  let [x,y,u,v]=pos(ts*j/180)
  a=min(x,a);b=max(x,b);l=min(l,y);h=max(h,y);Z=max(Z,abs(u),abs(v))
 }
 const z=min(448/max(.0001,b-a),185/max(.0001,h-l)),X=x=>296+z*(x-(a+b)/2),Y=y=>173-z*(y-(h+l)/2)
 const ox=X(0),oy=Y(0),x=X(px),y=Y(py),radius=48,t=s.angle*d,ex=ox+radius*cos(t),ey=oy-radius*sin(t)
 let svg=txt(24,29,(H?'磁场 '+(H>0?'⊙ 向外':'⊗ 向内'):'无磁场')+'　'+(E?'电场 '+(E>0?'↑ 向上':'↓ 向下'):'无电场'),I,21,'start')+txt(577,29,'空间等比 · 自动缩放',G,19,'end')+box(15,43,570,265,L,'#fbfcfc',6)
 if(H)svg+=arr(6,j=>arr(4,i=>{
   let x=61+93*j,y=77+64*i
   return circ(x,y,8,L,'none')+(H>0?circ(x,y,2,L):line(x-4,y-4,x+4,y+4,L)+line(x-4,y+4,x+4,y-4,L))
 }))
 if(E)svg+=arr(6,j=>arr(3,i=>{let x=H?95+90*j:72+92*j,y=90+82*i;return arrow(x,y+18*Math.sign(E),x,y-18*Math.sign(E),'#b3d0e6',2)}))
 const tr=T=>plot(152,f=>{let [x,y]=pos(T*f);return [X(x),Y(y)]})
 svg+=path(tr(ts),G,2,'none','6 7')+path(tr(s.t),C,3.6)
 svg+=line(ox-8,oy,ox+8,oy,G)+line(ox,oy-8,ox,oy+8,G)+arrow(ox,oy,ex,ey,R,3)+handle('launch',ex,ey,R)
 if(speed>.001)svg+=arrow(x,y,x+45*vx/speed,y-45*vy/speed,B,3)
 svg+=circ(x,y,12,I,W,2.5)+txt(x,y+7,sign(s.q),I,22)
 let m=Math.ceil(Z-1e-8),U=t=>77+476*t/8,V=v=>390-v*46/m
 svg+=txt(28,336,'速度分量 / 10⁵ m/s',G,19,'start')+txt(335,336,'横向',C,20)+txt(421,336,'竖向',R,20)+txt(577,336,'时间 / μs',G,19,'end')
 svg+=arr(3,j=>line(77,V((j-1)*m),553,V((j-1)*m),j===1?I:L)+txt(60,V((j-1)*m)+7,(j-1)*m,G,19,'end'))+line(77,344,77,436)
 svg+=arr(5,j=>txt(U(j*2),464,2*j,G,19))
 svg+=arr(2,j=>path(plot(155,f=>[U(f*8),V(pos(f*8)[2+j])]),j?R:C,2.6))
 svg+=line(U(s.t),344,U(s.t),436,B,2,'5 5')+circ(U(s.t),V(vx),5,C)+circ(U(s.t),V(vy),5,R)+hit('time',box(53,343,526,121,'none','transparent'))
 let msg=!E&&!H?'电场、磁场均为零，粒子沿直线匀速前进。':!E?'磁力始终垂直速度，速率不变。当前半径 '+r(s.v/abs(w),2)+' dm。':!H?'电场只改变竖直速度，水平速度不变。':abs(E-.1*H*s.v)<1e-7&&s.angle===0?'两力完全抵消。改变电荷正负仍能直行。':'电场力和磁力同时作用，向上的电场与向外的磁场可在合适的水平速度下相互抵消。'
 return {svg,read:[['时间',r(s.t,2)+' μs'],['横向位移',r(px,2)+' dm'],['竖向位移',r(py,2)+' dm'],['速率',r(speed,3)+' ×10⁵ m/s']],note:msg+'虚线是后续轨迹，蓝箭头仅示当前速度方向。比荷大小设为 10⁸ C/kg，忽略重力。',controls:[['choose','mode','场的组合',['磁场','电场','交叉场']],['choose','q','电荷符号',['正电','负电']],range('v','初速度',.5,3,.1,' ×10⁵ m/s'),range('angle','发射角',-60,60,1,'°'),...(s.mode!==1?[range('H','磁场（向外为正）',-20,20,1,' mT'),btn('B','反转磁场')]:[]),...(s.mode!==0?[range('E','电场（向上为正）',-2,2,.1,' kV/m'),btn('E','反转电场')]:[]),range('t','飞行时间',0,8,.05,' μs'),btn('go','交叉场直行预设'),btn('again','回到发射点')],formula:!E&&H?'R=\\frac{mv}{|q|B},\\quad T=\\frac{2\\pi m}{|q|B}':E&&!H?'a_y=\\frac{q E_y}{m}':'\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)',origin:[ox,oy]}
},
pointer(s,k,x,y,phase){
 s.running=false
 if(k==='time')s.t=cl(round(20*(x-77)*8/476)/20,0,8)
 else{
  if(phase==='down'||!s.base)s.base=this.draw(s).origin
  let [a,b]=s.base
  s.angle=cl(round(atan2(b-y,max(1,x-a))/d),-60,60)
  if(phase==='up')delete s.base
 }
},
action(s,k){if(k==='go')Object.assign(s,{E:2,H:10,angle:0,mode:2,v:2,t:3,running:false});else if(k==='B')s.H=-s.H;else if(k==='E')s.E=-s.E;else{s.t=0;s.running=false}},
tick(s,dt){if(s.t>=8)s.t=0;s.t=min(8,s.t+dt);if(s.t>=8)s.running=false}
})

function interference(s,y){
 const ds=hypot(320,y-192+s.sep*2)-hypot(320,y-192-s.sep*2)
 const ratio=s.mode?s.width*1e6/s.nm*(y-192)/sqrt(((s.screen??3)*4800)**2+(y-192)**2):ds/(s.lambda*4),p=PI*ratio
 const a=s.atten?320/hypot(320,y-192+s.sep*2):1,b=(s.gain??1)*(s.atten?320/hypot(320,y-192-s.sep*2):1)
 const I=s.mode?(abs(p)<1e-8?1:(sin(p)/p)**2):cl((a*a+b*b+2*a*b*cos(2*p-(s.phase??0)*d))/(1+(s.gain??1))**2,0,1)
 return {ratio,I,ds:ds/4}
}
Lab.add({
id:'phyfringe',sub:'phy',title:'在屏上找亮纹与暗纹',ask:'两个同相波源的波峰怎样叠加？换成单缝，缩小缝宽会怎样？',hint:'拖动屏上的测点，读出程差和强度。在双源模式拖波源改间距，在单缝模式拖缝边改宽度。',height:395,pattern:/双源|波的叠加|波的干涉|光的传播与干涉|干涉|衍射|波的叠加|波动光学|波长/,
refs:[['PhET · 波的干涉','https://phet.colorado.edu/en/simulations/wave-interference'],['OpenStax · 单缝衍射光强',source(3,'4-2-intensity-in-single-slit-diffraction')]],
init:()=>({mode:0,sep:30,lambda:6,width:.2,nm:550,y:241,t:.15}),
draw(s){
 const {mode,t,y,sep,lambda,width,nm}=s,{ratio,I:strength,ds}=interference(s,y)
 s.screen??=3;s.atten??=0;s.phase??=0;s.gain??=1
 const u=192-sep*2,v=192+sep*2,h=width*145,dy=(y-192)/4.8
 const ink=mode?(nm<=480?'#899bff':nm<=520?'#5fe2ed':nm<575?'#89e677':nm<615?'#ffdc5e':'#fa8468'):'#c1edeb'
 let svg=txt(17,30,mode?'单缝 · 远场示意':s.phase?'双源 · 波峰线':'同相双源 · 波峰线',I,21,'start')+txt(389,30,'屏',I)+txt(517,30,'相对强度',I,20)
 svg+=box(15,48,385,288,L,'#f8faf9')+'<defs><clipPath id="wavepane"><rect x="16" y="49" width="383" height="286"/></clipPath><clipPath id="slitpane"><rect x="126" y="49" width="273" height="286"/></clipPath></defs>'
 if(!mode){
   svg+='<g clip-path="url(#wavepane)">'+arr(2,j=>arr(Math.ceil(400/(4*lambda)),n=>circ(80,j?v:u,(n+(t-(j?s.phase/360:0)+1)%1)*4*lambda,j?'#85afa7':'#94b1ca','none',2)))+'</g>'
   svg+=line(80,u,400,y,B,2.3)+line(80,v,400,y,C,2.3)+handle('top',80,u,B)+handle('bottom',80,v,C)+txt(47,u+5,'S₁',B,23)+txt(47,v+5,'S₂',C,23)
 }else{
   let gap=nm/22
   svg+='<g clip-path="url(#wavepane)">'+arr(7,j=>{let x=16+gap*(j+t);return x<125?line(x,48,x,336,'#8ab0cb',2.5):''})+'</g>'
   svg+='<g clip-path="url(#slitpane)">'+arr(2,j=>arr(17,i=>circ(126,192+(2*j-1)*h,gap*(i+t),j?'#a0bfb6':'#b8ccdd','none',2)))+'</g>'
   svg+=line(126,50,126,192-h,I,5)+line(126,192+h,126,334,I,5)+line(126,192-h,400,y,B,2.5)+line(126,192+h,400,y,C,2.5)
   svg+=handle('top',126,192-h,B)+handle('bottom',126,192+h,C)+txt(90,199,'a',R,25)
 }
 svg+=line(19,192,398,192,G,2,'5 7')+box(401,48,39,288,I,I)
 svg+=arr(144,j=>'<rect x="401" y="'+(48+j*2)+'" width="39" height="2.1" fill="'+ink+'" opacity="'+r(sqrt(interference(s,49+j*2).I),3)+'"/>')
 svg+=line(462,48,462,336)+line(462,336,576,336)+path(plot(220,f=>[462+109*interference(s,48+288*f).I,48+288*f]),I,2.8)
 svg+=txt(462,364,'0',G)+txt(572,364,'1',G)+line(400,y,570,y,R,2.3,'5 5')+circ(462+109*strength,y,5,R)+handle('probe',405,y,R)+hit('probe',box(373,47,210,290,'none','transparent'))
 svg+=txt(20,372,mode?'屏距 '+s.screen+' m · 边缘波纹仅示意':'屏距 80 cm · 波随时间推进',G,19,'start')
 const side=mode?nm*.001*s.screen/width:0
 let msg=mode?'中央亮纹半宽约 '+r(side,2)+' mm。缝越窄，中央亮纹越宽。条纹由整条狭缝共同形成，示意图不等比。':'两源同频。相位差为程差相位减去第二源滞后量 δ，振幅相等且反相时才完全相消。选球面波时，振幅与传播距离成反比，强度相对两源均距 80 cm 且同相叠加的值。标记点表示相长或相消的相位条件，不一定是强度极值。'
 let controls=[['choose','mode','装置',['双源干涉','单缝衍射']],...(mode?[range('width','缝宽 a',.1,.4,.01,' mm'),range('nm','波长',450,650,10,' nm'),range('screen','缝到屏距离',2,6,.1,' m')]:[range('sep','波源间距',14,50,1,' cm'),range('lambda','波长',4,14,.5,' cm'),range('phase','第二源相位滞后',-180,180,5,'°'),range('gain','源振幅比 A₂/A₁',0,2,.05),['choose','atten','传播衰减',['忽略','球面波']]]),btn('centre','移到中央'),['button','dark',mode||!s.phase?'第一暗纹':'相消位置',interference(s,336).ratio<(mode?1:.5+s.phase/360)],['button','light',mode?'缩小缝宽':s.phase?'相长位置':'第一侧亮纹',mode?width<=.1:interference(s,336).ratio<1+s.phase/360]]
 return {svg,read:[['测点偏移（下正）',mode?r(dy,2)+' mm':r((y-192)/4,2)+' cm'],[mode?'两边缘程差':'双源程差',mode?r(abs(ratio)*nm,1)+' nm':r(abs(ds),2)+' cm'],['程差 / 波长',r(abs(ratio),3)],['相对强度',r(strength,4)],...(mode?[['菲涅耳数（半缝宽）',r((width/2)**2*1000/(nm*s.screen),4)]]:[['相位差 Δφ',r(360*ratio-s.phase,1)+'°'],['源振幅比',s.gain]])],controls,note:msg+' 屏上以亮度示意强弱，精确比值看曲线和读数。',formula:mode?'\\frac I{I_0}=\\left(\\frac{\\sin \\beta}{\\beta}\\right)^2,\\ \\beta=\\frac{\\pi a\\sin\\theta}{\\lambda}':'I\\propto A_1^2+A_2^2+2A_1A_2\\cos(2\\pi\\Delta r/\\lambda-\\delta)'}
},
pointer(s,k,x,y){
 if(k==='probe')s.y=cl(r(y,2),48,336)
 else if(s.mode)s.width=cl(r(abs(y-192)/145,2),.1,.4)
 else s.sep=cl(round(abs(y-192)/2),14,50)
},
action(s,k){
 if(k==='centre')s.y=192
 else if(k==='light'&&s.mode)s.width=max(.1,r(s.width-.05,2))
 else{
   let target=s.mode?1:(k==='light'?1:.5)+(s.phase??0)/360
   let a=192,b=336
   if(interference(s,b).ratio<target)return
   for(let i=0;i<25;i++){let y=(a+b)/2;if(interference(s,y).ratio>target)b=y;else a=y}
   s.y=(a+b)/2
 }
},
tick(s,dt){s.t=(s.t+.8*dt)%1}
})

// Exact nonlinear pendulum. Let sin(theta/2)=sin(theta0/2) sin(phi).
// Integrate dphi/sqrt(1-k^2 sin^2(phi)); invert within one quadrant.
// https://phys.libretexts.org/Courses/Prince_Georges_Community_College/General_Physics_I%3A_Classical_Mechanics/66%3A_Appendices/66.19%3A_The_Simple_Plane_Pendulum-_Exact_Solution
let lastAngle=null
function pendulum(amp){
 if(lastAngle?.amp===amp)return lastAngle
 const k=sin(amp*d/2),N=640,step=PI/(2*N),q=[0]
 const factor=a=>1/sqrt(1-k*k*sin(a)**2)
 for(let i=0;i<N;i++)q.push(q[i]+step*(factor(i*step)+4*factor((i+.5)*step)+factor((i+1)*step))/6)
 function value(phase){
  const f=4*(phase-Math.floor(phase)),up=abs(f-2),t=abs(up-1)*q[N]
  let a=0,b=N
  while(b-a>1){let m=(a+b)>>1;if(q[m]<t)a=m;else b=m}
  return Math.sign(up-1)*2*Math.asin(k*sin(step*(a+(t-q[a])/(q[b]-q[a]))))/(amp*d)
 }
 return lastAngle={amp,K:q[N],value}
}
function osc(s){
 const table=pendulum(s.amp),ideal=TAU*sqrt(s.mode?s.mass/s.k:s.length/s.g),T=s.mode?ideal:4*sqrt(s.length/s.g)*table.K,n=[1,5,10][s.count],duration=n*T
 const len=109+46*s.length,p=s.t/T,wave=s.mode?a=>cos(TAU*a):table.value,dev=wave(p),theta=s.amp*dev*d,U=t=>65+470*t/duration
 return {T,n,duration,len,dev,p,U,x:240+len*sin(theta),y:55+len*cos(theta),ideal,wave,theta}
}
Lab.add({
id:'phytimer',sub:'phy',title:'用十次振动测周期',ask:'给摆球增加质量，周期会变吗？把同一个砝码放到弹簧振子上呢？',hint:'左右拉动摆球或滑块设振幅。选择计数次数，再播放。到达指定次数会自动停表，横拖下图可慢放。',height:463,pattern:/单摆|简谐运动|弹簧振子|振动与波|振动周期|回复力|回复力与振动/,
refs:[['OpenStax · 单摆',source(1,'15-4-pendulums')],['OpenStax · 简谐运动',source(1,'15-1-simple-harmonic-motion')]],
init:()=>({mode:0,mass:1,length:1,g:9.8,k:10,count:1,t:0,amp:9,A:30}),
draw(s){
 const {T,n,duration,len,dev,p,U,x,y,ideal,wave:motion,theta}=osc(s),end=s.t>=duration-.000001,now=s.mode?s.A:s.amp,unit=s.mode?' cm':'°',V=v=>371-51*v
 let svg=box(12,16,576,263,L,'#fbfcfb',6)
 if(s.mode){
   const x=247+4*s.A*dev,y=146,b=x-39,z=4*s.A
   svg+=line(37,178,458,178,I,3)+arr(12,j=>line(38+j*38,178,30+j*38,191,G))
   svg+=line(36,91,36,178,I,5)+arr(5,j=>line(36,94+j*16,25,109+j*16,G))
   svg+=line(247,70,247,229,G,2,'5 6')+line(247-z,212,247+z,212,B,2)+arr(2,j=>line(247+(2*j-1)*z,208,247+(2*j-1)*z,216,B,2))
   svg+=txt(247,61,'平衡位置',G)+txt(247,250,'两端间距 '+2*s.A+' cm',B)
   svg+=line(36,y,48,y)+path(plot(36,f=>[48+(b-58)*f,y+(f===0||f===1?0:13*sin(PI*18*f))]),I,2.6)+line(b-10,y,b,y)
   svg+=hit('block',box(x-39,114,78,63,I,F,5)+txt(x,154,s.mass+' kg',I,19))
   svg+=arrow(x,96,x-64*dev,96,R,3)
 }else{
   let v=s.amp*d
   svg+=line(178,47,302,47,I,4)+arr(9,j=>line(185+j*14,47,196+j*14,32,G))+line(240,55,240,261,G,2,'5 5')
   svg+=arr(2,j=>line(240,55,240+(2*j-1)*len*sin(v),55+len*cos(v),B,2,'5 6'))+path(plot(48,t=>[240+len*sin((2*t-1)*v),55+len*cos((2*t-1)*v)]),B,2.6)
   svg+=line(240,55,x,y,I,3.5)+circ(240,54,6,I)
   let radius=14+5*sqrt(s.mass)
   svg+=hit('bob',circ(x,y,radius,I,F,2.5)+circ(x-5,y-5,4,'none',W)+circ(x,y,28,'none','transparent'))
   if(s.amp<30)svg+=txt(81,91,'摆长',G)+txt(81,126,s.length+' m',I,23)+txt(81,203,'摆球质量',G)+txt(81,238,s.mass+' kg',I,23)
 }
 svg+=txt(515,66,'秒表',G,21)+txt(515,110,s.t.toFixed(2),C,27)+line(465,135,567,135,L)
 svg+=txt(515,174,'已完成',G)+txt(515,210,min(n,Math.floor(p+1e-7))+' / '+n,I,24)+txt(515,248,end?'停表':s.running?'计时中':'暂停',end?R:C,19)
 svg+=txt(20,304,s.mode?'位移 / cm':'摆角 / °',G,20,'start')+txt(566,304,'时间 / s',G,20,'end')
 svg+=line(65,320,65,422)+arr(3,j=>line(65,V(j-1),535,V(j-1),j===1?I:L)+txt(53,V(j-1)+7,(j-1)*now,G,19,'end'))
 svg+=arr(n+1,j=>line(U(j*T),320,U(j*T),422,G,1.3,'4 6')+(j===0||n<10||j%2===0?txt(U(j*T),451,r(j*T,2),G,19):''))
 const wave=t=>plot(n*27,f=>[U(f*t),V(motion(f*t/T))])
 if(!s.mode&&s.amp>9)svg+=path(plot(n*40,f=>[U(f*duration),V(cos(TAU*f*duration/ideal))]),'#b87356',1.7,'none','3 5')
 svg+=path(wave(duration),G,2,'none','4 6')+path(wave(s.t),C,3)+line(U(s.t),320,U(s.t),422,R,2,'5 5')+handle('time',U(s.t),V(dev),R)+hit('time',box(52,310,502,123,'none','transparent'))
 return {svg,read:[['当前时间',s.t.toFixed(2)+' s'],[s.mode?'位移':'摆角',r(now*dev)+unit],['理论周期',T.toFixed(3)+' s'],['用时 ÷ 次数',end?(s.t/n).toFixed(3)+' s':'待停表'],...(s.mode?[]:[['小角近似周期',ideal.toFixed(3)+' s'],['周期相对增幅',r((T/ideal-1)*100,3)+'%'],['摆球速率',r(sqrt(max(0,2*s.g*s.length*(cos(theta)-cos(s.amp*d)))),3)+' m/s'],['绳张力',r(s.mass*s.g*(3*cos(theta)-2*cos(s.amp*d)),3)+' N']])],note:(s.mode?'水平弹簧无摩擦，红箭头表示回复力方向。质量变大，周期变长。':'小角近似给出参照周期。摆角超过 9° 时，橙色虚线标出该近似的预测。实际曲线对摆角积分，假定绳轻且不可伸长、无阻力，起点静止。摆长从悬点量至球心。增大摆角，周期变长，改变质量只影响拉力。')+'这是理想秒表，实际测多次再除以次数可减小手动计时误差。',controls:[['choose','mode','装置',['单摆','弹簧振子']],['choose','count','计时次数',['1 次','5 次','10 次']],range('mass','质量',.5,2,.1,' kg'),...(s.mode?[range('k','劲度系数',5,25,1,' N/m'),range('A','振幅',5,35,1,' cm')]:[range('length','摆长',.25,2,.05,' m'),range('amp','初始摆角',2,80,1,'°'),range('g','重力加速度',1.6,12,.1,' m/s²')]),btn('clear','秒表归零'),btn('step','前进 1/4 周期')],formula:s.mode?'T=2\\pi\\sqrt{\\frac{m}{k}}':'T=4\\sqrt{L/g}\\ K(\\sin(\\theta_0/2)),\\quad T_0=2\\pi\\sqrt{L/g}'}
},
pointer(s,k,x,y){
 let {duration,len}=osc(s)
 s.running=false
 if(k==='time')s.t=cl((x-65)*duration/470,0,duration)
 else{s.t=0;if(k==='block')s.A=cl(round(abs(x-247)/4),5,35);else s.amp=cl(round(atan2(abs(x-240),max(0,y-55))/d),2,80)}
},
change(s,k,v){s[k]=v;s.t=0;s.running=false},
action(s,k){let {duration,T}=osc(s);s.running=false;s.t=k==='clear'||s.t>=duration?0:min(duration,s.t+T/4)},
tick(s,dt){let {duration}=osc(s);if(s.t>=duration)s.t=0;s.t=min(duration,s.t+dt);if(s.t>=duration)s.running=false}
})
})()

