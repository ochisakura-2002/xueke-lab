;(function(){
'use strict'
const {sin,cos,abs,min,max,PI,sqrt}=Math,K='#193236',A='#096e62',B='#285e95',R='#b24b2e',G='#637574',L='#bad3cf',f=(x,n=2)=>+x.toFixed(n),lim=(x,l,h)=>max(l,min(h,x)),seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const line=(x,y,u,v,c=K,w=2.3,d='none')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'" stroke-linecap="round"/>'
const text=(x,y,t,c=K,n=19,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+n+'" text-anchor="'+a+'">'+t+'</text>'
const dot=(x,y,r,c=K,b='white')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+b+'" stroke-width="2.5"/>'
const rect=(x,y,w,h,c=L,b='white')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+b+'" stroke="'+c+'" stroke-width="1.8"/>'
const path=(d,c,w=2.6,b='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+b+'" stroke-linejoin="round"/>'
const hit=(k,s)=>'<g data-hit="'+k+'">'+s+'</g>',arrow=(x,y,u,v,c)=>{let d=Math.hypot(x-u,y-v);if(!d)return '';let a=min(12,d*.5)/d,b=(u-x)*a,h=(v-y)*a;return line(x,y,u,v,c,3)+line(u,v,u-b+h*.45,v-h-b*.45,c,3)+line(u,v,u-b-h*.45,v-h+b*.45,c,3)}
const rng=(k,n,l,h,a=1,u='')=>['range',k,n,l,h,a,u],btn=(k,t)=>['button',k,t],choice=(k,t,...opts)=>['choose',k,t,opts]
const head=(a,b)=>text(20,29,a,K,20,'start')+text(580,29,b,G,17,'end')+line(18,43,582,43,L,1.3)
const dual=(x,y,t,w,c=A)=>rect(x,y,480,18,'none','#edf3f1')+rect(x,y,max(.001,480*w),18,'none',c)+text(x,y-11,t,c,19,'start')
const wave=(x,y,w,h,n,t,c)=>path(seq(320,i=>(i?'L':'M')+f(x+i*w/319,1)+' '+f(y-h*sin(2*PI*(i*n/319-t)),1)),c)
const qa=[
 ['光电效应','调整频率，找出甲能逸出而乙还不能的区间。固定频率，只提高光强会怎样？',{nu:6,W:2,W2:3,power:3}],
 ['氢原子跃迁','氢原子已处在 n = 20 的激发态，从这里电离还需要 13.6 eV 吗？',{n:20,m:2,ion:1}],
 ['核钟与激光','2026 广东高考第 1 题。已知能级差 1.3 × 10⁻¹⁸ J，怎样求出激光频率与真空波长？',{de:1.3,power:3}],
 ['跨介质波长','2023 广东高考第 4 题。频率为 1.5 MHz 的超声波进入水中，波长能达到 1 m 吗？',{nu:1.5,v1:340,v2:1500}],
 ['声呐回声','已知发出脉冲到收到回声的时间，为什么还要除以 2？',{d:150,v:1500}],
 ['多普勒','声源和接收者逐渐远离，接收频率变大还是变小？只提高声源振幅呢？',{u:-30,v:0,nu:500,power:2}],
 ['声音与距离','改变振幅、频率、距离，观察波形和接收强度。音调和响度有什么不同？',{nu:440,power:3,d:3}]
]
const ka=[
 ['变速直线','2026 广东高考第 4 题。跑者从静止出发，先加速再减速到零。拖动峰顶，在 3 s 时检验速度和加速度。',{T:5,D:20,up:4,t:3}],
 ['竖直上抛','向上为正。在最高点速度为零，为什么速度图线的斜率仍然不为零？',{u:15,g:10}],
 ['共同下落','水平飞出的小球和正前方同时释放的目标，竖直位移始终相同吗？',{u:12,L:12,h:10,g:10}],
 ['相对运动','同向运动时，换到前车上看，另一辆车朝哪边走？再切换到路边观察。',{u:10,v:6,ref:1}],
 ['对称绳结','两绳与竖直方向都夹 30° 时，每根绳承担的拉力是重力的一半吗？',{angle:30,F:100}]
]
const emit=a=>a.map(([n,t],i)=>[n,'p'+i,t]),init=(a,i=0)=>({_case:i,running:false,t:0,...a[i][2]})
function set(a,s,k){if(k[0]!=='p')return;for(let x of Object.keys(s))delete s[x];Object.assign(s,init(a,+k.slice(1)))}
function qdraw(s){
 let i=s._case,t=s.t,z='',controls=[],note,formula,read,status
 if(i===0){
  let E=.41356677*s.nu
  z=head('相同频率，照射两种金属','粒子数量仅示意')
  ;[s.W,s.W2].forEach((w,j)=>{
   let y=130+j*162,k=max(0,E-w),yes=E>=w
   z+=text(30,y-47,(j?'乙':'甲')+'　逸出功 '+w+' eV',K,20,'start')+text(562,y-47,yes?'达到阈值':'低于阈值',yes?A:R,19,'end')
   z+=rect(271,y-32,34,74,G,'#d7dfdc')
   z+=seq(s.power,j=>{let p=(t+j/s.power)%1;return wave(48+160*p,y,49,8,1+s.nu/4,t,R)})
   if(k>0)z+=seq(s.power,j=>{let p=(t*sqrt(k)*.7+j/s.power)%1;return dot(315+p*227,y+(j%3-1)*p*29,6,A,A)})
   z+=text(148,y+61,'光子 '+f(E,3)+' eV',R,18)+text(425,y+61,yes?'最大动能 '+f(k,3)+' eV':'无光电子',A,18)
  })
  controls=[rng('nu','光频率',1,14,.1,' ×10¹⁴ Hz'),rng('power','相对光强',1,6),rng('W','甲逸出功',1,5,.1,' eV'),rng('W2','乙逸出功',1,5,.1,' eV')]
  read=[['光子能量',f(E,3)+' eV'],['甲最大动能',E>=s.W?f(E-s.W,3)+' eV':'未逸出'],['乙最大动能',E>=s.W2?f(E-s.W2,3)+' eV':'未逸出']]
  formula='K_{\\max}=h\\nu-W';status='每个光子单独提供能量，能否逸出先看频率。'
  note='单光子模型中，逸出功就像一道门槛。若 hν 小于逸出功，增加光强仍不能越过门槛。频率一定且已经超过阈值时，提高光强主要增加单位时间内发出的光电子数。动画只表示趋势。'
 }else if(i===1||i===2){
  let a=i===1?-13.6/s.n**2:0,b=i===1?s.ion?0:-13.6/s.m**2:s.de,d=abs(b-a),hz=i===1?d/4.135667696e-15:d*1e16/6.6,nm=hz?3e17/hz:0
  let up=b>a
  z=head(i===1?'氢原子 · 能级差':'原子核 · 光子能量','两条能级线为示意')
  let label=(x,end)=>i===1?(end&&s.ion?'电离极限':('n = '+(end?s.m:s.n)))+'　'+f(x,5)+' eV':end?'激发态':'基态'
  z+=line(46,121,550,121,A,3)+line(46,300,550,300,K,3)+text(50,96,up?label(b,true):label(a,false),A,20,'start')+text(50,337,up?label(a,false):label(b,true),K,20,'start')
  if(d){
   let y1=up?300:121,y2=up?121:300
   z+=arrow(182,y1,182,y2,B)+dot(182,y1+(y2-y1)*min(1,(t%2)*.8),8,B,B)
   z+=wave(251,209,264,12*(s.power||2)/2,3+min(10,hz/3e14),up?-t:t,R)
   z+=text(390,269,up?'吸收光子':'放出光子',R,20)
  }
  status=!d?'两个能级相同，不发生跃迁。':i===1&&s.ion?'从当前激发态到电离极限，求最小光子能量。':'能量差越大，所需光子的频率越高，波长越短。'
  controls=i===1?[rng('n','初态 n',1,30),choice('ion','终态','另一个束缚态','电离极限'),...(s.ion?[]:[rng('m','终态 m',1,30)])]:[rng('de','核能级差',.1,3,.1,' ×10⁻¹⁸ J'),rng('power','相对光强',1,6)]
  read=[['能级差',f(d,5)+(i===1?' eV':' aJ')],['光子频率',d?hz.toExponential(2)+' Hz':'—'],['真空波长',d?f(nm,2)+' nm':'—']]
  formula=i===1?'E_n=-13.6\\,\\mathrm{eV}/n^2':'\\nu=\\frac{\\Delta E}{h},\\quad \\lambda=\\frac{hc}{\\Delta E}'
  note=i===1?'氢原子能级由主量子数 n 决定。束缚态能量为负，电离极限为零。两态之差的绝对值等于光子能量。n = 20 时，最小电离能为 0.034 eV，阈值波长约 36.5 μm，属红外波段。':'按题中 h = 6.6 × 10⁻³⁴ J·s、c = 3.0 × 10⁸ m/s 计算。1 aJ 等于 10⁻¹⁸ J。光强改变并不改变单个光子的能量。默认频率约 1.97 × 10¹⁵ Hz，波长约 1.52 × 10⁻⁷ m。'
 }else if(i===3){
  let a=s.v1/s.nu/1000,b=s.v2/s.nu/1000,span=2.5*max(a,b)
  z=head('两侧介质 · 同一波源','同一横向距离')
  for(let j=0;j<2;j++){
   let y=127+j*163,h=j?b:a
   z+=text(24,y-51,(j?'介质乙':'介质甲')+'　'+(j?s.v2:s.v1)+' m/s',K,19,'start')+line(30,y,570,y,L)+wave(30,y,540,35,span/h,t*s.nu,j?A:B)
   z+=line(30,y+53,30+540*h/span,y+53,R,3)+text(560,y+61,'λ = '+f(h,4)+' mm',R,18,'end')
  }
  controls=[rng('nu','波源频率',.1,3,.1,' MHz'),rng('v1','甲波速',300,2000,10,' m/s'),rng('v2','乙波速',300,2000,10,' m/s')];status='红色短线长为一个波长。时间已放慢。'
  read=[['频率',s.nu+' MHz'],['甲波长',f(a,4)+' mm'],['乙波长',f(b,4)+' mm']]
  formula='\\lambda=v/f';note='一个周期里，波前走过的距离就是一个波长。在静止介质的固定分界面两侧，振动节奏由同一波源决定。1500 m/s 除以 1.5 × 10⁶ Hz 得 0.001 m，也就是 1 mm。'
 }else if(i===4){
  let T=2*s.d/s.v,x=(t%4)/4,y=104+(1-abs(2*x-1))*210
  z=head('超声脉冲 · 往返一次','轨迹按时间放慢')+rect(64,96,472,220,'none','#e5f3f5')+rect(215,64,170,39,K,'#fff')+text(300,90,'发射与接收')+line(54,316,546,316,K,4)+seq(21,i=>line(65+i*23,316,55+i*23,325,G,1.5))
  z+=arrow(246,115,246,303,B)+arrow(352,303,352,115,R)+dot(x<.5?246:352,y,9,x<.5?B:R,x<.5?B:R)+text(441,226,s.d+' m',K,20)+text(300,361,x<.5?'正在传向目标':'回声返回探头',A)
  controls=[rng('d','目标距离',10,1500,10,' m'),rng('v','声速',300,1800,10,' m/s')];status='两条路径分开画，代表同一路线的往返。'
  read=[['往返时间',f(T,4)+' s'],['当前时刻',f(T*x,4)+' s'],['传播路程',f(2*s.d*x)+' m']]
  note='发射器和目标相对静止，介质均匀。声呐常用超声波。若 0.20 s 收到回声、声速为 1500 m/s，则声波走过 300 m，目标仅在 150 m 外。';formula='d=vt/2'
 }else{
  let dop=i===5,nu=dop?s.nu*(340+s.v)/(340-s.u):s.nu,h=8*s.power,k=dop?h:h/s.d
  z=head(dop?'声源与接收者':'声音的强弱','相同时间窗 · 8 ms')
  z+=text(33,82,'发出　'+s.nu+' Hz',K,19,'start')+line(35,146,565,146,L)+wave(35,146,530,h,s.nu*.008,t*s.nu/440,B)
  z+=text(33,239,'收到　'+f(nu,1)+' Hz',K,19,'start')+line(35,298,565,298,L)+wave(35,298,530,k,nu*.008,t*nu/440,A)
  controls=[rng('nu','声源频率',100,1200,10,' Hz'),rng('power','相对振幅',1,6),...(dop?[rng('u','声源朝向接收者速度',-120,120,1,' m/s'),rng('v','接收者朝向声源速度',-120,120,1,' m/s')]:[rng('d','距点声源',1,12,.5,' m')])]
  status=dop?'两速度均以靠近对方为正，以远离为负。':'声源频率相同，距离越远，收到的振幅越小。'
  read=[['频率',f(nu,1)+' Hz'],['周期',f(1000/nu,3)+' ms'],dop?['频移',f(nu-s.nu,1)+' Hz']:['相对声强',f((s.power/s.d)**2,3)]]
  formula=dop?"f'=f\\frac{c+v_o}{c-v_s}":"I\\propto A^2/r^2"
  note=dop?'声速取 340 m/s。声源前进会压缩前方的波峰间距，观察者迎向声源会更频繁地遇到波峰。仅增大振幅不改变接收频率，也不能替代共振所需的频率匹配。图中忽略强度衰减。':'同一空气介质中，理想点声源发出的能量分布在逐渐扩大的球面上，距离加倍时声强变为四分之一。振幅影响响度，频率决定音调。'
 }
 return {svg:z,controls,note,read,formula,status}
}
Lab.add({id:'quantum7',sub:'phy',title:'光子、波长与声音',height:380,ask:'换一个条件，谁的频率会改变？',pattern:/光电效应|光电子|能级|跃迁|激发态|电离能|光子|声呐|多普勒|声现象|声波|音调|响度|波长|声音/,cases:emit(qa),hint:'先调一个量，再点开始看示意动画。比较读数时注意单位，动画节奏与真实频率不同。',refs:[['OpenStax · 光电效应','https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect'],['OpenStax · 多普勒效应','https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect']],init:()=>init(qa),action:(s,k)=>set(qa,s,k),tick:(s,d)=>s.t+=d,draw:qdraw})


function span(s){return [s.T,2*s.u/s.g,min(s.L/s.u,sqrt(2*s.h/s.g)),6,5][s._case]}
function kdraw(s){
 let i=s._case,T=span(s),t=lim(s.t,0,T),z,controls=[],formula,note,status,read
 if(i===0){
  let V=2*s.D/T,a=V/s.up,b=V/(T-s.up),v=t<=s.up?a*t:b*(T-t),x=t<=s.up?a*t*t/2:s.D-b*(T-t)**2/2,X=r=>60+490*r/T,Y=r=>316-184*r/V
  z=head('速度与时间 · 阴影为位移','拖动峰顶或横轴')+line(60,83,550,83,G,1.5)+dot(X(x*T/s.D),83,10,A,A)
  let d='M60 316'+(t>s.up?' L'+X(s.up)+' 132':'')+' L'+X(t)+' '+Y(v)+' L'+X(t)+' 316Z'
  z+=path(d,'none',0,'#d4ece5')+line(60,110,60,316)+line(60,316,562,316)+line(60,316,X(s.up),132,A,3)+line(X(s.up),132,550,316,A,3)+line(X(t),Y(v),X(t),316,R,2,'4 4')+dot(X(t),Y(v),6,R,R)
  z+=text(53,139,f(V),G,16,'end')+text(108,114,'v / (m/s)',G,16)+text(555,343,T+' s',G,17)+text(63,343,'0',G,16)
  z+=hit('scrub',rect(26,281,557,85,'none','transparent'))+hit('peak',dot(X(s.up),132,8,B,'white')+dot(X(s.up),132,30,'none','transparent'))
  controls=[rng('D','总位移',5,60,.5,' m'),rng('T','总时长',2,10,.5,' s'),rng('up','加速时间',.1,f(T-.1),.1,' s'),btn('probe','看第 3 秒末')]
  status='峰值 '+f(V)+' m/s · 加速段 '+f(a)+' m/s² · 减速段 −'+f(b)+' m/s²'
  read=[['时刻',f(t)+' s'],['速度',f(v)+' m/s'],['加速度',abs(t-s.up)<1e-7?'折点':f(t<s.up?a:-b)+' m/s²'],['位移',f(x)+' m']]
  formula='v_{\\max}=2x/T,\\quad a=\\Delta v/\\Delta t'
  note='三角形的面积固定，移动峰顶只改变两段的斜率。20 m 用时 5 s 的峰速是 8 m/s。若先加速 4 s，则加速度为 2 m/s²，第 3 秒末速度为 6 m/s。理想折点处左右加速度不同。'
 }else if(i===1){
  let h=s.u*t-.5*s.g*t*t,H=s.u**2/(2*s.g),v=s.u-s.g*t,y=320-h/H*219,x=260+290*t/T
  z=head('上抛 · 向上为正','拖图线回看')+line(26,333,205,333)+line(97,103,97,320,L,2,'5 5')+dot(97,y,12,A,A)+arrow(129,y,129,y-58*v/s.u,A)+arrow(65,y,65,y+38,R)+text(113,77,'最高 '+f(H)+' m',G,17)
  z+=line(260,84,260,338)+line(253,211,565,211)+line(260,97,550,325,B,3)+text(289,77,'v / (m/s)',G,17)+text(546,233,'t / s',G,17)
  z+=line(x,211,x,211-114*v/s.u,G,2,'5 4')+dot(x,211-114*v/s.u,7,R,R)+hit('scrub',rect(214,59,370,295,'none','transparent'))
  controls=[rng('u','上抛初速度',1,35,.5,' m/s'),rng('g','重力加速度',1,12,.1,' m/s²'),btn('top','停在最高点')]
  status='绿色箭头表示速度，红色箭头表示重力加速度。'
  formula='v=v_0-gt,\\quad y=v_0t-gt^2/2'
  read=[['时间',f(t)+' s'],['速度',f(v)+' m/s'],['高度',f(h)+' m'],['加速度',-s.g+' m/s²']]
  note='忽略阻力。上升时速度为正，下降时为负。经过最高点的瞬间速度恰好为零，速度图线仍以同一斜率向下延伸。'
 }else if(i===2){
  let fall=.5*s.g*t*t,x=70+455*s.u*t/s.L,y=97+219*fall/s.h,ok=T>=s.L/s.u-1e-8
  z=head('同时出发，比较竖直位移','水平抛出 · 自由落体')
  z+=line(44,329,556,329)+line(70,97,525,97,L,1.8,'4 5')+line(525,97,525,316,G,2,'4 6')
  z+=path(seq(75,j=>{let u=t*j/74;return(j?'L':'M')+(70+455*s.u*u/s.L)+' '+(97+219*.5*s.g*u*u/s.h)}),B,2)
  z+=line(70,y,525,y,A,2,'6 5')+dot(525,y,15,R,'white')+dot(x,y,9,B,B)+text(300,78,'间距 '+s.L+' m',G,18)
  controls=[rng('u','水平初速度',1,30,.5,' m/s'),rng('L','水平间距',2,40,.5,' m'),rng('h','出发高度',1,30,.5,' m'),rng('g','重力加速度',1,12,.1,' m/s²')]
  read=[['时刻',f(t)+' s'],['水平位移',f(s.u*t)+' m'],['共同下落',f(fall)+' m'],['竖直间距','0 m']]
  status=ok?'在落地前或落地瞬间相遇。':'水平飞行用时过长，两者会先落地。'
  formula='t_x=L/v_0,\\quad \\Delta y=gt^2/2'
  note='两者都从竖直初速度为零开始下落，受到相同的重力加速度。横向运动和竖直运动互不影响。图中横纵坐标各自缩放。'
 }else if(i===3){
  let base=[0,s.u,s.v][s.ref],X=x=>300+2.3*x
  z=head('运动与参照物','横坐标随参照物平移')
  for(let j=0;j<3;j++){
   let v=[0,s.u,s.v][j]-base,x=X(v*t),y=110+j*94,c=[G,A,B][j]
   z+=line(39,y+18,562,y+18,L,2.5)+text(27,y-30,['路标','甲车','乙车'][j]+'　'+v+' m/s',c,18,'start')+rect(x-19,y-16,38,29,c,c)
   if(j)z+=dot(x-11,y+14,5,K)+dot(x+11,y+14,5,K)
  }
  controls=[choice('ref','参照物','地面','甲车','乙车'),rng('u','甲车速度',0,16,1,' m/s'),rng('v','乙车速度',0,16,1,' m/s')]
  read=[['相对速度',f(s.v-s.u)+' m/s'],['乙相对甲',f((s.v-s.u)*t)+' m'],['时刻',f(t)+' s']]
  status='三者以相同横坐标为起点，正方向向右。';formula='v_{\\rm relative}=v_{\\rm object}-v_{\\rm frame}'
  note='以甲车为参照物时，路标会向后移动。若甲比乙快，在甲车上看乙也在后退，尽管乙相对地面仍在前进。'
 }else{
  let a=s.angle*PI/180,x=194*sin(a),y=88+194*cos(a),F=s.F/(2*cos(a)),k=80/max(F,s.F)
  z=head('两根轻绳 · 对称悬挂','夹角从竖直方向量起')+line(66,88,534,88,K,3)+line(300,y,300,78,G,1.5,'4 4')
  for(let j of [-1,1])z+=line(300,y,300+j*x,88,G,2.5)+dot(300+j*x,88,6,A,A)+arrow(300,y,300+j*F*k*sin(a),y-F*k*cos(a),B)+arrow(300,y,300+j*F*k*sin(a),y,A)
  z+=arrow(300,y,300,y+k*s.F,R)+dot(300,y,7,K,K)+text(98,306,'每侧 '+f(F)+' N',B,18)
  controls=[rng('angle','绳与竖直夹角',5,85,1,'°'),rng('F','总重力',5,300,5,' N')]
  read=[['单绳拉力',f(F)+' N'],['单侧竖直',f(s.F/2)+' N'],['单侧水平',f(F*sin(a))+' N']]
  status='蓝色表示拉力，绿色是水平分量，红色是重力。'
  formula='2F_T\\cos\\theta=G'
  note='两个水平分量大小相等、方向相反。真正承担重力的是两侧的竖直分量。绳越接近水平，单绳拉力越大。'
 }
 if(i!==4){
  z+=hit('time',line(48,381,552,381,L,6)+dot(48+504*t/T,381,9,A)+rect(26,354,550,49,'none','transparent'))
  controls.push(btn('back','回到出发点'))
 }
 return {svg:z,read,status,note,formula,controls}
}
Lab.add({id:'kinematics7',sub:'phy',height:407,title:'从运动图线到受力',ask:'把位置、速度和受力放在一起看',hint:'拖动下方时间轴，比较同一时刻的运动状态。第一题还能直接拖动速度图上的蓝色峰顶。',pattern:/直线运动|加速度|位移|速度图|平抛|上抛|落体|参考系|参照物|相对运动|力的分解|平衡|绳结/,cases:emit(ka),init:()=>init(ka),
 action(s,k){if(/^p\d+$/.test(k))set(ka,s,k);else{s.running=false;s.t=k==='top'?span(s)/2:k==='probe'?min(3,s.T):0}},
 change(s,k,v){s[k]=v;if(k==='T')s.up=min(s.up,v-.1);s.t=min(span(s),s.t)},
 tick(s,d){let T=span(s);if(s._case===4){s.t+=d;if(s.t>=.055){s.t=0;if(s.angle>=85){s.angle=5}else{s.angle++;if(s.angle>=85)s.running=false}}return}if(s.t>=T)s.t=0;s.t=min(T,s.t+d);if(s.t>=T)s.running=false},
 pointer(s,k,x){s.running=false;if(k==='peak'){s.up=f(lim((x-60)/490*s.T,.1,s.T-.1),1);return}let p=k==='time'?(x-48)/504:s._case===1?(x-260)/290:(x-60)/490;s.t=lim(p,0,1)*span(s)},draw:kdraw})
})()

