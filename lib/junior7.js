;(function(){
'use strict'
// g may be switched between the rounded value used in school exercises and 9.8 N/kg.
const {min,max,cos,sin,abs,round,sqrt,hypot,PI}=Math
const K='#1d3434',A='#006c60',B='#285e92',G='#617875',R='#aa4829',L='#dce8e3',C='#e3f3ef',H='#fae6d3',W='#dbeefa'
const clamp=(x,a,b)=>max(a,min(b,x)),f=(x,n=2)=>+x.toFixed(n),seq=(n,g)=>Array.from({length:n},(_,i)=>g(i)).join('')
const txt=(x,y,t,c=K,z=20,a='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" text-anchor="'+a+'" fill="'+c+'">'+t+'</text>'
const line=(x,y,u,v,c=K,w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'" stroke-linecap="round"/>'
const poly=(d,c=K,w=2,b='none',dsh='')=>'<path d="'+d+'" fill="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dsh+'" stroke-linejoin="round" stroke-linecap="round"/>'
const box=(x,y,w,h,b='none',c=K,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+b+'" stroke="'+c+'" stroke-width="2" rx="'+r+'"/>'
const dot=(x,y,r=4,c=A,b=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="2.5" fill="'+b+'"/>'
const hit=(key,x,y,w,h)=>'<rect data-hit="'+key+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="transparent"/>'
function arrow(x,y,u,v,c=B,w=2.6){
 let l=hypot(x-u,y-v);if(l<.1)return ''
 let dx=(x-u)/l,dy=(y-v)/l,b=min(10,l*.55)
 return line(x,y,u,v,c,w)+poly('M'+(u+dx*b-dy*b*.46)+' '+(v+dy*b+dx*b*.46)+'L'+u+' '+v+'L'+(u+dx*b+dy*b*.46)+' '+(v+dy*b-dx*b*.46)+'Z',c,1.3,c)
}
const range=(k,t,l,h,d=1,u='')=>['range',k,t,l,h,d,u],act=(k,t,disabled=false)=>['button',k,t,disabled],choose=(k,t,a)=>['choose',k,t,a]
const cases=[
 ['测密度','density','把物块慢慢浸没。只浸入一半就用质量除以排水体积，会把密度估高还是估低？'],
 ['杠杆','lever','拖动挂点使杠杆平衡。把左边的力减半，还能靠改变力臂恢复平衡吗？'],
 ['滑轮组','pulley','先数支承动滑轮的绳段。增加一段后，拉力、绳端移动距离与机械效率各怎样变？'],
 ['液体压强','liquid','把探头平移，再把它下移。哪次操作改变了 U 形管的液面高度差？'],
 ['测浮力','float','缓慢下放物块。完全浸没以后继续下降，测力计示数还会变化吗？换成木块再试。'],
 ['接触压强','contact','同一块砖换个面放置，支持面受到的压力和压强会一起改变吗？'],
 ['比热容','heat','同一时间内，两份等质量样品吸热相同。哪一份升温快？怎样从图线斜率判断比热容？'],
 ['测摩擦力','friction','先匀速拉动木块，再缓慢增大拉力。测力计在什么时候能直接读出滑动摩擦力？']
]
const base=[
 {rho:2.7,volume:20,water:40,fraction:100},
 {F1:4,F2:6,L1:30,L2:25,angle:0,omega:0},
 {type:2,load:90,extra:12,lift:50,eff:100},
 {rho:1000,depth:25,hpos:50},
 {body:2,volume:180,rho:1000,depth:75},
 {pos:0,mass:3,extra:0},
 {c:2100,mass:.5,time:60,power:75},
 {mode:0,mu:.3,mass:1.5,ratio:1.25,pull:4,speed:.4,x:0,face:0}
]
function init(j=0){return {_case:j,earth:0,running:false,...base[j]}}
const g=s=>s.earth?9.8:10
const gravity=choose('earth','重力系数 g',['10 N/kg','9.8 N/kg'])
function panel(x,y,w,label,color){return box(x,y,w,34,color,'none',8)+txt(x+w/2,y+23,label,K,18)}
function meter(x,y,w,h,val,cap,c){
 let t=clamp(val/cap,0,1)
 return box(x,y,w,h,'#f5f8f7','none',3)+box(x,y,w*t,h,c,'none',3)
}
function density(s){
 const V=s.volume,initial=s.water,added=V*s.fraction/100,total=initial+added,m=V*s.rho
 function vessel(x,v,object){
  let y=315-v*2.15,z=box(x-49,y,98,315-y,W,'none',0)+poly('M'+(x-50)+' 72v243h100V72',K,2.3)+line(x-49,y,x+49,y,B,2.2)+line(x-69,319,x+69,319,K,4)
  for(let j=0;j<=100;j+=5){
   let a=315-j*2.15
   z+=line(x-49,a,x-(j%20?41:32),a,G,1.6)
   if(j%20===0)z+=txt(x-56,a+5,j,G,16,'end')
  }
  if(object){
   const h=2.15*V*1.6,w=98/1.6,t=y-h*(1-s.fraction/100)
   z+=line(x+10,40,x+10,t,G,1.7)+box(x+10-w/2,t,w,h,H,R,4)
   z+=line(x-49,y,x+49,y,B,1.7,'5 4')+hit('fraction',x-48,53,112,263)
  }
  return z+txt(x,349,f(v,1)+' mL',B,22)
 }
 let z=panel(30,9,243,'原水量',C)+panel(328,9,242,'浸入 '+s.fraction+'%',H)
 z+=vessel(149,initial,false)+vessel(436,total,true)+line(203,315-initial*2.15,382,315-initial*2.15,G,1.4,'6 5')
 z+=txt(300,383,'天平称得 '+f(m,2)+' g　·　排开水 '+f(added,2)+' mL',A,21)
 return {svg:z,controls:[range('fraction','浸入体积占比',0,100,1,'%'),act('dry','提起'),act('wet','完全浸没'),range('volume','物块体积',5,40,1,' cm³'),range('water','初始水量',35,60,1,' mL'),range('rho','材料密度',1.1,10,.1,' g/cm³')],formula:'\\rho=\\frac{m}{V_2-V_1}',read:[['质量',f(m)+' g'],['初读数',initial+' mL'],['末读数',f(total,1)+' mL'],['计算值',added?f(m/added)+' g/cm³':'待浸入']],status:s.fraction===100?'物块已浸没。两次读数之差恰好等于物块体积。':added?'还没浸没。分母偏小，计算值比真实密度大。':'没有排水，不能拿零当分母。',note:'1 mL 等于 1 cm³。物块不吸水、不溶解，细线体积忽略。完全浸没时，密度为 '+f(m)+' ÷ '+V+' = '+s.rho+' g/cm³。图中按理想体积计算，实际读量筒时视线应与凹液面底部相平。'}
}
function lever(s){
 let l=s.F1*s.L1,r=s.F2*s.L2,a=s.angle,c=cos(a),sine=sin(a),maxF=max(s.F1,s.F2)
 let z=panel(14,8,278,'左侧 '+f(l*c,1)+' N·cm',C)+panel(308,8,278,'右侧 '+f(r*c,1)+' N·cm',H)
 z+=line(34,190,566,190,G,1.4,'6 6')+poly('M300 190L260 288H340Z',G,2,'#eff3f2')+line(235,288,365,288,K,3)
 z+='<g transform="translate(300 190) rotate('+a*180/PI+')">'+box(-255,-8,510,16,'#edf3ee',K,2)
 for(let j=-10;j<=10;j++){
  z+=line(j*24,-8,j*24,j%2?-3:1,G,1.6)
  if(j%2===0&&j!==0)z+=txt(j*24,-14,abs(j*5),G,15)
 }
 z+='</g>'+dot(300,190,6,K,'white')
 function weight(l,F,color,knob){
  let x=300+l*4.8*c,y=190+l*4.8*sine,h=33+39*F/maxF
  return line(x,y,x,y+20,color,2.5)+dot(x,y,6,color,'white')+box(x-22,y+19,44,30,'white',color,5)+txt(x,y+40,f(F,1),color,16)+arrow(x,y+49,x,y+49+h*.45,color)+hit(knob,x-34,y-22,68,110)
 }
 z+=weight(-s.L1,s.F1,A,'left')+weight(s.L2,s.F2,R,'right')
 z+=txt(300,342,'每格 5 cm　·　钩码标重力（N）',G,18)
 z+=txt(300,371,abs(l-r)<.0001?'两侧力矩相等':l>r?'左侧力矩较大':'右侧力矩较大',l>r?A:R,23)
 return {svg:z,read:[['左力臂',f(s.L1*c,1)+' cm'],['右力臂',f(s.L2*c,1)+' cm'],['合力矩大小',f(abs(l-r)*c)+' N·cm']],formula:'F_1 l_1=F_2 l_2',controls:[act('balance','调左力配平'),act('level','放回水平'),range('F1','左侧重力',.1,100,.1,' N'),range('L1','左挂点离支点',5,50,1,' cm'),range('F2','右侧重力',1,10,.5,' N'),range('L2','右挂点离支点',5,50,1,' cm')],status:abs(l-r)<.0001?'已经平衡。换一组挂点和钩码，再检验一次。':abs(a)>=.21?'到达示意挡块。调挂点会自动回到水平。':'点开始释放。力矩大的一端会先下降。',note:'力臂是支点到力的作用线的垂直距离。钩码竖直向下拉，力臂就等于水平距离。横杆倾斜后，两边力臂都要缩短。按轻杆和两端集中质量近似，忽略支点摩擦及钩码相对摆动。'}
}
function pulley(s){
 let n=s.type+1,W=s.load,D=n===1?0:s.extra,h=s.lift/100,force=(W+D)/(n*s.eff/100),eff=W/(n*force),y=229-58*h,end=92+58*n*h
 const r=24,left=240-24*n
 const wheel=(x,bottom)=>{
  let top=bottom?y:70,phase=s.lift/24*(bottom?-1:1)
  return dot(x,top,r,K,bottom?H:C)+line(x-r*cos(phase),top-r*sin(phase),x+r*cos(phase),top+r*sin(phase),G,1.6)+dot(x,top,4,K)
 }
 let z=line(92,21,490,21,K,4)+seq(22,i=>line(96+i*18,20,105+i*18,10,G,1.2))
 let moving=[],fixed=[]
 for(let i=0;i<n;i++){
  let bottom=(n-i)%2===0,x=left+i*r*2
  if(bottom)moving.push(x+r)
  else fixed.push(x+r)
 }
 let x1=left+(n-1)*r,endx=left+2*r*n
 const anchor=n%2?y+32:22
 for(let x of fixed)z+=line(x,21,x,70,G,2)+wheel(x,false)
 for(let x of moving)z+=line(x,y,x,y+32,G,2)+wheel(x,true)
 for(let i=0;i<n;i++){
  let x=left+i*2*r,bottom=(n-i)%2===0
  z+=line(x,i===0?anchor:bottom?70:y,x,bottom?y:70,A,2.7)
  z+=poly('M'+x+' '+(bottom?y:70)+' a24 24 0 0 '+(bottom?0:1)+' 48 0',A,2.8)
 }
 z+=dot(left,anchor,3,A)+line(endx,70,endx,end,R,3)
 if(n>1)z+=line(left,y+32,left+2*r*(n-1),y+32,K,3)
 z+=line(x1,y+32,x1,y+48,K,2)+box(x1-48,y+48,96,49,H,R,5)+txt(x1,y+80,W+' N',R,22)
 z+=arrow(endx,end,endx,end+32,R,3)+txt(endx+12,end+8,'F',R,21,'start')
 z+=txt(24,122,'上升 h',B,17,'start')+arrow(60,259,60,y+30,B,2.4)+txt(24,150,s.lift+' cm',B,17,'start')
 z+=txt(487,82,'拉绳 s',R,18)+txt(487,108,n*s.lift+' cm',R,19)
 z+=hit('lift',x1-59,y+18,118,93)+hit('rope',endx-17,61,55,274)
 z+=txt(300,372,n===1?'定滑轮改变用力方向':'托住动滑轮的绳段数　n = '+n,A,22)
 return {svg:z,read:[['拉力',f(force)+' N'],['有用功',f(W*h)+' J'],['总功',f(n*h*force)+' J'],['机械效率',h?f(100*eff,1)+'%':'尚未做功']],formula:'F=\\frac{G+G_0}{n\\eta_0},\\quad s=nh',controls:[choose('type','滑轮组合',['定滑轮','2 段','3 段','4 段']),range('lift','上升高度',0,100,1,' cm'),range('load','物重',20,200,5,' N'),...(n>1?[range('extra','动滑轮总重',0,40,1,' N')]:[]),range('eff','传动效率',70,100,1,'%')],status:'匀速提升。向下拉绳端或向上拖重物，比较两者的距离。',note:'有用功是物重乘上升高度，总功是拉力乘拉绳距离。机械效率等于有用功除以总功。η₀ 为传动效率，仅计轴摩擦和绳弯曲损耗。动滑轮自重 G₀ 还会消耗额外功。绳不伸长，滑轮半径与轴线位置为示意。'}
}


function liquid(s){
 let dp=s.rho*g(s)*s.depth/100,delta=dp/(1000*g(s))*100
 let x=67+1.82*s.hpos,y=95+3.5*s.depth,h1=205+delta*1.75,h2=205-delta*1.75
 let z=txt(157,45,'液体池',K,21)+txt(448,45,'U 形管 · 水',K,21)
 z+=box(28,95,260,224,W,'none',0)+poly('M28 72V319H288V72',K,3)+line(28,95,288,95,B)
 z+=line(27,95,8,95,G,1.6)+txt(48,76,'液面',B,16,'start')
 for(let j=0;j<6;j++)z+=line(28,95+j*35,40,95+j*35,G,1.6)+txt(44,101+j*35,j*10,G,14,'start')
 z+=poly('M'+x+' '+y+' V59 H365 V'+h1,G,2.4)
 z+=dot(x,y,11,A,C)+line(x-11,y+7,x+11,y+7,A,3)+line(x+1,y,286,y,B,1.5,'5 4')
 let path='M365 60 V330 A55 19 0 0 0 475 330V60'
 z+=poly(path,K,23)+poly(path,'white',19)+poly('M365 '+h1+'V330 A55 19 0 0 0 475 330 V'+h2,B,18)
 z+=line(326,205,510,205,G,1.2,'5 5')+line(355,h1,376,h1,A,2.4)+line(465,h2,486,h2,A,2.4)
 z+=line(376,h1,536,h1,G,1.4,'5 4')+line(486,h2,536,h2,G,1.4,'5 4')
 if(delta>0)z+=arrow(531,205,531,h2,R)+arrow(531,205,531,h1,R)
 z+=txt(561,213,f(delta,1),R,17)+txt(560,233,'cm',G,15)+txt(155,351,'深度 '+s.depth+' cm',B,20)
 z+=txt(296,394,'相同深度处，向各个方向的压强相等。',A,19)+hit('probe',31,72,257,250)
 return {svg:z,formula:'p=\\rho gh=\\rho_0 g\\,\\Delta h',read:[['深度',s.depth+' cm'],['表压',f(dp,1)+' Pa'],['两面高度差',f(delta,2)+' cm']],controls:[range('depth','探头深度',0,50,.5,' cm'),range('hpos','左右位置',0,100,1,'%'),range('rho','池中液体密度',700,1400,10,' kg/m³'),act('oil','换成油'),act('fresh','换成水'),gravity],status:'拖动绿色探头。两管水面的高度差越大，探头处的液体压强越大。',note:'探头处表压是相对外界大气压的增量。深度从自由液面竖直向下量。U 形管内装水，密度 ρ₀ 取 1000 kg/m³，同一池中深度不变时，左右平移不会改变压强。忽略胶膜自重和气柱压差。'}
}
function floating(s){
 const rho=[650,1200,2700,7800][s.body],vol=s.volume
 const frac=min(1,s.depth/100,rho/s.rho),freed=rho<=s.rho&&s.depth/100>=rho/s.rho
 const G0=vol*rho*g(s)*1e-6,up=vol*frac*s.rho*g(s)*1e-6,T=max(0,G0-up)
 let h=47+vol*.13,w=h*.86,top=234,last=top-h*(1-frac)+max(0,s.depth-100)*.55*(freed?0:1)
 let z=txt(141,26,'弹簧测力计',K,20)+box(22,top,248,119,W,'none',0)+poly('M22 177V353H270V177',K,2.5)+line(22,top,270,top,B)
 z+=box(115,39,62,91,'white',A,8)
 for(let j=0;j<=10;j++)z+=line(116,51+j*6.7,j%5?125:135,51+j*6.7,G,1.5)
 for(let i of [0,5,10])z+=txt(109,56+i*6.7,i*2,G,14,'end')
 let b=51+T/20*67
 z+=poly('M127 '+b+'l23 -6v12Z',R,1.2,R)+line(152,b,152,130,G)+txt(190,86,f(T,2)+' N',A,19,'start')
 z+=poly('M146 130'+(freed?' Q92 '+(130+last)/2+' 146 '+last:' V'+last),G,1.9)
 z+=box(146-w/2,last,w,h,H,R,4)+line(74,top,221,top,B,1.4,'6 4')
 z+=txt(436,51,'物块受力对照 / N',K,19)
 let bar=(y,label,val,c)=>txt(312,y,label,c,18,'start')+txt(568,y,f(val),c,19,'end')+meter(312,y+11,256,17,val,G0,c)
 z+=bar(104,'重力 ↓',G0,R)+bar(185,'浮力 ↑',up,B)+bar(266,'拉力 ↑',T,A)
 z+=txt(440,341,'静止时　浮力 + 拉力 = 重力',G,18)+txt(300,388,freed?'物块漂浮，绳子不能把它向下压。':frac===1?'已浸没，继续下降时浮力不再增大。':'向下拖物块，观察测力计怎样变化。',A,20)
 z+=hit('sub',38,146,215,209)
 return {svg:z,read:[['重力',f(G0,3)+' N'],['排液体积',f(frac*vol,1)+' cm³'],['浮力',f(up,3)+' N'],['拉力',f(T,3)+' N']],formula:'F_{\\mathrm b}=\\rho gV_{\\mathrm d}=G-T',controls:[choose('body','材料',['木块','塑料','铝块','铁块']),range('depth','下放位置 · 100% 对应刚浸没',0,145,1,'%'),range('volume','物块体积',30,230,5,' cm³'),range('rho','液体密度',700,1400,10,' kg/m³'),gravity],status:'物块密度 '+rho+' kg/m³。测力计示数为细线拉力。',note:'缓慢下放时，重力 G 与浮力 Fᵦ、拉力 T 平衡。ρ 为液体密度，Vd 表示排液体积。浸入液体越多，排开液体的体积越大。漂浮后细线松弛，继续放线并不能让它完全浸没。量程 20 N，忽略液面升高，物块不触底。'}
}
function contact(s){
 const [w,d,h]=[[20,10,5],[20,5,10],[10,5,20]][s.pos],S=w*d,F=s.mass*g(s)+s.extra,P=F*1e4/S
 let x=173-w*5,y=303-h*10,dx=d*4,dy=-d*3
 let z=txt(180,35,'受力面朝下',K,21)+txt(460,35,'同压力下面积对照',K,19)
 z+=poly('M17 303H303L352 267H67Z',L,1,'#f2f6f4')+line(17,303,310,303,K,2.8)
 z+=box(x,y,10*w,10*h,H,R,0)+poly('M'+x+' '+y+'l'+dx+' '+dy+'h'+10*w+'l'+(-dx)+' '+(-dy)+'Z',R,2,'#fcf3e9')+poly('M'+(x+10*w)+' '+y+'l'+dx+' '+dy+'v'+10*h+'l'+(-dx)+' '+(-dy)+'Z',R,2,'#e6b793')
 z+=line(x,303,x+10*w,303,A,6)+txt(173,y+10*h/2+8,s.mass+' kg',R,21)
 z+=arrow(173+dx/2,53,173+dx/2,y+dy/2-2,B,3.4)
 z+=txt(188+dx/2,70,f(F)+' N',B,18,'start')+txt(174,337,w+' × '+d+' cm²',A)
 for(let i=0;i<3;i++){
  let a=[200,100,50][i],b=91+i*86
  z+=txt(360,b,a+' cm²',i===s.pos?A:K,17,'start')+txt(580,b,f(F*1e4/a,1)+' Pa',i===s.pos?A:G,17,'end')+meter(360,b+12,220,19,50,a,i===s.pos?A:'#b8c8c4')+hit('face'+i,342,b-25,249,73)
 }
 z+=txt(302,385,'点右侧横条换底面　·　压强 = 压力 ÷ 受力面积',A,19)+hit('turn',22,62,293,282)
 return {svg:z,formula:'p=\\dfrac{F}{S}',read:[['压力',f(F)+' N'],['接触面积',S+' cm²'],['压强',f(P,1)+' Pa']],controls:[choose('pos','着地面',['平放','侧放','竖放']),range('mass','长方体质量',.5,8,.1,' kg'),range('extra','额外竖直压力',0,120,2,' N'),gravity],status:'点左侧长方体可翻面。开始后，额外压力逐渐增大。',note:'用 20 cm × 10 cm × 5 cm 的长方体完全贴合水平面，假设受力均匀。1 cm² = 0.0001 m²，因此本次压强为 '+f(F)+' N ÷ '+f(S/1e4,4)+' m² = '+f(P,1)+' Pa。右侧横条长度按同一压力下的压强比例绘制。'}
}
function heat(s){
 const q=s.time*s.power,a=20+q/(4200*s.mass),b=20+q/(s.c*s.mass),slope=s.power/s.mass
 let z=txt(300,31,'相同功率、相同质量、相同初温',K,21)
 const cup=(x,t,c,b,label)=>{
  let y=303-(t-20)*3.1
  let zz=box(x-42,203,84,118,b,'none',1)+poly('M'+(x-42)+' 176V321h84V176',K,2.4)
  zz+=box(x-6,87,12,215,'white',G,5)+box(x-3,y,6,307-y,R,'none',2)+dot(x,308,8,R)+line(x-34,330,x+34,330,R,6)
  zz+=txt(x,67,f(t,1)+' °C',c,19)+txt(x,366,label,c,18)
  return zz
 }
 z+=cup(62,a,B,W,'水')+cup(183,b,R,H,'样品')
 let X=t=>294+t*2.25,Y=t=>316-(t-20)*3.2
 for(let t=20;t<=90;t+=10)z+=line(294,Y(t),564,Y(t),L,1.35)+txt(286,Y(t)+6,t,G,15,'end')
 for(let t=0;t<=120;t+=30)z+=line(X(t),316,X(t),322,G,1.5)+txt(X(t),343,t,G,16)
 z+=arrow(294,316,580,316,G)+arrow(294,316,294,66,G)+txt(298,56,'温度 / °C',G,17,'start')+txt(562,370,'时间 / s',G,17,'end')
 for(let [t,c,v] of [[a,B,4200],[b,R,s.c]]){
  z+=line(294,316,564,Y(20+120*slope/v),c,1.6,'4 5')+line(294,316,X(s.time),Y(t),c,3.5)+dot(X(s.time),Y(t),4,c)
 }
 z+=line(X(s.time),76,X(s.time),316,A,1.5,'5 4')+hit('time',258,53,330,305)
 return {svg:z,read:[['时间',s.time+' s'],['各自吸热',f(q/1000,3)+' kJ'],['水的温升',f(a-20)+' °C'],['样品温升',f(b-20)+' °C']],formula:'Q=Pt=cm\\Delta T',controls:[range('time','时间',0,120,1,' s'),range('mass','每份质量',.5,1.2,.05,' kg'),range('power','各自吸热功率',20,100,5,' W'),range('c','样品比热容',400,4600,10,' J/(kg·°C)'),act('aluminium','铝 · 880'),act('equal','等比热容')],status:'蓝线为水，橙线为样品。拖动竖线读温度，虚线是按相同功率继续供热的预测。',note:'两份样品的温度均从 20 °C 开始，假设吸收功率恒定且没有散热和相变。水的比热容取 4200 J/(kg·°C)。相同质量吸收相同热量后，比热容越小，温度升高越多。'}
}


function friction(s){
 const normal=s.mass*g(s),fk=normal*s.mu,fs=fk*s.ratio,steady=s.mode===0,F=steady?fk:s.pull
 const moving=steady||F>fs+1e-8,force=moving?fk:F
 const accel=(F-force)/s.mass,w=s.face?86:146,h=s.face?92:54,x=71+s.x*150,y=215-h
 const scale=max(1,F,force)
 let z=panel(21,13,238,'拉力 '+f(F)+' N',H)+panel(335,13,241,'摩擦力 '+f(force)+' N',C)
 z+=line(15,216,585,216,K,3)+seq(55,i=>line(23+10*i,218,15+10*i,225,G,1.5))
 z+=box(x,y,w,h,H,R,3)+txt(x+w/2,y+h/2+6,s.mass+' kg',K,19)
 let start=x+w+33,cy=y+h/2-7
 z+=line(x+w,cy,start,cy,K)+box(start,cy-17,146,34,'white',G,5)
 for(let i=0;i<=10;i++)z+=line(start+9+12.8*i,cy-17,start+9+12.8*i,cy-(i%5===0?4:10),K,1.5)
 let u=start+9+128*F/20
 z+=poly('M'+u+' '+(cy-6)+'l-5 18h10Z',R,1,R)+line(start+146,cy,min(581,start+172),cy,K)
 z+=txt(start+7,cy-25,'0',G,14)+txt(start+138,cy-25,'20 N',G,14)
 z+=arrow(x+w,y-9,x+w+106*F/scale,y-9,R)+txt(x+w+57,y-20,'拉力',R,17)
 z+=arrow(x+w/2,214,x+w/2-98*force/scale,214,A,3.6)
 z+=hit('pull',start-4,cy-32,154,66)
 z+=txt(29,270,'最大静摩擦力',G,18,'start')+txt(566,270,f(fs,3)+' N',G,19,'end')+meter(29,280,537,13,fs,20,G)
 z+=txt(29,326,'测力计示数',R,18,'start')+txt(566,326,f(F,3)+' N',R,19,'end')+meter(29,336,537,13,F,20,R)
 z+=txt(300,386,steady?'向右匀速　·　水平方向二力平衡':moving?'已超过起滑阈值　·　向右加速':'拉力与静摩擦力平衡　·　静止',A,20)
 return {svg:z,formula:moving?'f_{\\rm k}=\\mu F_N':'f_{\\rm s}=F\\leq f_{\\rm s,max}',read:[['支持力',f(normal)+' N'],['滑动摩擦因数',s.mu],['摩擦力',f(force,3)+' N'],['加速度',f(accel,2)+' m/s²']],controls:[choose('mode','拉动方式',['匀速拉动','从静止试拉']),...(steady?[range('speed','匀速速度',.1,1,.1,' m/s')]:[range('pull','水平拉力',0,20,.1,' N')]),range('mass','木块质量',.5,2,.1,' kg'),range('mu','滑动摩擦因数',.05,.6,.01),range('ratio','最大静摩擦力与滑动摩擦力之比',1,1.5,.05),choose('face','接触面',['平放','侧放']),gravity],status:steady?'点开始匀速拉动，也可切换为从静止试拉。':'拖动测力计指针改变拉力。每个设定都从静止重新试拉。',note:'水平测力计测的是拉力。木块匀速时拉力与滑动摩擦力相等。静止时，静摩擦力会随拉力改变，直到最大值。试拉模式只比较各个拉力下刚开始的受力，不累加位置。忽略倾覆，滑动摩擦因数与速度、表观接触面积无关。'}
}
const models=[density,lever,pulley,liquid,floating,contact,heat,friction]
function set(s,k,v){
 s.running=false;s[k]=v
 if(s._case===1){s.angle=s.omega=0}
 if(s._case===7){s.x=0}
}
function action(s,k){
 let j=cases.findIndex(c=>c[1]===k)
 if(j>=0){for(let p in s)delete s[p];Object.assign(s,init(j));return}
 let actions={dry:['fraction',0],wet:['fraction',100],oil:['rho',800],fresh:['rho',1000],aluminium:['c',880],equal:['c',4200],level:['angle',0]}
 if(k==='balance')set(s,'F1',s.F2*s.L2/s.L1)
 if(actions[k])set(s,...actions[k])
}
function pointer(s,k,x,y,phase){
 if(phase==='down'){s.running=false;s.drag={x,y,depth:s.depth}}
 if(!s.drag)return
 if(k==='turn'&&phase==='down')set(s,'pos',(s.pos+1)%3)
 if(k.startsWith('face'))set(s,'pos',Number(k.slice(4)))
 if(k==='fraction'){
  let root=315-2.15*s.water,top=root-2.15*s.volume*1.6,stop=root-2.15*s.volume
  let val=(y-(top+1.72*s.volume))/(stop-top)*100
  set(s,'fraction',clamp(round(val),0,100))
 }
 if(k==='left'||k==='right')set(s,k==='left'?'L1':'L2',clamp(round((x-300)*(k==='left'?-1:1)/4.8),5,50))
 if(k==='lift')set(s,'lift',clamp(round((301-y)*100/58),0,100))
 if(k==='rope')set(s,'lift',clamp(round((y-92)*100/(58*(s.type+1))),0,100))
 if(k==='probe'){
  set(s,'hpos',clamp(round((x-67)/1.82),0,100))
  set(s,'depth',clamp(round((y-95)/1.75)/2,0,50))
 }
 if(k==='sub'){
  let h=47+s.volume*.13
  set(s,'depth',clamp(round(y<=234+h/2?(y-234+h/2)*100/h:100+(y-234-h/2)/.55),0,145))
 }
 if(k==='time')set(s,'time',clamp(round((x-294)/2.25),0,120))
 if(k==='pull'&&s.mode===1)set(s,'pull',clamp(round((x-(71+(s.face?86:146)+42))/128*200)/10,0,20))
 if(phase==='up')delete s.drag
}
function tick(s,t){
 function run(k,end,rate){
  if(s[k]>=end)s[k]=0
  s[k]=min(end,s[k]+rate*t)
  if(s[k]>=end)s.running=false
 }
 switch(s._case){
  case 0:run('fraction',100,32);break
  case 1:{
   if(abs(s.angle)>=.21){s.angle=s.omega=0}
   let l=s.L1/100,r=s.L2/100,d=s.F2*r-s.F1*l,I=(s.F1*l*l+s.F2*r*r)/10
   if(abs(d)<1e-8){s.running=false;break}
   let n=max(1,Math.ceil(240*t))
   for(let i=0;i<n;i++){
    s.omega+=t/n*d*cos(s.angle)/I
    s.angle+=s.omega*t/n
    if(abs(s.angle)>=.21){s.angle=Math.sign(s.angle)*.21;s.omega=0;s.running=false;break}
   }
   break
  }
  case 2:run('lift',100,20);break
  case 3:run('depth',50,9);break
  case 4:run('depth',145,26);break
  case 5:run('extra',120,24);break
  case 6:run('time',120,15);break
  case 7:if(s.mode===0)run('x',1,s.speed);else run('pull',20,3);break
 }
}
function draw(s){
 let p={...s}
 for(let k of ['time','extra','fraction','depth','lift','pull'])if(k in p)p[k]=f(p[k],1)
 return models[p._case](p)
}
Lab.add({id:'measure',sub:'phy',title:'初中物理测量与探究',ask:'改变一个条件，哪一项读数会变？',hint:'选实验，拖动图中物体或调下方参数。点「记一组」留作比较。题目约定取重力系数时可在相应实验中切换。',height:407,
 pattern:/测量|质量和密度|密度|压强|浮力|阿基米德|测力计|机械效率|杠杆|滑轮|简单机械|比热容|摩擦|功和功率|功率|压力|热量|内能/,
 cases,init:()=>init(),change:set,action,pointer,tick,draw,
 refs:[['人教版 · 八上质量与密度','https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250823.shtml'],['人教版 · 九年级内能与比热容','https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250822.shtml'],['人教社 · 义务教育物理新教材介绍','https://www.pep.com.cn/xw/zt/hd/12/xjcjs/cz/202409/t20240925_1995627.html'],['OpenStax · 杠杆、滑轮与机械效率','https://openstax.org/books/physics/pages/9-3-simple-machines']]})
})()

