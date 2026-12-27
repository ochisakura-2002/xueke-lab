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
const rad=(x,y,t,v,c=I)=>path(plot(30,f=>[x+v*cos(f*t),y-v*sin(f*t)]),c,3)
function loop(s,k,delta,maxval){s[k]+=delta;if(s[k]>maxval){s[k]=maxval;s.running=false}}
Lab.add({
id:'mathyard',sub:'math',title:'一圈篱笆，围多大的地？',ask:'篱笆总长一定，围成什么样的长方形能种下最多的草？',hint:'拖动方格上的右上角，或拖右图的小点。先试长条形，记录面积，再围成正方形比较。',pattern:/周长|长方形|正方形|多边形面积|最值|抛物线|二次函数|面积最大/,
refs:[['OpenStax · 多边形与周长','https://openstax.org/books/contemporary-mathematics/pages/10-4-polygons-perimeter-and-circumference']],
init:()=>({p:24,x:4}),
draw({p,x}){
 const n=p/2,y=n-x,a=x*y,M=n*n/4,z=216/n,X=51+x*z,H=290-y*z,U=t=>331+234*t/n,V=t=>290-201*t/M
 let svg=txt(155,38,'围地 · 每格 1 m²')+txt(447,38,'横边与面积')
 svg+=box(51,74,216,216,L)+box(51,H,x*z,y*z,C,F)+arr(n-1,i=>line(51+(i+1)*z,74,51+(i+1)*z,290,L,1.4)+line(51,74+(i+1)*z,267,74+(i+1)*z,L,1.4))
 svg+=box(51,H,x*z,y*z,C)+txt((51+X)/2,320,x+' m',C)+txt(25,(290+H)/2+7,y,C)+handle('corner',X,H)
 svg+=line(331,290,575,290)+line(331,61,331,290)+txt(323,312,0)+txt(569,314,n)+txt(450,316,'横边 / m',G,19)+txt(343,71,'面积 / m²',G,19,'start')
 svg+=line(U(x),V(a),U(x),290,R,2,'4 6')+line(U(x),V(a),331,V(a),R,2,'4 6')+txt(321,V(a)+7,a,R,19,'end')
 svg+=path(plot(90,t=>[U(n*t),V(n*n*t*(1-t))]),I,3)+txt(U(x),339,x,R)+handle('plot',U(x),V(a),R)
 return {svg,read:[['横边',x+' m'],['竖边',y+' m'],['面积',a+' m²']],note:x===y?'横竖一样长，达到最大面积。观察右图的最高点。':'再把横边和竖边交换，看看面积变不变。两边的和始终为 '+n+' 米。',controls:[range('p','篱笆总长',16,32,4,' m'),range('x','横边',1,n-1,1,' m'),btn('swap','交换两边'),btn('sq','围成正方形')],formula:'S=x('+n+'-x)='+M+'-(x-'+n/2+')^2'}
},
pointer(s,k,x,y){let n=s.p/2;s.x=cl(round(k==='corner'?((x-51)+(y-74))*n/432:(x-331)*n/234),1,n-1)},
change(s,k,v){s[k]=v;s.x=min(s.x,s.p/2-1)},
action(s,k){s.x=k==='swap'?s.p/2-s.x:s.p/4}
})
Lab.add({
id:'matharc',sub:'math',title:'让直角沿圆周移动',ask:'固定直径 AB，顶点 P 沿圆弧移动，为什么角度不变？',hint:'拖动 P 看三角形变形。切换到自由模式，试着把 P 拉向圆内或推向圆外，再让它吸附回圆周。',pattern:/圆周角|圆与切线|直径|勾股定理|圆与直线|三角形与全等|直角三角形/,
refs:[['Wolfram MathWorld · 圆周角','https://mathworld.wolfram.com/InscribedAngle.html']],
init:()=>({t:67,q:100,free:0,dir:1}),height:375,
draw({t,q,free}){
 const a=205,b=216,f=q/100,T=t*d,x=a+140*f*cos(T),y=b-140*f*sin(T),A=65,D=345
 const u=atan2(b-y,A-x),v=atan2(b-y,D-x),angle=(u-v)/d,g=h=>[16*cos(h),16*sin(h)]
 const [i,j]=g(u),[k,l]=g(v),h=q===100?'直角':q<100?'钝角':'锐角'
 let svg=circ(a,b,140,I,'none')+path('M65 216L'+x+' '+y+'L345 216Z',I,2.8,'#e6f2ef')+line(a,b,x,y,G,2,'6 5')
 svg+=circ(a,b,3,I)+txt(a,243,'O')+txt(A-14,b+25,'A')+txt(D+15,b+25,'B')+txt(x,y-17,'P',C,22)
 svg+=q===100?path('M'+(x+i)+' '+(y+j)+'l'+k+' '+l+'l'+(-i)+' '+(-j),R,3):path(plot(18,w=>[x+20*cos(v+w*(u-v)),y+20*sin(v+w*(u-v))]),R,3)
 svg+=handle('p',x,y)+txt(490,79,'∠APB',G,23)+txt(490,127,r(angle)+'°',R,37)+line(414,157,566,157,L)+txt(490,205,h,I,25)+txt(490,252,'OP / OA',G)+txt(490,288,r(f,2),C,27)
 return {svg,read:[['顶角',r(angle)+'°'],['AP',r(hypot(x-A,b-y)/28,2)],['BP',r(hypot(x-D,b-y)/28,2)],['AB','10']],note:q===100?'P 在圆上。直径所对的圆周角是直角，两条直角边的平方和始终等于 100。':q<100?'P 落在圆内，两边张得更开，顶角大于 90°。':'P 落在圆外，两边张得更窄，顶角小于 90°。',controls:[['choose','free','移动方式',['沿圆弧','自由']],range('t','方向角',20,160,1,'°'),...(free?[range('q','OP 占半径',50,130,1,'%')]:[]),btn('snap','吸附回圆周')],formula:'AP^2+BP^2 '+(q===100?'=':q<100?'<':'>')+' AB^2'}
},
pointer(s,k,x,y){s.running=false;s.t=cl(round(atan2(max(1,216-y),x-205)/d),20,160);if(s.free)s.q=cl(round(hypot(x-205,y-216)/1.4),50,130)},
action(s){s.free=0;s.q=100},change(s,k,v){s[k]=v;if(!s.free)s.q=100},
tick(s,dt){s.t=cl(s.t+dt*32*s.dir,20,160);if(s.t===20||s.t===160)s.dir*=-1}
})
Lab.add({
id:'mathcircle',sub:'math',title:'把圆周运动展开成曲线',ask:'一个点沿单位圆转两圈，投影在同一段横轴上会画出几个波峰？',hint:'拖动左侧圆上的点，或在右侧图上横拖。改变转动倍数，再播放一整段。',pattern:/三角函数|正弦|诱导公式|任意角|弧度|正切|三角比|周期与/,
refs:[['OpenStax · 单位圆','https://openstax.org/books/algebra-and-trigonometry/pages/7-3-unit-circle']],
init:()=>({t:52,w:1}),
draw({t,w}){
 let T=w*t*d,u=sin(T),v=cos(T),x=130+99*v,y=186-99*u,X=t=>293+275*t/360,Y=t=>186-99*sin(w*t*d)
 let svg=txt(130,40,'单位圆')+txt(432,40,'纵坐标的轨迹')+circ(130,186,99,I,'none')+line(16,186,248,186,G)+line(130,68,130,299,G)
 svg+=arr(3,j=>line(293,87+j*99,568,87+j*99,j===1?I:L,2)+txt(278,94+j*99,1-j,G))+line(293,64,293,297,I)
 svg+=arr(5,j=>txt(X(j*90),320,90*j+'°',G,19)+line(X(j*90),181,X(j*90),191,I))
 svg+=line(x,y,X(t),y,C,2,'5 6')+line(x,y,x,186,C,4)+line(130,186,x,y,I,3)
 svg+=path(plot(150,f=>[X(f*360),Y(f*360)]),G,2,'none','3 7')+path(plot(120,f=>[X(f*t),Y(f*t)]),R,3.4)+line(X(t),186,X(t),y,R,3)+handle('turn',x,y,C)+handle('graph',X(t),y,R)+hit('graph',box(294,75,282,219,'none','transparent'))
 svg+=txt(130,334,'转角 '+r(t*w)+'°',C,22)
 return {svg,read:[['横轴角度',r(t)+'°'],['横坐标',r(v,3)],['纵坐标',r(u,3)],['周期',360/w+'°']],note:'虚线连接同一个高度。右图横轴走完 360°，圆上的点会转 '+w+' 圈。转得越快，波峰之间的距离越短。',controls:[range('w','转动倍数',1,3,1,' 倍'),range('t','横轴角度',0,360,1,'°'),btn('start','回到起点')],formula:'x=\\cos('+w+'\\theta),\\quad y=\\sin('+w+'\\theta)'}
},
pointer(s,k,x,y){s.running=false;let a=atan2(186-y,x-130)/d;s.t=cl(round(k==='graph'?(x-293)*360/275:(a+360*round((s.t*s.w-a)/360))/s.w),0,360)},
action(s){s.running=false;s.t=0},
tick(s,dt){if(s.t>=360)s.t=0;loop(s,'t',42*dt,360)}
})

