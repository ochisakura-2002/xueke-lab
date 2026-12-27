;(function(){
'use strict'
const C='#173636',G='#51706e',B='#2e6293',A='#087568',R='#ad4529',L='#bed5ce',W='#fff',Y='#fbf3de',F=96485
const {min,max,exp,log10,sqrt,abs,PI}=Math,fmt=(x,n=2)=>+x.toFixed(n),cap=(v,a,b)=>max(a,min(b,v)),seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,z,c=C,f=19,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+f+'" text-anchor="'+a+'">'+z+'</text>'
const path=(d,c=C,w=2,fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" stroke-linejoin="round"/>'
const box=(x,y,w,h,c=L,f=W,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.8"/>'
const dot=(x,y,c=A,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const line=(x,y,X,Y,c=C,w=2)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w)
const range=(k,t,a,b,step,u='')=>['range',k,t,a,b,step,u],pick=(k,t,a)=>['choose',k,t,a],hit=(k,d)=>'<g data-hit="'+k+'">'+d+'</g>'
const open='https://openstax.org/books/chemistry-2e/pages/'
function model(id,title,ask,hint,regex,ref,cases,draw,timed=false){
 const setup=i=>({running:false,t:0,_case:i,...cases[i][3]})
 const act=(s,k)=>{let i=cases.findIndex(c=>c[1]===k);if(i>=0)Object.assign(s,setup(i))}
 Lab.add({id,sub:'chem',title,ask,hint,pattern:regex,refs:[[title+' · OpenStax',open+ref],['教育部 · 实验教学基本目录','https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202311/t20231123_1091833.html']],cases,init:()=>setup(0),action:act,height:389,draw,
 tick:timed?(s,d)=>{if(s.t>=1)s.t=0;s.t=min(1,s.t+d/8);if(s.t>=1)s.running=false}:undefined,
 change(s,k,v){s[k]=v;if(k==='t')s.running=false},
 pointer(s,k,x,y,ph){if(k==='x'){s.t=cap((x-63)/500,0,1);s.running=false}if(k==='lever'&&ph==='down')s.on=+!s.on}
 })
}
function graph(fn,t,high,labels,color=A,low=0){
 const X=t=>63+500*t,Y=v=>335-213*cap((v-low)/(high-low),0,1),v=fn(t)
 let z=box(17,20,566,61,'#d4e6df','#f1f7f4')+text(300,57,labels[0],C,21)
 for(let i=0;i<5;i++){let v=low+(high-low)*i/4;z+=line(63,Y(v),563,Y(v),L,1)+text(55,Y(v)+5,fmt(v,2),G,15,'end')}
 z+=line(63,100,63,335)+line(63,335,570,335)+text(66,108,labels[1],G,17,'start')+text(564,365,labels[2],G,18,'end')+text(65,365,'0',G,17)
 z+=path(seq(251,i=>(i?'L':'M')+X(i/250)+' '+fmt(Y(fn(i/250)),3)),color,3.4)
 z+=line(X(t),114,X(t),335,R,1.6)+dot(X(t),Y(v),R,6)
 return hit('x',z+box(22,86,565,297,'none','transparent'))
}
const phase=()=>range('t','观察进度',0,1,.001)
model('galvan','电池、电镀与电子转移','电流表有读数时，哪一极的质量在变？','点导线上的开关。改变电流和时间，比较同样电量下的电子数和电极质量变化。',/电解|电极|电池|氧化还原|金属腐蚀|电化学|电镀|化学电源/,'17-7-electrolysis',[
 ['锌铜原电池','cell','在相同电量下比较锌片损失和铜片增重。',{mode:0,on:1,I:.5,tm:20,t:.3}],
 ['铜的电镀','coat','外接电源反向会怎样？先找镀件，再判断电子从哪一端流出。',{mode:1,on:1,I:1,tm:30,t:.4}],
 ['精炼与杂质','pur','阳极溶出铜的电流效率低于阴极时，铜离子净量怎样变？',{mode:2,on:1,I:1,tm:40,t:.5}],
 ['牺牲阳极','protect','比较断开和连接时锌牺牲量。此图只计算外电路保护电流。',{mode:3,on:1,I:.4,tm:60,t:.6}],
 ['膜与电荷守恒','mem','每转移 1 mol 电子，理想选择膜需要迁移多少一价离子？',{mode:4,on:1,I:2,tm:45,t:.25}],
 ['水的电解','water','比较两极气体的物质的量。图为守恒模型，不表示实际制取条件。',{mode:5,on:1,I:1,tm:15,t:.6}]
],s=>{
 let i=s.mode,tm=s.tm*s.t,I=s.I*s.on,Q=I*tm*60,n=Q/F*1000,N=n/2
 let [x,y,f1,f2]=[['Zn','Cu','Zn → Zn²⁺ + 2e⁻','Cu²⁺ + 2e⁻ → Cu'],['铜','镀件','Cu → Cu²⁺ + 2e⁻','Cu²⁺ + 2e⁻ → Cu'],['粗铜','纯铜','铜与杂质放电子','Cu²⁺ + 2e⁻ → Cu'],['锌','钢','Zn → Zn²⁺ + 2e⁻','O₂ + 2H₂O + 4e⁻ → 4OH⁻'],['供电子侧','受电子侧','阴离子 ←','→ 阳离子'],['阳极','阴极','2H₂O → O₂ + 4H⁺ + 4e⁻','4H⁺ + 4e⁻ → 2H₂']][i]
 let electro=[1,2,4,5].includes(i)
 let z=text(300,26,electro?'电源驱动 · 左正右负':'自发放电 · 左负右正',G)
 z+=path('M136 155 V66 H230 M290 66 H465 V155')+hit('lever',box(209,39,104,54,L,'#f6faf7')+line(229,66,287,s.on?66:48,A,4)+dot(229,66)+dot(287,66))
 if(electro)z+=box(335,46,88,42,C,W)+text(379,74,'+  ⎓  −',C,22)
 if(I)z+=dot(137+67*((s.t*9)%1),66,R,6)+text(153,54,'e⁻ →',R,17)
 z+=text(265,116,s.on?'闭合':'断开',A,16)
 for(let j=0;j<2;j++){
  let px=28+j*284,h=117
  z+=box(px,174,259,h,'none',j&&i<3?'#c6e1ed':'#e6f4f1')+path('M'+px+' 142v149h259v-149',C,2.5)
  let xx=j?465:136
  z+=box(xx-18,128,36,134,C,j&&i<3?'#cd8753':'#a8b6bd')+text(xx+26,155,j?y:x,C,17,'start')
  if(j&&i<3)z+=box(xx-20,175,4+min(16,N*1.5),87,R,'#d6884d')
  if(i===5)z+=seq(min(17,Math.floor(3*n*(j+1))),k=>dot(xx+28+k%4*10,266-(k*11+s.t*400)%85,B,4))
  z+=text(px+130,317,j?'阴极 · 还原':'阳极 · 氧化',j?B:R,18)+text(px+130,348,j?f2:f1,C,16)
 }
 z+=i===0?path('M205 219V153H390V219',A,14)+text(300,203,'盐桥',A):box(282,173,34,118,A,'#c6e4da')+text(299,231,'膜',G,16)
 z+=text(300,380,'已通电 '+fmt(s.on*tm,1)+' min　·　'+fmt(Q,1)+' C',G,18)
 const labels=[['锌损失',fmt(N*65.38)+' mg','铜析出',fmt(N*63.55)+' mg'],['铜溶解',fmt(N*63.55)+' mg','镀层',fmt(N*63.55)+' mg'],['铜溶出',fmt(.92*N*63.55)+' mg','铜析出',fmt(N*63.55)+' mg'],['锌损失',fmt(N*65.38)+' mg','氧消耗',fmt(n/4,3)+' mmol'],['一价离子',fmt(n,3)+' mmol','二价等效',fmt(N,3)+' mmol'],['氧气',fmt(n/4,3)+' mmol','氢气',fmt(N,3)+' mmol']][i]
 return {svg:z,controls:[pick('on','开关',['断开','闭合']),range('I','等效电流',.1,3,.1,' A'),range('tm','观察总时长',1,60,1,' min'),phase()],read:[['电流',I+' A'],['电子',fmt(n,3)+' mmol'],[labels[0],labels[1]],[labels[2],labels[3]]],formula:'n(e^-)=It/F',note:'改变开关或参数会从起点重算。铜、锌均按二价离子计算，示意图不按比例。'+['盐桥中阴离子向锌半池迁移，平衡新增的正电荷。','镀件接负极，金属阳离子在镀件表面得电子。','设阳极电量的 92% 来自铜，阴极全用于铜析出。杂质的质量另计。','用锌提供电子给钢，钢受到保护。断路时这里不计钢的自然腐蚀。','单张理想膜仅通过一种离子。两个读数是相同电荷下的两种替代方案。','两极共用同一份电量。总反应为 2H₂O → 2H₂ + O₂，忽略溶解损失。'][i]}
},true)
model('chemkin','速率、温度与平衡','让曲线更快变平，能让终点也变高吗？','保持另外几个条件不变，比较不同温度和催化作用下的平衡值。图上拖动竖线读数。',/化学平衡|速率|催化|浓度商|可逆反应|温度对|活化能/,'13-3-shifting-equilibria-le-chateliers-principle',[
 ['催化对照','cat','加快正逆反应后，平衡组成会改变吗？',{K:2,H:-30,T:25,cat:1,c:1,b:0,t:.28}],
 ['放热反应升温','hot','平衡常数和初始速率能否反向变化？',{K:2,H:-30,T:50,cat:1,c:1,b:0,t:.2}],
 ['吸热反应升温','cold','改变温度，比较终点的高度。',{K:1,H:22,T:45,cat:1,c:1,b:0,t:.35}],
 ['从逆向出发','back','把总浓度保持为 1，交换起始组成再比较。',{K:2,H:-30,T:25,cat:1,c:0,b:1,t:.44}],
 ['定时测速','speed','比较平均反应速率与曲线在该点的斜率。',{K:4,H:0,T:25,cat:1,c:1.5,b:0,t:.22}]
],s=>{
 let T=s.T+273.15,K=s.K*exp(-s.H*1000/8.314*(1/T-1/298.15)),kf=.055*s.cat*exp(-35000/8.314*(1/T-1/298.15)),k=kf*(1+1/K),be=(s.c+s.b)*K/(1+K),b=x=>be+(s.b-be)*exp(-k*90*x),v=k*(be-b(s.t))
 return {svg:graph(b,s.t,max(.2,s.c+s.b),['A ⇌ B　　平衡时 B 浓度 '+fmt(be,3),'B 浓度 / (mol·L⁻¹)','时间 / 90 s']),controls:[range('T','温度',5,65,1,' ℃'),range('cat','正逆反应等倍加速',1,8,.5,' 倍'),range('c','初始 A',0,2,.1,' mol/L'),range('b','初始 B',0,2,.1,' mol/L'),range('H','反应焓',-40,30,1,' kJ/mol'),range('K','25 ℃ 平衡常数',.25,6,.25),phase()],read:[['时间',fmt(90*s.t,2)+' s'],['平衡常数',fmt(K,3)],['B 浓度',fmt(b(s.t),3)+' M'],['B 净速率',fmt(v,4)+' M/s']],formula:'v_B=k_f[A]-k_r[B]',note:'一阶可逆教学模型，1 M 表示 1 mol/L。升温同时影响速率和平衡，催化只等倍加快正逆过程。净速率为零时微观反应仍在继续。图上已按给定的反应焓近似换算平衡常数，正向活化能取 35 kJ/mol。'}
},true)
model('calor','量热与盖斯定律','同样的温升，一定对应同样的反应焓吗？','切换量热与焓变路径。改变实际反应量，区分总放热和每摩尔反应放热。',/焓变|盖斯|反应热|热化学|中和热|放热|反应焓|热量/,'5-2-calorimetry',[
 ['反应量热','heat','先判断温度是升还是降，最后为反应焓加上符号。',{kind:0,Ti:20,Tf:22.5,m:100,n:20,C:0}],
 ['热容修正','corr','把容器的热容加入，会把绝对值推高还是推低？',{kind:0,Ti:24,Tf:27.5,m:100,n:25,C:15}],
 ['吸热溶解','diss','温度降低时，溶液的热量去了哪里？',{kind:0,Ti:25,Tf:21,m:90,n:12,C:0}],
 ['盖斯定律','hess','中间路径的方向改变时，焓变的符号如何变化？',{kind:1,d1:-50,d2:20,reverse:0}]
],s=>{
 if(s.kind){let h=s.d1+(s.reverse?-1:1)*s.d2,y=d=>175-.68*d
 let z=text(300,34,'相同起点和终点，净焓变相同')+text(300,374,'ΔH = '+s.d1+(s.reverse?' − ':' + ')+'('+s.d2+') = '+h+' kJ/mol',A)
 ;[0,s.d1,h].forEach((d,i)=>{let x=32+i*201;z+=line(x,y(d),x+122,y(d),A,5)+text(x+61,y(d)-13,['起点','中间态','终点'][i]);if(i)z+=line(x-79,y(i===1?0:s.d1),x,y(d),G,2)})
 return {svg:z,read:[['总反应焓',h+' kJ/mol']],formula:'\\Delta H=\\sum_i\\nu_i\\Delta H_i',controls:[range('d1','第一步焓变',-80,80,1),range('d2','给定第二式焓变',-80,80,1),pick('reverse','第二式使用方向',['正向','反向'])],note:'中间物种必须恰好抵消。反写一个方程，就取相反的焓变。方程乘几倍，焓变也要跟着乘几倍。'}}
 let H=4.18*s.m+s.C,q=H*(s.Tf-s.Ti),h=-q/s.n
 let z=text(300,26,'近似绝热　·　溶液比热容 4.18 J/(g·℃)',G)
 ;[s.Ti,s.Tf].forEach((t,j)=>{let x=100+290*j,y=315-t*4.35
 z+=box(x-55,170,170,157,L,'#f2f7f6')+box(x-45,218,150,98,'none','#b7dce5')+box(x+7,49,21,251,G,W)+box(x+12,y,11,305-y,R,R)+dot(x+17,305,R,12)+seq(6,i=>line(x+30,315-i*43.5,x+43,315-i*43.5,G,1.8)+text(x+52,320-i*43.5,i*10,G,15,'start'))+text(x+25,362,(j?'终温 ':'初温 ')+t+' ℃')})
 return {svg:z,controls:[range('Ti','初温',5,50,.1,' ℃'),range('Tf','终温',5,50,.1,' ℃'),range('m','溶液总质量',30,250,1,' g'),range('n','实际反应量',1,100,1,' mmol'),range('C','量热器热容',0,60,1,' J/K')],formula:'\\Delta H=-\\frac{(mc+C)\\Delta T}{n}',read:[['温差',fmt(s.Tf-s.Ti)+' K'],['溶液与容器',fmt(q,1)+' J'],['反应焓',fmt(h,2)+' kJ/mol']],note:'按恒压、无散热近似。溶液与容器吸收的热等于反应放出的热。实际反应量按限量试剂与反应式的计量关系确定。这里温差是测量输入，需同时调整用量与温度来比较不同组。'}
})


model('ccurve','滴定、缓冲与离子平衡','当酸恰好耗尽，指示剂一定同时变色吗？','拖曲线游标，在半中和点、等量点和碱过量区分别读 pH。',/弱酸|滴定|水解|电离|溶液的酸碱|离子平衡|缓冲|物料守恒|酸碱中和/,'14-7-acid-base-titrations',[
 ['醋酸滴定','acetic','在等量体积一半的位置比较 pH 与 pKa。',{a:.1,v:20,b:.1,p:4.76,t:.23,ind:0}],
 ['强酸对照','strong','与弱酸的起点、突跃和等量点比较。',{a:.1,v:20,b:.1,p:-5,t:.5,ind:1}],
 ['空白校正','blank','读总量再扣空白，剩下的体积才用于计算。',{a:.11,v:25,b:.1,p:4,t:.72,ind:0,blank:1.3}],
 ['缓冲比例','buff','在等量体积前移动，比较酸与酸根的比例。',{a:.2,v:15,b:.1,p:5.1,t:.3,ind:0}],
 ['盐类水解','salt','把游标对准等量点，换几种不同强弱的酸。',{a:.1,v:20,b:.1,p:5,t:.5,ind:0}]
].map(c=>{c[3].blank??=0;return c}),s=>{
 const Ka=10**-s.p,eq=s.a*s.v/s.b,top=max(40,eq*1.45+s.blank),ph=t=>{
  let v=max(0,t*top-s.blank),c=s.a*s.v/(s.v+s.blank+v),sod=s.b*v/(s.v+s.blank+v),l=0,h=14
  for(let i=0;i<38;i++){let x=(l+h)/2,H=10**-x;if(H+sod>1e-14/H+c*Ka/(Ka+H))l=x;else h=x}
  return (l+h)/2}
 let p=ph(s.t),ratio=10**(p-s.p),col=s.ind?(p<3.1?'红':p<4.4?'橙':'黄'):(p<8.2?'无色':p<10?'浅红':'红')
 return {svg:graph(ph,s.t,14,['等量读数 '+fmt(eq+s.blank,3)+' mL　·　指示剂 '+col,'pH',fmt(top)+' mL']),formula:'[H^+]+[Na^+]=[OH^-]+[A^-]',read:[['滴定读数',fmt(s.t*top,2)+' mL'],['校正后',fmt(max(0,s.t*top-s.blank),2)+' mL'],['pH',fmt(p,3)],['酸根占比',fmt(100*ratio/(1+ratio),2)+'%']],controls:[range('t','读数 / 满刻度',0,1,.0001),pick('ind','指示剂',['酚酞','甲基橙']),range('a','酸的浓度',.01,.6,.0001,' mol/L'),range('v','酸的体积',10,50,.1,' mL'),range('b','滴定碱液浓度',.01,.6,.0001,' mol/L'),range('p','酸的 pKa',-5,9,.01),range('blank','等效空白消耗',0,4,.1,' mL')],note:'按 25 ℃ 一元酸与 NaOH 的理想稀溶液，联立电荷守恒和解离平衡求 pH。空白按先消耗一部分碱的简化模型。指示剂变色是区间，不能直接等同于化学计量点。'}
})
model('ionice','析晶、沉淀与分离','溶液中究竟能留下多少溶质？','改变起点和终点，对比分离后的两部分。图中颗粒和颜色用于比较趋势。',/沉淀|析晶|重结晶|溶解度|离子积|萃取|分液|提纯|分离|净水/,'15-1-precipitation-and-dissolution',[
 ['冷却结晶','crystal','初始饱和溶液降温，溶解度减少量要按水的质量换算。',{type:0,w:100,start:50,end:20,t:1}],
 ['蒸发浓缩','evap','温度不变时，把一部分溶剂移走。',{type:1,w:100,start:25,end:20,t:.4}],
 ['氢氧化物沉淀','sol','通过 pH 控制阳离子残余浓度。',{type:2,exp:16,z:2,c:.01,t:.6}],
 ['选择性除杂','sel','三价离子开始沉淀时，几次方的氢氧根浓度进入离子积？',{type:2,exp:33,z:3,c:.05,t:.3}],
 ['分液与萃取','extract','等量溶剂分批使用，比较水相残留。',{type:3,w:100,V:50,t:.25,K:3}]
],s=>{
 let {type:k,t}=s
 if(k===2){
  let c=x=>min(s.c,10**(-s.exp-s.z*(14*x-14))),p=14+(Math.log10(10**-s.exp/s.c))/s.z
  return {svg:graph(x=>100*(1-c(x)/s.c),t,100,['沉淀起点 pH ≈ '+fmt(p,3),'已沉淀 / %','pH 14']),formula:'K_{sp}=[M^{z+}][OH^-]^z',controls:[range('t','pH / 14',0,1,.001),range('exp','负对数 pKsp',3,42,.1),range('z','阳离子价数',1,3,1),range('c','初始浓度',.001,.2,.001,' M')],read:[['pH',fmt(t*14,3)],['残余浓度',c(t).toExponential(2)+' M'],['沉淀比例',fmt(100*(1-c(t)/s.c),3)+'%']],note:'把给定 pH 当作已受控条件。离子积小于溶度积时不会凭空增加溶质。忽略络合、水解和两性氢氧化物在强碱中的溶解，示例常数可按题修改。'}
 }
 if(k===3){
  let n=1+Math.round(t*7),f=Math.pow(s.w/(s.w+s.K*s.V/n),n),z=text(300,36,'分配平衡 · 设有机相在上层')+path('M180 74L180 177L290 288V352H310V288L420 177V74Z',C,2,'#f5e5b6')+path('M181 156H419V177L310 287H290L181 177Z',B,1,'#d3e8ef')+text(300,124,'有机相 '+fmt((1-f)*100)+'%',R)+text(300,201,'水相 '+fmt(f*100)+'%',B)+line(268,315,333,315,C,6)
  return {svg:z,controls:[range('t','分批进度 · 1 至 8 次',0,1,.01),range('K','分配比',.2,10,.1),range('w','水相体积',30,150,5,' mL'),range('V','总萃取剂',10,100,5,' mL')],read:[['次数',n],['单次体积',fmt(s.V/n,1)+' mL'],['水相剩余',fmt(100*f,2)+'%']],formula:'f=(1+K V_o/(n V_w))^{-n}',note:'图中两层只示意最近一次分层，百分数按所有批次合并。假设互不相溶，每次使用等量新鲜萃取剂，分配比恒定。'}
 }
 let w=k?s.w*(1-t):s.w,g=s.start*s.w/100,S=k?s.start:s.start+(s.end-s.start)*t,r=min(g,w*S/100),solid=g-r
 let z=text(300,30,'每 100 g 水可溶 '+fmt(S)+' g　·　现有水 '+fmt(w)+' g')+box(160,310-185*w/200,280,185*w/200,'none','#cde8f0')+path('M160 75V315H440V75',C,3)+seq(Math.round(65*solid/g),i=>box(167+i%18*15,300-14*Math.floor(i/18),11,11,B,W,1))+text(300,366,'溶解 '+fmt(r,3)+' g　+　析出 '+fmt(solid,3)+' g = '+fmt(g,3)+' g',A,19)
 return {svg:z,controls:[phase(),range('w','初始水量',10,200,5,' g'),range('start','初温溶解度',1,150,.1,' g'),...(k?[]:[range('end','终温溶解度',1,150,.1,' g')])],formula:'m_{\\rm solute}\\le m_{\\rm water} S/100',read:[['晶体',fmt(solid,3)+' g'],['水',fmt(w)+' g'],['液相质量分数',w?fmt(r/(w+r)*100,2)+'%':'无液相']],note:'初始溶液饱和。进度只在两端溶解度间插值，不作温度刻度。按析出无水晶体计算，若晶体带结晶水要另计水量。'}
})
})()

