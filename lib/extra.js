(()=>{
'use strict'
const I='#19292c',T='#0c7068',B='#285e91',R='#b0472d',D='#52696a',L='#d3dfde',W='#ffffff',P='#e4f2eb',U='#eaf2fa',Y='#fff1d8',G='#eca842',N='none'
const {PI,cos,sin,atan2,hypot,abs,max,min,sqrt,round,floor,pow}=Math,rad=PI/180,fix=(v,n=2)=>+v.toFixed(n),cap=(v,a,b)=>max(a,min(v,b)),pct=(x,n=1)=>fix(x*100,n)+'%'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),each=(a,f)=>a.map(f).join(''),sum=a=>a.reduce((x,y)=>x+y,0)
const txt=(x,y,t,c=I,n=21,b=false,a='middle')=>'<text x="'+fix(x)+'" y="'+fix(y)+'" text-anchor="'+a+'" font-size="'+n+'" font-weight="'+(b?650:400)+'" fill="'+c+'">'+t+'</text>'
const ln=(x,y,u,v,c=I,w=2,d='')=>'<line x1="'+fix(x)+'" y1="'+fix(y)+'" x2="'+fix(u)+'" y2="'+fix(v)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+(d||'none')+'"/>'
const rect=(x,y,w,h,c=I,f=W,r=6)=>'<rect x="'+fix(x)+'" y="'+fix(y)+'" width="'+fix(w)+'" height="'+fix(h)+'" rx="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+f+'"/>'
const dot=(x,y,r,c=I,f=c,w=2)=>'<circle cx="'+fix(x)+'" cy="'+fix(y)+'" r="'+fix(r)+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'"/>'
const path=(d,c=I,f=N,w=2,ds='')=>'<path d="'+d+'" stroke="'+c+'" fill="'+f+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+w+'" stroke-dasharray="'+(ds||'none')+'"/>'
const poly=(points,c,w=3,f=N,ds='')=>path(each(points,([x,y],j)=>(j?' L':'M')+fix(x)+' '+fix(y)),c,f,w,ds)
const arrow=(x,y,u,v,c=I,w=2)=>{let k=atan2(v-y,u-x),h=min(hypot(v-y,u-x)*.43,11);return ln(x,y,u,v,c,w)+each([-1,1],j=>ln(u,v,u-h*cos(k+j*.53),v-h*sin(k+j*.53),c,w))}
const hit=(k,g)=>'<g data-hit="'+k+'">'+g+'</g>',area=(k,x,y,w,h)=>hit(k,rect(x,y,w,h,N,'transparent'))
const grip=(k,x,y,c=T)=>hit(k,dot(x,y,11,c,W,3)+dot(x,y,4,c)+dot(x,y,26,N,'transparent'))
const btn=(k,x,y,w,h,t,on=false,c=T,n=21)=>hit(k,rect(x,y,w,h,on?c:L,on?c:W)+txt(x+w/2,y+h/2+n*.34,t,on?W:c,n,true))
const choose=(k,t,a)=>['choose',k,t,a],range=(k,t,l,r,step=1,unit='')=>['range',k,t,l,r,step,unit],action=(k,t,d=false)=>['button',k,t,d]
const ref=(n,url)=>[[n,url]]
function add(o,presets){
 const fn=o.action
 const base=o.init
 o.init=()=>Object.assign({running:false,_case:0},base())
 o.action=(s,k)=>{
  if(Object.prototype.hasOwnProperty.call(presets,k)){
   const fresh=Object.assign(o.init(),JSON.parse(JSON.stringify(presets[k])))
   for(let k of Object.keys(s))delete s[k]
   Object.assign(s,fresh)
  }else if(fn)fn(s,k)
 }
 Lab.add(o)
}
const xCub=x=>300+85*x,yCub=y=>181-22*y
function zeroes(a,h){
 const F=x=>x**3-3*a*a*x-h
 let n=[],bounds=[-3,-a,a,3]
 const put=v=>{if(!n.some(u=>abs(u-v)<1e-7))n.push(v)}
 for(let j=1;j<bounds.length;j++){
  let p=bounds[j-1],q=bounds[j],u=F(p),v=F(q)
  if(abs(u)<1e-10)put(p)
  if(u*v<0&&abs(u)>1e-10&&abs(v)>1e-10){
   for(let i=0;i<60;i++){let m=(p+q)/2;if(F(m)*u>0)p=m;else q=m}
   put((p+q)/2)
  }
  if(abs(v)<1e-10)put(q)
 }
 return n
}
add({
 id:'extracubic',sub:'math',title:'导数、极值与零点个数',height:420,ask:'三次函数的两个极值，怎样决定方程有几个不同的实根？',hint:'拖红色水平线改变 k，横拖蓝点移动切线。点下方按钮让水平线恰好碰到极值点，再检验临界情形。',
 cases:[['基础 · 三个根','three','先把左右极值写下来，再说出三个交点分别在哪个单调区间。'],['变式 · 临界重根','touch','水平线恰过极大值点时，为什么只剩两个不同的根？'],['变式 · 越过极值','one','把 k 降到极小值以下，根的个数和位置如何改变？'],['综合 · 驻点合并','merge','令 a 为零。原点处导数为零，为什么没有发生单调性的改变？']],
 pattern:/导数|零点|极值|单调|切线方程|函数与方程|方程的根|导函数|三次函数/,
 refs:ref('OpenStax · 导数与函数图像','https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph'),
 init:()=>({a:1,h:0,t:.6}),
 draw(s){
  let {a,h,t}=s,F=x=>x**3-3*a*a*x,th=2*a**3,roots=zeroes(a,h),X=xCub,V=yCub,d=3*(t*t-a*a)
  const val=F(t),ft=V(val),caseName=!a?'驻点非极值':abs(abs(h)-th)<1e-8?'临界相切':abs(h)<th?'两极值之间':'两极值之外'
  let svg=seq(7,i=>ln(X(i-3),25,X(i-3),330,L,1.3)+txt(X(i-3),352,i-3,D,19))
  svg+=seq(7,i=>ln(22,V((i-3)*2),578,V((i-3)*2),L,1.3))
  svg+=arrow(22,V(0),580,V(0),D)+arrow(X(0),330,X(0),12,D)+txt(583,205,'x',D)+txt(319,22,'y',D)
  let pts=[]
  for(let i=-300;i<=300;i++){let x=i/100;if(abs(F(x))<=6.85)pts.push([X(x),V(F(x))])}
  svg+=poly(pts,T,3.5)
  if(a)svg+=each([-a,a],x=>ln(X(x),V(F(x)),X(x),330,T,2,'5 5')+dot(X(x),V(F(x)),5,T))
  svg+=ln(24,V(h),576,V(h),R,3)+txt(565,V(h)-10,'k = '+fix(h,3),R,20,true,'end')
  let lo=max(t-1.1,-3.24),hi=min(t+1.1,3.24)
  if(d){lo=max(lo,t+min((-6.7-val)/d,(6.7-val)/d));hi=min(hi,t+max((-6.7-val)/d,(6.7-val)/d))}
  if(hi>lo)svg+=ln(X(lo),V(val+(lo-t)*d),X(hi),V(val+(hi-t)*d),B,3)
  svg+=each(roots,x=>dot(X(x),V(h),7,R,G))+area('level',18,12,565,310)+grip('level',38,V(h),R)
  if(ft>=24&&ft<=330)svg+=grip('probe',X(t),ft,B)
  if(a)svg+=each([[-3,-a,1],[-a,a,0],[a,3,1]],([l,r,up])=>rect(X(l),369,X(r)-X(l),39,W,up?P:Y)+txt(X((l+r)/2),396,up?'递增 ↗':a<.5?'↘':'递减 ↘',up?T:R,20,true))
  else svg+=rect(45,369,510,39,W,P)+txt(300,396,'全程递增 · 原点是水平切线',T,20,true)
  let desc=!a?'a 为零时，函数为 x³。导数在原点左右都为正，穿过原点时没有极值。':'极大值为 '+fix(th,5)+'，极小值为 '+fix(-th,5)+'。'+(roots.length===2?'极值点处出现重根，按不同实根只算一次。':'按三个单调区间分别比较端点函数值。')
  return {svg,read:[['不同实根',roots.length+' 个'],['根的近似值',roots.map(x=>fix(x,3)).join('，')],['切线斜率',fix(d,3)],['位置',caseName]],note:desc+' 观察的是 f(x) 与直线 y = k 的交点，也就是 f(x) − k 的零点。',formula:"f(x)=x^3-3a^2x,\\quad f'(x)=3(x^2-a^2)",controls:[range('a','临界横坐标的绝对值 a',0,1.25,.25),range('h','水平线高度 k',-6,6,.00125),range('t','切点横坐标',-1.8,1.8,.05),action('high','过极大值点',!a),action('low','过极小值点',!a)]}
 },
 action(s,k){s.h=fix((k==='high'?2:-2)*s.a**3,5)},
 pointer(s,k,x,y){if(k==='level'){let h=(181-y)/22,t=2*s.a**3;s.h=abs(h)<.014?0:abs(abs(h)-t)<min(.12,t*.5)?fix(h<0?-t:t,5):cap(fix(h,2),-6,6)}else s.t=cap(round((x-300)/4.25)/20,-1.8,1.8)}
},{three:{},touch:{h:2,t:-1},one:{h:3,t:1},merge:{a:0,h:0,t:0}})


const ellipseState=s=>{
 let a=s.a,b=s.b,c=cos(rad*s.angle),d=sin(rad*s.angle),r=s.r,v=sqrt(max(1-r*r,0))
 let x=t=>a*(r*c-t*d),y=t=>b*(r*d+t*c)
 return {a,b,c,d,v,r,A:[x(v),y(v)],M:[x(0),y(0)],B:[x(-v),y(-v)]}
}
add({
 id:'extrachord',sub:'math',title:'椭圆中点弦与向量',height:407,ask:'过椭圆内一点的弦，什么时候能被这点平分？',hint:'在椭圆内拖动橙色中点 M。拖蓝点改变方向。先看一般斜率情形，再尝试竖弦、过心弦和切线极限。',
 cases:[['基础 · 点差法','slope','把 A、B 坐标代入椭圆方程后相减，观察两个斜率的乘积。'],['变式 · 斜率不存在','vertical','把中点移到 x 轴，弦的斜率还能写吗？换向量关系验证。'],['变式 · 过心弦','center','让 M 与 O 重合，转动蓝点。为什么满足条件的弦有无穷多条？'],['综合 · 切线极限','tangent','把 M 移到边界，弦长趋向多少？把两半轴设为相同又会怎样？']],
 pattern:/椭圆|圆锥曲线|点差|中点弦|解析几何|平面向量|向量的坐标|坐标表示与数量积|圆与直线/,
 refs:ref('OpenStax · 椭圆及其标准方程','https://openstax.org/books/intermediate-algebra-2e/pages/11-3-ellipses'),
 init:()=>({a:5,b:3,angle:37,r:.48}),
 draw(s){
  let {a,b,c,d,v,r,A,M,B:Q}=ellipseState(s),z=42,xy=([x,y])=>[300+x*z,191-y*z],pt=t=>xy([a*(r*c-t*d),b*(r*d+t*c)])
  let [u,w]=xy(M),[h,k]=xy([a*c,b*d]),addr=!!r&&v>0&&abs(c*d)>1e-9
  let svg=arrow(18,191,582,191,D)+arrow(300,357,300,15,D)+txt(575,217,'x',D)+txt(323,23,'y',D)
  svg+='<ellipse cx="300" cy="191" rx="'+(z*a)+'" ry="'+(z*b)+'" stroke="'+T+'" stroke-width="3" fill="none"/>'
  svg+=ln(...xy([-a*c,-b*d]),h,k,B,2,'7 6')+arrow(300,191,u,w,R,3)+dot(300,191,4,I)
  if(!v){
   let [_u,_v]=pt(.5),[l,t]=pt(-.5)
   let p=cap(114/hypot(_u-l,_v-t),.3,1.1)
   let e=min(p,(175-abs(w-191))/(abs((-z*b*c))||1),(275-abs(u-300))/(abs((-z*a*d))||1))
   svg+=ln(...pt(-e),...pt(e),T,4)
  }else{
   svg+=ln(...pt(v),...pt(-v),T,4)
   svg+=each([[A,'A'],[Q,'B']],([p,n])=>{let [x,y]=xy(p);return dot(x,y,6,T,W,3)+txt(x+Math.sign(p[0])*18,y+(y<191?-9:19),n,T,22,true)})
  }
  svg+=txt(282,215,'O',D,19)+txt(25,29,'a = '+a+'     b = '+b,I,20,true,'start')
  svg+=area('move',16,15,568,334)+grip('turn',h,k,B)+grip('move',u,w,R)
  svg+=txt(cap(u+20,40,560),cap(w-14,27,347),r?'M':'M = O',R,21,true)
  svg+=txt(300,393,'M ('+fix(M[0])+', '+fix(M[1])+')　　弦长 '+fix(2*v*hypot(a*d,b*c),3),I,21,true)
  const kb=!v?'弦退化':abs(d)<1e-9?'不存在':fix(-b*c/(a*d),3)
  const km=!r?'点重合':abs(c)<1e-9?'不存在':fix(b*d/(a*c),3)
  let note=!v?'两端合并，弦退化为一点，绿线表示极限切线。将 M 稍微拉回内部，可重新看见两点。':!r?'过原点的任意直径都被原点平分，OM 的斜率没有定义。':addr?'点差后用两点坐标的平均值替换，可得两斜率乘积为 −b²/a²。只有圆的非过心弦才一定与中点半径垂直。':'斜率公式有分母限制。用下方点差关系，即使直线竖直也能判断中点条件。'
  let formula=!v?'\\frac{x_Mx}{a^2}+\\frac{y_My}{b^2}=1':'\\frac{x_M(x_A-x_B)}{a^2}+\\frac{y_M(y_A-y_B)}{b^2}=0'
  return {svg,formula,read:[['弦斜率',String(kb)],['OM 斜率',String(km)],['斜率乘积',addr?fix(-b*b/(a*a),4):'不适用']],note,controls:[range('a','横半轴 a',3.5,6,.5),range('b','纵半轴 b',1.5,3.5,.5),range('angle','辅助圆的方向角',0,360,1,'°'),range('r','中点相对半径',0,1,.01),action('through','中点移到原点'),action('round','令两半轴相等')]}
 },
 action(s,k){if(k==='through')s.r=0;else s.a=s.b=3.5},
 pointer(s,k,x,y){
  let u=(x-300)/(42*s.a),v=(191-y)/(42*s.b),t=hypot(u,v)
  if(t>.04)s.angle=(round(atan2(v,u)/rad)+360)%360
  if(k==='move')s.r=t<.06?0:t>.97?1:fix(t)
 }
},{slope:{},vertical:{angle:0,r:.57},center:{r:0},tangent:{r:1,angle:55}})
function comb(n,r){if(r<0||r>n)return 0;let z=1;for(let i=1;i<=r;i++)z*=((n-i+1)/i);return round(z)}
function dist(s,repl){
 const r=s.red,n=s.n,p=r/10
 return Array.from({length:n+1},(_,k)=>repl?comb(n,k)*pow(p,k)*pow(1-p,n-k):comb(r,k)*comb(10-r,n-k)/comb(10,n))
}
add({
 id:'extraballs',sub:'math',title:'抽样、分布列与期望',height:407,ask:'每次把球放回去，红球数的平均值和分散程度都会改变吗？',hint:'点上方小球切换颜色。点柱子选定红球数，比较放回与不放回的分布。细框画出另一种抽法。',
 cases:[['基础 · 恰好两个','exact','10 个球中 4 红 6 蓝，不放回抽 3 个，恰有两个红球的概率如何用组合数表示？'],['变式 · 至少一个','tail','改成放回抽取，求至少一个红球。用 1 减去哪个事件的概率更快？'],['变式 · 不可能事件','zero','2 个红球不放回抽 5 个，恰好抽到 3 个红球是否可能？切换抽法检验。'],['综合 · 均值和方差','compare','红蓝各半时抽 6 个，比较两种抽法的期望和方差。为什么同均值未必同波动？']],
 pattern:/计数原理|排列组合|概率|随机变量|超几何|二项分布|抽样|分布列|数学期望|列举|独立性|方差|统计、频率/,
 refs:[['OpenStax · 不放回抽样与超几何分布','https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution'],['宾夕法尼亚州立大学 · 离散分布与抽样','https://online.stat.psu.edu/stat504/Lesson01']],
 init:()=>({red:4,n:3,k:2,replace:0,tail:0}),
 draw(s){
  let q=dist(s,s.replace),other=dist(s,!s.replace),p=s.tail?sum(q.slice(s.k)):q[s.k],mean=s.n*s.red/10
  let variance=sum(q.map((prob,k)=>(k-mean)**2*prob)),wid=533/(s.n+1),peak=max(...q,...other)
  let svg=seq(10,i=>hit('ball'+i,dot(48+i*56,37,20,i<s.red?R:B,i<s.red?Y:U,3)+txt(48+i*56,44,i<s.red?'红':'蓝',i<s.red?R:B,19,true)+dot(48+i*56,37,25,N,'transparent')))
  svg+=txt(23,91,'实色 · '+(s.replace?'放回':'不放回'),T,20,true,'start')+txt(300,91,'细框 · '+(s.replace?'不放回':'放回'),D,20,true)+txt(571,91,'E = '+fix(mean),I,20,true,'end')
  svg+=ln(33,332,575,332,I)+ln(33,126,33,332,I)+txt(18,130,'P',D,19)
  svg+=each(q,(v,i)=>{
   let a=33+wid*(i+.5),h=185*v/peak,j=185*other[i]/peak,on=s.tail?i>=s.k:i===s.k,w=min(50,wid*.62),c=on?T:'#9cb6b7'
   return rect(a-w/2,332-h,w,h,c,c,1)+rect(a-w/2-4,332-j,w+8,j,D,N,1)+txt(a,320-max(h,j),pct(v),on?T:D,19,on)+txt(a,359,i,on?T:D,21,true)+area('bar'+i,a-wid*.5,104,wid,260)
  })
  svg+=txt(300,396,'X 代表抽到的红球个数　'+(s.tail?'X ≥ ':'X = ')+s.k,I,21,true)
  let note=(s.replace?'每次放回并重新随机抽取，成功概率始终等于红球比例，抽取次数固定时用二项分布。':'不放回抽取会改变余下的球，按“选红球、选蓝球、除以全部选法”计算。')+(p===0?'当前事件不可能发生。':s.tail?'也可以从 1 中扣除左侧各项。':'两种抽法的期望相同，方差可能不同。')
  return {svg,read:[['选中事件',pct(p,3)],['期望',fix(mean)],['方差',fix(variance,4)]],formula:s.replace?'P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}':'P(X=k)=\\frac{\\binom{R}{k}\\binom{10-R}{n-k}}{\\binom{10}{n}}',note:note+' R 是红球数，p = R / 10。',controls:[choose('replace','抽取方式',['不放回','放回']),choose('tail','事件',['恰有 k 个','至少 k 个']),range('red','袋中红球数 R',0,10),range('n','抽取次数 n',1,6),range('k','指定个数 k',0,s.n)]}
 },
 change(s,k,v){s[k]=v;s.k=min(s.n,s.k)},
 pointer(s,k,x,y,p){if(p!=='down')return;if(k.startsWith('bar'))s.k=+k.slice(3);else s.red+=+k.slice(4)<s.red?-1:1}
},{exact:{},tail:{replace:1,k:1,tail:1},zero:{red:2,n:5,k:3},compare:{red:5,n:6,k:3}})


const gene=['AA','Aa','aa']
const seed=(x,y,r,yellow=true)=>dot(x,y,r,yellow?'#8e6611':T,yellow?'#f2cd58':'#73b683',2)+path('M'+(x-r*.55)+' '+y+' q0 '+(-r*.5)+' '+(r*.5)+' '+(-r*.5),W,N,3)
const child=(a,b)=>[a,b].sort().join('')
add({
 id:'extraseed',sub:'bio',title:'分离定律与已知条件',height:419,ask:'只从黄粒后代里选一粒，它是杂合子的概率还等于一半吗？',hint:'点亲本的基因型改变遗传组合。切换筛选条件，看哪些格进入分母，再点任一格追踪两个等位基因的来源。',
 cases:[['基础 · 两个杂合亲本','cross','列出四个等可能格。为什么两格写的都是 Aa？从全部后代看，黄粒占几份？'],['变式 · 已知是黄粒','known','划去绿粒格后再统计。杂合子的概率为什么从 1/2 变成 2/3？'],['变式 · 测交推理','test','若一个亲本为 aa，出现黄粒的后代一定是哪种基因型？'],['综合 · 条件不成立','empty','两个绿粒亲本能不能产生黄粒？筛选后一个格也没有时，能把条件概率写成零吗？']],
 pattern:/性状与遗传|基因型|遗传变异|分离定律|孟德尔|显性|隐性|测交|等位基因|基因表达与性状|遗传规律|遗传概率/,
 refs:ref('OpenStax · 孟德尔遗传规律','https://openstax.org/books/concepts-biology/pages/8-2-laws-of-inheritance'),
 init:()=>({a:1,b:1,view:0,cell:1}),
 draw(s){
  let a=gene[s.a],b=gene[s.b],z=Array.from({length:4},(_,i)=>child(a[i%2],b[floor(i/2)])),valid=z.map(n=>s.view===0||(s.view===1?n!=='aa':n==='aa'))
  let n=valid.filter(Boolean).length,j=z.filter((v,i)=>valid[i]&&v==='Aa').length,k=z.filter(v=>v!=='aa').length,i=s.cell
  let svg=txt(24,31,'豌豆种子　A 黄粒 · a 绿粒',I,21,true,'start')+txt(572,31,'完全显性',D,19,false,'end')
  svg+=btn('a',22,57,154,58,'甲　'+a,true,B,24)+btn('b',22,148,154,58,'乙　'+b,true,T,24)
  svg+=seq(2,i=>btn('ga'+i,286+143*i,62,130,54,a[i],s.cell%2===i,B,25)+btn('gb'+i,193,129+i*111,77,99,b[i],floor(s.cell/2)===i,T,25))
  svg+=seq(4,i=>{
   let x=286+(i%2)*143,y=129+floor(i/2)*111,col=z[i]!=='aa'
   return hit('slot'+i,rect(x,y,130,99,i===s.cell?R:L,valid[i]?col?Y:P:'#f1f3f3')+seed(x+65,y+31,19,col)+txt(x+65,y+81,z[i],I,23,true)+(!valid[i]?ln(x+11,y+89,x+119,y+12,R,3):''))
  })
  svg+=txt(98,258,'已选样本格',D,19)+txt(98,294,n+' / 4',R,31,true)+txt(98,331,'杂合格 '+j,T,21,true)
  svg+=rect(23,359,552,47,L,'#f7faf9')+txt(299,390,'甲给 '+a[i%2]+'　＋　乙给 '+b[floor(i/2)]+'　→　'+z[i]+'　'+(valid[i]?'计入':'排除'),I,22,true)
  let note=n?'在当前条件下，分母是 '+n+' 个保留格，杂合格有 '+j+' 个。':'当前筛选条件的概率为零，分母也为零，条件概率无定义。'
  return {svg,read:[['全部中的黄粒',pct(k/4)],['保留格中的 Aa',n?j+'/'+n+(n===3?' ≈ ':' = ')+pct(j/n):'无定义'],['保留格中的 AA',n?pct(valid.filter((v,i)=>v&&z[i]==='AA').length/n):'无定义']],formula:'P(Aa\\mid E)=\\frac{P(Aa\\cap E)}{P(E)}\\quad (P(E)>0)',note:note+'假设单基因完全显性、配子随机结合且子代存活机会相同。四格代表等可能路径，纯合亲本对应的两行或两列会重复。实际少量后代的比例会有波动。',controls:[choose('a','亲本甲',gene),choose('b','亲本乙',gene),choose('view','后代的已知条件 E',['全部','仅黄粒','仅绿粒'])]}
 },
 pointer(s,k,x,y,p){if(p!=='down')return;if(k==='a'||k==='b')s[k]=(s[k]+1)%3;else if(k.startsWith('slot'))s.cell=+k[4];else if(k[1]==='a')s.cell=2*floor(s.cell/2)+ +k[2];else s.cell=(s.cell%2)+2*(+k[2])}
},{cross:{},known:{view:1},test:{b:2,view:1,cell:0},empty:{a:2,b:2,view:1}})
const pack=(x,y,label,value,c=T,f=P)=>rect(x-60,y-40,120,80,c,f,9)+txt(x,y-9,label,c,21,true)+txt(x,y+23,fix(value,2),I,22,true)
add({
 id:'extraweb',sub:'bio',title:'食物网中的两条能量路径',height:420,ask:'鹰吃鼠，也吃以鼠为食的蛇。哪条路径能让鹰获得更多能量？',hint:'拖动分流条，改变鼠这一营养级分给两条路径的比例。再改传递效率，为鹰反推所需的生产者能量。',
 cases:[['基础 · 短食物链','short','从草到鼠，再到鹰，要乘几次传递效率？'],['变式 · 多一级','long','增加蛇这一环，输入和各级效率都不变。鹰得到的能量怎样改变？'],['变式 · 分流后汇合','split','两条路径各分一半。为什么不能让两条路径分别使用全部鼠的同化量？'],['综合 · 反推起点','reverse','若鹰需要 100 个能量单位，调节分流比例，比较至少需要多少草的同化量。']],
 pattern:/生态因素与系统|食物网|食物链|营养级|能量流动|传递效率|生态系统的结构|物质循环|生态保护与评价/,
 refs:ref('OpenStax · 生态系统能量流动','https://openstax.org/books/biology/pages/46-2-energy-flow-through-ecosystems'),
 init:()=>({input:10000,share:100,e1:10,e2:10,e3:10,need:100}),
 draw(s){
  let p=s.share/100,m=s.input*s.e1/100,a=m*p*s.e2/100,b=m*(1-p)*s.e2/100,c=b*s.e3/100,e=a+c,n=s.input*s.need/e
  let svg=txt(20,29,'同一时段的同化量 · 能量单位',D,20,false,'start')
  svg+=pack(85,87,'草',s.input)+arrow(149,87,228,87,T,4)+pack(295,87,'鼠',m,B,U)+txt(187,71,s.e1+'%',T,20,true)
  svg+=arrow(358,87,448,87,R,p?3+5*p:1)+txt(403,70,fix(a,2),R,20,true)
  svg+=pack(514,87,'鹰',e,R,Y)
  svg+=arrow(295,131,295,206,T,p===1?1:3+5*(1-p))+txt(312,176,fix(b,2),T,20,true,'start')+pack(295,253,'蛇',b)
  svg+=path('M360 253 H514 V162',T,N,p===1?1:3+5*(1-p))+arrow(514,163,514,131,T,p===1?1:3+5*(1-p))+txt(438,237,fix(c,2),T,21,true)
  svg+=txt(115,193,'从鼠出发',D,21,true)+txt(115,230,'短链 × '+s.e2+'%',R,21,true)+txt(115,265,'长链再 × '+s.e3+'%',T,20,true)
  svg+=txt(32,333,'短链 '+s.share+'%',R,22,true,'start')+txt(568,333,'长链 '+(100-s.share)+'%',T,22,true,'end')
  let x=42+516*p
  svg+=ln(42,367,558,367,T,14)+(p?ln(42,367,x,367,R,14):'')+area('share',17,328,565,76)+grip('share',x,367,R)
  svg+=txt(300,411,'鼠的同化量先分流，两条路径分别计算。',D,19)
  return {svg,read:[['鹰的同化量',fix(e,3)],['草到鹰总效率',pct(e/s.input,4)],['满足目标所需草',fix(n,2)]],formula:'E_{\\text{鹰}}=E_{\\text{草}}r_1r_2[p+(1-p)r_3]',note:'p 是分给短链的比例，r₁ 是草到鼠、r₂ 是鼠到下一环、r₃ 是蛇到鹰的传递效率。短链得 '+fix(a,3)+'，长链得 '+fix(c,3)+'，两项相加。这里按能量分配，不按食物质量或个体数分配。效率为模型假设，未传到下一环的能量包括呼吸散失等去向。',controls:[range('input','草的同化量',5000,50000,1000),range('share','分给短链',0,100,5,'%'),range('e1','草到鼠',10,20,1,'%'),range('e2','鼠到下一环',10,20,1,'%'),range('e3','蛇到鹰',10,20,1,'%'),range('need','鹰的目标同化量',10,200,10)]}
 },
 pointer(s,k,x){s.share=cap(round((x-42)*20/516)*5,0,100)}
},{short:{},long:{share:0},split:{share:50},reverse:{share:40,e1:15,e2:20,e3:15,need:100}})


function outlet(S,urban){
 const fast=[.15,.52,.24,.09],slow=[0,.03,.07,.12,.19,.23,.16,.11,.06,.03]
 let p=urban/100,q=Array(16).fill(0)
 for(let t=0;t<S.hours;t++)for(let j=0;j<slow.length;j++){
  let f=(1-p)*.2*slow[j]+p*.85*(fast[j]||0)
  q[t+j]+=S.mm/S.hours*S.area*f/3.6
 }
 let peak=max(...q)
 return {peak,at:q.indexOf(peak),q,total:sum(q)*.36}
}
const tX=t=>63+32*t
add({
 id:'extrarain',sub:'geo',title:'暴雨与流域出口过程线',height:439,ask:'同一场雨，为什么硬化地面增加后，洪峰常常更早、更高？',hint:'横拖下图的时间线读流量。调整不透水面比例，把当前曲线与同一场雨下的全透水地面对照。',
 cases:[['基础 · 读洪峰','field','降雨从第 1 小时开始，出口流量在哪个时段达到最大？能否据此说雨峰与洪峰同步？'],['变式 · 城镇扩张','urban','总雨量和面积保持不变。比较硬化前后洪峰值、出现时段和直接径流总量。'],['变式 · 短时强降水','burst','总雨量相同，把降雨压缩到一小时。过程线下的面积和最高点分别怎么变？'],['综合 · 下凹绿地','green','将有效不透水面比例从 80% 调到 35%。哪些因素会让真实流域偏离这里的预测？']],
 pattern:/水循环|流域|河流补给|城市内涝|洪涝|洪峰|水文|河流|城镇化与内部空间|天气系统与灾害|海绵城市|水资源/,
 refs:ref('美国地质调查局 · 不透水面与洪水','https://www.usgs.gov/water-science-school/science/impervious-surfaces-and-flooding'),
 init:()=>({area:36,mm:48,hours:3,urban:0,hour:7,pos:6}),
 draw(s){
  let t=s.hour-1,res=outlet(s,s.urban),original=outlet(s,0),peak=max(res.peak,original.peak),mx=Math.ceil(peak/10)*10,v=z=>362-167*z/mx
  let svg=txt(16,27,'逐时雨量 / mm',B,20,true,'start')+txt(571,27,'每小时 '+fix(s.mm/s.hours,1)+' mm',B,20,true,'end')
  svg+=ln(63,121,575,121,D)+seq(s.hours,k=>rect(tX(k)+3,121-77*s.mm/(s.hours*96),26,77*s.mm/(s.hours*96),B,'#a4c4dd',1))
  svg+=txt(18,160,'流量 / m³·s⁻¹',I,20,true,'start')+ln(210,153,249,153,T,4)+txt(283,161,'当前',T,20,true)+ln(342,153,386,153,B,3,'7 5')+txt(476,161,'全透水对照',B,20,true)
  svg+=seq(3,j=>ln(63,v(mx*j/2),575,v(mx*j/2),j?L:I)+txt(55,v(mx*j/2)+7,fix(mx*j/2),D,18,false,'end'))
  svg+=seq(8,j=>txt(tX(2*j)+16,388,2*j+1,D,20))
  let curve=(g,c,d)=>poly(g.q.map((q,i)=>[tX(i)+16,v(q)]),c,3,N,d)
  svg+=curve(res,T,'')+curve(original,B,'6 6')
  let x=tX(t)+16,y=v(res.q[t])
  svg+=dot(tX(res.at)+16,v(res.peak),7,R,G)+ln(x,39,x,363,R,2,'5 5')+area('cursor',56,42,529,358)+grip('cursor',x,y,R)
  svg+=txt(300,423,'第 '+s.hour+' 小时　平均流量 '+fix(res.q[t])+' m³/s',I,22,true)
  return {svg,read:[['峰值流量',fix(res.peak)+' m³/s'],['最早峰段','第 '+(res.at+1)+' 小时'],['直接径流',fix(res.total)+' 万 m³'],['对照峰值',fix(original.peak)+' m³/s']],note:'每毫米降雨落在 1 km² 上等于 1 000 m³ 水。假设透水地面和硬化地面的直接径流系数分别为 0.20 和 0.85，各小时雨量按预设的慢、快汇流比例累加。图点为逐小时均值，橙点标出最早峰值。未计基流，不适用于实际防洪预报。',formula:'V=1000PA[0.20(1-r)+0.85r]',controls:[range('mm','总雨量 P',12,96,6,' mm'),range('area','流域面积 A',6,72,6,' km²'),range('hours','均匀降雨时长',1,6,1,' h'),range('urban','不透水面积比例 r',0,100,5,'%'),range('hour','观测时段',1,16,1,' 时段'),action('peak','跳到洪峰')]}
 },
 action(s,k){s.hour=1+(s.pos=outlet(s,s.urban).at);s.running=false},
 change(s,k,v){s[k]=v;if(k==='hour'){s.pos=v-1;s.running=false}},
 pointer(s,k,x){s.running=false;s.hour=1+(s.pos=cap(floor((x-63)/32),0,15))},
 tick(s,dt){if(s.pos>=15.5)s.pos=0;s.pos+=2*dt;s.hour=1+min(floor(s.pos),15);if(s.pos>=15.5)s.running=false}
},{field:{},urban:{urban:80,hour:3,pos:2},burst:{urban:80,hours:1,hour:2,pos:1},green:{urban:35,hour:3,pos:2}})
const cloud=(x,y,w)=>path('M'+(x-w)+' '+y+' q-8 -26 '+w*.5+' -26 q'+w*.3+' -40 '+w*.8+' -4 q'+w*.7+' -4 '+w*.7+' 30 Z',D,'#fbfcff',2)
function sky(s,t){
 let p=50+t*125/3,r=s.x-p,sg=s.front?-1:1,warm=cap(.5+sg*r/42,0,1),rain=s.front?r>=3&&r<=162:r>=-84&&r<=12
 return {p,r,warm,rain,temp:s.lo+warm*s.gap}
}
add({
 id:'extrafront',sub:'geo',title:'锋面过境与气温记录',height:453,ask:'同是向东移动的天气系统，观测站会先下雨再升温，还是在降温时遇雨？',hint:'拖动黑色气象站改变位置，横拖下方曲线选时刻。先判断谁在主动推进，再核对站点气温和雨带。',
 cases:[['基础 · 冷锋','cold','左侧冷气团前进，暖空气向哪里抬升？记录过境前后的温度。'],['变式 · 暖锋','warm','锋面前进方向不变，哪些气团的位置发生交换？降水区在地面锋线的哪边？'],['变式 · 两站先后','twin','把站点从偏西移到偏东。雨带通过的时刻会怎样推迟？'],['综合 · 信息边界','dry','气温明显下降，站点却没有下雨。仅凭是否下雨能否判断锋面类型？']],
 pattern:/锋面|天气系统|冷锋|暖锋|气团|天气与气候|大气受热|灾害性天气|气压系统|大气运动/,
 refs:ref('英国气象局 · 锋面和天气变化','https://weather.metoffice.gov.uk/learn-about/weather/atmosphere/weather-fronts'),
 init:()=>({front:0,t:6,x:300,lo:9,gap:11,dry:0}),
 draw(s){
  let c=sky(s,s.t),xf=c.p,front=s.front?'暖锋':'冷锋',cold=!s.front
  let g=txt(15,29,'西',I,22,true,'start')+arrow(182,19,415,19,inkFor(s.front),3)+txt(585,29,'东',I,22,true,'end')+txt(295,48,front+'向东推进',inkFor(s.front),19,true)
  g+=rect(16,61,568,171,N,Y,0)
  let top=xf+(cold?-141:266),edge=cold?16:584
  let xs=cap(top,16,584),ys=232-(xs-xf)/(top-xf)*171
  g+=path('M'+edge+' 232 L'+xf+' 232 L'+xs+' '+ys+' L'+xs+' 61 L'+edge+' 61 Z',N,U)+ln(xf,232,xs,ys,B,3)+ln(15,232,585,232,I,3)
  let left=s.front?xf+3:xf-84,right=s.front?xf+162:xf+12
  if(!s.dry){
   for(let x=left;x<=right;x+=13)if(x>=22&&x<=573)g+=seq(4,j=>ln(x,141+j*21,x-5,152+j*21,B,2))
   let mx=(left+right)/2
   if(mx>12&&mx<585)g+=cloud(mx,130,cold?42:73)
  }
  let x1=xf+(cold?51:3),x2=xf+(cold?-48:193)
  if(x1<551&&x2>20)g+=arrow(x1,209,cap(x2,24,575),75,R,3)
  g+=txt(97,47,cold?'冷气团':'暖气团',cold?B:R,21,true)+txt(500,47,cold?'暖气团':'冷气团',cold?R:B,21,true)
  g+=dot(xf,232,6,inkFor(s.front))+hit('station',rect(s.x-16,205,32,26,I,W,0)+path('M'+(s.x-22)+' 205 l22 -16 l22 16 Z',I,I)+rect(s.x-6,216,12,16,I,I,0)+dot(s.x,216,29,N,'transparent'))
  g+=txt(s.x,261,'观测站',I,20,true)
  const x=t=>67+t*42,y=q=>391-87*(q-s.lo)/s.gap
  g+=ln(67,391,571,391,D)+ln(67,304,571,304,L)+txt(56,311,(s.lo+s.gap)+'°',R,19,false,'end')+txt(56,397,s.lo+'°',B,19,false,'end')
  let points=[]
  for(let j=0;j<=120;j++){
   let t=j/10,p=sky(s,t);points.push([x(t),y(p.temp)])
   if(p.rain&&!s.dry)g+=ln(x(t),282,x(t),291,B,4)
  }
  g+=poly(points,T,3)+seq(7,i=>txt(x(i*2),422,i*2,D,20))+txt(324,443,'时间 / h',D,19)+txt(33,284,'雨',B,20,true)
  g+=ln(x(s.t),278,x(s.t),395,R,2,'5 5')+grip('time',x(s.t),y(c.temp),R)+area('time',61,271,519,160)
  let phase=abs(c.r)<21?'过境':c.r>0?'过境前':'过境后'
  return {svg:g,read:[['站点气温',fix(c.temp,1)+' °C'],['站点状态',phase],['站点降雨',c.rain&&!s.dry?'有雨':'无雨'],['经过时刻',fix((s.x-50)*3/125,1)+' h']],note:(cold?'冷空气楔入下方，暖空气较快抬升，温度下降。常见降水区在锋线附近及锋后。':'暖空气沿冷气团缓慢上滑，常见降水区在锋前，过境后温度升高。')+'蓝条表示模型中的站点降雨时段。锋面匀速，坡度夸大，忽略地形与日变化。空气偏干时，抬升也可能没有降雨。',controls:[choose('front','锋面',['冷锋','暖锋']),choose('dry','水汽条件',['充足','偏干']),range('x','站点距图左端',125,480,5,' km'),range('t','经过时间',0,12,.1,' h'),range('lo','冷气团气温',0,15,1,' °C'),range('gap','两气团温差',3,16,1,' °C')]}
 },
 pointer(s,k,x){if(k==='station')s.x=cap(round(x/5)*5,125,480);else{s.running=false;s.t=cap(fix((x-67)/42,1),0,12)}},
 tick(s,dt){if(s.t>=12)s.t=0;s.t=min(s.t+dt,12);if(s.t>=12)s.running=false}
},{cold:{},warm:{front:1,t:4},twin:{x:450,t:8},dry:{dry:1,t:5.5}})
function inkFor(front){return front?R:B}


function evidence(s){
 let a=90-s.a/2,b=80-s.b/2
 return {a,b,verdict:a>b?'甲组较高':a<b?'乙组较高':'两组相同'}
}
add({
 id:'extraevidence',sub:'cn',title:'材料互证与结论边界',height:438,ask:'读书会甲组在两个年级的完读率都更高，合起来也一定更高吗？',hint:'拖动两条人数分界线，改变每组的年级构成。展开分年级材料，比较总表和分表，再尝试修改报道标题。',
 cases:[['基础 · 核对总表','fair','人数构成相同时，分别核对甲、乙两组完成阅读的人数。标题能写到什么程度？'],['变式 · 总表反转','reverse','只看总表，哪组表现更好？再看分表，试着给两份材料写一句不矛盾的概括。'],['变式 · 找临界点','equal','保持乙组不动。甲组七年级有多少人时，总表相同而分表有差别？'],['综合 · 修改标题','cause','试着把“导致”换成能被图表支持的措辞。怎样的补充材料才更能说明因果关系？']],
 pattern:/信息核实|图表|多材料|信息类文本|非连续性文本|调查报告|推断|论点|论据|论证|科学论证|证据|新闻|逻辑|采访|推理/,
 refs:[['人民教育出版社 · 普通高中语文课程标准','https://www.pep.com.cn/xw/zt/rjwy/gzkb2020/202205/P020220517522412911080.pdf#page=40'],['加州大学伯克利分校 · 分组权重与辛普森悖论','https://www.stat.berkeley.edu/~rgiordano/imgs/JSM-2013-MH.pdf#page=13']],
 init:()=>({a:50,b:50,details:1,claim:0}),
 draw(s){
  let {a,b,verdict}=evidence(s),gap=a-b,who=gap>0?'甲':'乙'
  let words=['本次样本中，'+(gap?who+'组总体完读率较高':'两组总体完读率相同'),'七、八年级分开看，甲组完读率都更高','参加甲组导致各年级完读率提高'][s.claim]
  let svg=txt(20,29,'校刊调查 · 两组各 100 人',I,22,true,'start')+txt(578,29,'模拟数据',D,20,false,'end')
  svg+=seq(2,i=>{
   let y=50+70*i,r=i?s.b:s.a,x=102+4.56*r
   return txt(13,y+31,i?'乙组':'甲组',I,21,true,'start')+rect(102,y,456,47,T,P)+rect(102,y,4.56*r,47,B,U)+area(i?'b':'a',88,y-7,480,61)+grip(i?'b':'a',x,y+23,B)
  })
  svg+=txt(198,194,'蓝 · 七年级',B,20,true)+txt(417,194,'绿 · 八年级',T,20,true)
  svg+=txt(79,81,s.a,B,19,true)+txt(79,151,s.b,B,19,true)+txt(579,81,100-s.a,T,19,true)+txt(579,151,100-s.b,T,19,true)
  svg+=rect(20,205,560,127,L,'#fcfcfa')+ln(20,245,580,245,L)+ln(20,289,580,289,L)
  svg+=each(['完读率','七年级','八年级','共计'],(t,i)=>txt([77,219,360,508][i],232,t,I,21,true))
  svg+=seq(2,i=>{
   let m=i?s.b:s.a,y=275+i*44
   return txt(77,y,i?'乙组':'甲组',D,21,true)+txt(219,y,s.details?round(m*(i?.3:.4))+'/'+m+' 人':'？',B,21)+txt(360,y,s.details?round((100-m)*(i?.8:.9))+'/'+(100-m)+' 人':'？',T,21)+txt(508,y,(i?b:a)+'%',R,23,true)
  })
  svg+=area('table',20,205,560,129)+txt(300,361,'点表格显示或隐藏分组材料',D,19)
  svg+=hit('claim',rect(20,374,560,55,s.claim===2?R:T,s.claim===2?Y:P)+txt(300,409,words,s.claim===2?R:T,22,true))
  let note=s.claim===2?'这个标题越过了证据边界。两组参加者可能原本就有不同的阅读习惯。可补充入组前测、相同阅读任务和分组方法。':s.claim===1?(s.details?'七年级为 40% 对 30%，八年级为 90% 对 80%，可支持这句分组描述。':'总表不能说明每个年级的情况，点开分组数据补证。'):'总表支持的是这次样本中的描述。整体完读率是分组完读率按人数加权后的结果。'
  return {svg,read:[['甲组完读',a+' 人'],['乙组完读',b+' 人'],['合并比较',verdict]],note:note+(gap<0&&s.details?'甲组中较低完读率的七年级占比大，合并后可能反转。':''),controls:[range('a','甲组七年级人数',10,90,10,' 人'),range('b','乙组七年级人数',10,90,10,' 人'),choose('details','分年级材料',['遮住','展开']),choose('claim','标题的说法',['总体描述','分组描述','因果判断'])]}
 },
 pointer(s,k,x,y,p){if(k==='a'||k==='b')s[k]=cap(round((x-102)/45.6)*10,10,90);else if(p==='down'){if(k==='table')s.details=1-s.details;else s.claim=(s.claim+1)%3}}
},{fair:{},reverse:{a:80,b:20},equal:{a:50,b:30},cause:{a:80,b:20,claim:2}})
// The working cube is [0,1]^3. Camera projection is orthogonal, so a plane
// viewed along its normal has the same shape as the independently drawn section.
const corners=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]]
const edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]
const faces=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]]
const planeCoord=([x,y,z])=>[(x-y)/sqrt(2),(2*z-x-y)/sqrt(6)]
function crossing(a,b,h){
 let f=sum(a)-h,g=sum(b)-h
 if(f*g>0||f===g)return null
 return a.map((x,i)=>x+(b[i]-x)*f/(f-g))
}
function section(h){
 let cut=[]
 for(let [j,k] of edges){
  let p=crossing(corners[j],corners[k],h)
  if(p&&!cut.some(v=>v.every((n,i)=>abs(n-p[i])<1e-9)))cut.push(p)
 }
 const arg=p=>{let [x,y]=planeCoord(p);return atan2(y,x)}
 cut.sort((a,b)=>arg(a)-arg(b))
 return cut
}
const volFrac=t=>(t**3-3*max(0,t-1)**3+3*max(0,t-2)**3)/6
const faceArea=t=>sqrt(3)/2*(t*t-3*max(0,t-1)**2+3*max(0,t-2)**2)
const closed=(ps,c,f,w=2)=>poly(ps.concat([ps[0]]),c,w,f)
const normEl=Math.atan(1/sqrt(2))/rad
add({
 id:'extracube',sub:'math',title:'正方体的截面与体积比',height:443,
 ask:'垂直于体对角线切正方体，截面为什么会从三角形变成六边形？',
 hint:'拖左侧立体图旋转，拖下方刻度平移截面。对比右侧真实形状，沿 AG 观察后再换一个视角。',
 cases:[['基础 · 截去一角','tetra','从顶点 A 沿三条棱量出相同距离。用三棱锥体积公式推算 A 侧占比。'],['变式 · 经过顶点','vertex','从 t = 1 开始略微加大 t。截平面原来经过几个顶点？它现在穿过几条棱？'],['变式 · 正六边形','hex','截面过体对角线中点时，检验六个交点是否全是棱中点。怎样解释两个部分等体积？'],['综合 · 对称截面','mirror','比较 t = 0.6 与 t = 2.4。截面形状、面积和 A 侧体积占比各有什么联系？']],
 pattern:/立体几何|空间向量|体积与截面|点线面|空间几何体|三棱锥|正方体|法向量|截面/,
 refs:[['布朗大学 · 从不同方向切立方体','https://www.math.brown.edu/tbanchof/Beyond3d.new/chapter3/s3_2.html'],['OpenStax · 用截面求体积','https://openstax.org/books/calculus-volume-2/pages/2-2-determining-volumes-by-slicing']],
 init:()=>({h:.6,side:4,az:-33,el:23,drag:null,phase:.6}),
 draw(s){
  let az=rad*s.az,el=rad*s.el,h=s.h,k=s.side
  let eye=[sin(az)*cos(el),cos(az)*cos(el),sin(el)]
  const project=([x,y,z])=>[180+178*((x-.5)*cos(az)-(y-.5)*sin(az)),195-178*((z-.5)*cos(el)-((x-.5)*sin(az)+(y-.5)*cos(az))*sin(el))]
  const front=(i,j)=>corners[i].some((v,k)=>corners[j][k]===v&&eye[k]*(v-.5)>1e-8)
  const cut=section(h),a=project(corners[0]),b=project(corners[6]),over=hypot(a[0]-b[0],a[1]-b[1])<22
  let svg=txt(179,27,'旋转观察',D,20,true)+txt(474,27,'截面实形',T,21,true)+ln(356,37,356,338,L)
  for(let f of faces){
   if(!corners[f[0]].some((v,j)=>f.every(i=>corners[i][j]===v)&&eye[j]*(v-.5)>1e-8))continue
   const shade=[]
   for(let i=0;i<4;i++){
    let p=corners[f[i]],q=corners[f[(i+1)%4]]
    if(sum(p)<=h)shade.push(project(p))
    let cp=crossing(p,q,h)
    if(cp)shade.push(project(cp))
   }
   if(shade.length>=3)svg+=closed(shade,N,'#eef4fb')
  }
  svg+=each(edges,([i,j])=>front(i,j)?'':ln(...project(corners[i]),...project(corners[j]),D,1.8,'5 5'))
  if(!over)svg+=ln(...a,...b,R,2.6,'6 4')
  svg+=closed(cut.map(project),T,'rgba(64,174,143,.32)',3)
  svg+=each(edges,([i,j])=>front(i,j)?ln(...project(corners[i]),...project(corners[j]),I,2.5):'')
  svg+=each(cut,p=>dot(...project(p),5,T,W,2.5))
  if(over)svg+=dot(...a,5,R)+txt(a[0]+8,a[1]-14,'A、G',R,20,true,'start')
  else svg+=each([a,b],([x,y],i)=>dot(x,y,5,R)+txt(cap(x+(x>180?14:-14),14,342),cap(y+(y>195?19:-10),46,354),i?'G':'A',R,21,true))
  const profile=cut.map(p=>{let [x,y]=planeCoord(p);return [475+x*115,146-y*115]})
  let name=cut.length===3?'等边三角形':abs(h-1.5)<1e-8?'正六边形':'六边形'
  svg+=closed(profile,T,P,3)+each(profile,([x,y])=>dot(x,y,4,T))+txt(475,268,name,T,24,true)
  svg+=txt(475,303,'t = '+fix(h),I,22,true)+txt(475,334,'截点 '+cut.length+' 个',D,20)
  let pointer=36+h*176
  svg+=area('angle',7,34,344,321)+ln(36,382,564,382,L,7)+ln(36,382,pointer,382,B,7)
  svg+=seq(7,i=>ln(36+i*88,374,36+i*88,391,D)+txt(36+i*88,418,i/2,D,20))+grip('position',pointer,382,B)+area('position',12,355,578,80)
  let val=volFrac(h),sA=faceArea(h)*k*k
  let why=h<=1?'截面交于从 A 发出的三条棱，三条截距均为 tL。A 侧为三棱锥，体积占比 t³/6。':h>=2?'从 G 看对称的小三棱锥。A 侧体积占比等于 1 − (3 − t)³/6。':'完整三棱锥越出正方体的三个角各截去一个小三棱锥，A 侧占比为 [t³ − 3(t − 1)³]/6。'
  return {svg,read:[['截面面积',fix(sA,3)],['A 侧体积占比',pct(val,2)],['A 侧体积',fix(val*k**3,3)],['G 侧体积',fix((1-val)*k**3,3)]],formula:'x+y+z=tL,\\qquad \\vec n=(1,1,1)',note:'取 A 为原点，三条棱为坐标轴，棱长为 L。G 是对角顶点，AG 平行于截面的法向量。蓝色为 A 侧外表面，绿色为截面。'+why+' 左图按比例缩放，右图独立绘制截面的真实形状。',controls:[range('h','截面位置 t',.15,2.85,.01),range('side','正方体棱长 L',1,10),action('mirrorpos','切到对称位置'),action('normal','沿 AG 观察'),action('sideview','斜看立体图')]}
 },
 action(s,k){
  s.running=false
  if(k==='mirrorpos')s.h=s.phase=fix(3-s.h)
  else if(k==='normal'){s.az=45;s.el=normEl}
  else{s.az=-33;s.el=23}
 },
 change(s,k,v){s[k]=v;if(k==='h'){s.running=false;s.phase=v}},
 pointer(s,k,x,y,p){
  if(k==='angle'){
   if(p==='down')s.drag=[x,y,s.az,s.el]
   let g=s.drag;if(!g)return
   s.az=(g[2]+(x-g[0])*.65)%360;s.el=cap(g[3]+(g[1]-y)*.55,-89,89)
   if(p==='up')s.drag=null
  }else{
   let r=cap(fix((x-36)/176),.15,2.85),q=round(2*r)/2
   s.h=s.phase=abs(q-r)<.035?q:r;s.running=false
  }
 },
 tick(s,dt){if(s.phase>=2.85)s.phase=.15;s.phase=min(2.85,s.phase+dt*.38);s.h=fix(s.phase);if(s.phase>=2.85)s.running=false}
},{tetra:{},vertex:{h:1,phase:1},hex:{h:1.5,phase:1.5},mirror:{h:2.4,phase:2.4}})