function leaf(x,y,a,size=1){
 return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+size+')">'+path('M0 0Q22 -22 51 0Q24 22 0 0Z',C,2,'#c6e6cf')+line(1,0,45,0,C)+line(11,0,19,-6,C,1.6)+line(24,0,31,6,C,1.6)+'</g>'
}
function plant(x,n,cover,wind,u,mass,t,label){
 let svg=txt(x,32,label)+line(x,82,x,206,C,4)
 for(let i=0;i<n;i++)svg+=leaf(x,88+20*i,i%2?-152:-26)
 svg+=path('M'+(x-45)+' 197h90l-9 57h-72Z',I,2,'#f4e6d8')+box(x-50,188,100,10,I,'#d9dbd8',3)
 svg+=box(x-77,255,154,57,I,'#f6f8f7',6)+box(x-61,266,122,35,G,W,3)+txt(x,291,mass.toFixed(2)+' g',C,23)
 if(cover)svg+=box(x-69,53,138,132,B,'#91bed633',30)+arr(5,j=>circ(x-44+21*j,67+7*(j%2),3,B,'#c5dcee'))
 for(let i=0;i<Math.ceil(u*5);i++){
   let phase=(t*.06*(1+u)+i*.379)%1,dx=x-36+(i*37)%76+wind*16*phase,dy=160-(i%4)*20-phase*46
   svg+=path('M'+dx+' '+dy+'q-7 7 -1 13t-2 12',B,2)
 }
 if(wind&&!cover)svg+=arr(wind*2,j=>path('M'+(x-120)+' '+(90+j*22)+'h36q10 -4 4 -10',G,2.4))
 return svg
}
Lab.add({
id:'biobalance',sub:'bio',title:'从天平读出叶片失水',ask:'两盆同样的植物放在不同湿度下，谁的质量下降更快？',hint:'点乙株的叶片区可罩上或移走透明罩。保持叶片和风力相同，播放一段时间，比较两台天平。',pattern:/蒸腾|根吸水|水分运输|植物的信号与响应|绿色植物与生物圈|植物的水分|气孔/,
refs:[['美国地质调查局 · 蒸散与水循环','https://www.usgs.gov/water-science-school/science/evapotranspiration-and-water-cycle']],
init:()=>({t:20,humid:50,wind:0,n:6,cover:0}),height:384,
draw({t,humid,wind,n,cover}){
 let H=cover?95:humid,U=cover?0:wind,v=(100-H)/50*(1+U*.25)*n/6,a=.03*t,b=a*v
 let svg=plant(155,6,0,0,1,500-a,t,'甲 · 对照')+plant(447,n,cover,U,v,500-b,t,'乙 · 实验')
 svg+=hit('cover',box(353,48,187,147,'none','transparent'))+line(300,36,300,336,L)+txt(155,348,'湿度 50% · 无风',B)+txt(447,348,'湿度 '+H+'% · '+['无风','微风','较强风'][U],B)
 return {svg,read:[['时间',r(t)+' 分'],['甲失水',a.toFixed(2)+' g'],['乙失水',b.toFixed(2)+' g'],['乙 / 甲速率',r(v,2)+' 倍']],note:(cover?'透明罩模拟高湿、无风环境。':v===1?'两组的模拟速率相同。':(v>1?'乙失水较快。':'乙失水较慢。'))+'盆土封好，罩子另行支撑，起始质量均调为 500 g。假定气孔状态不变、减重都来自蒸腾。仿真读数只用于比较趋势。',controls:[btn('cover',cover?'移开透明罩':'罩住乙株'),range('t','观察时长',0,120,1,' 分'),...(cover?[]:[range('humid','乙周围湿度',20,95,5,'%'),['choose','wind','乙周围风力',['无风','微风','较强风']]]),range('n','乙叶片数',2,6,1,' 片'),btn('start','重新计时')],formula:'\\Delta m=m_0-m_t'}
},
pointer(s,k,x,y,phase){if(phase==='down')s.cover=1-s.cover},
action(s,k){if(k==='cover')s.cover=1-s.cover;else{s.t=0;s.running=false}},
tick(s,dt){if(s.t>=120)s.t=0;loop(s,'t',dt*10,120)}
})
const pop=(N,K,g,t)=>K/(1+(K/N-1)*exp(-g*t))
Lab.add({
id:'biomeadow',sub:'bio',title:'草地能养多少只兔？',ask:'种群数量接近环境容纳量时，增加得更快还是更慢？',hint:'拖动水平虚线调整草地的容纳量，拖动曲线上的点查看历年数量。试一次让初始数量超过容纳量。',pattern:/种群|环境容纳量|生态因素|生态保护与评价|栖息地保护|数量变化|群落结构/,
refs:[['OpenStax · 环境对种群增长的限制','https://openstax.org/books/biology-ap-courses/pages/36-3-environmental-limits-to-population-growth']],
init:()=>({N:15,K:80,g:.45,t:4}),height:403,
draw({N,K,g,t}){
 const X=t=>68+485*t/18,Y=n=>343-1.78*n,P=z=>pop(N,K,g,z),a=P(t),v=g*a*(1-a/K)
 let svg=txt(38,32,'兔群数量 / 只',G,20,'start')+txt(562,32,'草地模型',G,20,'end')
 svg+=arr(5,i=>line(68,Y(i*40),553,Y(i*40),L,2)+txt(52,Y(i*40)+6,i*40,G,19,'end'))+line(68,343,68,51)+line(68,343,565,343)
 svg+=arr(7,i=>txt(X(i*3),370,i*3,G,19)+line(X(i*3),343,X(i*3),348,I))+txt(302,397,'时间 / 年',G,20)
 svg+=line(68,Y(K),570,Y(K),B,2.3,'7 7')+handle('K',568,Y(K),B)+txt(568,Y(K)-21,'K',B,21)
 svg+=path(plot(120,f=>[X(f*18),Y(P(f*18))]),G,2,'none','4 6')+path(plot(120,f=>[X(f*t),Y(P(f*t))]),C,3.5)
 svg+=line(X(t),Y(a),X(t),343,R,2,'5 5')+hit('time',box(68,55,466,285,'none','transparent'))+handle('time',X(t),Y(a),R)+hit('K',box(545,Y(K)-26,52,52,'none','transparent'))
 if(N<K/2){let j=Math.log(K/N-1)/g;if(j<=18)svg+=circ(X(j),Y(K/2),5,C,W,3)}
 let note=N===K?'起始数量恰好等于 K，理想模型中净增量为零。':N>K?'个体超过草地可长期供养的数量，模型预测数量将下降。':N<K/2?'空心点是达到 K/2 的时刻，此时种群每年的净增量最大。':'起始数量已达到或超过 K/2，接下来年净增量逐渐减小。'
 return {svg,read:[['时间 / 年',r(t,1)],['估算数量',round(a)+' 只'],['瞬时净增量',r(v,2)+' 只/年'],['环境容纳量',K+' 只']],note:note+'每次改参数都从第 0 年重算。假设环境恒定、种群封闭，虚线曲线给出后续预测。',controls:[range('K','环境容纳量 K',40,140,5,' 只'),range('N','初始种群',10,120,5,' 只'),range('g','内禀增长率',.2,.8,.05,' /年'),range('t','时间',0,18,.1,' 年'),['button','half','查看增长最快时刻',N>=K],btn('start','回到第 0 年')],formula:'\\frac{dN}{dt}=rN\\left(1-\\frac{N}{K}\\right)'}
},
pointer(s,k,x,y){s.running=false;if(k==='K')s.K=cl(5*round((343-y)/8.9),40,140);else s.t=cl(r((x-68)*18/485),0,18)},
action(s,k){s.running=false;s.t=k==='start'||s.N>=s.K/2?0:min(18,Math.log(s.K/s.N-1)/s.g)},
tick(s,dt){if(s.t>=18)s.t=0;loop(s,'t',1.7*dt,18)}
})

