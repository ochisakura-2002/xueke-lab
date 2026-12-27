;(function(){
'use strict'
const {sin,cos,atan,PI,sqrt,abs,max,min,exp}=Math,C='#1d3439',G='#087265',B='#305c91',R='#a34731',H='#92ada8',L='#d9ebe7',W='white',gold='#f5dd9c'
const f=(x,n=3)=>+x.toFixed(n),cl=(x,m,n)=>max(m,min(x,n)),seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
const l=(x,y,u,v,c=C,w=2,d='none')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>'
const p=(d,c=G,w=2.6,z='none')=>'<path d="'+d+'" stroke-linejoin="round" stroke="'+c+'" stroke-width="'+w+'" fill="'+z+'"/>'
const t=(x,y,v,c=C,z=19,a='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" text-anchor="'+a+'" fill="'+c+'">'+v+'</text>'
const b=(x,y,w,h,c=H,z=W,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+z+'" stroke="'+c+'" rx="'+r+'" stroke-width="2"/>'
const o=(x,y,r,c=G,z=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+z+'"/>'
function arrow(x,y,u,v,c=R){let q=Math.atan2(v-y,u-x);if(Math.hypot(v-y,u-x)<2)return '';return l(x,y,u,v,c,3)+l(u,v,u-10*cos(q+.43),v-10*sin(q+.43),c,3)+l(u,v,u-10*cos(q-.43),v-10*sin(q-.43),c,3)}
function chart(n,x0,w,fn,c=G,thick=2.6){return p(seq(n+1,i=>(i?'L':'M')+f(x0+w*i/n,2)+' '+f(fn(i/n),2)),c,thick)}
const head=(left,right)=>t(20,31,left,C,20,'start')+t(580,31,right,B,17,'end')+l(18,46,582,46,L,1.3)
const hit=(key,x,y,w,h)=>'<rect data-hit="'+key+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="transparent"/>'
const range=(k,v,x,y,d=1,q='')=>['range',k,v,x,y,d,q],pick=(k,v,...a)=>['choose',k,v,a]
function add(lv,id,title,ask,pattern,hint,start,draw,tick,pointer){
 Lab.add({lv,id:'ph8'+id,sub:'phy',title,ask,pattern,hint,init:()=>({running:false,t:0,...start}),height:360,draw,tick,pointer,change(s,k,v){s[k]=v;if(k==='t')s.running=false},refs:[['教育部 · 中小学实验教学基本目录','https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202311/t20231123_1091833.html']]})
}
function run(end,speed,repeat=false){return (s,d)=>{let h=typeof end==='function'?end(s):end;if(s.t>=h)s.t=0;s.t=min(h,s.t+speed*d);if(!repeat&&s.t>=h)s.running=false}}
function drag(end,w=498,x0=65){return (s,k,x)=>{if(k==='t'){s.running=false;s.t=(typeof end==='function'?end(s):end)*cl((x-x0)/w,0,1)}}}
add('j','voice','示波器看音调、响度与音色','两个声源同样响，波形也一定相同吗？',/声音|声源|音调|响度|音色|振动/,'上方固定为纯音，下方加入倍频成分。先对齐振幅和基频，再试着只调音色。画面慢放，无声音输出。',{freq:440,amp:65,tone:1},s=>{
 const h=[0,.38,.68][s.tone],fn=x=>sin(x)+h*sin(x*2+.2)+h*.5*sin(x*3+.6),scale=s.amp*.8/sqrt(1+1.25*h*h),T=1000/s.freq
 let z=head('同基频波形对照','横轴  ·  时间 / ms')
 for(let j=0;j<2;j++){
  let y=127+138*j;z+=b(54,y-63,516,126,L,'#f6faf9')+seq(9,i=>l(62+i*62.5,y-61,62+i*62.5,y+61,L,1.3))+l(62,y,562,y,H,1.3)
  z+=chart(260,62,500,u=>{let q=2*PI*(u*8-s.t*.25)/T;return y-(j?scale*fn(q):s.amp*.8*sin(q))},j?B:G)
  z+=t(24,y+7,j?'乙':'甲',j?B:G)
 }
 z+=seq(5,i=>t(62+i*125,350,2*i))
 return {svg:z,controls:[range('freq','基频',200,800,10,' Hz'),range('amp','相对强度幅值',15,70),pick('tone','乙的音色','纯音','少量谐波','较多谐波')],read:[['共同周期',f(T)+' ms'],['基频',s.freq+' Hz'],['乙的二次谐波幅度比',h]],status:h?'两波基频相同、有效幅值相同，谐波组成不同。':'两者都是相同的正弦波。',note:'音调主要看重复有多快。此处控制有效幅值相同，实际听感还与频率、听者有关。',formula:'T=1/f'}
},run(40,1,true))
function ice(s){let w=s.m/1000,H=21*w,J=334*w,U=420*w,Q=s.P*s.t/1000,temp=Q<H?-10+Q/(2.1*w):Q<H+J?0:min(100,(Q-H-J)/(4.2*w)),water=cl((Q-H)/J,0,1);return {H,J,U,Q,temp,water}}
const iceEnd=s=>{let v=ice(s);return 1000*(v.H+v.J+v.U)/s.P}
add('j','ice','冰的熔化与加热曲线','温度计停在 0 ℃，还在吸热吗？',/熔化|凝固|物态变化|熔点|比热容|吸热/,'从 −10 ℃ 的冰开始，拖动曲线读数。把功率调成两倍，看冰水共存的时间有何变化。',{m:100,P:100,t:140},s=>{
 let end=iceEnd(s);s.t=min(s.t,end)
 let v=ice(s),z=head(v.water===0?'冰升温':v.water===1?'液态水升温':'冰水共存','理想加热  ·  时间 / s')
 let x=258+302*s.t/end,y=271-1.78*v.temp
 z+=p('M38 84V269H191V84',C,3)+b(40,137,149,130,B,'#d4ebf7')
 z+=seq(6,i=>{let h=40*sqrt(1-v.water);return b(44+(i%3)*47,134+(i/3|0)*47,h,h,H,'#f8ffff')})
 z+=l(39,280,191,280,R,6)+t(114,322,f(v.temp,1)+' ℃',R,24)+arrow(258,300,258,64,C)+arrow(258,300,580,300,C)
 z+=l(258,271,565,271,L,1.3)+l(258,93,565,93,L,1.3)+t(249,97,'100',C,15,'end')+t(249,276,'0',C,15,'end')
 z+=p('M258 288.8L'+(258+302*v.H/(v.H+v.J+v.U))+' 271H'+(258+302*(v.H+v.J)/(v.H+v.J+v.U))+'L560 93',G,3)
 z+=l(x,300,x,y,R,1.3)+o(x,y,6,R)+t(407,335,'总时长 '+f(end,1)+' s')+hit('t',250,61,322,257)
 return {svg:z,controls:[range('m','冰的质量',50,250,10,' g'),range('P','有效功率',50,250,10,' W'),range('t','加热时间',0,end,1,' s')],read:[['温度',f(v.temp,1)+' ℃'],['已熔化',f(v.water*100,1)+'%'],['已吸热',f(v.Q,2)+' kJ'],['熔化用时',f(v.J*1000/s.P,1)+' s']],status:'熔化阶段共吸收 '+f(v.J,2)+' kJ，温度保持 0 ℃。',formula:'Q=Pt,\\quad Q_{\\rm melt}=mL',note:'取常压、纯冰，熔化热约 334 kJ/kg。忽略容器和环境散热。加热到 100 ℃ 时停止，不模拟继续汽化。'}
},(s,d)=>run(iceEnd,iceEnd(s)/16)(s,d),drag(iceEnd,302,258))
add('j','mix','冷热水混合与热平衡','等量冷热水混合，温度会停在中点吗？',/热平衡|热传递|比热容|内能|热量/,'把两杯水看作通过薄壁交换热量的两个区域。交换前后总能量不变，图中时间仅为示意。',{m:200,n:200,hot:80,cold:20,t:1},s=>{
 let final=(s.m*s.hot+s.n*s.cold)/(s.m+s.n)
 function T(t){let d=exp(-t);return [final+(s.hot-final)*d,final+(s.cold-final)*d]}
 let [x,y]=T(s.t),z=head('隔板两侧的水温','时间轴为换热进度')
 ;[s.m,s.n].forEach((m,i)=>{let u=27+i*105,h=142*m/400,c=i?B:R;z+=p('M'+u+' 100V266h102V100',C)+b(u+2,264-h,98,h,c,i?'#d4eafc':'#ffdfd1')+t(u+52,85,f(i?y:x,1)+'℃',c)+t(u+52,299,m+'g')})
 z+=arrow(88,174,175,174)+t(131,334,'热量传递方向',R,16)+l(276,80,276,290)+l(276,290,563,290)
 z+=l(276,290-2.1*final,563,290-2.1*final,H,1.5,'5 4')
 for(let j=0;j<2;j++)z+=chart(140,276,287,u=>290-2.1*T(u*6)[j],j?B:R)+o(276+287*s.t/6,290-2.1*T(s.t)[j],5,j?B:R)
 z+=t(413,326,'平衡温度 '+f(final,1)+' ℃',G)+hit('t',272,65,304,243)
 return {svg:z,controls:[range('hot','热水温度',50,95,1,' ℃'),range('cold','冷水温度',5,45,1,' ℃'),range('m','热水质量',50,400,10,' g'),range('n','冷水质量',50,400,10,' g'),range('t','换热进度',0,6,.05)],read:[['热水放热',f(s.m*4.2*(s.hot-x)/1000)+' kJ'],['冷水吸热',f(s.n*4.2*(y-s.cold)/1000)+' kJ'],['温度差',f(x-y,2)+' ℃']],status:'增加任意一侧的水量，平衡温度就向这一侧的初温靠近。',formula:'m_1 c(T_1-T)=m_2 c(T-T_2)',note:'假设不向环境散热，忽略容器热容量。按温差成比例传热，横轴为经过的时间常数个数。'}
},run(6,.65),drag(6,287,276))
add('j','float','溢水杯测浮力','排出的水有多重，物体就受到多大的浮力吗？',/溢水|阿基米德|浮力|排开液体/,'先把空杯调零，再下放物块并收集全部溢水。切换液体时，实验从同一浸入比例重新计算。',{t:.65,v:120,d:2.5,r:1},s=>{
 let g=s.d*s.v*.01,V=s.v*s.t,F=.01*V*s.r,h=92*s.t,y=158+h-92
 let z=head('称重法与排液法','g = 10 N/kg')
 z+=b(45,158,219,127,B,'#e1f0f9')+p('M43 119V287H266V158H360V182',C,3)+l(150,74,150,y)+b(116,y,68,92,G,'#e8f7ec')+l(49,158,262,158,B,2,'5 4')+p('M330 191V284H458V191',C)+b(332,282-86*V/200,124,86*V/200,B,'#d9eefa')
 z+=b(311,288,166,33,C,'#f2f8f5')+t(394,312,f(V*s.r,1)+' g')+t(145,322,'示数 '+f(g-F)+' N',G)
 z+=b(492,87,46,197,L,'#f4f9f5')+b(495,281-191*F/g,40,191*F/g,G,G)+t(514,316,'浮力')+t(390,129,'溢水 '+f(V,1)+' mL',B)
 return {svg:z,controls:[range('v','物体体积',40,200,10,' cm³'),range('d','物体密度',1.5,4,.1,' g/cm³'),range('r','液体密度',.8,1.3,.05,' g/cm³'),range('t','浸入比例',0,1,.01)],read:[['物重',f(g)+' N'],['绳上拉力',f(g-F)+' N'],['两次示数差',f(F)+' N'],['排液重力',f(V*s.r*.01)+' N']],status:'两种测量方法可独立比较，排水没有收全会使右侧测得值偏小。',formula:'F_\\text{浮}=G-F_\\text{拉}=\\rho_\\text{液}gV_\\text{排}',note:'只模拟满至杯口后逐步下放的过程。向回拖动相当于回到较早时刻。忽略绳子体积与杯壁残液。'}
},run(1,.13))

add('j','bell','电磁铁与小磁针','通入反向电流后，小磁针会怎样转动？',/电磁铁|通电螺线管|右手螺旋|磁针|安培定则/,'用右手判断螺线管极性。拖动右侧小磁针靠近或远离线圈，观察它与地磁北向的夹角。',{i:1,N:70,r:10,L:12},s=>{
 const d=s.r/100,h=s.L/100,w=.03,Bx=2*PI*1e-7*s.N*s.i/h*((d+h)/sqrt((d+h)**2+w*w)-d/sqrt(d*d+w*w))*1e6
 let q=atan(Bx/35),x=272+13*s.r,n=Math.round(s.N/5),z=head('轴线上磁场叠加','上方为地磁北向')
 z+=l(21,195,578,195,H,1.3,'4 5')+b(57,145,196,100,C,'#f2f7f7')+seq(n,j=>l(64+169*j/(n-1),139,78+169*j/(n-1),251,B,3))
 z+=t(44,202,s.i>0?'S':s.i<0?'N':'')+t(266,202,s.i>0?'N':s.i<0?'S':'')+t(147,117,s.N+' 匝',B)
 if(s.i)z+=arrow(61,286,61,286-33*Math.sign(s.i))+arrow(245,286,245,286+33*Math.sign(s.i))
 z+=o(x,195,56,H,W)+arrow(x,195,x+49*sin(q),195-49*cos(q),R)+arrow(x,195,x-49*sin(q),195+49*cos(q),B)+o(x,195,4,C)+t(x,118,'北')+hit('needle',280,95,303,178)
 z+=t(155,342,'正向电流从左侧引线流入',G,16)+t(x,293,s.r+' cm',G)
 return {svg:z,controls:[range('i','线圈电流',-2,2,.05,' A'),range('N','绕组匝数',30,120,5,' 匝'),range('r','距右端',5,19,.5,' cm'),range('L','线圈长',8,20,1,' cm')],read:[['轴向磁场',f(Bx,2)+' μT'],['磁针向右偏角',f(q*180/PI,1)+'°'],['右端极性',s.i>0?'N':s.i<0?'S':'无']],status:'磁针红端指向合磁场。电流为零时，磁针只受地磁场作用。',formula:'\\tan\\theta=B_\\text{线圈}/B_\\text{地磁}',note:'采用均匀紧密绕制的有限长空气芯线圈轴线模型，半径 3 cm，地磁水平分量示例取 35 μT。线圈图形并非真实长度比例。'}
},null,(s,k,x)=>{if(k==='needle')s.r=cl(Math.round((x-272)/6.5)/2,5,19)})


add('s','resonate','弦的驻波与共振','两端固定的弦，哪些频率能保持稳定波节？',/驻波|共振|波节|波腹|谐波|波速/,'选择振动阶数，沿弦拖动测点。改变张力、线密度或弦长，对照驻波频率。动画按一个周期慢放。',{mode:1,T:20,m:2,L:1,point:25,t:.2},s=>{
 let n=s.mode+1,v=sqrt(1000*s.T/s.m),w=2*s.L/n,nu=v/w,x=s.point/100,q=sin(2*PI*s.t),y=z=>sin(n*PI*z)
 let z=head('两端固定  ·  第 '+n+' 阶','虚线为振动范围')
 z+=l(45,202,555,202,H,1.4)+l(45,88,45,310,C,5)+l(555,88,555,310,C,5)
 for(let j of [-1,1])z+=chart(208,45,510,x=>202+j*92*y(x),L,2)
 z+=chart(208,45,510,x=>202-92*q*y(x),B,3.5)
 z+=seq(n+1,i=>o(45+510*i/n,202,5,C)+t(45+510*i/n,333,f(s.L*i/n,2),C,16))
 z+=l(45+510*x,76,45+510*x,299,R,1,'4 4')+o(45+510*x,202-92*q*y(x),7,R)+t(299,79,'黑点为波节　红点为测点',G)+hit('x',27,85,547,226)
 return {svg:z,controls:[pick('mode','阶数','一','二','三','四','五','六'),range('T','弦张力',5,50,1,' N'),range('m','线密度',.5,5,.1,' g/m'),range('L','弦长',.5,2,.05,' m'),range('point','测点位置',0,100,.1,'%'),range('t','时间 / 周期',0,1,.01)],read:[['传播波速',f(v,2)+' m/s'],['波长',f(w)+' m'],['固有频率',f(nu,2)+' Hz'],['测点相对振幅',f(abs(y(x)))]],status:'弦长容纳 '+n+' 个半波，连两端在内共有 '+(n+1)+' 个波节。',formula:'f_n=\\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}',note:'模型展示单一正常振动模式，不计算外力建立共振的过程。相邻波腹反向振动，波节始终不动。'}
},run(1,.3,true),(s,k,x)=>{if(k==='x')s.point=cl(f((x-45)/5.1,1),0,100)})
add('s','acgen','转动线圈与交流发电','何时穿线圈的磁通量最大，感应电动势却为零？',/交流发电|感应电动势|磁通量|正弦式交变|交流电/,'拖动时间图中的竖线，观察左侧线圈法线与磁场的夹角。把匝数加倍，再看频率和电动势峰值。',{B:.1,area:50,n:100,h:50,t:.125},s=>{
 let q=s.t*2*PI,w=2*PI*s.h,A=s.B*s.area/10000,M=A*w*s.n
 let z=head('从上方看转动线圈','蓝 磁通量　红 电动势')
 z+=b(19,87,35,214,R,'#fde7dd')+b(195,87,35,214,B,'#dcecf9')+t(36,200,'N',R)+t(213,200,'S',B)
 for(let j=0;j<4;j++)z+=arrow(64,112+j*55,186,112+j*55,H)
 z+=o(125,195,65,L,'none')+l(125-61*sin(q),195+61*cos(q),125+61*sin(q),195-61*cos(q),C,5)+arrow(125,195,125+58*cos(q),195+58*sin(q),G)+o(125,195,4,C)+t(124,335,'法线夹角 '+f(360*s.t,1)+'°',G)
 for(let j=0;j<2;j++){
  let f=j?sin:cos,c=j?R:B,y=120+j*137
  z+=l(270,y,570,y,H,1.3)+chart(128,270,300,u=>y-50*f(2*PI*u),c)+o(270+300*s.t,y-50*f(q),5,c)+t(246,y+6,j?'e':'Φ',c)
 }
 z+=l(270+300*s.t,61,270+300*s.t,316,C,1.5,'4 5')+t(418,342,'一转  ·  '+f(1000/s.h,2)+' ms')+hit('t',260,55,319,269)
 return {svg:z,controls:[range('t','转动周期份额',0,1,.005),range('B','磁感应强度',.05,.8,.05,' T'),range('area','单匝面积',10,120,5,' cm²'),range('n','匝数',10,300,10,' 匝'),range('h','转频',10,100,5,' Hz')],read:[['单匝磁通',f(A*1000*cos(q))+' mWb'],['瞬时电动势',f(M*sin(q))+' V'],['峰值',f(M)+' V'],['有效值',f(M/sqrt(2))+' V']],status:'线圈法线与磁场平行时磁通变化率为零，垂直时电动势的大小最大。',formula:'\\Phi=BS\\cos(\\omega t),\\qquad e=NBS\\omega\\sin(\\omega t)',note:'图中上、下波形分别按自身峰值归一化。画面按一圈慢放，真实周期由转频决定。'}
},run(1,.15,true),drag(1,300,270))
add('s','rlc','串联电路的交流谐振','改变驱动频率，在哪个位置电流达到峰值？',/谐振|交流电路|容抗|感抗|电感|交变电流/,'固定交流电压有效值，拖动曲线读数。点「调至谐振」后比较电感与电容上的电压。',{R:30,L:100,C:10,U:6,f:100},s=>{
 let w=2*PI*s.f,r=s.R,ind=s.L/1000,cap=s.C*1e-6,lo=1/(2*PI*sqrt(ind*cap)),xl=w*ind,xc=1/(w*cap)
 let I=h=>s.U/Math.hypot(r,2*PI*h*ind-1/(2*PI*h*cap)),i=I(s.f),q=atan((xl-xc)/r),X=u=>286+275*(u-20)/600,Y=h=>281-181*I(h)*r/s.U
 let z=head('交流串联  ·  有效值','电流 / A')
 z+=p('M50 230V95H121M174 95H209V163M209 175V230H50',C)+b(79,81,53,28,G,'#e3f2ed')+t(105,102,'R')+l(132,95,139,95)+p('M139 95q6 -24 12 0t12 0t12 0',B)+t(156,68,'L',B)+l(187,163,231,163)+l(187,175,231,175)+t(172,175,'C')+o(50,163,23,C,W)+t(50,173,'∿',B,26)
 z+=l(281,281,570,281)+l(286,281,286,75)+chart(280,286,275,u=>Y(20+600*u),G)+l(X(lo),92,X(lo),281,H,1.6,'4 4')+o(X(s.f),Y(s.f),7,R)+t(288,308,'20')+t(561,308,'620')+t(423,328,'驱动频率 / Hz')+t(116,298,'相位差 '+f(q*180/PI,1)+'°',B)+hit('f',275,70,305,225)
 return {svg:z,controls:[range('f','电源频率',20,620,.1,' Hz'),['button','match','调至谐振'],range('L','电感',50,250,5,' mH'),range('C','电容',2,30,1,' μF'),range('R','电阻',10,100,5,' Ω'),range('U','电源电压',1,12,.5,' V')],read:[['谐振频率',f(lo,2)+' Hz'],['电流有效值',f(i,4)+' A'],['电感电压',f(i*xl,2)+' V'],['电容电压',f(i*xc,2)+' V']],status:abs(s.f-lo)<.06?'达到谐振，电感与电容的电压反相等幅。':s.f<lo?'当前容抗大于感抗，电流超前电源电压。':'当前感抗大于容抗，电流滞后电源电压。',formula:'I=\\frac{U}{\\sqrt{R^2+(\\omega L-1/(\\omega C))^2}}',note:'理想正弦稳态模型。各元件电压有相位差，不能把有效值直接相加。'}
},null,(s,k,x)=>{if(k==='f')s.f=cl(f(20+(x-286)/275*600,1),20,620)})
Lab.all.ph8rlc.action=(s,k)=>{if(k==='match')s.f=1/(2*PI*sqrt(s.L*s.C*1e-9))}
add('s','single','单缝衍射与中央亮纹','缩小缝宽，中央亮纹的宽度为什么反而变大？',/衍射|单缝|波动光学|暗纹/,'拖动红色标记采样光强。用同一波长依次改变缝宽、屏距，再比较两侧第一暗纹的位置。',{wave:550,w:.2,d:1,t:1.2},s=>{
 let a=s.wave*s.d/(1000*s.w),h=max(9,a*2.7),X=u=>300+250*u/h
 let I=x=>{let q=PI*x/a;return abs(q)<1e-7?1:(sin(q)/q)**2}
 s.t=cl(s.t,-h,h)
 let z=head('单缝远场  ·  相对光强','横轴  ·  屏上位置 / mm')
 z+=b(49,64,502,65,C,'#152b30')
 z+=seq(250,i=>{let j=I((i/125-1)*h)**.35;return l(51+2*i,66,51+2*i,127,'rgb('+(18+142*j|0)+','+(39+206*j|0)+','+(43+195*j|0)+')',2.3)})
 z+=l(50,301,550,301,H)+chart(440,50,500,x=>301-144*I((2*x-1)*h),G,2.6)+l(300,139,300,301,L,1.5,'4 4')
 for(let k of [-1,1])z+=l(X(k*a),135,X(k*a),304,B,1.5,'5 4')+t(X(k*a),330,f(k*a,2),B,16)
 z+=l(X(s.t),58,X(s.t),301,R,1.5)+o(X(s.t),301-144*I(s.t),6,R)+t(300,350,'蓝线表示第一对暗纹',B,16)+hit('slit',46,56,511,252)
 return {svg:z,controls:[range('w','缝宽',.05,.5,.01,' mm'),range('wave','波长',400,700,10,' nm'),range('d','屏距',.8,2,.1,' m'),range('t','采样位置',-h,h,.01,' mm')],read:[['中央亮纹宽度',f(2*a)+' mm'],['第一暗纹距中心',f(a)+' mm'],['采样相对光强',f(I(s.t),5)]],status:'第一暗纹到中心约 '+f(a)+' mm。当前显示范围 ±'+f(h,2)+' mm。',formula:'I/I_0=(\\sin\\beta/\\beta)^2,\\quad \\beta\\approx\\pi a x/(\\lambda D)',note:'单色光、远场、小角近似。上方条带采用伪彩色并提亮弱光以显示旁瓣，下方光强曲线为线性比例。'}
},null,(s,k,x)=>{if(k==='slit')s.t=(x-300)/250*max(9,2.7*s.wave*s.d/(1000*s.w))})
add('s','springloss','阻尼振动与能量损耗','振幅逐渐变小，机械能流向了哪里？',/阻尼|弹簧振子|机械振动|能量损失|简谐运动/,'从最大位移静止释放。先把阻尼调到零，再加一点阻尼，对比两次振幅、机械能和转化的内能。',{m:1,k:30,c:.7,A:10,t:1},s=>{
 let g=s.c/(2*s.m),w=sqrt(s.k/s.m-g*g),D=s.A*.01,q=s.k*D*D/2
 const x=u=>D*exp(-g*u)*(cos(w*u)+g/w*sin(w*u)),v=u=>-D*exp(-g*u)*(w*w+g*g)/w*sin(w*u)
 let a=x(s.t),e=v(s.t),P=.5*s.k*a*a,K=.5*s.m*e*e,U=max(0,q-K-P),X=290+a*850
 let z=head('弹簧与线性阻尼','时间 / s')
 z+=l(34,62,34,157,C,4)+l(34,153,560,153,H)+l(290,60,290,155,H,1.5,'4 4')+p(seq(33,j=>(j?'L':'M')+(34+(X-67)*j/32)+' '+(116+(j%2?9:-9))),G)+b(X-33,91,66,60,G,'#e0f0e9')+t(X,128,'m',G)+arrow(X,78,X+e*51,78,B)
 z+=l(48,225,552,225,L)+chart(260,48,504,u=>225-51*x(8*u)/D,B)+o(48+63*s.t,225-51*a/D,6,R)+hit('t',41,167,522,110)
 let start=48
 ;[P,K,U].forEach((d,i)=>{let w=504*d/q;z+=b(start,290,w,19,'none',[G,B,R][i],0);start+=w})
 z+=t(137,338,'弹性势能',G)+t(297,338,'动能',B)+t(466,338,'耗散能量',R)
 return {svg:z,controls:[range('t','时间',0,8,.01,' s'),range('m','质量',.5,2,.1,' kg'),range('k','劲度系数',10,50,1,' N/m'),range('c','阻尼系数',0,3,.1,' N·s/m'),range('A','初始位移',3,20,1,' cm')],read:[['位移',f(a*100,2)+' cm'],['动能',f(K,4)+' J'],['势能',f(P,4)+' J'],['耗散',f(U,4)+' J']],status:'机械能与耗散能量总计 '+f(q,4)+' J。蓝线为位移随时间的变化。',formula:'m\\ddot{x}+c\\dot{x}+kx=0',note:'只考虑与速度成正比、方向相反的阻力。所选参数均处于欠阻尼范围。'}
},run(8,1),drag(8,504,48))
})();

