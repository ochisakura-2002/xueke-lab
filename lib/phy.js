;(()=>{
'use strict'
const {abs,min,max,cos,sin,PI,round}=Math,ink='#1b2c2e',a='#076b62',b='#b14329',blue='#285d88',soft='#cbd8d5',gray='#637270'
const f=(v,n=2)=>+v.toFixed(n),clamp=(v,l,h)=>min(h,max(l,v)),seq=(n,r)=>Array.from({length:n},(_,i)=>r(i)).join(''),phet=k=>'https://phet.colorado.edu/en/simulations/'+k
const line=(x,y,X,Y,c=ink,w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'" />'
const path=(d,c=ink,w=2,fill='none')=>'<path d="'+d+'" stroke-linejoin="round" stroke-linecap="round" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>'
const dot=(x,y,r,c=a,fill=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2.8"/>'
const circ=(x,y,z,key)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="transparent" data-hit="'+key+'"/>'
const rect=(x,y,w,h,k)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="transparent" data-hit="'+k+'"/>'
const txt=(x,y,t,c=ink,fs=20,d='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+fs+'" fill="'+c+'" text-anchor="'+d+'">'+t+'</text>'
const arrow=(x,y,X,Y,c=ink,w=2)=>{
 const d=Math.hypot(X-x,Y-y);if(d<.5)return ''
 const u=(X-x)/d,v=(Y-y)/d,l=min(d*.5,10)
 return line(x,y,X,Y,c,w)+path('M'+(X-u*l+v*l/2)+' '+(Y-v*l-u*l/2)+' L'+X+' '+Y+' L'+(X-u*l-v*l/2)+' '+(Y-v*l+u*l/2),c,2,c)
}
const range=(k,t,l,h,i,u='')=>['range',k,t,l,h,i,u],act=(k,t,d)=>['button',k,t,!!d],choose=(k,t,...a)=>['choose',k,t,a]
// Loading and unloading force laws meet at the peak. Linear hysteretic contact:
// https://elib.uni-stuttgart.de/bitstream/11682/11122/3/20200824_Manuskript_Bartsch.pdf
// Hertzian loading F ~ delta^(3/2) for curved faces, extended here by an unloading rule:
// https://srb2.sites.stanford.edu/sites/g/files/sbiybj22311/files/media/file/srb2018_ppt1_kerimov.pdf
// Energy integral: dt = (dm / speed) dξ / sqrt(1 - ξ^(p+1)), ξ = sin(a).
function contactTable(){
 const N=1024,step=PI/2/N,tab=[0],weight=a=>a>=PI/2-1e-9?Math.sqrt(.8):cos(a)/Math.sqrt(1-sin(a)**2.5)
 for(let i=0;i<N;i++)tab.push(tab[i]+step*(weight(i*step)+4*weight((i+.5)*step)+weight((i+1)*step))/6)
 return {duration:tab[N],at(t){
   let lo=0,hi=N,u=clamp(t,0,1)*tab[N]
   while(hi-lo>1){let m=(lo+hi)>>1;if(tab[m]>u)hi=m;else lo=m}
   return sin(step*(lo+(u-tab[lo])/(tab[hi]-tab[lo])))
 }}
}
const hertz=contactTable()
const initial=()=>({m:1,n:1,u:3,v:0,e:1,x:2,y:8,t:0,running:false,view:0,stiff:3000,focus:0,auto:1,law:0,kh:40})
function system(s){
 let {m,n,u,v,e,x,y}=s,p=s.law?1.5:1,k=s.law?(s.kh||40)*1000:(s.stiff||3000),d=u-v,mu=m*n/(m+n),cm=(m*u+n*v)/(m+n)
 let hit=d>0?(y-x-1)/d:Infinity,dm=d>0?((p+1)*mu*d*d/(2*k))**(1/(p+1)):0
 let h=d>0?dm/d*(s.law?hertz.duration:PI/2):0,peak=hit+h,end=peak+e*h,perm=(1-e*e)*dm,peakF=k*dm**p
 const at=t=>{
  let dc=0,rel=d,F=0,stage='接近',gap
  if(t<hit){stage=d>0?'接近':'无接触';gap=y-x-d*t}
  else if(t<=end&&t<Infinity){
   const loading=t<=peak,u=loading?(t-hit)/h:(end-t)/(e*h)
   const q=t===peak?1:s.law?hertz.at(u):sin(clamp(u,0,1)*PI/2)
   dc=loading?dm*q:perm+e*e*dm*q
   rel=(loading?1:-e)*d*Math.sqrt(max(0,1-q**(p+1)))
   F=peakF*q**p;stage=t===peak?'最大压缩':loading?'压缩':'回弹';gap=1-dc
   if(t===end&&e){stage='分离';F=0}
  }else{dc=perm;rel=-d*e;stage=e?'分离':'粘合';gap=1-perm+(t-end)*d*e}
  let C=(m*x+n*y)/(m+n)+cm*t,A=C-n/(m+n)*gap,B=C+m/(m+n)*gap
  let i=cm+n*rel/(m+n),j=cm-m*rel/(m+n)
  let work=max(0,mu*(d*d-rel*rel)/2)
  // Splitting stored and plastic work on the loading branch uses the same unloading curve from each partial maximum.
  let loss=t<peak?work*(1-e*e):mu*d*d*(1-e*e)/2
  return {i,j,F,E:(m*i*i+n*j*j)/2,J:mu*(d-rel),C,A,B,stage,dc,elastic:max(0,work-loss),loss}
 }
 let stop=(x,u)=>u>0?(11.5-x)/u:u<0?(.5-x)/u:Infinity
 let T=min(12,stop(x,u),stop(y,v)),valid=hit<T-1e-7
 if(valid){
  let r=at(end)
  T=min(max(12,end+.005),end+max(.005,min(stop(r.A,r.i),stop(r.B,r.j))))
 }
 let zoom=(s.focus||s.view===3)&&valid,lo=zoom?max(0,hit-h*.4):0,hi=zoom?min(T,end+h*.4):T
 return {at,hit,h,peak,end,dm,valid,T,lo,hi,zoom,k,peakF}
}
const past=(s,q)=>{s.t=q;s.running=false}
let graphCache=''
let oldParams=''
function plot(s,sys){
 let {at,hit,h,peak,end,dm,valid,T,lo,hi,zoom,k}=sys
 let key=[s.m,s.n,s.u,s.v,s.e,s.x,s.y,k,s.law,s.view,lo,hi].join('_')
 let X=t=>55+502*(t-lo)/(hi-lo),quant=r=>[[r.i,r.j],[r.i*s.m,r.j*s.n],[s.m*r.i*r.i/2,s.n*r.j*r.j/2],[r.F,-r.F]][s.view]
 let M=max(.1,...quant(at(0)).map(abs),...quant(at(peak<Infinity&&valid?peak:0)).map(abs),...quant(at(valid?end:0)).map(abs),s.view===3&&valid?sys.peakF:0)
 let Y=v=>s.view===2?358-108*v/M:304-52*v/M
 if(key!==oldParams){
  let z=arrow(55,Y(0),580,Y(0),gray,1.5)+arrow(55,366,55,238,gray,1.5)+txt(46,Y(0)+6,'0',gray,16,'end')+txt(46,255,f(M,M>100?0:1),gray,16,'end')
  if(valid){
   z+='<rect x="'+X(hit)+'" y="243" width="'+max(2,X(end)-X(hit))+'" height="122" fill="#efb56b" opacity=".18"/>'
   z+=line(X(peak),246,X(peak),366,gray,1.4,'3 5')
  }
  let samples=[lo]
  if(valid){samples.push(hit);for(let j=1;j<=46;j++)samples.push(hit+h*j/46-1e-10);if(!s.e)samples.push(peak,peak+1e-7);if(s.e)for(let j=0;j<=46;j++)samples.push(peak+(end-peak)*j/46);if(s.e)samples.push(end)}
  samples.push(hi)
  for(let j=0;j<2;j++){
   let coords=samples.map(t=>[f(X(t),2),f(Y(quant(at(t))[j]),2)])
   z+='<polyline fill="none" points="'+coords.map(q=>q.join(',')).join(' ')+'" stroke="'+(j?b:a)+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" '+(j?'stroke-dasharray="9 5"':'')+'/>'
  }
  z+=txt(54,391,f(lo,zoom?3:1)+' s',gray,16)+txt(548,391,f(hi,zoom?3:2)+' s',gray,16)+txt(302,391,zoom?'接触特写 · 拖动回看':'全程 · 拖动回看',gray,18)
  graphCache=z;oldParams=key
 }
 let z=graphCache
 if(s.t>=lo&&s.t<=hi)z+=line(X(s.t),239,X(s.t),365,ink,1.5,'4 5')+quant(at(s.t)).map((v,j)=>dot(X(s.t),Y(v),j?4:5,j?b:a,j?b:'white')).join('')
 return z+rect(25,232,574,169,'seek')
}
Lab.add({id:'impact',sub:'phy',smooth:true,step:.002,height:403,title:'滑块碰撞',ask:'从接触到分离，力和速度怎样变化？',hint:'拖动滑块设定起点。点「慢放接触」查看两块形变和速度交换，随后拖动下方曲线回看。在相同入射条件下调大刚度，比较峰值力与冲量。',pattern:/碰撞|动量|冲量|相互作用|动能定理|机械能|惯性|运动的描述/,refs:[['PhET · 碰撞实验室',phet('collision-lab')],['OpenStax · 冲量与碰撞力','https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions']],init:initial,
 cases:[['等质量交换','same','两块质量相等，最大压缩时的共同速度是多少？'],['轻碰重','heavy','甲何时第一次停下？分离时是否反向？'],['粘合','glue','碰后两块同速，损失的动能去哪了？'],['相向运动','face','总动量可以为负吗？两块受到的冲量有什么关系？']],
 action(s,k){
  let q=system(s)
  if(k==='replay'){s.t=0;s.focus=0;if(s.view===3)s.view=0;s.running=true;return}
  if((k==='contact'||k==='compress'||k==='slow')&&!q.valid)return
  if(k==='contact'){s.focus=1;past(s,q.end+(s.e?0:1e-7));return}
  if(k==='compress'){s.focus=1;past(s,q.peak);return}
  if(k==='slow'){s.focus=1;s.view=3;s.auto=1;s.t=system(s).lo;s.running=true;return}
  Object.assign(s,initial(),({same:{},heavy:{n:3,u:4},glue:{n:2,u:3,v:-1,e:0},face:{m:2,n:1,u:2,v:-3,e:.7}})[k])
 },change(s,k,v){
  s[k]=v
  if(k==='auto')return
  if(k==='view'&&v===3)s.focus=1
  if(k==='focus'&&!v&&s.view===3)s.view=0
  if(k!=='view'&&k!=='focus'){s.t=0;s.running=false}
  let q=system(s);if(q.zoom&&(s.t<q.lo||s.t>q.hi))past(s,q.lo)
 },
 pointer(s,k,x,y,phase){
  s.running=false
  if(k==='seek'){let q=system(s);s.t=q.lo+clamp((x-55)/502,0,1)*(q.hi-q.lo)}
  else{
   if(phase==='down'){s.grab=x;s.org=s[k];return}
   s.t=0;s.focus=0;if(s.view===3)s.view=0
   s[k]=f(clamp(round((s.org+(x-s.grab)/46)*10)/10,k==='x'?1:s.x+1.2,k==='x'?s.y-1.2:11),2)
  }
 },
 tick(s,d){
  let q=system(s)
  if(s.t>=q.hi-1e-7||s.t<q.lo)s.t=q.lo
  if((s.auto??1)&&q.valid){
   let beg=max(q.lo,q.hit-q.h*.35),last=min(q.hi,q.end+q.h*.35)
   if(s.t<beg){let step=min(d,beg-s.t);s.t+=step;d-=step}
   if(s.t>=beg-1e-8&&s.t<last){const pace=q.zoom?.95:.42
    if(s.t<q.peak){const delta=min(q.peak-s.t,d*q.h/pace);s.t+=delta;d-=delta*pace/q.h}
    if(s.t>=q.peak-1e-10&&d>0)s.t=min(last,s.t+d*max(.2,s.e)*q.h/pace)
    d=0}
  }
  s.t=min(q.hi,s.t+d);if(s.t>=q.hi-1e-9)s.running=false
 },
 draw(s){
  s.law??=0;s.kh??=40
  if(s.stiff==null)Object.assign(s,{stiff:3000,auto:1,focus:0})
  let q=system(s),r=q.at(s.t),X=x=>24+x*46,xc=X(r.A+.5-r.dc*.5),color=r.F>0?b:gray
  let z=txt(20,29,'光滑轨道　/　位置（m）',gray,18,'start')+txt(580,29,(q.valid?r.stage:'无碰撞')+'   '+s.t.toFixed(4)+' s',color,20,'end')
  z+=line(22,143,578,143,ink,2.6)+seq(55,i=>line(26+i*10,143,20+i*10,150,gray,1.3))
  z+=seq(13,i=>line(X(i),154,X(i),i%2?160:165,gray,1.6)+(i%2?'':txt(X(i),185,i,gray,17)))
  const block=(center,j,c,k,t,v,l)=>{
   let w=46-23*r.dc,x=X(center)+(j?1:-1)*11.5*r.dc,end=clamp(x+v*15,12,588)
   return path('M'+(x-w/2)+' 141v-44h'+w+'v44Z',ink,2.5,c===a?'#d6eee9':'#f9e0d3')+txt(x,127,t,c,22)+arrow(x,l,end,l,c,3)+dot(x,l,3,c)+rect(x-w/2,88,w,59,k)
  }
  z+=block(r.A,0,a,'x','甲',r.i,55)+block(r.B,1,b,'y','乙',r.j,79)
  if(r.F>.01){let k=r.F/q.peakF;z+=line(xc,96,xc,141,b,1.8+6*k)+arrow(xc,92,clamp(xc-50*k,10,580),92,b,2.8)+arrow(xc,92,clamp(xc+50*k,10,580),92,b,2.8)}
  z+=path('M'+X(r.C)+' 151l-6 9h12Z',ink,1,ink)
  if(q.zoom){
   const d=(r.B-r.A-1)/q.dm,force=r.F/q.peakF
   z=txt(20,27,'接触面放大 · 形变示意',gray,18,'start')+txt(579,27,r.stage+'   '+s.t.toFixed(4)+' s',color,20,'end')
   for(let j of [-1,1]){
    const face=300+j*40*max(0,d+r.dc/q.dm),base=300+j*(67+40*d),edge=base+105*j,c=j<0?a:b
    z+=path('M'+base+' 75 H'+edge+' V145 H'+base+'Z',ink,2,j<0?'#d6eee9':'#f9e0d3')+txt(base+52*j,117,j<0?'甲':'乙',c,24)
    z+=path('M'+face+' 78 H'+base+' V142 H'+face+'Z',c,1.2,'#fff3df')
    z+=seq(2,i=>path('M'+face+' '+(96+28*i)+seq(13,k=>' L'+(face+(base-face)*(k+1)/13)+' '+(96+28*i+(k===12?0:k%2?10:-10))),c,2))
    z+=line(face,76,face,144,ink,3)+arrow(face,55,face+j*force*145,55,j>0?a:b,4)
   }
   z+=txt(300,178,'压缩 '+f(r.dc*100,2)+' cm　·　作用力大小 '+f(r.F,1)+' N',color,19)
  }
  z+=txt(20,221,['速度 / (m/s)','动量 / (kg·m/s)','动能 / J','接触力 / N'][s.view],ink,19,'start')+txt(575,221,q.valid?'接触 '+f((q.end-q.hit)*1000,1)+' ms':'轨道内未碰撞',color,18,'end')+plot(s,q)
  return {svg:z,read:[['甲速度',f(r.i)+' m/s'],['乙速度',f(r.j)+' m/s'],['接触力大小',f(r.F,1)+' N'],['乙的冲量',f(r.J,3)+' N·s'],['可恢复弹性能',f(r.elastic,3)+' J'],['已耗散能量',f(r.loss,3)+' J'],['峰值接触力',q.valid?f(q.peakF,1)+' N':'—'],['永久压缩',q.valid?f((1-s.e*s.e)*q.dm*100,3)+' cm':'—']],
  status:(q.valid&&s.t>=q.hit&&s.t<q.end?'压缩量 '+f(r.dc*100,2)+' cm　':'')+'总动量 '+f(r.i*s.m+r.j*s.n)+' kg·m/s　总动能 '+f(r.E)+' J',
  note:(q.valid?'橙色区间为接触过程，三角标记为质心。'+(s.view===3?'绿线为乙受到的力，红线为甲受到的力。':'绿线为甲，红色虚线为乙。')+' 最大压缩量 '+f(q.dm*100,2)+' cm，分离或粘合时动能减少 '+f(q.at(0).E-q.at(q.end).E,3)+' J。':'运动至轨道边缘或 12 秒前没有相撞。')+(s.law?' 球面接触采用赫兹加载律，力随压缩量的 1.5 次方变化。':' 平面缓冲头采用线性加载。')+' 卸载曲线按恢复系数确定，可回收的能量占相对动能的 e²。e＝0 按完全粘合处理。忽略内振动、转动和轨道摩擦，慢放不改变物理时间。',
  formula:s.view===3?'J=\\int F\\,\\mathrm dt=\\Delta p':'m_1u_1+m_2u_2=m_1v_1+m_2v_2',
  controls:[act('slow','慢放接触',!q.valid),act('compress','最大压缩',!q.valid),act('contact',s.e?'刚分离':'刚粘合',!q.valid),act('replay','从头播放'),choose('view','纵轴','速度','动量','动能','接触力'),choose('focus','时间范围','全程','接触特写'),choose('auto','碰撞节奏','实时','自动慢放'),range('m','甲的质量',.5,5,.5,' kg'),range('n','乙的质量',.5,5,.5,' kg'),range('u','甲的初速度',-4,6,.25,' m/s'),range('v','乙的初速度',-6,4,.25,' m/s'),range('e','恢复系数 e',0,1,.05),choose('law','缓冲头接触','线性','球面 · 赫兹'),s.law?range('kh','赫兹系数',20,160,2,' kN/m¹·⁵'):range('stiff','接触刚度',1500,12000,100,' N/m')]}}
})

Lab.add({id:'waves',sub:'phy',title:'两列波的叠加',ask:'两列波相遇，会变得更高还是消失？',height:426,pattern:/叠加|干涉|振动与波|机械波|横波|简谐|波长|声波|声现象|波速/,hint:'拖动图中的竖线，比较同一点的三个位移。点击「完全相消」后再改变一列波的频率，观察抵消是否始终成立。',refs:[['OpenStax · 波的干涉','https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves'],['PhET · 波的干涉',phet('wave-interference')]],
 init:()=>({A:.7,B:.6,f1:1.5,f2:.75,phi:0,speed:3,x:2.4,t:0,dir:0,running:false}),
 pointer(s,k,x){s.x=f(clamp((x-40)/53,0,10))},
 action(s,k){Object.assign(s,{B:s.A,f2:s.f1,phi:k==='zero'?180:0,dir:k==='stand'?1:0,t:0,running:true})},
 tick(s,dt){s.t=f(s.t+dt,5)},draw(s){
  let u=x=>s.A*sin(2*PI*s.f1*(x/s.speed-s.t)),v=x=>s.B*sin(2*PI*s.f2*(x/s.speed+(s.dir?1:-1)*s.t)+s.phi*PI/180),w=x=>u(x)+v(x)
  let M=max(1,s.A+s.B),X=x=>40+x*53,pm=x=>f(x,3)+' m',z=''
  for(let j=0;j<3;j++){
   let color=[a,blue,b][j],fn=[u,v,w][j],y=80+j*131,Y=h=>y-47*h/M
   z+=txt(22,y-52,['入射波 1　→','入射波 2　'+(s.dir?'←':'→'),'合成波'][j],color,20,'start')+txt(570,y-52,pm(fn(s.x)),color,19,'end')+line(40,y,570,y,gray,1.35)+line(40,y-45,40,y+45,gray,1.5)
   z+=seq(6,i=>line(X(i*2),y-4,X(i*2),y+4,gray,1.5))+path(seq(401,i=>(i?'L':'M')+f(X(i/40),1)+' '+f(Y(fn(i/40)),1)),color,j===2?3.5:2.3)+dot(X(s.x),Y(fn(s.x)),5,color,'white')
  }
  z+=line(X(s.x),36,X(s.x),393,ink,1.6,'4 6')+seq(6,i=>txt(X(i*2),415,i*2+(i===5?' m':''),gray,18))+rect(0,0,600,426,'probe')
  return {svg:z,formula:'y(x,t)=y_1(x,t)+y_2(x,t)',read:[['测点 x',s.x+' m'],['此刻 t',f(s.t)+' s'],['合位移',pm(w(s.x))]],note:'三行用同一纵向标尺。'+(s.f1===s.f2&&s.A===s.B?(s.dir?'两列等幅、同频的反向波形成驻波。寻找始终静止的波节。':s.phi===180?'两列波同向、等幅、同频，相位相差半个周期，每一点都抵消。':'同向传播时，相位差固定。相位差为零时振幅相加。'):'把波峰记为正、波谷记为负。两列波各自继续传播，介质的总位移是代数和。'),controls:[act('plus','同相加强'),act('zero','完全相消'),act('stand','驻波'),choose('dir','传播方向','同向','相向'),range('A','振幅 1',0,1,.05,' m'),range('B','振幅 2',0,1,.05,' m'),range('f1','频率 1',.25,2,.25,' Hz'),range('f2','频率 2',.25,2,.25,' Hz'),range('phi','波 2 的初相位',0,360,5,'°'),range('speed','介质波速',1,6,.5,' m/s')]}}
})
Lab.add({id:'optics',sub:'phy',title:'移动透镜与成像',ask:'移动透镜，字母 F 何时会倒过来？',height:380,pattern:/透镜|成像规律|物距|焦距|光学|凸透镜/,hint:'拖字母 F 改物距，拖透镜顶部的圆点移动透镜。点击「焦点上」看光线如何变化。换成平行光束，再改变焦距。',refs:[['PhET · 几何光学',phet('geometric-optics')]],
 init:()=>({type:0,mode:0,f:7,x:21,u:17,h:4,show:1}),change(s,k,v){s[k]=v;if(k==='u'&&v>s.x-2)s.x=v+2},
 action(s,k){s.type=0;s.mode=0;s.u=+(s.f*({focus:1,two:2,inside:.6})[k]).toFixed(1);s.x=max(s.u+2,21)},
 pointer(s,k,x,y,phase){
  if(phase==='down'){s.origin=x;s.X=s.x;s.old=s.u;return}
  let d=f((x-s.origin)/13,1)
  if(k==='lens'){s.x=clamp(f(s.X+d,1),max(12,f(s.X-s.old+2,1)),31);s.u=clamp(f(s.old+s.x-s.X,1),2,29)}
  if(k==='obj')s.u=clamp(f(s.old-d,1),2,s.x-2)
  if(k==='focus')s.f=clamp(f(abs(x-(18+s.x*13))/13,1),3,11)
 },
 draw(s){
  let L=18+s.x*13,F=(s.type?-1:1)*s.f,p=13*s.u,H=13*s.h,v=s.u===F?null:F*s.u/(s.u-F),mag=v===null?0:-v/s.u,X=L-p,ix=v===null?0:L+13*v,y=187
  let z=line(9,y,591,y,gray,1.5,'9 5')+line(L,43,L,326,soft,1.5)
  let form=s.type?'M-18 -120 Q14 0 -18 120 H18 Q-14 0 18 -120 Z':'M0 -120 Q44 0 0 120 Q-44 0 0 -120Z'
  z+='<g transform="translate('+L+' '+y+')">'+path(form,ink,2.6,'#e8f5f3')+'</g>'
  for(let [X1,key] of [[L+F*13,'focus'],[L-F*13,'focus']]){
    z+=dot(X1,y,4,b)+txt(X1,y+26,'焦点',b,17)+circ(X1,y,22,key)
  }
  let ray=(start,sy,dy,k,c)=>{
    let exit=dy+(589-L)*k
    z+=line(start,sy,L,dy,c,1.7)+line(L,dy,589,exit,c,1.9)
    if((s.mode&&s.type)||(!s.mode&&v!==null&&v<0))z+=line(L,dy,7,dy+(7-L)*k,c,1.55,'6 5')
  }
  if(s.mode){
   for(let j=-3;j<=3;j++)ray(10,y+j*29,y+j*29,-j*29/(13*F),j===0?gray:blue)
   z+=dot(L+13*F,y,6,b,'white')
  }else{
   ray(X,y-H,y-H,H/(13*F),a);ray(X,y-H,y,H/p,blue)
   if(abs(p-13*F)>1){
    let off=H*13*F/(p-13*F)
    if(abs(off)<116)ray(X,y-H,y+off,0,b)
   }
   function letter(x,scl,c,k){
    return '<g transform="translate('+x+' '+y+') scale('+scl+')">'+path('M0 0V-'+H+'h'+f(H*.46)+'M0 -'+f(H*.53)+'h'+f(H*.32),c,clamp(H/9,3,9))+'</g>'+(k?rect(x-22,y-H-18,H*.5+43,H+45,'obj'):'')
   }
   z+=letter(X,1,ink,true)
   if(v!==null&&ix>8&&ix<592&&abs(mag*H)<146)z+=letter(ix,mag,b)+dot(ix,y-H*mag,3.2,b)
   else if(v!==null)z+=txt(ix>300?583:14,314,'像超出视野',b,18,ix>300?'end':'start')
  }
  z+=line(L,39,L,67,ink,1.8)+dot(L,37,10,ink,'white')+dot(L,37,4,a)+rect(L-22,9,44,314,'lens')
  z+=txt(14,28,s.type?'凹透镜':'凸透镜',ink,19,'start')+txt(586,28,(s.mode?'平行光':'物距 '+s.u+' cm'),gray,18,'end')
  z+=line(18,342,577,342,gray,1.6)+seq(44,i=>line(18+13*i,342,18+13*i,i%5===0?352:348,gray,1.4)+(i%5===0?txt(18+13*i,372,i,gray,17):''))+txt(584,372,'cm',gray,16,'end')
  let state=s.mode?(s.type?'发散':'会聚'):v===null?'不成有限像':v>0?'倒立实像':'正立虚像'
  let note=s.mode?'光线平行于主轴入射。'+(s.type?'出射线反向延长后在左焦点相交。':'出射线在右焦点交会。'):v===null?'物体正好位于物方焦点，出射光线互相平行，有限距离的光屏接不到像。':(v>0?'光线实际交会，光屏能接到倒立的像。':'虚线是出射光反向延长线，光屏接不到虚像。')+(abs(mag)>1.0001?'像比物大。':abs(mag)<.9999?'像比物小。':'像物等大。')
  return {svg:z,formula:s.mode?'f=\\overline{OF\\prime}':'\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v}',note:note+'理想薄透镜近轴模型，右方为正。F 为标记，按其竖笔画追迹。',read:s.mode?[['焦距',F+' cm'],['光束',state]]:[['焦距',F+' cm'],['像距',v===null?'—':f(v)+' cm'],['放大率',v===null?'—':f(mag)],['像的性质',state]],
  controls:[choose('mode','光源','字母 F','平行光束'),choose('type','镜片','凸透镜','凹透镜'),range('f','焦距大小',3,11,.1,' cm'),...(s.mode?[]:[range('u','物距',2,29,.1,' cm'),range('h','物高',1,7,.5,' cm'),act('two','二倍焦距'),act('focus','焦点上'),act('inside','焦点内')])]}
 }
})
})()
