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
const {tan,acos,asin,log}=Math,g=9.8,sec=(n,k=2)=>r(n,k)+' s',num=(n,u='')=>r(n,2)+u,safe=u=>sqrt(max(0,u))
const open=(a,b,c=1)=>['OpenStax · '+a,source(c,b)],row=(x,y,t,c=I,n=20)=>txt(x,y,t,c,n,'start'),pick=(name,t,v)=>['choose',name,t,v]
const rotate=(x,y,a,svg)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+svg+'</g>'
const label=(x,y,t,c)=>box(x-55,y-18,110,34,L,W,4)+txt(x,y+7,t,c)
const scan=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const time=(s,T)=>cl(s.t,0,100)*T*.01
function register(o){
 const init=j=>Object.assign({t:0,running:false},o.base,o.sets[j][2])
 const lab={...o,sub:'phy',cases:o.sets.map(([t,q],i)=>[t,'ex'+i,q]),height:o.height||480,init:()=>init(0),
 draw(s){
   let b=o.draw(s);b.controls.push(range('t',o.timeLabel||'过程回看',0,100,.1,'%'),btn('rewind','回到起点'))
   return b
 },
 action(s,key){
   if(/^ex\d+$/.test(key)){Object.assign(s,init(+key.slice(2)));return}
   s.running=false
   if(key==='rewind')s.t=0;else o.action?.(s,key)
 },
 change(s,k,v){s.running=false;s[k]=v;if(k!=='t')o.change?.(s,k,v)},
 pointer(s,k,x,y,phase){s.running=false;if(k==='probe')s.t=cl((x-70)/4.82,0,100);else o.pointer?.(s,k,x,y,phase)},
 tick(s,dt){if(s.t>=100)s.t=0;s.t=min(100,s.t+100*dt/(o.seconds||9));if(s.t>=100)s.running=false}
 }
 Lab.add(lab)
}
function chart(s,{y=311,h=116,T=1,caption='速度 / (m·s⁻¹)',unit='时间 / s',curves,lo=0,hi=0,marks=[],guide=[]}){
 const samples=curves.map(([f])=>scan(100,t=>f(T*t))),vals=samples.flat()
 hi=max(.001,hi,...vals);lo=min(0,lo,...vals)
 const X=t=>70+482*t/T,V=v=>y+h*(hi-v)/(hi-lo)
 const tick=v=>abs(v)>9999?v.toExponential(1):r(v,abs(v)<1?2:1)
 let svg=row(21,y-18,caption,G,19)+txt(571,y-18,unit,G,19,'end')
 svg+=line(70,y,70,y+h)+line(70,V(0),552,V(0))+line(70,y,552,y,L,1.6,'5 5')+line(70,y+h,552,y+h,L,1.6,'5 5')
 svg+=txt(60,y+6,tick(hi),G,19,'end')+txt(60,y+h+6,tick(lo),G,19,'end')
 svg+=arr(5,j=>txt(X(j*T/4),y+h+26,tick(j*T/4),G,19))
 for(let [v,c] of guide)if(v>=lo&&v<=hi)svg+=line(70,V(v),552,V(v),c,2,'6 6')
 for(let [v,c] of marks)if(v>=0&&v<=T)svg+=line(X(v),y,X(v),y+h,c,2,'6 6')
 let t=time(s,T)
 svg+=line(X(t),y-3,X(t),y+h+3,R,2)
 curves.forEach(([f,c,l],i)=>{
   svg+=path(plot(100,w=>[X(w*T),V(samples[i][round(100*w)])]),c,2.8,'none',i===0?'':'7 4')+circ(X(t),V(f(t)),5,c)
   if(l)svg+=txt(276+i*86,y-18,l,c,19)
 })
 return svg+hit('probe',box(50,y-7,526,h+30,'none','transparent'))
}
function memo(keys,fn){
 let k='',v
 return s=>{let key=keys.map(k=>s[k]).join('_');if(!v||key!==k){v=fn(s);k=key}return v}
}
const wheels=(x,y)=>circ(x,y,6,I,W,2)+circ(x,y,2.5,I)
const car=(x,y,a,col)=>rotate(x,y,a,box(-30,-27,60,19,I,col,4)+path('M-20 -27L-12 -41H10L21 -27Z',I,2,W)+wheels(-18,-6)+wheels(18,-6))
function turn(s){
 const A=s.a*d,k=tan(A),z=s.v**2/s.R,N=g*cos(A)+z*sin(A),f=g*sin(A)-z*cos(A)
 let lo=safe(s.R*g*(k-s.mu)/(1+s.mu*k)),hi=safe(s.R*g*(k+s.mu)/(1-s.mu*k))
 return {A,N,f,lo,hi,ideal:sqrt(s.R*g*k),ok:abs(f)<=s.mu*N+1e-8}
}
register({
 id:'exturn',title:'转弯时，静摩擦指向哪边？',ask:'同一条外高内低的弯道，慢车和快车需要的摩擦力方向相同吗？',
 hint:'拖速度尺上的红点，观察受力图。播放看俯视图中的速度与向心方向。点三个临界按钮比较。',pattern:/向心力|转弯|圆周运动|离心运动|静摩擦力|摩擦力/,
 refs:[open('向心力与倾斜弯道','6-3-centripetal-force'),open('静摩擦与滑动摩擦','6-2-friction')],
 base:{R:32,v:9,a:0,mu:.4,t:16},
 sets:[['基础 · 水平弯道','半径扩大到原来的两倍，最大不侧滑速度如何变化？',{}],['变式 · 光滑斜弯','没有摩擦力，为什么仍有一个速度能恰好转弯？',{a:26,mu:0,v:sqrt(32*g*tan(26*d))}],['变式 · 慢车防下滑','向心需求较小时，为什么摩擦力主要向外？',{a:31,mu:.28,v:10}],['变式 · 超速边界','速度过大时，提供的摩擦力够不够？',{a:20,mu:.32,v:19}]],
 draw(s){
  const {A,N,f,lo,hi,ideal,ok}=turn(s),t=s.v===0?0:TAU*s.t/100,z=min(62/max(g,N,abs(f)),6.3)
  const u=126+83*cos(t),v=171-83*sin(t),c=s.v>0?C:G
  let svg=txt(126,30,ok?s.v===0?'俯视 · 静止':'俯视 · 匀速转弯':'俯视 · 目标轨迹',I,21)+txt(410,30,'剖面 · 左侧是弯心',I,21)
  svg+=circ(126,171,84,'#e1e8e5','none',36)+circ(126,171,84,G,'none',2)+line(126,171,u,v,G,2,'4 6')+circ(126,171,4,I)
  svg+=rotate(u,v,-t/d,box(-10,-18,20,36,I,ok?F:W,4)+line(-7,-9,7,-9,I))
  if(s.v>0)svg+=arrow(u,v,u-46*sin(t),v-46*cos(t),c,3)+arrow(u,v,u-52*cos(t),v+52*sin(t),R,3.5)
  const p=412,q=155
  svg+=rotate(p,q,-s.a,line(-139,15,139,15,I,3)+arr(16,j=>line(-126+17*j,15,-133+17*j,24,G))+box(-25,-15,50,30,I,F,4))
  svg+=arrow(p,q,p,q+z*g,R,3.6)+arrow(p,q,p-z*N*sin(A),q-z*N*cos(A),B,3.6)+arrow(p,q,p+z*f*cos(A),q-z*f*sin(A),C,4)
  svg+=txt(298,271,'重力',R,19)+txt(406,271,'支持力',B,19)+txt(511,271,'所需摩擦',C,19)
  const X=v=>57+482*v/50
  svg+=row(24,319,'允许速度 / (m·s⁻¹)',G,19)+txt(559,319,ok?'可保持圆弧':'静摩擦不足',ok?C:R,21,'end')
  svg+=line(57,370,539,370,L,7)+line(X(lo),370,X(hi),370,C,9)+circ(X(lo),370,5,C)+circ(X(hi),370,5,C)+line(X(ideal),349,X(ideal),389,B,3)
  svg+=arr(6,j=>txt(X(j*10),413,j*10,G,19)+line(X(j*10),383,X(j*10),389,G))
  svg+=handle('v',X(s.v),370,R)+hit('v',box(29,337,544,64,'none','transparent'))
  svg+=txt(300,458,'绿段为允许范围，蓝线处无需摩擦力',I,20)
  return {svg,read:[['车速',num(s.v,' m/s')],['下限',num(lo,' m/s')],['上限',num(hi,' m/s')],['所需摩擦力 / 质量',num(f,' N/kg')]],note:(ok?'支持力与摩擦力共同提供所需水平合力。':'车会沿斜面向'+(s.v>hi?'外':'内')+'侧滑，空心车只标示目标轨迹。')+'沿斜面向外取正。忽略空气阻力，按质点模型研究，不计倾覆。',formula:'\\frac{f}{m}=g\\sin\\alpha-\\frac{v^2}{R}\\cos\\alpha,\\quad |f|\\leq\\mu N',controls:[range('v','车速',0,50,.1,' m/s'),range('R','弯道半径',15,65,1,' m'),range('a','路面倾角',0,35,1,'°'),range('mu','最大静摩擦因数',0,.6,.01),btn('low','取下限'),btn('ideal','无需摩擦'),btn('high','取上限')]}
 },
 action(s,k){let q=turn(s);s.v=k==='low'?q.lo:k==='high'?q.hi:q.ideal},
 pointer(s,k,x){s.v=cl(r((x-57)*50/482),0,50)},
 tick:null,seconds:8,timeLabel:'弯道位置'
})