const choices=['which','that','where','whose','省略']
const parts=[
 ['We visited the school.','we visited','宾语','We visited ___ .','visit 是及物动词，地点名词在这里作它的宾语。',[0,1,4]],
 ['We first met there.','we first met','地点状语','We first met ___ .','we first met 已经有主语和谓语，缺的是见面的地点。where 在这里相当于 at which。',[2]],
 ['The school won a prize.','won a prize','主语','___ won a prize.','won 的动作发出者是学校。从句缺主语，关系词不能省略。',[0,1]],
 ['Its team won a prize.','team won a prize','所属关系','___ team won a prize.','team 需要表所属的限定语。whose 可以表示某个事物的所属关系。',[3]]
]
function allowed(s){return parts[s.sentence][5].filter(i=>!s.extra||i!==1&&i!==4)}
add({
 id:'extraclause',sub:'en',title:'定语从句的成分拼接',height:411,ask:'同一个先行词 school，为什么有时用 which，有时用 where？',hint:'点第二句更换语境，把下方卡片拖到连接处，也可以直接点卡片。尝试保留或去掉关系词，再给句子加上逗号。',
 cases:[['基础 · 补宾语','visit','还原第二句，判断 visit 后少了什么。换成 that 或省略，句子还能成立吗？'],['变式 · 补地点','place','先行词仍是 school，第二句换为见面。which 为什么不能直接代替 where？'],['变式 · 补主语','subject','哪个词在从句里做 won 的主语？试试把关系词省掉。'],['综合 · 非限制性','comma','加上逗号后，that 和省略还有没有位置？再换成校队获奖，试着表达所属关系。']],
 pattern:/定语从句|关系代词|先行词|关系副词|语法填空|句子成分|句子结构|关系词|短文填空|从句|relative clause/i,
 refs:ref('British Council · Relative pronouns and relative clauses','https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/relative-pronouns-relative-clauses'),
 init:()=>({sentence:0,choice:0,extra:0,drag:null}),
 draw(s){
  let [old,clause,part,gap,why]=parts[s.sentence],ok=allowed(s).includes(s.choice),w=s.choice===4?'∅':choices[s.choice]
  let lead=s.extra?'This is Oak School':'This is the school',base=s.extra?old.replace('the school','Oak School').replace('The school','Oak School'):old
  let svg=rect(15,12,568,100,L,'#f8faf9')+txt(35,49,'A',T,23,true)+txt(70,49,lead+'.',I,25,true,'start')
  svg+=hit('line',rect(16,62,566,49,N,'transparent')+txt(35,94,'B',B,23,true)+txt(70,94,base,B,24,true,'start')+txt(563,93,'换一句 ↻',B,19,false,'end'))
  svg+=arrow(297,113,297,140,D)+txt(300,171,gap,B,25,true)+txt(300,202,'空位的作用 · '+part,D,20)
  svg+=hit('style',rect(16,217,568,98,ok?T:R,ok?P:Y)+txt(300,250,lead+(s.extra?',':''),I,24,true))
  svg+=hit('gap',rect(71,259,130,48,ok?T:R,W)+txt(136,291,w,ok?T:R,24,true))+txt(216,291,clause+'.',I,24,true,'start')
  svg+=seq(5,i=>btn('c'+i,12+116*i,338,111,57,choices[i],s.choice===i,i===s.choice&&!ok?R:T,21))
  if(s.drag){let [i,x,y]=s.drag;svg+=rect(cap(x-60,8,472),cap(y-28,8,347),120,54,B,U)+txt(cap(x,68,532),cap(y,36,375)+7,choices[i],B,23,true)}
  let issue=s.extra&&(s.choice===1||s.choice===4)?'逗号后的补充说明不使用 that，关系词也不能直接省略。':why
  let remark=ok?'拼接成立。':s.choice===4?'这里不能省略。':'这张卡与空位不匹配。'
  return {svg,read:[['从句空位',part],['当前拼法',ok?'可用':'待调整'],['可用卡片',allowed(s).map(i=>choices[i]).join(' / ')]],note:remark+issue+' ∅ 表示读写时不放任何词。图中只比较这五种选项。',controls:[choose('sentence','原句 B 的情景',['参观','相遇','学校获奖','校队获奖']),choose('extra','先行词与从句',['限定哪所学校','补充说明']),action('again','换一句 B')]}
 },
 action(s){s.sentence=(s.sentence+1)%4},
 pointer(s,k,x,y,p){
  if(k[0]==='c'){
   if(p==='down')s.drag=[+k[1],x,y,x,y]
   let d=s.drag;if(!d)return;d[1]=x;d[2]=y
   if(p==='up'){if(hypot(x-d[3],y-d[4])<30||(x>=23&&x<284&&y>211&&y<=317))s.choice=d[0];s.drag=null}
  }else if(p==='down'){
   if(k==='line')s.sentence=(s.sentence+1)%4
   if(k==='style')s.extra=1-s.extra
   if(k==='gap')s.choice=(s.choice+1)%5
  }
 }
},{visit:{},place:{sentence:1,choice:0},subject:{sentence:2,choice:4},comma:{sentence:0,extra:1,choice:1}})