const latmark=x=>x===0?'赤道':abs(x)+'°'+(x>0?'N':'S')
Lab.add({
id:'geoshadow',sub:'geo',title:'一天里，杆影何时最短？',ask:'把观测点从赤道移到北极圈，太阳的高度曲线有什么变化？',hint:'在下图横拖选择当地真太阳时。保持纬度不变，分别在二分日和二至日测正午的影长。',pattern:/光照|昼夜|太阳高度|太阳直射|太阳辐射|自转|公转|正午|纬度、海陆与地形/,
refs:[['NOAA · 太阳高度角的计算','https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF'],['NOAA · 真太阳时与正午','https://www.gml.noaa.gov/grad/solcalc/glossary.html']],
init:()=>({lat:23,t:9,season:0}),height:458,
draw({lat,t,season}){
 const δ=[0,23.44,-23.44][season],H=z=>Math.asin(cl(sin(lat*d)*sin(δ*d)+cos(lat*d)*cos(δ*d)*cos((z-12)*15*d),-1,1))/d
 const a=H(t),lit=a>1e-7,u=lit?1/Math.tan(a*d):0,len=lit?(u<.0001?'0 m':u>=1000?'> 1 km':r(u,2)+' m'):'无直射影'
 const X=t=>66+20.5*t,V=h=>332-.87*h,hour=round(t*60),day=24*Math.acos(cl(-Math.tan(lat*d)*Math.tan(δ*d),-1,1))/PI
 let svg=txt(24,33,'沿光线剖面 · 杆高 1 m',I,21,'start')+txt(570,33,latmark(lat),B,22,'end')
 svg+=box(24,49,552,169,'none',lit?'#f9f9f4':'#e9eff4',9)+line(37,192,564,192,I)+line(235,192,235,121,I,6)
 if(lit){
   let ex=min(555,235+71*u),sx=235-min(165,53/Math.tan(a*d)),sy=121-min(53,165*Math.tan(a*d))
   svg+=line(235,192,ex,192,B,7)+line(sx,sy,ex,121+(ex-235)*Math.tan(a*d),R,2.5)+circ(sx,sy,15,'#ac6514',Y)
   svg+=arr(8,j=>line(sx+19*cos(PI*j/4),sy+19*sin(PI*j/4),sx+24*cos(PI*j/4),sy+24*sin(PI*j/4),'#ac6514',2.4))
   svg+=txt(429,102,'高度 '+r(a)+'°',R,21)+txt(429,65,u>320/71?'长影超出画面':'杆影 '+len,B,21)
 }else svg+=txt(400,117,'太阳位于地平线处或以下',B,20)
 svg+=txt(28,244,'太阳高度 / °',G,19,'start')+txt(569,244,'真太阳时 / h',G,19,'end')
 svg+=arr(3,i=>line(66,V(90*i-90),558,V(90*i-90),i===1?I:L)+txt(52,V(90*i-90)+6,90*i-90,G,19,'end'))+line(66,253,66,411)
 svg+=arr(7,i=>txt(X(4*i),444,4*i,G,19)+line(X(4*i),405,X(4*i),411,G))
 svg+=path(plot(192,f=>[X(24*f),V(H(24*f))]),C,3.2)+line(X(t),250,X(t),411,R,2,'5 5')+handle('time',X(t),V(a),R)+hit('time',box(49,248,525,171,'none','transparent'))
 const clock=String(Math.floor(hour/60)).padStart(2,'0')+':'+String(hour%60).padStart(2,'0')
 return {svg,read:[['真太阳时',clock],['太阳高度',r(a,2)+'°'],['影长',len],['理论昼长',r(day,1)+' h']],note:(day===24?'出现极昼。':day===0?'出现极夜，正午也看不到太阳。':'正午太阳最高，杆影最短。')+'这里固定太阳直射点纬度，忽略大气折射和地形。上图随光线转动，只表示影长，不表示方位。',controls:[['choose','season','直射点位置',['春分或秋分','北半球夏至','北半球冬至']],range('lat','纬度（北正南负）',-75,75,1,'°'),range('t','当地真太阳时',0,24,.25,' h'),btn('noon','跳到正午'),btn('arctic','移至北纬 70°')],formula:'H_{\\rm noon}=90^\\circ-|\\varphi-\\delta|'}
},
pointer(s,k,x){s.running=false;s.t=cl(round(4*(x-66)/20.5)/4,0,24)},
action(s,k){s.running=false;if(k==='noon')s.t=12;else s.lat=70},
tick(s,dt){if(s.t>=24)s.t=0;loop(s,'t',1.5*dt,24)}
})
const ridge=x=>500*exp(-(((x-197)/78)**2))+375*exp(-(((x-414)/61)**2))
const height=(x,y)=>ridge(x)*exp(-(((y-147)/72)**2))
function contours(step){
 let svg=''
 for(let z=step;z<500;z+=step){
  let up=[],down=[],fill='hsl('+(158-z*.19)+',36%,'+(95-.042*z)+'%)'
  function flush(){
   if(up.length<2){up=[];down=[];return}
   svg+=path('M'+up.join('L')+'L'+down.reverse().join('L')+'Z','#536f68',2,fill)
   up=[];down=[]
  }
  for(let x=62;x<=562;x++){
   let a=ridge(x)
   if(a<z){if(up.length)flush();continue}
   let y=72*sqrt(Math.log(a/z))
   up.push(x+' '+r(147-y));down.push(x+' '+r(147+y))
  }
  if(up.length)flush()
 }
 return svg
}
const topo=[50,100].map(contours)
Lab.add({
id:'geoslice',sub:'geo',title:'把等高线切成地形剖面',ask:'从西往东翻过两座山，哪一段爬升最急？',hint:'上下拖动红色剖面线，左右拖动蓝色测点。观察它在地图和剖面图上的位置，再换等高距。',pattern:/等高线|地形剖面|方向与比例尺|地形图|地势|空间信息与决策|纬度、海陆与地形/,
refs:[['美国地质调查局 · 等高线与地形图','https://www.usgs.gov/faqs/what-a-topographic-map']],
init:()=>({x:.73,y:.72,step:1}),height:503,
draw({x,y,step}){
 x=62+100*x;y=33+100*y
 const S=step?100:50,H=height(x,y),v=h=>451-h*.26
 let svg=txt(35,27,'俯视图 · 等高距 '+S+' m',G,20,'start')+txt(536,27,'北 ↑',I,21)
 svg+=box(62,33,500,228,L,'#f4f8f5',4)+topo[step]
 svg+=arr(2,j=>{let x=j===0?197:414;return path('M'+(x-6)+' 152l6 -12 6 12Z',I,2,I)+txt(x,131,j?'375':'500',I)})
 svg+=line(62,y,562,y,R,3)+txt(40,y+6,'A',R,24)+txt(582,y+6,'B',R,24)+line(x,y,x,261,B,2,'5 6')+line(x,312,x,v(H),B,2,'5 6')
 svg+=hit('cut',box(15,36,579,234,'none','transparent'))+handle('probe',x,y,B)
 svg+=txt(36,297,'剖面 · 海拔 / m',G,20,'start')+txt(560,297,'向东距离 / km',G,20,'end')
 svg+=arr(3,j=>line(62,v(250*j),562,v(250*j),L)+txt(51,v(250*j)+7,250*j,G,19,'end'))+line(62,321,62,451)
 svg+=path(plot(155,t=>[62+500*t,v(height(62+500*t,y))])+'L562 451L62 451Z',C,2.8,F)+line(62,451,562,451)
 svg+=arr(6,j=>txt(62+100*j,484,j,G,19)+line(62+100*j,451,62+100*j,456,G))
 svg+=line(x,v(H),x,451,B,2.6)+handle('probe',x,v(H),B)+hit('probe',box(56,309,518,160,'none','transparent'))
 let slope=(height(x+.01,y)-height(x-.01,y))/.2
 return {svg,read:[['自西端起',r((x-62)/100,2)+' km'],['测点海拔',r(H)+' m'],['向东坡度',r(slope*100)+'%']],note:(abs(slope)<.0005?'脚下近乎水平。':slope>0?'向东上坡。':'向东下坡。')+'等高距相同时，沿路等高线越密，坡越陡。剖面纵向放大了 2.6 倍，坡度按实际高差计算。',controls:[['choose','step','等高距',['50 m','100 m']],range('y','剖面距北界',.12,2.16,.01,' km'),range('x','测点距西界',0,5,.01,' km'),btn('centre','剖过两座山顶'),btn('start','回到西端')],formula:'i=\\frac{\\Delta h}{\\Delta x}\\times100\\%'}
},
pointer(s,k,x,y){s.running=false;if(k==='cut')s.y=cl(r((y-33)/100,2),.12,2.16);else s.x=cl(r((x-62)/100,2),0,5)},
action(s,k){s.running=false;if(k==='centre')s.y=1.14;else s.x=0},
tick(s,dt){if(s.x>=5)s.x=0;loop(s,'x',.5*dt,5)}
})

})()