function integral(limit,f,n=224){
 const h=limit/n,T=[0]
 for(let j=0;j<n;j++)T.push(T[j]+h*(f(h*j)+4*f(h*(j+.5))+f(h*(j+1)))/6)
 return {duration:T[n],at(t){
   let l=0,u=n
   while(u-l>1){let j=(l+u)>>1;if(T[j]<t)l=j;else u=j}
   return h*(l+cl((t-T[l])/(T[u]-T[l]),0,1))
 }}
}
const vertical=memo(['q','R','rod'],s=>{
 const {q,R,rod}=s,tau=sqrt(R/g),drop=!rod&&q>2&&q<5,turn=rod?q<4:q<=2,limit=rod&&q===4
 const top=drop?acos((2-q)/3):turn?2*asin(sqrt(q)/2):limit?179*d:TAU
 const S=turn?integral(PI/2,b=>tau/sqrt(1-q*sin(b)**2/4)):integral(top,a=>tau/safe(q-2+2*cos(a)),limit?560:300)
 const t0=S.duration,u=sqrt(g*R*max(0,q-2+2*cos(top))),vx=u*cos(top),vy=u*sin(top)
 const end=drop?t0+4*vy/g:turn?t0*2:t0
 function at(t){
   if(drop&&t>t0){
    const j=t-t0
    return {x:R*sin(top)+j*vx,y:-R*cos(top)+j*vy-.5*g*j*j,vx,vy:vy-g*j,v:hypot(vx,vy-g*j),force:0,free:true}
   }
   const b=S.at(turn&&t>t0?2*t0-t:t),a=turn?2*asin(sqrt(q)*sin(b)/2):b
   const v=sqrt(g*R*max(0,q-2+2*cos(a))),w=turn&&t>t0?-v:v
   return {x:R*sin(a),y:-R*cos(a),vx:w*cos(a),vy:w*sin(a),v,force:q-2+3*cos(a),free:false}
 }
 return {at,drop,limit,turn,t0,end}
})
register({
 id:'exloop',title:'竖直圆周，绳会在哪儿松？',ask:'从最低点出发，要多快才能绕一周？把绳换成轻杆，最低要求会怎样变？',
 hint:'拖下方曲线回放，或点关键位置。蓝色是拉力，红色是推力，青色为当前速度方向。',height:505,seconds:8,
 pattern:/竖直圆周|绳球|杆球|圆周运动|机械能守恒|重力势能|向心力/,
 refs:[open('向心力与竖直圆周','6-3-centripetal-force'),open('机械能守恒','8-3-conservation-of-energy'),open('单摆运动','15-4-pendulums')],
 base:{rod:0,q:5,R:1,t:14},
 sets:[['基础 · 恰过最高点','最高点的拉力为零，此时还有向心力吗？',{}],['变式 · 绳松后飞行','找出脱离圆弧的位置，随后重力怎样改变轨迹？',{q:3.7,t:39}],['变式 · 中途折返','初速度较小时，速率先为零还是拉力先为零？',{q:1.5}],['变式 · 绳换成杆','换杆后哪些位置需要推力？把参数调到 4 试试。',{rod:1,q:4.4,t:48}]],
 draw(s){
  const {at,drop,limit,turn,t0,end}=vertical(s),T=time(s,end),m=at(T),X=v=>158+109*v/s.R,Y=v=>161-109*v/s.R
  const px=X(m.x),py=Y(m.y),phase=turn?'中途折返':drop?'绳松后抛体':limit?'渐近最高点':'绕行一周'
  let svg=circ(158,161,109,L,'none',2.5)+line(158,52,158,270,L,2,'5 5')+circ(158,161,4,I)
  svg+=path(plot(168,t=>[X(at(t*end).x),Y(at(t*end).y)]),G,2,'none','5 6')+path(plot(100,t=>[X(at(t*T).x),Y(at(t*T).y)]),C,3)
  if(!m.free)svg+=line(158,161,px,py,I,s.rod?5:2)
  if(abs(m.force)>1e-6){
   const l=cl(26*m.force,-29,65)
   svg+=arrow(px,py,px-l*m.x/s.R,py+l*m.y/s.R,m.force>0?B:R,3.5)
  }
  if(m.v>1e-5)svg+=arrow(px,py,px+38*m.vx/m.v,py-38*m.vy/m.v,C,3)
  svg+=circ(px,py,10,I,W,3)
  svg+=row(326,45,s.rod?'刚性轻杆':'理想轻绳',G)+row(326,90,phase,I,25)+line(327,109,560,109,L)
  let state=m.free?'松弛':abs(m.force)<1e-5?'作用力为零':m.force>0?'指向圆心':'背离圆心'
  let desc=drop?T>=end-1e-8?'再次到达绳长边界':m.free?'只受重力':'尚在圆弧上':turn?(T>=t0?'正在回落':'正在上升'):limit?'无限接近，不通过':s.q===5?'过顶速率为 √(gR)':'经过最高点'
  svg+=row(326,150,state,m.force>=0?B:R,22)+row(326,195,desc,I,20)+row(326,246,'初速 '+num(sqrt(s.q*g*s.R),' m/s'),G)
  svg+=chart(s,{y:336,h:126,T:end,caption:'径向约束力 / 重力',curves:[[t=>at(t).force,B]],marks:turn||drop?[[t0,R]]:[]})
  const why=limit?'初速平方恰为 4gR 时，杆球只能渐近最高点。这里截到 179°。':drop?'拉力降为零后，质点只受重力。演示停在绳再次拉直前，不模拟拉紧冲击。':turn?'到达转折点后原路返回。':s.rod?'杆可拉也可推，负值表示推力。持续通过最高点需初速平方大于 4gR。':'绳只能拉，过顶速率至少为 √(gR)。最低点初速平方至少为 5gR。'
  return {svg,read:[['时间',sec(T,3)],['相对最低点',num(m.y+s.R,' m')],['速率',num(m.v,' m/s')],['约束力 / 重力',r(m.force,3)]],note:why+' 固定支点，忽略阻力。角度从竖直向下方向起算，公式适用于圆弧段。',formula:'\\frac{F}{mg}=\\frac{v^2}{gR}+\\cos\\theta=\\frac{v_0^2}{gR}-2+3\\cos\\theta',controls:[pick('rod','约束',['轻绳','轻杆']),range('q','初速平方 / (gR)',.5,7,.1),range('R','半径',.5,3,.1,' m'),btn('key',drop?'绳刚松弛':turn?'到达转折点':limit?'接近最高点':'到最高点'),btn('last','看到终点')]}
 },
 action(s,k){let p=vertical(s);s.t=k==='last'?100:p.turn||p.drop||p.limit?100*p.t0/p.end:50}
})
// Quadratic drag referenced to frontal area, smooth sphere with specified Cd.
// https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/
function dragFlight(s){
 const dt=1/240,alpha=s.angle*d,beta=s.slope*d,tilt=tan(beta),vx=s.v*cos(alpha),vy=s.v*sin(alpha)
 const area=PI*(s.diam/200)**2,coef=.5*s.rho*s.cd*area/(s.massG/1000)
 const diff=([x,y,u,v])=>{const k=coef*hypot(u,v);return [u,v,-k*u,-g-k*v]}
 const step=(a,h)=>{
  const add=(b,t)=>a.map((v,i)=>v+t*b[i])
  const k1=diff(a),k2=diff(add(k1,h/2)),k3=diff(add(k2,h/2)),k4=diff(add(k3,h))
  return a.map((v,i)=>v+h*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6)
 }
 const samples=[[0,s.h,vx,vy]]
 for(let i=1;i<=4800;i++){
  const a=step(samples[i-1],dt)
  samples.push(a);if(a[1]<=a[0]*tilt)break
 }
 const at=t=>{
  const j=min(samples.length-1,max(0,Math.floor(t/dt))),[x,y,u,v]=step(samples[j],t-j*dt)
  return {x,y,vx:u,vy:v,d:(y-x*tilt)*cos(beta),F:coef*s.massG*.001*(u*u+v*v)}
 }
 const firstZero=(a,b,fn)=>{
  if(fn(at(b))>0)return b
  for(let i=0;i<32;i++){let t=(a+b)*.5;if(fn(at(t))>0)a=t;else b=t}
  return (a+b)*.5
 }
 const end=firstZero((samples.length-2)*dt,(samples.length-1)*dt,o=>o.d)
 const peak=firstZero(0,end,o=>o.vy),normal=firstZero(0,end,o=>o.vy-tilt*o.vx)
 const {x:X,y:Y}=at(end),low=min(0,Y),high=at(peak).y,z=min(466/X,183/max(.00001,high-low))
 return {at,vx,end,normal,peak,z,X,Y,L:300-z*X/2,H:162+z*(high+low)/2}
}
const cachedFlight=memo(['v','angle','slope','h','diam','rho','cd','massG'],dragFlight)
function projectile(s){
 s.dragOn??=0;s.diam??=6.7;s.massG??=58;s.cd??=.47;s.rho??=1.2
 if(s.dragOn)return cachedFlight(s)
 const a=s.angle*d,b=s.slope*d,vx=s.v*cos(a),v0=s.v*sin(a),rel=v0-vx*tan(b)
 const end=(rel+sqrt(rel**2+2*g*s.h))/g,X=vx*end,Y=X*tan(b),at=t=>({vx,F:0,x:vx*t,y:s.h+v0*t-g*t*t/2,vy:v0-g*t,d:(s.h+rel*t-.5*g*t*t)*cos(b)})
 const peak=cl(v0/g,0,end),normal=cl(rel/g,0,end),low=min(0,Y),high=at(peak).y,z=min(466/X,183/max(.00001,high-low))
 const L=300-z*X/2,H=162+z*(high+low)/2
 return {at,vx,end,normal,peak,rel,z,X,Y,L,H}
}
register({
 id:'exincline',title:'抛出的球落在斜面何处？',ask:'离斜面最远和到达最高点是同一时刻吗？怎样让球沿坡飞得更远？',
 hint:'拖动抛出点旁的箭头改变发射角。拖曲线回看，依次点最高点和最远离坡面处。',height:506,
 pattern:/平抛|斜抛|抛体|分运动|速度分解|运动合成/,
 refs:[open('抛体运动与分解','4-3-projectile-motion'),['NASA · 空气阻力','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/']],
 base:{v:16,angle:0,h:0,slope:-30,t:35,dragOn:0,diam:6.7,massG:58,cd:.47,rho:1.2},
 sets:[['基础 · 平抛落斜坡','将初速加倍，落点沿坡距离如何变化？',{}],['变式 · 上坡投掷','沿上坡方向发射，最优发射角是否仍是 45°？',{angle:51,slope:25,t:48}],['变式 · 下坡远投','同样的初速在下坡发射，靠近什么角度落点最远？',{angle:34,slope:-20}],['变式 · 高台起抛','从有高度的平台起飞，抛出点至落点的高度差如何求？',{h:5,slope:15,angle:9,v:18}]],
 draw(s){
  const p=projectile(s),{at,vx,end,z,L,H,normal,peak}=p,T=time(s,end),m=at(T),X=x=>L+x*z,Y=y=>H-y*z
  const a=s.angle*d,b=s.slope*d,x=X(m.x),y=Y(m.y),v=hypot(m.vx,m.vy),ox=L,oy=Y(s.h)
  let svg=row(21,30,'坡角 '+s.slope+'°',G)+txt(571,30,'沿坡落距 '+num(p.X/cos(b),' m'),I,21,'end')
  svg+=line(ox-32*cos(b),H+32*sin(b),X(p.X)+32*cos(b),Y(p.Y)-32*sin(b),I,3)
  svg+=arr(13,j=>line(X(j*p.X/12),Y(j*p.Y/12),X(j*p.X/12)-7,Y(j*p.Y/12)+13,G))
  svg+=line(ox,oy,ox,H,G,3)+line(ox,oy,X(p.X),oy,G,2,'5 6')
  const tr=u=>plot(75,w=>[X(at(w*u).x),Y(at(w*u).y)])
  svg+=path(tr(end),G,2,'none','5 6')+path(tr(T),C,3.2)+circ(X(p.X),Y(p.Y),5,I)
  svg+=line(x,y,x-z*m.d*sin(-b),y+z*m.d*cos(b),R,3,'5 5')
  svg+=arrow(x,y,x+52*m.vx/v,y-52*m.vy/v,B,3)+circ(x,y,9,C,W,3)
  let ex=ox+53*cos(a),ey=oy-53*sin(a)
  svg+=arrow(ox,oy,ex,ey,R,3)+handle('angle',ex,ey,R)
  svg+=chart(s,{T:end,y:333,h:127,caption:'离坡垂距 / m',curves:[[t=>max(0,at(t).d),R]],marks:[[peak,B],[normal,C]]})
  return {svg,read:[['时间',sec(T,3)],['水平位移',num(m.x,' m')],['离坡垂距',num(max(0,m.d),' m')],['速率',num(v,' m/s')],['水平速度',num(m.vx,' m/s')],['沿坡落距',num(p.X/cos(b),' m')],['阻力大小',r(m.F,4)+' N'],['阻力耗能',r(max(0,s.massG/1000*((s.v**2-v**2)/2+g*(s.h-m.y))),4)+' J']],note:s.dragOn?'静止空气中取球的正投影面积和恒定阻力系数。阻力与速度反向，按物理时间 1/240 秒步长用四阶龙格–库塔法积分，以首次接触斜面为终点。忽略旋转升力。最远角按当前允许的发射范围数值搜索。':'红虚线量到坡面所在直线。蓝标为最高点，绿标为垂距最大。忽略空气阻力，坡角 β 上坡为正。'+(s.h===0?'从坡面出发，最大垂距在飞行中点，沿坡射程最大时发射角为 45° + β/2。':'高台起抛时不能直接套用同起点的角度结论。'),formula:s.dragOn?'\\vec F_D=-\\tfrac12\\rho C_D A|\\vec v|\\vec v':'d_\\perp=(h+v_{0y}t-\\tfrac12gt^2)\\cos\\beta-v_{0x}t\\sin\\beta',controls:[range('slope','坡角',-35,30,1,'°'),range('h','起点竖直高度',0,10,.5,' m'),range('angle','发射仰角',s.h?0:max(0,s.slope+3),75,.5,'°'),range('v','初速',6,24,.5,' m/s'),pick('dragOn','空气阻力',['忽略','速度平方']),...(s.dragOn?[range('massG','球质量',20,400,1,' g'),range('diam','直径',2,12,.1,' cm'),range('rho','空气密度',0,1.5,.05,' kg/m³'),range('cd','阻力系数',.1,1.2,.01)]:[]),btn('peak','最高点'),btn('far','最远离坡面'),btn('land','落地前'),['button','best','设最远射程角',false]]}
 },
 action(s,k){let p=projectile(s);if(k==='best'){
   if(!s.dragOn&&!s.h){s.angle=45+s.slope/2;return}
   const rangeAt=angle=>projectile({...s,angle}).X
   let a=s.h?0:max(s.slope+3,0),b=75
   for(let i=0;i<16;i++){
    const u=(2*a+b)/3,v=(a+2*b)/3
    if(rangeAt(u)>rangeAt(v))b=v;else a=u
   }
   const u=Math.floor(a*2)/2,v=Math.ceil(b*2)/2
   s.angle=[u,u+.5,v].filter(x=>x<=75).sort((a,b)=>rangeAt(b)-rangeAt(a))[0]
  }else s.t=k==='land'?100:100*(k==='far'?p.normal:p.peak)/p.end},
 change(s){if(!s.h)s.angle=max(s.angle,s.slope+3,0)},
 pointer(s,k,x,y,phase){
   if(phase==='down'||!s.origin){let p=projectile(s);s.origin=[p.L,p.H-s.h*p.z]}
   s.angle=cl(round(2*atan2(s.origin[1]-y,max(1,x-s.origin[0]))/d)/2,s.h?0:max(0,s.slope+3),75)
   if(phase==='up')delete s.origin
 }
})