const openEra=[
 [1980,'经济特区','深、珠、汕、厦','深圳、珠海、汕头、厦门四个经济特区设立，广东占三席。'],
 [1984,'沿海城市','沿海 14 城','扩大开放至 14 个沿海港口城市，广州、湛江在列。开放城市与经济特区是两类安排。'],
 [1985,'经济开放区','三个沿海地区','长江三角洲、珠江三角洲、闽南厦漳泉三角地区成为沿海经济开放区，视野从城市拓展到相邻区域。'],
 [1988,'海南经济特区','海南','海南建省并设经济特区。要把它和 1980 年设立的四个经济特区分开。'],
 [1990,'开发开放浦东','上海浦东','上海浦东开发开放。从上海的既有开放基础出发，思考长江流域可以怎样联动。'],
 [1992,'沿江沿边内陆','武汉、成都等','武汉等沿江城市、部分沿边城市和内陆省会城市扩大开放，区域布局进一步拓展。'],
 [2001,'加入世贸组织','国际经贸规则','中国正式加入世界贸易组织，开放由区域试点进一步拓展到多边贸易规则层面。']
]
const openX=j=>48+j*84
const markers=[[124,149],[307,148],[483,148],[123,257],[309,257],[485,257],[302,352]]
add({
 id:'extraopen',sub:'his',title:'对外开放的时空证据',height:430,ask:'从广东沿海试点到加入世贸组织，怎样用史实说明开放方式的变化？',hint:'拖动上方的年份线，点下方节点查看史实。固定一个年份，再向后推进，挑出两条有比较价值的证据。',
 cases:[['基础 · 广东起步','local','1980 年四个经济特区中，哪些位于广东？1984 年的广州和湛江属于哪类开放安排？'],['变式 · 从点到面','coast','用两个节点说明，沿海开放如何从单个城市扩大到地区。'],['变式 · 沿江与内陆','inside','以浦东为起点，寻找 1992 年不同方位上的开放事例。'],['综合 · 规则层面','global','比较 1980 年和 2001 年。仅用“又多开几个城市”能概括后一次变化吗？']],
 pattern:/改革开放|对外开放|经济特区|中国特色社会主义|全球化与全球治理|现代化建设|世界贸易组织|特区|开放格局/,
 refs:[['国家统计局 · 中国对外开放的历史进程','https://www.stats.gov.cn/zt_18555/ztfx/qzxzgcl60zn/202303/t20230301_1920381.html'],['人民教育出版社 · 历史课程专题教学','https://www.pep.com.cn/xw/zt/xkzt/gdjs/khjt/202105/P020210513378628732757.pdf#page=14']],
 init:()=>({index:0,pin:0}),
 draw(s){
  let current=openEra[s.index],base=openEra[s.pin],delta=current[0]-base[0]
  let svg=ln(42,60,554,60,L,5)+ln(openX(s.index),60,openX(s.pin),60,T,5)
  svg+=each(openEra,([year],j)=>txt(openX(j),34,year,j===s.pin?R:j===s.index?T:D,21,j===s.index||j===s.pin)+dot(openX(j),60,7,j===s.pin?R:D,j<=s.index?T:W))
  svg+=grip('time',openX(s.index),60,T)+area('time',10,4,580,85)
  svg+=txt(300,94,'节点等距排列，箭头表示叙述次序',D,19)
  svg+=each([[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]],([i,j])=>{
   let [x,y]=markers[i],[u,v]=markers[j],c=j<=s.index?T:L
   if(i===2)return path('M483 187 V204 H123 V207',c)+arrow(123,203,123,218,c)
   if(i===5)return path('M485 295 V305 H302',c)+arrow(302,305,302,316,c)
   return arrow(x+78,y,u-81,v,c)
  })
  svg+=each(openEra,([year,t,z],j)=>{
   let [x,y]=markers[j],a=s.index===j,b=s.pin===j
   return hit('e'+j,rect(x-79,y-36,158,72,a?T:b?R:L,a?P:b?Y:W)+txt(x,y-6,t,a?T:b?R:j>s.index?D:I,20,true)+txt(x,y+23,z,j>s.index?D:I,19))
  })
  svg+=txt(300,418,'对照 '+base[0]+' 年　→　观察 '+current[0]+' 年',I,22,true)
  let note=current[3]+(s.index===s.pin?' 请把时间线移到另一个节点，比较两次开放安排。':' 对照材料 · '+base[3])
  return {svg,read:[['观察史实',current[1]],['对照史实',base[1]],['相隔',abs(delta)+' 年']],note,controls:[action('pin','固定当前年'),action('prev','前一节点',s.index===0),action('next','后一节点',s.index===6)]}
 },
 action(s,k){if(k==='pin')s.pin=s.index;else s.index=cap(s.index+(k==='next'?1:-1),0,6)},
 pointer(s,k,x,y,p){if(k==='time')s.index=cap(round((x-48)/84),0,6);else if(p==='down')s.index=+k[1]}
},{local:{},coast:{index:2,pin:0},inside:{index:5,pin:4},global:{index:6,pin:0}})
const facts=[['有资格','已报名'],['已报名','有资格'],['未报名','无资格'],['无资格','未报名']]
const situations=[['有资格','已报名'],['无资格','已报名'],['无资格','未报名'],['有资格','未报名']]
const validFact=[
 [[true,true],[true,true],[false,false],[false,false]],
 [[false,false],[true,false],[false,false],[true,false]],
 [[false,false],[false,false],[true,true],[true,true]],
 [[true,false],[false,false],[true,false],[false,false]]
]
add({
 id:'extrareason',sub:'pol',title:'必要条件、推理与反例',height:434,ask:'“只有报名，才有参赛资格”能推出“报名就有资格”吗？',hint:'先选推理方向，再点图中的一个情形。寻找既满足规则和已知条件、又让结论不成立的那一行。',
 cases:[['基础 · 肯定前件','direct','已知一位同学有参赛资格，能否断定他已报名？找出所有符合前提的行。'],['变式 · 反向推理','inverse','已报名但未通过选拔的同学，能否成为这个推理的反例？'],['变式 · 否定后件','contra','未报名时为什么必然无资格？比较它和原命题的真假条件。'],['综合 · 改成充要条件','iff','假设报名既必要又充分。哪一行被新规则排除？原来无效的推理能否成立？']],
 pattern:/判断与推理|假言|逻辑|推理|必要条件|充分条件|思维规则|概念、判断|科学思维|形式逻辑/,
 refs:ref('OpenStax · 逻辑命题与充分必要条件','https://openstax.org/books/introduction-philosophy/pages/5-2-logical-statements'),
 init:()=>({iff:0,mode:0,row:0}),
 draw(s){
  let [a,b]=facts[s.mode]
  let states=situations.map((v,j)=>{
   let rule=j!==3&&!(s.iff&&j===1),[known,conclusion]=validFact[j][s.mode],eligible=rule&&known,counter=eligible&&!conclusion
   return {rule,known,conclusion,eligible,counter,msg:!rule?'违反规则':!known?'不合已知':counter?'是反例':'符合结论'}
  }),bad=states.some(r=>r.counter),r=states[s.row]
  let svg=txt(300,35,s.iff?'规则　报名当且仅当有参赛资格':'规则　只有报名，才有参赛资格',I,24,true)
  svg+=btn('flip',105,55,149,56,a,true,B,23)+arrow(264,83,335,83,D,3)+btn('flip',346,55,149,56,b,true,T,23)
  svg+=txt(300,140,'上方是待检验的推理　·　点任一词交换方向',D,19)
  svg+=each(['参赛资格','报名情况','检验结果'],(v,j)=>txt(100+193*j,178,v,I,21,true))
  svg+=each(situations,([a,b],j)=>{
   let t=states[j],y=192+57*j
   return hit('row'+j,rect(19,y,562,50,j===s.row?I:L,t.counter?Y:t.eligible?P:'#f5f7f7')+txt(100,y+33,a,t.eligible?I:D,21)+txt(293,y+33,b,t.eligible?I:D,21)+txt(486,y+33,t.msg,t.counter?R:t.eligible?T:D,21,true)+dot(41,y+25,7,j===s.row?I:L,j===s.row?I:W))
  })
  let note=!r.rule?'这行违反规则，不能用作反例。':!r.known?'这行不满足待检验推理的已知条件，暂不考虑。':r.counter?'已报名又无资格，例如选拔落选，正好构成反例。':'这行支持结论。还要遍查其他符合前提的行。'
  return {svg,read:[['符合前提',states.filter(v=>v.eligible).length+' 行'],['反例',bad?'存在':'没有'],['推理',bad?'不必然成立':'有效']],note:note+' 令 P 表示有资格，Q 表示已报名。'+(s.iff?'两者等价，正反两个方向都有效。':'P 足以推出 Q，Q 是 P 的必要条件。'),formula:s.iff?'P\\iff Q':'P\\Rightarrow Q\\quad\\Leftrightarrow\\quad \\neg Q\\Rightarrow\\neg P',controls:[choose('mode','待检验方向',facts.map(([a,b])=>a+' → '+b)),choose('iff','报名条件',['仅要求必要','既必要又充分'])]}
 },
 pointer(s,k,x,y,p){if(p!=='down')return;if(k==='flip')s.mode=s.mode%2?s.mode-1:s.mode+1;else s.row=+k[3]}
},{direct:{},inverse:{mode:1,row:1},contra:{mode:2,row:2},iff:{iff:1,mode:1,row:1}})
})()

