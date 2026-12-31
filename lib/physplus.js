;(function(){
'use strict'
const C='#1c3938',G='#516965',A='#057669',B='#235986',R='#a03f27',L='#c7d9d5',W='#fff'
const abs=Math.abs,f=(x,n=2)=>+x.toFixed(n),seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),cl=(a,l,h)=>Math.min(h,Math.max(a,l))
const t=(x,y,s,c=C,z=19,a='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" text-anchor="'+a+'" fill="'+c+'">'+s+'</text>'
const l=(x,y,u,v,c=C,w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const b=(x,y,w,h,c=L,d=W,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+d+'"/>'
const dot=(x,y,c=A,r=5)=>'<circle cx="'+x+'" cy="'+y+'" fill="'+c+'" r="'+r+'"/>'
const range=(k,n,a,h,step,u='')=>['range',k,n,a,h,step,u]
function lab(id,title,ask,hint,pattern,cases,draw,pointer){
 const start=i=>({...cases[i][3],...(id==='scope7'?{r1:0,r2:0,L:0,fe:0}:id==='gaslaw'?{gas:0,outside:100}:{}),_case:i})
 Lab.add({id,sub:'phy',title,ask,hint,pattern,init:()=>start(0),height:364,cases,draw,pointer,action(s,k){let i=cases.findIndex(c=>c[1]===k);if(i>=0)Object.assign(s,start(i))},refs:[['基础实验目录 · 教育部','https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202311/t20231123_1091833.html'],['OpenStax · 大学物理','https://openstax.org/subjects/science']]})
}
lab('gauge','实验仪器与数据处理','最后一位是读出来的，还是估出来的？','调参数后，再从刻线或时间记录反推结果。红色用来标出关键读数。',/刻度|游标|螺旋测微|实验误差|光电门|计时器|纸带|打点|弹簧测力|碰撞|测量长度|长度和时间|匀变速|机械能的损失/,[
 ['测微器','micro','每转一周前进 0.5 mm，先辨认半毫米线。',{k:0,d:7.884}],
 ['游标卡尺','ver','50 分度游标每格比主尺短 0.02 mm。点亮的刻线说明什么？',{k:1,d:41.08}],
 ['刻度尺','len','从末端读数减去起点，避免零端磨损带来的误差。',{k:2,d:22.5,zero:0}],
 ['光电门反弹','gate','遮光时间短，速度大小是大还是小？改变反弹时间，比较机械能损失。',{k:3,d:7.884,a:5,b:7,m:25}],
 ['两车碰撞','carts','两车等质量，第二辆原先静止。根据两次出射速度求碰后总动能。',{k:4,d:8.26,a:10,b:15,c:30}],
 ['纸带逐差','timer','相隔三个计数间隔配对，再取平均。横坐标是计数点序号。',{k:5,f:50,n:5,x:25.7}],
 ['落体与冲量','fall','先估计中点速度，再按匀变速关系推到末点。碰撞后按原速反弹，忽略短时重力。',{k:6,x:6.26,y:6.66,T:20,m:30,F:100}],
 ['弹簧标定','spring','横轴取压缩量，纵轴取力。改变弹簧后看斜率。',{k:7,K:80,d:5}],
 ['折射率测量','ref','保持投影相同，入射角正弦与折射角正弦之比等于两斜边长度的反比。',{k:8,x:2.25,y:3.4,u:1.6}]
],s=>{
 let k=s.k,z='',controls=[],read=[],note='',formula=''
 if(k===0){
  let i=Math.floor((s.d+.000001)*2)/2,r=f((s.d-i)*100,1),m=i%1===0?0:1
  z=t(300,32,'螺距 0.5 mm　·　圆周 50 格',G)+b(20,102,352,152,C,'#edf4f1')+l(20,178,372,178,C)
  let X=354-(s.d-i)*75
  for(let n=0;n<9&&i-n/2>=0;n++){
   let pos=X-n*37.5,mm=i-n/2
   z+=l(pos,178,pos,mm%1?212:139,C,2)+(mm%1?'':t(pos,132,mm,C,17))
  }
  z+=b(365,58,201,242,C,'#f7f3e9')+seq(21,n=>{let j=Math.round(r)+n-10,y=178+(j-r)*10.6,num=(j+50)%50;return l(365,y,num%5?397:428,y,G,1.7)+(num%5?'':t(451,y+5,num,C,15))})+l(291,178,412,178,R,2.5)+t(300,339,i+' + '+r.toFixed(1)+' × 0.01 = '+s.d.toFixed(3)+' mm',A)
  controls=[range('d','直径',0,15,.001,' mm')]
  read=[['固定尺',i+' mm'],['转筒格数',r.toFixed(1)],['读数',s.d.toFixed(3)+' mm']]
  note='转筒每格 0.01 mm，再估读一位。固定尺的下排是半毫米刻度，必须检查是否露出。'
 }else if(k===1){
  let I=Math.floor(s.d),j=Math.round((s.d-I)*50),x=61+j*.2
  z=t(300,38,'50 分度 · 主尺与游标的错位放大观察',C)+t(42,102,'主尺 / mm',G,18,'start')+b(20,123,558,67,C,'#edf4f1')
  for(let i=-3;i<53;i++){let m=I+i;if(m<0)continue;let X=61+10*i;z+=l(X,190,X,m%5?166:153,i===j?R:C,i===j?3:1.2)+(m%5?'':t(X,147,m,C,14))}
  z+=b(x-10,191,515,76,C,'#fff7eb')+seq(51,i=>l(x+9.8*i,191,x+9.8*i,i%5?213:232,i===j?R:G,i===j?3:1.3)+(i%5?'':t(x+9.8*i,251,i,C,14)))+t(300,308,'主尺 '+I+' mm　·　游标第 '+j+' 格对齐',R)+t(300,341,I+' + '+j+' × 0.02 = '+s.d.toFixed(2)+' mm',A)
  controls=[range('d','夹持长度',5,80,.02,' mm')];read=[['主尺',I+' mm'],['游标',j+' 格'],['总长',(s.d/10).toFixed(3)+' cm']];note='先找游标零线左边的整毫米数，再加对齐格数乘 0.02 mm。这一把游标卡尺不额外估读一位。'
 }else if(k===2){
  let x=35+5*s.zero
  z=t(300,40,'最小分度 1 mm')+b(28,170,544,91,C,'#fff5d6')+seq(106,i=>l(35+i*5,170,35+i*5,i%5?187:206,G,1)+(i%10?'':t(35+i*5,235,i,C,16)))+b(x,94,s.d*5,67,A,'#d9efea')+l(x,154,x,203,R)+l(x+s.d*5,154,x+s.d*5,203,R)+t(300,319,'两端刻度之差　'+s.d.toFixed(1)+' mm',A)
  controls=[range('zero','起点',0,20,.1,' mm'),range('d','长度',1,80,.1,' mm')];read=[['起点',s.zero.toFixed(1)],['末端',(s.zero+s.d).toFixed(1)],['长度',(s.d/10).toFixed(2)+' cm']];note='视线沿刻线法向，单位换算时保留最后一位。'
 }else if(k===3||k===4){
  let V=[s.a,s.b,...(k===4?[s.c]:[])].map(n=>s.d/n),K=V.map(v=>v*v),ratio=(K[1]+(K[2]||0))/K[0]
  z=t(300,36,'遮光宽度 '+s.d+' mm　·　速度大小',G)
  V.forEach((v,i)=>{let y=80+i*76;z+=t(33,y+16,['入射','出射一','出射二'][i],G,18,'start')+b(124,y-7,v*311/Math.max(...V),31,i?A:B,i?'#d3ece8':'#d5e5f5')+t(580,y+15,f(v,4)+' m/s',C,18,'end')})
  z+=t(300,320,ratio>1?'动能增加，检查外界做功与读数':'保留初动能的 '+f(ratio*100)+'%',R,20)
  controls=[range('d','宽度或球径',1,25,.001,' mm'),range('a','入射遮光',1,60,.1,' ms'),range('b','出射一',1,70,.1,' ms'),k===4?range('c','出射二',1,70,.1,' ms'):range('m','小球质量',1,120,1,' g')]
  read=[['入射速度',f(V[0],3)+' m/s'],['动能比',f(ratio,4)],k===4?['第二车',f(V[2],3)+' m/s']:['动能减少',f(s.m/2*(K[0]-K[1]),3)+' mJ']]
  formula='v\\approx d/\\Delta t';note=k===4?'同一遮光片宽度、等质量、第二车初速度为零。只凭速度大小不能断定运动方向。':'用同一高度两次过门的动能差估计损失，其中也包含离开光电门后往返过程的阻力功。'
 }else if(k===5||k===6){
  let T=k===5?s.n/s.f:s.T/1000,a=k===5?s.x*.01/(9*T*T):(s.y-s.x)*.01/(T*T),v=k===5?.25:(3*s.y-s.x)*.01/(2*T),xs=k===5?Array.from({length:7},(_,j)=>v*j*T+.5*a*(j*T)**2):[0,s.x,s.x+s.y]
  z=t(300,41,'相邻时间 '+f(T,4)+' s　·　纸带点迹',G)+b(23,115,553,69,C,'#fffae4')+xs.map((x,j)=>{let px=41+x*519/xs.at(-1);return dot(px,149,j===0?R:A,4)+l(px,170,px,207,G,1)+t(px,225+(j%2)*24,j,G,16)}).join('')+t(300,295,'加速度 '+f(a,4)+' m/s²',A,23)
  controls=k===5?[range('f','频率',20,100,5,' Hz'),range('n','计数间隔周期数',1,8,1),range('x','后三段与前三段长度差',1,50,.01,' cm')]:[range('x','第一段',3,12,.01,' cm'),range('y','第二段',3,12,.01,' cm'),range('T','时间间隔',10,50,1,' ms'),range('m','质量',10,60,1,' g'),range('F','平均力',10,200,1,' N')]
  read=k===5?[['周期数',s.n],['间隔',f(T,4)+' s'],['加速度',f(a,2)+' m/s²']]:[['末速',f(v,3)+' m/s'],['冲量大小',f(abs(v)*s.m*2/1000,4)+' N·s'],['估计时长',f(2*s.m*abs(v)/s.F,3)+' ms']]
  note=k===5?'匀变速下相邻两段位移差为 aT²。后三段和减前三段和，相当于合计了九份差。图中初速度示例取 0.25 m/s。':'由相邻两段平均速度求中间时刻速度，再加一个间隔内速度变化。若第二段过短，等加速度外推的末速可能已反向。'
  formula=k===5?'a=\\frac{S_{456}-S_{123}}{9T^2}':'v_2=\\frac{3s_2-s_1}{2T}'
 }else if(k===7){
  let h=230-7*s.d,z0=55+h
  z=t(300,35,'压缩量 '+s.d+' cm　·　弹力 '+f(s.K*s.d/100)+' N')+seq(20,i=>l(130+35*(i%2?1:-1),55+i*h/20,130+35*(i%2?-1:1),55+(i+1)*h/20,A,3))+b(72,z0,120,16,C,'#dae7e5')+l(60,55,220,55,C,4)+l(290,270,550,270)+l(290,66,290,270)+l(290,270,530,270-s.K*.9,B,3)+dot(290+s.d*12,270-s.d*s.K*.045,R,7)+t(300,57,'F',G)+t(527,300,'20 cm',G)+t(420,338,'斜率 '+s.K+' N/m',A)
  controls=[range('K','劲度系数',10,200,1,' N/m'),range('d','压缩量',0,20,.1,' cm')];read=[['弹力',f(s.K*s.d/100)+' N'],['弹性势能',f(.5*s.K*(s.d/100)**2,3)+' J']];formula='F=kx';note='图中仅考虑弹性限度内的轻弹簧。横轴若以 cm 计，读斜率要先换算单位。'
 }else{
  let x=s.u*41,h=sqrt0(s.x,s.u)*41,H=sqrt0(s.y,s.u)*41
  z=b(35,147,530,201,'none','#e9f4f7')+line0(300,16,300,341,G)+l(35,147,565,147,G)+l(300-x,147-h,300,147,B,3)+l(300,147,300+x,147+H,A,3)+t(190,50,'d₁ = '+s.x+' cm',B)+t(440,320,'d₂ = '+s.y+' cm',A)+t(100,178,'介质',G)
  function sqrt0(a,u){return Math.sqrt(Math.max(0,a*a-u*u))}function line0(...a){return l(...a)}
  controls=[range('x','空气侧斜边',2,3,.01,' cm'),range('y','介质侧斜边',3,4.8,.01,' cm'),range('u','共同水平投影',.5,2,.01,' cm')]
  read=[['入射角',f(Math.asin(s.u/s.x)*180/Math.PI)+'°'],['折射角',f(Math.asin(s.u/s.y)*180/Math.PI)+'°'],['折射率',f(s.y/s.x,3)]]
  formula='n=\\sin i/\\sin r=d_2/d_1';note='从空气入射，角相对法线量取。固定绝对读数误差时，较长的线段一般有较小的相对误差。'
 }
 return {svg:z,controls,read,note,formula}
})


// https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes
lab('gaslaw','气柱、活塞与热力学','体积减半，压强一定加倍吗？','先选择过程，拖活塞改变体积。等容时只改变温度。观察 p–V 图上的路径。',/热力学|气体|内能|理想气体|等压|压强差|等温|温标/,[
 ['等温气柱','iso','恒温时，体积和压强怎样互相补偿？',{k:0,p:100,T:300,x:.65,area:20}],
 ['恒压升温','isop','比较体积与开尔文温度的比值。',{k:1,p:100,T:300,x:1.25,area:20}],
 ['等容封闭','isov','容器允许的最大压强对应多高的温度？',{k:2,p:100,T:300,x:1.5,area:20}],
 ['绝热压缩','ad','外力做功，热量不交换，温度如何变？',{k:3,p:100,T:300,x:.7,area:20}]],
 s=>{
 s.gas??=0;s.outside??=100
 let gamma=[1.4,5/3,1.3][s.gas],g=[1,0,0,gamma][s.k],v=s.k===2?1:s.x,p=s.k===2?s.p*s.x:s.p/v**g,T=s.T*p*v/s.p,h=s.k===3?(s.p-p*v)/(gamma-1):s.k===0?s.p*Math.log(v):s.p*(v-1),y=320-126*v
 const du=(p*v-s.p)/(gamma-1),heat=du+h,n=s.p/(8.314462618*s.T),entropy=s.p/s.T*(Math.log(T/s.T)/(gamma-1)+Math.log(v))
 let X=a=>286+131*a,Y=a=>320-227*a/Math.max(1.2,1/.5**g,s.x)
 let z=t(300,33,'初态 1 L　·　绝对压强 '+s.p+' kPa　·　'+s.T+' K')+b(39,y,181,320-y,'none','#e3f3ee')+l(36,55,36,320)+l(221,55,221,320)+l(36,320,221,320)+seq(28,i=>dot(52+((i*73)%155),y+14+(306-y)*((i*11)%29)/29,B,3))
 z+='<g data-hit="piston">'+b(36,y-12,185,20,A,'#accfc5')+b(36,y-30,185,61,'none','transparent')+'</g>'
 z+=l(286,320,566,320)+l(286,320,286,72)+t(287,59,'p',G)+t(568,346,'V',G)+t(125,348,'气柱 '+f(v)+' L',A)
 z+=s.k===2?l(X(1),Y(1),X(1),Y(s.x),A,3):seq(60,i=>{let x=1+(v-1)*i/60,u=1+(v-1)*(i+1)/60;return l(X(x),Y(1/x**g),X(u),Y(1/u**g),A,3)})
 if(s.k!==2)z+='<polygon points="'+X(1)+',320 '+Array.from({length:61},(_,j)=>{const x=1+(v-1)*j/60;return X(x)+','+Y(1/x**g)}).join(' ')+' '+X(v)+',320" fill="'+(h>=0?A:R)+'" opacity=".14"/>'
 z+=dot(X(1),Y(1),B,6)+dot(X(v),Y(p/s.p),R,6)+t(440,347,'蓝点初态　红点末态',G,16)
 return {svg:z,read:[['绝对压强',f(p,1)+' kPa'],['温度',f(T,1)+' K'],['对外做功',f(h,1)+' J'],['内外压差力',f((p-s.outside)*s.area/10,1)+' N'],['内能变化',f(du,2)+' J'],['吸收热量',f(heat,2)+' J'],['物质的量',f(n,5)+' mol'],['气体熵变',f(entropy,4)+' J/K']],controls:[range('x',s.k===2?'末温 / 初温':'末体积 / 初体积',.5,2,.01),range('T','初温',200,500,1,' K'),range('p','初始压强',50,300,1,' kPa'),range('area','活塞面积',5,60,1,' cm²'),['choose','gas','热容比 γ',['1.40 · 双原子','5/3 · 单原子','1.30']],range('outside','环境绝对压强',50,200,1,' kPa')],formula:'p_1V_1/T_1=p_2V_2/T_2',note:'每次从 1 L 初态出发，按恒定热容比的理想气体、可逆准静态过程计算。曲线下的有向面积为对外做功 W，膨胀取正。吸热 Q 等于内能增量加 W，负值表示放热。压差力为正表示向外，未计活塞重力和外加约束。'}
 },(s,k,x,y)=>{if(s.k!==2)s.x=f(cl((320-y)/126,.5,2))})
// https://openstax.org/books/university-physics-volume-2/pages/15-key-equations
lab('scope7','交流波形与变压器','峰值、有效值和电压损失怎样区分？','观察两条交流电压曲线。调整匝数和负载，再比较送端与负载两端的有效电压。',/变压器|正弦式|交流电|远距离输电|有效值|交变电流|波形/,[
 ['正弦波','ac','正弦波峰峰值是峰值的几倍？',{V:12,w:50,ratio:1,R:50,r:0,t:.25}],
 ['理想变压器','tr','升高二次电压，频率会改变吗？',{V:12,w:50,ratio:2,R:50,r:0,t:.5}],
 ['线路损耗','loss','保持电源和匝数不变，增大负载电阻，线路损耗怎样变？',{V:12,w:50,ratio:3,R:100,r:10,t:.65}]
],s=>{
 s.r1??=0;s.r2??=0;s.L??=0;s.fe??=0
 const v=s.V*s.ratio,rw=s.r2+s.r1*s.ratio**2,RL=rw+s.r+s.R,xl=2*Math.PI*s.w*s.L/1000
 const Z=Math.hypot(RL,xl),phi=Math.atan2(xl,RL),i=v/Z,u=i*s.R,M=Math.max(u,s.V)
 const cu=i*i*rw,load=i*i*s.R,loss=i*i*s.r,iron=s.fe*s.V**2/1000,input=load+loss+cu+iron
 const terminal=i*(s.R+s.r)

 let z=t(300,35,'原边 '+s.V+' V　·　副端 '+f(terminal)+' V　·　负载 '+f(u)+' V')+t(300,83,'绿线为原边　橙线为负载电压',G,17)+l(38,209,568,209,G)+l(38,110,38,319,G)
 for(let [V,c,lag]of [[s.V,A,0],[u,R,phi]]){
 const y=j=>209-93*V/M*Math.sin(4*Math.PI*j-lag)
 z+=seq(160,j=>l(38+j*3.25,y(j/160),38+(j+1)*3.25,y((j+1)/160),c,2.5))+dot(38+520*s.t,y(s.t),c,5)
 }
 z+=l(38+520*s.t,99,38+520*s.t,310,B,1)+t(300,344,'横轴 0 至 '+f(2000/s.w)+' ms　·　负载瞬时值 '+f(u*Math.SQRT2*Math.sin(4*Math.PI*s.t-phi))+' V',C,18)
 return {svg:z,controls:[range('t','时间游标',0,1,.005),range('V','原边有效值',1,36,1,' V'),range('ratio','副原匝数比',.1,5,.1),range('w','频率',10,100,1,' Hz'),range('R','负载',10,250,1,' Ω'),range('r','线路电阻',0,30,.5,' Ω'),['section','nonideal','绕组与线路',false],range('r1','原边绕组电阻',0,5,.05,' Ω'),range('r2','副边绕组电阻',0,5,.05,' Ω'),range('L','漏感（折算到副边）',0,200,1,' mH'),range('fe','铁损支路电导（原边）',0,10,.1,' mS')],read:[['线路电流',f(i,3)+' A'],['负载峰值',f(Math.SQRT2*u)+' V'],['线损电压',f(i*s.r)+' V'],['线损功率',f(loss,3)+' W'],['负载瞬时电压',f(u*Math.SQRT2*Math.sin(4*Math.PI*s.t-phi),3)+' V'],['时间游标',f(2000*s.t/s.w,4)+' ms'],['负载电压滞后',f(phi*180/Math.PI,2)+'°'],['绕组铜损',f(cu,3)+' W'],['铁损估计',f(iron,3)+' W'],['负载功率',f(load,3)+' W'],['输入有功功率',f(input,3)+' W'],['系统效率',f(100*load/input,2)+'%']],formula:'I_2=\\frac{n U_1}{\\sqrt{(R+r+r_2+n^2r_1)^2+(\\omega L)^2}}',note:'正弦稳态，纯阻负载。匝数比为副边除原边。原边电阻折算到副边要乘匝数比的平方。绕组漏感使电流滞后，曲线展示两个周期。输入端并联电导近似铁损，不计磁饱和和励磁电流。各附加量置零可回到理想模型。'}
})
})()