const belt=memo(['L','u','b','a','mu'],s=>{
 const A=s.a*d,mg=g*sin(A),f=s.mu*g*cos(A),parts=[],cap=12
 let x=0,v=s.u,t=0,distance=0,reason='观察到 12 秒',exited=false
 for(let j=0;j<4&&t<cap-1e-8;j++){
  const dv=s.b-v,stuck=abs(dv)<1e-7&&abs(mg)<=f+1e-7
  const friction=stuck?mg:f*(abs(dv)<1e-7?Math.sign(mg):Math.sign(dv)),a=friction-mg
  let dt=cap-t
  if(abs(a)>1e-8&&dv/a>1e-7)dt=min(dt,dv/a)
  for(let target of [0,s.L]){
   const delta=v*v+2*a*(target-x)
   if(delta< -1e-7)continue
   let roots=abs(a)>1e-8?[(-v-safe(delta))/a,(-v+safe(delta))/a]:abs(v)>1e-8?[(target-x)/v]:[]
   for(let z of roots)if(z>1e-8&&z<=dt+1e-8){dt=z;reason=target?'到达右端':'返回左端';exited=true}
  }
  parts.push({x,v,t,distance,dt,a,friction,stuck})
  let shift=v*dt+.5*a*dt*dt
  x+=shift;v+=a*dt;distance+=abs(shift-s.b*dt);t+=dt
  if(exited)break
 }
 const at=time=>{
  let p=parts[0]
  for(let q of parts)if(time>=q.t-1e-9)p=q
  let dt=cl(time-p.t,0,p.dt),shift=p.v*dt+.5*p.a*dt*dt
  return {...p,x:p.x+shift,v:p.v+p.a*dt,dist:p.distance+abs(shift-s.b*dt)}
 }
 return {parts,at,end:t,reason,exited,f}
})
register({
 id:'exbelt',title:'传送带会把物块送到哪一端？',ask:'物块和传送带速度相等之后，一定会一起匀速运动吗？',
 hint:'点皮带反转方向，或拖速度图回看。比较物块相对地面的位移和相对皮带的滑动距离。',height:491,
 pattern:/传送带|摩擦力|相对运动|牛顿定律|牛顿第二定律|功能关系|动能定理|摩擦生热/,
 refs:[open('摩擦力','6-2-friction'),open('功与能量','7-3-work-energy-theorem')],
 base:{L:10,u:1,b:4,a:0,mu:.3,t:43,m:2},
 sets:[['基础 · 同向加速','物块追上带速后，水平面上还需要摩擦力吗？',{}],['变式 · 快块慢带','如果物块比皮带快，摩擦力朝哪边？',{u:6,b:2,L:14}],['变式 · 逆向折返','从哪一端离开？相对滑动距离能否只看物块位移？',{u:4,b:-3,L:9}],['变式 · 斜带追上又分离','物块追上带速后仍不能一起上行，要多大的摩擦因数才不下滑？',{a:25,u:6,b:2,L:13,mu:.23}]],
 draw(s){
  const {at,end,reason,parts,f}=belt(s),T=time(s,end),q=at(T),A=s.a*d,l=356,z=l/s.L,dx=q.x*z,b=s.b
  let svg=row(22,31,'右端为正 · '+(s.a?'上坡 '+s.a+'°':'水平'),G)+txt(578,31,T>=end-1e-8?reason:q.stuck?'同速不滑动':'相对滑动',I,22,'end')
  let track=box(-18,0,l+36,36,I,'#e6eceb',18)
  let off=((b*T*z)%24+24)%24
  track+=arr(18,j=>{let x=j*24+off;return x<l-8?line(x,1,x+8,1,C,4):''})
  track+=arr(2,j=>{let x=j*l,p=b*T*z/16;return circ(x,18,15,I,W)+arr(3,k=>line(x,18,x+13*cos(p+k*TAU/3),18+13*sin(p+k*TAU/3),C,2.6))})
  track+=box(dx-19,-34,38,34,I,F,4)
  track+=arrow(dx,-49,dx+cl(7*q.v,-52,52),-49,C,3)
  track+=arrow(dx,-6,dx+cl(9*q.friction,-49,49),-6,R,3.5)
  track+=hit('belt',box(-18,-3,l+36,43,'none','transparent'))
  svg+=rotate(300-l*cos(A)/2,175+l*sin(A)/2,-s.a,track)+txt(300+(dx-l/2)*cos(A)-17*sin(A),181-(dx-l/2)*sin(A)-17*cos(A),'物',I,19)
  svg+=chart(s,{T:end,y:336,h:112,caption:'速度 / (m·s⁻¹)',curves:[[t=>at(t).v,C,'物块'],[()=>b,B,'皮带']],marks:parts.slice(1).map(p=>[p.t,R])})
  const note=(q.stuck?'同速后静摩擦力平衡沿坡重力分量。':abs(q.friction)<1e-7?'此时摩擦力为零。':'红箭头为摩擦力，方向与相对滑动方向相反。')+' 模型取动摩擦因数等于最大静摩擦因数，皮带恒速。正方向沿皮带向右。'+(parts.length>1?'竖虚线标出同速时刻。':'')
  return {svg,read:[['时间',sec(T)],['距左端',num(q.x,' m')],['相对滑距',num(q.dist,' m')],['摩擦生热',num(s.m*f*q.dist,' J')]],note,formula:'Q=\\mu mg\\cos\\alpha\\,s_{\\rm rel}',controls:[range('b','皮带速度',-6,6,.5,' m/s'),range('u','物块初速',.5,8,.5,' m/s'),range('a','坡角',0,25,1,'°'),range('mu','摩擦因数',.05,.7,.01),range('m','物块质量',1,5,.5,' kg'),range('L','带长',4,16,.5,' m'),btn('flip','皮带反转'),['button','same','同速时刻',parts.length<2],btn('end','观察终点')]}
 },
 pointer(s,k,x,y,p){if(p==='down'){s.b=-s.b;s.t=0}},
 action(s,k){let p=belt(s);if(k==='flip'){s.b=-s.b;s.t=0}else s.t=k==='same'&&p.parts.length>1?p.parts[1].t/p.end*100:100}
})
function rail(s){
 const {m,L,H,F,v,R}=s,k=(L*H)**2/R,tau=k?m/k:Infinity,u=k?F/k:0
 const end=k?cl(5*tau,1.4,14):6
 function at(t){
  let z=k?u+(v-u)*exp(-t/tau):v+F*t/m,x=k?u*t+(v-u)*tau*(-Math.expm1(-t/tau)):v*t+.5*F*t*t/m
  return {x,v:z,emf:H*L*z,I:H*L*z/R,Q:max(0,F*x-.5*m*(z*z-v*v)),force:-k*z}
 }
 let zero=v*at(end).v<0?(k?tau*log((u-v)/u):-m*v/F):null
 const a=at(end).x,b=zero?at(zero).x:0,low=min(0,a,b),high=max(0,a,b),scale=344/max(.1,high-low)
 return {at,k,end,u,tau,zero,X:x=>174+(x-low)*scale}
}
register({
 id:'exrail',title:'导体棒为什么不再加速？',ask:'水平导轨上的导体棒受恒力，为什么速度能趋向稳定？反转磁场又会怎样？',
 hint:'点磁场区反转磁场。拖速度曲线，观察棒中电流、安培力和焦耳热。再把外力调为零。',height:484,
 pattern:/电磁感应|切割磁感线|楞次定律|安培力|导体棒|动生电动势|磁通量/,
 refs:[open('动生电动势','13-3-motional-emf',2),open('楞次定律','13-2-lenzs-law',2)],
 base:{m:.5,L:1,H:1,F:2,v:0,R:1,t:30},
 sets:[['基础 · 恒力启动','在电路闭合时，怎样从受力关系找出最终稳定速度？',{}],['变式 · 磁阻制动','撤去外力后，哪部分能量转化为焦耳热？',{F:0,v:5,H:1.5}],['变式 · 反向发射','棒先向左，哪一刻电流为零？零电流时加速度为零吗？',{v:-4,F:1.5}],['变式 · 匀速发电','反转磁场后，电流方向和安培力方向各如何变化？',{v:4,F:2,R:2}]],
 draw(s){
  const {at,k,end,u,tau,zero,X}=rail(s),T=time(s,end),q=at(T),px=X(q.x),h=51+s.L*16,A=156-h,D=156+h
  let svg=row(20,30,s.H>0?'×  磁场向里':s.H<0?'⊙  磁场向外':'磁场为零',I,21)+txt(574,30,'平滑导轨 · 位移自动缩放',G,19,'end')
  svg+=box(122,A,442,D-A,'none','#f4f8f7')
  if(s.H)svg+=arr(9,j=>arr(3,i=>{let x=149+48*j,y=156+(i-1)*37;return s.H>0?line(x-5,y-5,x+5,y+5,'#92ada7')+line(x-5,y+5,x+5,y-5,'#92ada7'):circ(x,y,7,'#92ada7','none')+circ(x,y,1.5,'#92ada7')}))
  svg+=line(88,A,559,A,I,3)+line(88,D,559,D,I,3)+line(88,A,88,130)+box(77,130,22,52,I,W)+line(88,182,88,D)+txt(40,163,s.R+' Ω',I,19)
  svg+=line(X(0),A-9,X(0),D+13,G,2,'4 5')+box(px-6,A-8,12,D-A+16,I,'#c8d3d0',3)
  if(abs(q.I)>.0001)svg+=arrow(px,156+30*Math.sign(q.I),px,156-30*Math.sign(q.I),B,4)
  let mag=max(abs(s.F),abs(q.force),.001),force=cl(q.force*61/mag,-56,56)
  svg+=arrow(px,127,px+58*s.F/mag,127,C,4)+arrow(px,182,px+force,182,R,4)
  svg+=txt(326,264,'外力',C)+txt(433,264,'安培力',R)+txt(543,264,'电流',B)
  svg+=hit('reverse',box(118,A,448,D-A,'none','transparent'))
  svg+=chart(s,{y:319,h:120,T:end,caption:'速度 / (m·s⁻¹)',curves:[[t=>at(t).v,C]],guide:k?[[u,B]]:[],marks:zero?[[zero,R]]:[]})
  const note=(k?'稳定速度 '+num(u,' m/s')+'，安培力总阻碍相对运动。':'磁场为零，无感应电流，棒只受水平外力。')+' 向右、沿棒向上、磁场向里取正。忽略自感、摩擦与导轨电阻，电阻固定。'
  return {svg,read:[['时间',sec(T)],['速度',num(q.v,' m/s')],['感应电流',num(q.I,' A')],['累计焦耳热',num(q.Q,' J')]],note,formula:'I=\\frac{BLv}{R},\\quad ma=F-\\frac{B^2L^2}{R}v',controls:[range('F','外力',-3,3,.1,' N'),range('v','初速',-6,6,.5,' m/s'),range('H','磁场',-2,2,.1,' T'),range('m','质量',.2,1,.1,' kg'),range('L','轨距',.5,1.5,.1,' m'),range('R','电阻',.5,3,.1,' Ω'),btn('flip','反转磁场'),['button','zero','速度为零',!zero],btn('end','观察终点')]}
 },
 pointer(s,k,x,y,p){if(p==='down')s.H=-s.H},
 action(s,k){const p=rail(s);if(k==='flip')s.H=-s.H;else s.t=k==='zero'&&p.zero?100*p.zero/p.end:100}
})

const earthRadius=6378,GM=398600.436
const orbit=memo(['h','q'],s=>{
 let R=earthRadius+s.h,q=s.q,e=q*q-1,p=R*(1+e),h=sqrt(p*GM),vc=sqrt(GM/R)
 let hit=e<0&&p/(1-e)<=earthRadius,clip=e>=1||(e>0&&p/(1-e)>5*R),limit=hit?acos(cl((p/earthRadius-1)/e,-1,1)):clip?acos(cl((p/(5*R)-1)/e,-1,1)):TAU
 const radius=a=>p/(1+e*cos(a)),table=integral(limit,a=>radius(a)**2/h,480),end=table.duration
 const pos=a=>{
   let rr=radius(a),vx=-sin(a)*GM/h,vy=(e+cos(a))*GM/h
   return {x:rr*cos(a),y:rr*sin(a),vx,vy,v:hypot(vx,vy),rr,a}
 }
 const at=t=>pos(table.at(t))
 let A=-earthRadius,D=earthRadius,B=-earthRadius,F=earthRadius
 for(let i=0;i<=150;i++){let m=pos(limit*i/150);A=min(A,m.x);D=max(D,m.x);B=min(B,m.y);F=max(F,m.y)}
 const z=min(305/(D-A),217/(F-B)),X=x=>194+z*(x-.5*(A+D)),Y=y=>164-z*(y-.5*(B+F))
 return {R,q,e,p,h,vc,hit,clip,limit,pos,at,end,z,X,Y}
})
register({
 id:'exorbit',title:'给卫星一次切向加速',ask:'同一高度上，速度稍慢、恰好绕圆和超过逃逸速度时会发生什么？',
 hint:'拖动速率图回看轨道。把初速与圆轨道速度之比从 1 调大，比较相同时间内扫过的扇形。',seconds:13,height:503,
 pattern:/天体|开普勒|万有引力|宇宙速度|卫星|行星运动|同步轨道|变轨|航天/,
 refs:[open('轨道和能量','13-4-satellite-orbits-and-energy'),open('开普勒定律','13-5-keplers-laws-of-planetary-motion'),['JPL · 引力参数','https://ssd.jpl.nasa.gov/sats/phys_par/'],['NASA · 地球数据','https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html']],
 base:{h:400,q:1,t:20},
 sets:[['基础 · 近地圆轨道','把轨道升高，维持圆周运动需要的速率增大还是减小？',{}],['变式 · 椭圆变轨','加速后初始位置是哪一个拱点？卫星到达远地点时速率如何变化？',{q:1.2,t:48}],['变式 · 减速降轨','从 400 km 高度切向减速，新的轨迹是否碰到地表？',{q:.9}],['变式 · 逃逸边界','比较初速比 1.40 和 √2。屏幕显示的轨迹没闭合，就一定能逃逸吗？',{q:Math.SQRT2}]],
 draw(s){
  const {X,Y,at,pos,end,limit,z,vc,e,hit:crash,clip}=orbit(s),T=time(s,end),m=at(T)
  const state=crash?'将交地表':abs(e)<1e-8?'圆轨道':abs(e-1)<1e-8?'抛物线逃逸':e>1?'双曲线逃逸':'椭圆轨道'
  let svg=txt(187,30,'地心惯性系 · 忽略阻力',G,19)
  const curve=(a,b)=>plot(95,t=>{let v=pos(a+t*(b-a));return [X(v.x),Y(v.y)]})
  svg+=path(curve(0,limit),G,2,'none','6 5')
  const u=end/10,area=k=>path('M'+X(0)+' '+Y(0)+curve(at(k*u).a,at((k+1)*u).a).replace('M','L')+'Z',C,1.4,F)
  svg+=circ(X(0),Y(0),z*earthRadius,B,'#e5eff7',2.2)+'<g opacity=".8">'+area(0)+area(4)+'</g>'+circ(X(0),Y(0),z*earthRadius,B,'none',2)+circ(X(0),Y(0),3,B)
  svg+=path(curve(0,m.a),C,3.5)+line(X(0),Y(0),X(m.x),Y(m.y),G,2,'5 5')
  svg+=arrow(X(m.x),Y(m.y),X(m.x)+34*m.vx/m.v,Y(m.y)-34*m.vy/m.v,R,3)+circ(X(m.x),Y(m.y),8,I,W,3)
  svg+=row(390,68,state,C,24)+row(390,111,'圆轨道速率',G,19)+row(390,143,num(vc,' km/s'),I,23)+row(390,194,'逃逸速率',G,19)+row(390,226,num(Math.SQRT2*vc,' km/s'),I,23)
  svg+=txt(300,304,(crash?'模拟至首次接触地表':clip?'截到初始地心距的 5 倍':'一圈约 '+r(end/60,1)+' 分钟')+'　·　红箭头为速度方向',I,19)
  const unit=end>=12000?3600:60
  svg+=chart(s,{T:end/unit,y:355,h:105,caption:'速率 / (km·s⁻¹)',unit:'时间 / '+(unit===60?'min':'h'),curves:[[t=>at(t*unit).v,C]]})
  return {svg,read:[['初速',num(s.q*vc,' km/s')],['经过时间',num(T/60,' min')],['距地高度',r(m.rr-earthRadius,1)+' km'],['当前速率',num(m.v,' km/s')]],note:'两段浅绿扇形用时相同，扫过的面积相等。理想球形地球，半径 6378 km，仅计引力。初速度沿切向，轨道是否逃逸看机械能，画面边界不决定轨道类型。',formula:'v_c=\\sqrt{\\frac{GM}{r_0}},\\quad v_{\\rm esc}=\\sqrt{2}\\,v_c',controls:[range('h','起始高度',200,36000,1,' km'),range('q','初速 / 圆轨道速率',.65,1.6,.01),btn('circle','恢复圆轨道'),btn('escape','取 √2 倍'),btn('sync','赤道同步圆轨道'),btn('end','本段终点')]}
 },
 action(s,k){if(k==='end')s.t=100;else{s.t=12;s.q=k==='escape'?Math.SQRT2:1;if(k==='sync')s.h=35786}}
})
const drive=memo(['F','m','P','f','v','mode'],s=>{
 let a=(s.F-s.f)/s.m,U=s.P/s.f,c=s.mode?s.v:s.P/s.F,t0=s.mode?0:c/a,x0=.5*a*t0*t0
 const span=cl(2.6*U*s.m/s.f,9,100),end=span+t0
 const elapsed=v=>s.m/s.f*(U*log((U-c)/(U-v))-(v-c))
 function at(t){
  if(t<t0)return {v:a*t,a,x:.5*a*t*t,F:s.F,P:s.F*a*t}
  let T=t-t0,lo=c,hi=U
  if(abs(c-U)<1e-6)return {x:x0+U*T,v:U,P:s.P,F:s.f,a:0}
  for(let i=0;i<46;i++){
   let v=(lo+hi)*.5
   if(elapsed(v)>T)hi=v;else lo=v
  }
  let v=(lo+hi)*.5,F=s.P/v
  return {v,F,a:(F-s.f)/s.m,x:x0+(s.P*T-.5*s.m*(v*v-c*c))/s.f,P:s.P}
 }
 return {at,U,c,t0,end,xmax:at(end).x}
})
register({
 id:'expower',title:'汽车怎样从启动过渡到恒功率？',ask:'发动机达到额定功率后，速度为什么还能增加？牵引力和加速度怎样变化？',
 hint:'拖动下方曲线比较启动前后。调整额定功率或阻力，看看它们怎样影响极限速度。',height:497,
 pattern:/功与功率|瞬时功率|汽车启动|机车启动|牵引力|额定功率|恒功率|动能定理/,
 refs:[open('功率','7-4-power'),open('功与动能定理','7-3-work-energy-theorem')],
 base:{m:2,P:60,F:6,f:2,t:14,v:8,mode:0,plot:0},
 sets:[['基础 · 先恒力后恒功率','达到额定功率时，速度和牵引力有没有突变？',{}],['变式 · 非零初速恒功率','相同的功率下，速度增加一倍时，牵引力怎样变化？',{mode:1,plot:1,t:10}],['变式 · 加重车身','质量翻倍会改变极限速度吗？比较两辆车到达同一速度的时间。',{m:4}],['变式 · 增大阻力','阻力增加后，转折速度、极限速度分别怎样变？',{f:3,P:60}]],
 draw(s){
  const {U,t0,at,c,end,xmax}=drive(s),T=time(s,end),m=at(T),x=61+469*m.x/xmax
  const j=s.plot,ys=['v','F','P','a'],unit=['速率 / (m·s⁻¹)','牵引力 / kN','功率 / kW','加速度 / (m·s⁻²)']
  let svg=row(22,33,T<t0?'恒牵引力阶段':'恒功率阶段',C,22)+txt(572,33,'路程 '+num(m.x,' m'),G,19,'end')
  svg+=line(23,148,576,148,I,3)+arr(18,j=>line(30+j*31,148,21+j*31,162,G,2))
  svg+=car(x,148,0,F)+arrow(x,91,x+min(57,m.F*5),91,C,4)+arrow(x,102,x-min(49,s.f*5),102,R,3.5)
  svg+=row(24,199,'牵引力 '+num(m.F,' kN'),C)+row(349,199,'阻力 '+num(s.f,' kN'),R)
  svg+=row(23,246,'实际功率',G)+box(131,228,304,19,L,W)+box(131,228,304*min(1,m.P/s.P),19,'none',B)+txt(577,246,num(m.P,' kW'),I,20,'end')
  svg+=chart(s,{T:end,y:315,h:132,caption:unit[j],curves:[[t=>at(t)[ys[j]],C]],marks:t0?[[t0,R]]:[],hi:j===0?U:0,guide:j===0?[[U,B]]:[]})
  let msg=s.mode?'从给定非零初速开始，假设发动机能提供初始所需牵引力。':'红虚线是功率达到额定值的时刻，切换速度为 '+num(c,' m/s')+'。'
  return {svg,read:[['时间',sec(T)],['速度',num(m.v,' m/s')],['加速度',num(m.a,' m/s²')],['极限速度',num(U,' m/s')]],note:msg+' 水平直路，阻力大小恒定。极限速度是理论渐近值。车在画面中的位置按本组总路程缩放。',formula:'P=Fv,\\qquad a=\\frac{F-f}{m},\\qquad v_m=\\frac{P}{f}',controls:[pick('mode','启动方式',['先恒力','恒功率']),pick('plot','纵轴',['速度','牵引力','功率','加速度']),range('m','质量',1,5,.5,' t'),range('P','额定功率',30,90,5,' kW'),range('f','恒定阻力',1,3,.1,' kN'),s.mode?range('v','起始速度',3,10,.5,' m/s'):range('F','起步牵引力',4,9,.5,' kN'),['button','break','查看转折点',!t0],btn('end','长时间后')]}
 },
 action(s,k){let p=drive(s);s.t=k==='break'?100*p.t0/p.end:100}
})

const capacity=(s,f)=>{
 const D=s.mode===0?4+f*(s.gap-4):4,overlap=s.mode===1?1-f*(1-s.cover/100):1,portion=s.mode===2?f:0
 const C0=.8854*s.area/4,C=C0*4/D*overlap*(1+portion*(s.er-1)),V=s.open?s.volt*C0/C:s.volt,Q=C*V/1000
 return {D,overlap,portion,C,V,Q,E:V/D,C0,rel:[C/C0,V/s.volt,(V/D)*4/s.volt,C*V/(C0*s.volt)]}
}
register({
 id:'excap',title:'断开电源再移动极板',ask:'将两板拉远，电压、场强和电容会同步变化吗？换成断电状态再测一次。',height:506,seconds:8,
 hint:'点左侧开关切换约束，拖动右侧圆点完成操作。也可改成错开极板或插入电介质。',timeLabel:'移动进度',
 pattern:/平行板|电容|电介质|电场强度|静电场|场强和电势|电势差/,
 refs:[open('电容器和电容','8-1-capacitors-and-capacitance',2),open('电介质与电容','8-4-capacitor-with-a-dielectric',2),open('储能','8-3-energy-stored-in-a-capacitor',2)],
 base:{open:0,mode:0,area:100,gap:8,cover:40,er:3,volt:60,t:50,plot:2},
 sets:[['基础 · 恒压拉开','保持电压不变，板距增加一倍时，电容与场强如何变？',{}],['变式 · 断电拉开','电荷量保持不变，为什么场强几乎不变？',{open:1}],['变式 · 错开极板','保持板距不变，正对面积减小时，哪一项会增大？',{open:1,mode:1,plot:1}],['变式 · 插入介质','两板间逐步填入电介质，电容如何变化？试试接通电源。',{open:1,mode:2,plot:0}]],
 draw(s){
  const {D,overlap,portion,C:cap,Q,E,V,rel}=capacity(s,s.t/100),width=240,offset=(1-overlap)*width,a=146+offset,b=386,H=243,Dy=H-21*D
  let svg=row(22,29,s.open?'充电后断开 · 电荷量不变':'始终接通 · 电压不变',I,21)+txt(574,29,'初始 '+s.volt+' V',G,20,'end')
  svg+=line(51,119,51,145)+line(29,145,73,145,I,3)+line(39,160,63,160,I,4)+txt(88,151,'+',R,23)+line(51,160,51,H)+line(51,H,146,H)
  svg+=line(51,75,51,63)+line(51,63,106,63)+line(106,63,106,Dy)+line(106,Dy,a,Dy)+line(51,118,s.open?83:51,s.open?89:75,C,4)+circ(51,118,5,C,W)+circ(51,75,5,C,W)
  svg+=box(a,Dy+5,b-a,H-Dy-10,'none','#f1f6f7')
  if(portion)svg+=box(b-width*portion,Dy+6,width*portion,H-Dy-12,B,'#c9dcec')
  let N=max(2,round(overlap*6))
  svg+=arr(N,j=>{let x=a+(b-a)*(j+.5)/N;return arrow(x,Dy+9,x,H-9,C,2.2)+txt(x,Dy-10,'+',R,22)+txt(x,H+24,'−',B,22)})
  svg+=box(a,Dy-5,width,10,I,R,3)+box(146,H-5,width,10,I,B,3)
  if(s.mode===0)svg+=txt(496,132,'板距',G)+txt(496,173,num(D,' mm'),I,25)+handle('gap',399,Dy,R)
  else if(s.mode===1)svg+=txt(324,78,'正对面积 '+num(overlap*s.area,' cm²'),G)+handle('area',a+width,Dy,R)
  else svg+=txt(446,95,'填入 '+r(portion*100)+'%',B)+txt(473,193,'εᵣ = '+s.er,G)+handle('fill',b-width*portion,201,B)
  svg+=hit('switch',box(14,53,90,80,'none','transparent'))
  const n=['电容','电压','场强','电荷量'][s.plot]
  svg+=chart(s,{T:100,y:335,h:123,caption:n+' / 初值',unit:'进度 / %',curves:[[t=>capacity(s,t/100).rel[s.plot],C]],guide:[[1,B]],hi:1})
  let msg=s.mode===0?'初始板距 4 mm。场强取电压除以板距。':s.mode===1?'仅正对部分计入有效面积。':'介质填满插入区域的板间厚度，空气和介质区域可看成并联。'
  return {svg,read:[['电容',num(cap,' pF')],['电压',num(V,' V')],['场强',num(E,' kV/m')],['电荷量',num(Q,' nC')]],note:msg+' 比较两种初始接线方式，切换时用同一初始状态重算。忽略边缘效应、漏电和击穿。图中箭头只标方向。',formula:'C=\\frac{\\varepsilon S}{d},\\qquad Q=CU,\\qquad E=\\frac Ud',controls:[pick('open','电源状态',['保持接通','充电后断开']),pick('mode','操作',['改变间距','错开极板','插入介质']),pick('plot','纵轴',['电容','电压','场强','电荷量']),...(s.mode===0?[range('gap','最终间距',1,8,.5,' mm')]:s.mode===1?[range('cover','最终正对比例',25,100,5,'%')]:[range('er','相对介电常数',1,6,.5)]),range('area','极板面积',50,200,10,' cm²'),range('volt','初始电压',10,100,5,' V'),btn('end','完成移动')]}
 },
 pointer(s,k,x,y,p){
  if(k==='switch'){if(p==='down')s.open=1-s.open;return}
  s.t=cl(k==='fill'?(386-x)/2.4:k==='area'?((x-386)/2.4)/(1-s.cover/100||1):((243-y)/21-4)*100/(s.gap-4||1),0,100)
 },
 action(s){s.t=100}
})
})()

