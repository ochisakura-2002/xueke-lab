;(function(){
'use strict'
const ink='#193837',teal='#116c69',ochre='#a64c27',gray='#647d7b',water='#d3eaea',sky='#336f9a',cream='#f5e9ce',gold='#e7bf72',paper='#f6f9f6'
const r=(n,p=2)=>+n.toFixed(p),cap=(v,a,b)=>Math.min(b,Math.max(a,v)),seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,s,c=ink,n=21)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+n+'" fill="'+c+'">'+s+'</text>'
const path=(d,c=ink,w=2.5,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" fill="'+f+'"/>'
const line=(x,y,a,b,c=ink,w=2.5)=>path('M'+x+' '+y+'L'+a+' '+b,c,w)
const box=(x,y,w,h,c=water,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const dot=(x,y,r,c=teal)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const hit=(k,v)=>'<g data-hit="'+k+'">'+v+'</g>'
const rng=(k,n,a,b,s=1,u='')=>['range',k,n,a,b,s,u],pick=(k,n,...a)=>['choose',k,n,a],button=(k,n)=>['button',k,n]
const progress=rng('t','观察进度',0,100,1,' %')
const refs=[['教育部 · 中小学实验教学基本目录说明','https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202311/t20231123_1091833.html'],['教育部 · 义务教育化学课程标准','https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020230605524875861384.pdf'],['教育部 · 高中化学实验实践活动建议','https://www.moe.gov.cn/srcsite/A06/s3732/202507/W020250701322477393561.pdf#page=73']]
function lab(lv,id,title,ask,hint,pattern,state,controls,draw,opt={}){
 let init=()=>({...state,running:false});
 const o={id,lv,sub:'chem',title,ask,hint,refs,pattern,init,height:346,draw(s){return {...draw(s),controls:typeof controls==='function'?controls(s):controls}},change(s,k,v){s[k]=v;if(k==='t')s.running=false},...opt};
 if(state.t!=null&&!o.tick)o.tick=(s,dt)=>{if(s.t>=100)s.t=0;s.t=Math.min(100,s.t+13*dt);if(s.t>=100)s.running=false}
 Lab.add(o)
}
const result=(svg,read,status,note,formula)=>({svg,read,status,note,formula})
function chart(x,y,w,h,f,t,max,unit){
 const Y=u=>y+h-cap(f(u)/max,0,1)*h;
 return path('M'+x+' '+y+'v'+h+'h'+w,gray,2)+path(seq(81,j=>(j?'L':'M')+(x+j/80*w)+' '+Y(j/80)),teal,3)+dot(x+t*w,Y(t),6,ochre)+text(x+22,y-14,unit,gray,17)+text(x+w-16,y+h+25,'进度',gray,17)
}
function vessel(x,y,w,h,frac,color=water){
 let a=cap(frac,0,1)*h;
 return box(x,y+h-a,w,a,color,2)+path('M'+x+' '+y+'v'+h+'h'+w+'v-'+h)
}
lab('j','airratio8','空气中氧气的体积分数','为什么量气前要等装置回到室温？','拖动反应进度，比较刚耗尽氧气时和冷却后的体积差。再模拟气体漏入。',/氧气|空气|测定|体积|实验误差|氧化/, {t:100,V:100,p:21,extra:15,leak:0},[progress,rng('V','初始空气',50,150,5,' mL'),rng('p','预设氧体积分数',10,30,.5,' %'),rng('extra','反应段最大温差',0,40,1,' ℃'),rng('leak','漏入空气补偿体积',0,8,.5,' mL')],s=>{
 const t=s.t/100,extent=u=>Math.min(1,u/.62),temp=u=>s.extra*(u<.62?u/.62:(1-u)/.38);
 const remaining=u=>(s.V*(1-extent(u)*s.p/100)+s.leak*extent(u))*(293.15+temp(u))/293.15;
 let v=remaining(t),rate=(1-v/s.V)*100,x=76+v*1.25;
 let img=box(39,36,265,267,paper)+box(76,84,x-76,112,water,1)+path('M274 82H74V198H274')+box(x,78,10,124,gray,2)+box(x+9,127,Math.max(0,291-x),24,gray,3)+seq(7,j=>line(76+j*31.25,82,76+j*31.25,94,ink,1.5)+text(76+j*31.25,73,j*25,gray,14))+seq(6,j=>path('M'+(85+j*3)+' 116q-8 9 0 18t0 18t0 18',j/6<extent(t)?ochre:ink,2))+text(165,245,'可移动活塞')+text(165,279,'左端 · 耗氧材料',ochre,17)+chart(335,100,223,145,remaining,t,s.V*1.22,'V / mL')+text(439,45,t<.62?'吸收氧气':t<1?'反应结束，气体冷却':'恢复室温',teal,19)+text(298,334,'等压观察 · 初始与终态同温才可直接比较体积',gray,18)
 return result(img,[['气体体积',r(v)+' mL'],['气体温度',r(20+temp(t),1)+' ℃'],['按体积差估算',r(rate)+'%']],t<.62?'反应还在进行，读数受温度和气体量影响。':t<1&&s.extra?'气体受热膨胀，体积差偏小。':s.leak?'外界空气补回一部分体积，测得结果偏低。':'氧气耗尽，温度复原。比较初始体积和剩余体积。','假设活塞无摩擦、吸收产物为固体。漏入量按室温下净补偿体积计，进度和温差为演示变量。','\\varphi=\\frac{V_0-V}{V_0}\\times100\\%')
})
lab('j','rustset8','四支试管里的铁钉','没有水、没有氧和有盐时，哪支试管适合做对照？','选两支试管比较。只允许一个条件变化，才能判断它的作用。',/铁锈|生锈|腐蚀|铁的|控制变量|金属/, {t:85,a:0,b:1},[progress,pick('a','第一支','①','②','③','④'),pick('b','第二支','①','②','③','④')],s=>{
 const tubes=[['水和空气',1,1,0],['干燥空气',0,1,0],['除氧的水',1,0,0],['稀盐水',1,1,1]],v=tubes[s.a],w=tubes[s.b],diff=['水','氧气','盐'].filter((k,i)=>v[i+1]!==w[i+1])
 let img=tubes.map(([label,wet,air,salt],j)=>{
 let x=85+j*144,q=wet&&air?cap(s.t*.01*(salt?1.35:.72),0,1):0;
 return hit('tube'+j,box(x-65,9,130,307,s.a===j||s.b===j?cream:paper)+text(x,36,'①②③④'[j],teal,25)+path('M'+(x-32)+' 61v152q0 33 32 33q32 0 32 -33V61',ink,2,wet?water:'#fff')+(wet?box(x-30,62,60,60,'white',1):'')+(!air?box(x-30,112,60,12,gold,1):'')+(!wet?seq(8,i=>dot(x-16+i%4*10,220+Math.floor(i/4)*10,4,gray)):'')+box(x-5,98,10,113,gray,2)+box(x-14,98,28,6,gray,1)+seq(Math.floor(q*27),i=>dot(x-5+i*5%10,111+(i*17)%95,3+i%3,ochre))+box(x-39,52,78,15,gray,2)+text(x,277,label,ink,18)+text(x,303,s.a===j&&s.b===j?'重复选中':s.a===j?'第一支':s.b===j?'第二支':air?'含氧':'隔绝空气',gray,15))
 }).join('')+text(300,340,'锈斑只表示相对趋势，不代表实测面积',gray,17)
 return result(img,[['变化项',diff.join('、')||'无'],['组数',s.a===s.b?1:2]],diff.length===1?'可比较'+diff[0]+'对锈蚀的影响。':diff.length>1?'多项条件同时改变，换一对试管再看。':'选取两种不同条件。','默认同温、相同的铁钉和观察时间。第③支以隔离层阻止氧重新溶入。稀盐水通常使电化学腐蚀加快。')
},{pointer(s,k,x,y,p){if(p==='down'){s.a=s.b;s.b=+k.slice(-1)}}})
lab('j','meniscus8','量筒读数的视差','把眼睛拖到哪里，才能读准凹液面？','上下拖动右侧的眼睛，观察视线与前侧刻度的交点。',/量筒|配制|量取|读数|体积|误差/,{v:30,eye:50,depth:25},[rng('v','实际液体体积',15,35,.5,' mL'),rng('eye','视线高出液面',-54,54,1,' 格'),rng('depth','液面中心到刻度面',10,45,1,' 格')],s=>{
 const x=197+s.depth,y=300-s.v*5,eye=503,Y=y-s.eye,h=y-s.eye*s.depth/(eye-197),read=(300-h)/5;
 let img=path('M'+(197-s.depth)+' 35V300H'+x+'V35')+box(197-s.depth+1,y,s.depth*2-2,299-y,water,0)+path('M'+(197-s.depth)+' '+(y-11)+'Q197 '+(y+11)+' '+x+' '+(y-11),teal,3)+seq(11,j=>line(x,300-25*j,x+12,300-25*j,gray,2)+text(x+33,306-25*j,5*j,gray,17))+seq(50,j=>line(x,300-5*j,x+6,300-5*j,gray,1))+line(197,y,eye,Y,ochre,2.7)+dot(197,y,4,teal)+dot(x,h,5,ochre)+text(84,y+5,s.v+' mL',teal,20)+text(399,41,'视读 '+r(read,1)+' mL',ochre)+line(196,y,552,y,teal,1)+hit('eye',box(447,Y-36,112,72,'transparent')+path('M462 '+Y+'q41 -44 82 0q-41 44 -82 0Z',ink,2,'white')+dot(503,Y,14,sky)+dot(503,Y,6,ink)+dot(498,Y-5,3,'white'))+text(304,333,'青色为水平线，橙色为视线',gray,18)
 return result(img,[['实际值',s.v+' mL'],['读数',r(read,1)+' mL'],['偏差',r(read-s.v,1)+' mL']],!s.eye?'视线和凹液面的最低处齐平。':s.eye>0?'俯视时，视线和前侧刻度交于液面上方，读数偏高。':'仰视时，交点低于液面，读数偏低。','采用直线投影说明偏差方向。格数指图中长度，忽略玻璃折射。')
},{pointer(s,k,x,y){s.eye=cap(Math.round(300-s.v*5-y),-54,54)}})
lab('j','mixture8','四瓶无标签的液体','一次检验能确定样品吗？','先取一瓶，在不同分样上做检验。根据留下的候选项提交判断。',/物质鉴别|混合物|淀粉|溶液|糖类|实验方案/, {sample:0,mask:0,guess:0,submitted:0},[pick('sample','待测样品','甲','乙','丙','丁'),button('c','测导电性'),button('i','滴碘液'),button('r','观察蒸干残留'),pick('guess','推断','蒸馏水','食盐水','蔗糖水','淀粉分散液'),button('ok','检查推断')],s=>{
 const names=['蒸馏水','食盐水','蔗糖水','淀粉分散液'],tests=['导电明显','显蓝色','有固体'],answers=[0,5,4,6],a=[2,0,3,1][s.sample],obs=answers[a]&s.mask,remain=names.filter((n,j)=>(answers[j]&s.mask)===obs)
 const img=seq(3,j=>{let x=109+j*191,v=(s.mask>>j)&1,y=(obs>>j)&1;return hit(['c','i','r'][j],box(x-86,15,172,245,paper)+text(x,46,['导电','遇碘','蒸干'][j])+vessel(x-55,91,110,117,j===2&&v?0:.62,j===1&&v?y?'#395a92':'#efd3a4':water)+(j===0?path('M'+(x-24)+' 169V80h48v89')+dot(x,80,14,y?gold:gray):j===2&&y?seq(20,l=>dot(x-47+l%10*10,201-Math.floor(l/10)*11,4,gray)):'')+text(x,239,v?y?tests[j]:['不明显','未显蓝','无固体'][j]:'点击取样',v?teal:gray,18))})+text(300,297,'仍可能是 '+remain.join('、'),ink,19)+text(300,330,'检验使用独立样品，不能把上次检验的试剂带入下次。',gray,16)
 return result(img,[['样品','甲乙丙丁'[s.sample]],['候选数',remain.length]],!s.submitted?'把新现象与前面的证据合起来判断。':a!==s.guess?'推断与样品不符。重新检查证据。':remain.length!==1?'方向正确，但现有证据还不能唯一确定。':'推断正确，现有证据已唯一确定。','假设各样品浓度足以观察差别，均无其他杂质。点击样品区域或控制按钮均可检验。')
},{change(s,k,v){if(k==='sample')s.mask=0;s[k]=v;s.submitted=0},action(s,k){if(k==='ok'){s.submitted=1;return}s.mask|=({c:1,i:2,r:4})[k];s.submitted=0},pointer(s,k,x,y,p){if(p==='down'){s.mask|=({c:1,i:2,r:4})[k];s.submitted=0}}})
lab('j','funnel8','过滤装置的三处错误','为什么有滤纸，滤液还是浑浊？','检查液面高度、滤纸和接收杯之间的位置。拖动标记调整。',/过滤|净化|浑浊|杂质|粗盐|实验装置/, {t:60,level:87,gap:1,offset:24},[progress,rng('level','初始液面高度',30,96,1,' %'),pick('gap','滤纸','贴合完整','有破口'),rng('offset','漏斗下端离杯壁',0,60,1,' 格')],s=>{
 let t=s.t/100,L=173-s.level*1.38*(1-.58*t),bad=s.level>80||s.gap,dx=254-s.offset;
 let img=path('M87 30L254 173V233M442 30L276 173V233')+path('M132 62L265 171L398 62',teal,4)+path('M'+(265-(172-L)*1.2)+' '+L+'H'+(265+(172-L)*1.2)+'L265 171Z',gray,1,water)+(s.gap?line(302,140,321,125,'#fff',9):'')+seq(20,i=>dot(265+Math.cos(i*2.1)*(171-L)*.37,L+5+(i*137%17)/29*(171-L),3,ochre))+vessel(dx,203,184,116,t*.62,water)+(bad?seq(Math.floor(t*25),j=>dot(dx+8+(j*71)%166,313-t*(7+j*17%58),3,ochre)):'')+dot(265,236+(t*360)%49,4,bad?ochre:sky)+text(474,62,'滤纸上沿',teal,18)+text(458,157,bad?'有绕流风险':'未绕过滤纸',bad?ochre:teal,18)+hit('level',dot(101,L,22,teal)+text(101,L+7,'↕','white',26))+hit('cup',dot(dx+94,262,23,teal)+text(dx+94,269,'↔','white',25))+text(117,280,'贴壁引流',gray,17)
 let errors=[s.level>80?'初始液面高于滤纸':null,s.gap?'滤纸破损':null,s.offset?'管口未靠杯壁':null].filter(Boolean)
 return result(img,[['需调整',errors.length+' 处'],['滤液',bad?'可能浑浊':'较澄清']],errors.length?errors.join('，')+'。':'滤纸完整、液面在边缘以下、管口贴壁。','液体由进度推动下降。浑浊来自颗粒绕过或穿过滤纸，管口贴壁主要为了减少飞溅。蓝色手柄可拖动。')
},{pointer(s,k,x,y){s.running=false;if(k==='level')s.level=cap(Math.round((173-y)/(1.38*(1-.0058*s.t))),30,96);else s.offset=cap(Math.round(348-x),0,60)}})


lab('s','flaskerror8','容量瓶配液误差','两种错误会相互抵消吗？','上下拖动弯月面。对比定容不足、超过刻线、转移损失对实际浓度的影响。',/物质的量浓度|定容|容量瓶|溶液配制|误差分析/,{loss:2,v:0,base:1,purity:100},[pick('base','容量瓶','100 mL','250 mL','500 mL'),rng('loss','转移损失',0,5,.1,' %'),rng('v','实际体积与刻度之差',-5,5,.1,' mL'),rng('purity','试样纯度',95,100,.1,' %')],s=>{
 const v=[100,250,500][s.base],m=.1*58.5*v/1000,n=m*s.purity*.01*(1-s.loss*.01)/58.5,c=n*1000/(v+s.v),err=(c/.1-1)*100,y=96-s.v*10;
 let img=path('M117 29V163Q114 180 66 242Q27 305 96 305H226Q295 305 256 242Q208 180 205 163V29')+path('M119 '+(y-8)+'Q161 '+(y+8)+' 203 '+(y-8)+'V163Q204 180 254 242Q292 302 226 302H96Q30 302 68 242Q118 180 119 163Z',teal,2,water)+line(92,96,228,96,ochre,3)+text(160,248,v+' mL',ink,25)+hit('val',dot(254,y,24,teal)+text(254,y+8,'↕','white',28))+text(432,65,'NaCl 试样 '+r(m,5)+' g')+text(432,119,'目标浓度 0.100 mol/L',gray,18)+text(432,169,'实际浓度')+text(432,216,r(c,5)+' mol/L',teal,26)+box(302,256,262,11,water)+box(433+Math.min(0,err*8),256,Math.min(126,Math.abs(err*8)),11,err<0?ochre:teal)+line(433,245,433,278)+text(433,307,'相对偏差 '+r(err)+'%',gray,18)
 return result(img,[['体积',r(v+s.v,1)+' mL'],['实际转入',r(n*1000,4)+' mmol'],['偏差',r(err,3)+'%']],Math.abs(err)<1e-8?s.loss||s.purity!==100?'两种误差恰好抵消，仍需分别规范操作。':'实际浓度等于目标浓度。':err<0?'转入量偏少或体积偏大，实际浓度偏低。':'体积偏小的影响更大，实际浓度偏高。','NaCl 摩尔质量取 58.5 g/mol。试样按纯品的理想量称取，杂质不参与反应。瓶颈为放大示意。','c=\\frac{m\\,w(1-\\eta)}{M(V_0+\\Delta V)}')
},{pointer(s,k,x,y){s.v=cap(r((96-y)/10,1),-5,5)}})
lab('s','buret8','滴定管气泡与终点误差','同样一份酸样，两次滴定值为何不同？','比较滴定前后尖嘴的气泡，观察管内读数和真正进入锥形瓶的体积。',/滴定|误差|中和|酸碱|终点/, {t:100,before:.2,after:0,overshoot:0,c:.1},[progress,rng('before','起始气泡体积',0,.5,.01,' mL'),rng('after','末端气泡体积',0,.5,.01,' mL'),rng('overshoot','终点体积偏差',-.4,.4,.01,' mL'),rng('c','一元酸真实浓度',.05,.2,.005,' mol/L')],s=>{
 let u=s.t/100,need=20*s.c/.1,into=(need+s.overshoot)*u,b=s.before+(s.after-s.before)*u,d=into+s.before-b,calc=.1*d/20,err=100*(calc/s.c-1),y=34+3.6*d;
 let img=path('M84 24V211H129V24 M100 210V261H112V210')+box(86,y,41,210-y,water,1)+box(102,213,8,46,water)+(b>0?box(102,215,8,b*75,'white',3):'')+seq(6,j=>line(84,34+36*j,103,34+36*j,gray,1)+text(60,40+36*j,j*10,gray,17))+path('M83 213H149',ink,5)+line(136,y,176,y,ochre,2)+text(223,y+5,r(d)+' mL',ochre,17)+dot(106,266+(u*190)%40,4,sky)+text(190,274,'尖嘴',gray,17)+box(276,24,301,273,paper)+text(426,58,'起始液面读数 0 mL',gray,18)+text(426,106,'到达锥形瓶')+text(426,143,r(into,3)+' mL',teal,26)+text(426,201,'尖嘴内气泡体积')+text(426,239,r(b,3)+' mL',ochre,26)+text(300,333,'每份酸 20.00 mL，碱为 0.1000 mol/L',gray,18)
 return result(img,[['管内读数差',r(d,3)+' mL'],['实际入瓶',r(into,3)+' mL'],['按读数反算',r(calc,5)+' mol/L']],u<1?'尚未到所设终点，当前结果只是中间读数。':Math.abs(err)<1e-7?'读数与理论值相符。检查是否有误差互相抵消。':'按读数计算，偏差 '+r(err)+'%。','起始气泡消失时，部分溶液留在了尖嘴。两种体积的差值等于初始气泡减去末端气泡体积。','V_{\\mathrm{read}}=V_{\\mathrm{in}}+V_{b,0}-V_{b,1}')
})
lab('s','ionshift8','有色离子的迁移方向','同一电场里，为什么两条色带分开了？','点击左右电极切换极性。固定时间，比较电场增强和迁移率改变的区别。',/电解质|离子迁移|电场|电解池|离子移动|阴极|阳极/,{t:69,dir:0,E:3,plus:5,minus:7},[progress,pick('dir','电场方向','向右','向左','断电'),rng('E','场强大小',0,5,.1,' V/cm'),rng('plus','阳离子迁移率',1,8,.5,' ×10⁻⁸ m²/(V·s)'),rng('minus','阴离子迁移率',1,8,.5,' ×10⁻⁸ m²/(V·s)')],s=>{
 const t=s.t*6,E=[1,-1,0][s.dir]*s.E*100,p=s.plus*1e-5*E*t,m=-s.minus*1e-5*E*t;
 const band=(d,y,color,sign)=>{let x=300+d*8;return seq(13,j=>dot(x+(j-6)*Math.sqrt(1+t/60),y+Math.sin(j*8)*18,5,color))+text(x,y-32,sign,color,19)}
 let img=box(72,76,456,195,paper)+line(88,173,512,173,water,1)+line(300,77,300,270,gray,1.7)+text(300,36,s.dir===2||!E?'无电场':E>0?'电场 →':'← 电场',teal)+seq(2,j=>hit('swap',box(30+490*j,77,50,194,gray)+text(55+490*j,182,s.dir===2?'○':j===s.dir?'＋':'−','white',29)))+band(p,141,ochre,'阳离子')+band(m,232,sky,'阴离子')+seq(5,j=>text(140+j*80,297,(j-2)*10,ink,17))+text(300,333,'相对初始位置 / mm',gray,18)
 return result(img,[['经过',r(t,1)+' s'],['阳离子',r(p,2)+' mm'],['阴离子',r(m,2)+' mm']],E?'阳离子顺电场方向迁移，阴离子反向。':'断电后只展示扩散。','按匀强场、给定迁移率求色带中心位移。带宽和颜色用于区分两种离子，不对应实际试剂。反转方向将从同一初态重新计算。','\\Delta x=\\pm \\mu E t')
},{pointer(s,k,x,y,p){if(p==='down')s.dir=s.dir===0?1:0}})
lab('s','eqshift8','可逆反应的正逆速率','平衡时，反应真的停止了吗？','先比较正逆速率，再切换从生成物一侧开始。提高催化倍率，观察最后的平台。',/平衡移动|可逆反应|化学平衡|催化剂|反应速率|平衡常数/,{t:70,A:1,B:1,C:0,D:0,K:4,cat:1},s=>[progress,button('flip','交换反应物与生成物'),...['A','B','C','D'].map(k=>rng(k,k+' 初始浓度',0,2,.1,' mol/L')),rng('K','平衡常数',.5,8,.5),rng('cat','催化倍率',1,5,.5,' 倍')],s=>{
 const {A,B,C,D,K,cat}=s,R=x=>[cat*.15*(A-x)*(B-x),cat*.15*(C+x)*(D+x)/K],net=x=>{let [a,b]=R(x);return a-b};
 let lo=-Math.min(C,D),hi=Math.min(A,B);
 for(let i=0;i<60;i++){let x=(lo+hi)/2;if(net(x)>0)lo=x;else hi=x}
 const target=(lo+hi)/2,T=s.t*.4,delta=T/260;
 let x=0,points=[x];
 for(let i=0;i<260;i++){
 let u=net(x),v=net(x+u*delta*.5),w=net(x+v*delta*.5),z=net(x+w*delta);
 x=cap(x+delta*(u+2*v+2*w+z)/6,Math.min(0,target),Math.max(0,target));if(i%4===3)points.push(x)
 }
 const [f,b]=R(x),bar=[A-x,B-x,C+x,D+x],mx=Math.max(1,...bar,A-target,B-target,C+target,D+target);
 let img=seq(4,j=>{let a=58+67*j,y=262-170*bar[j]/mx,e=262-170*[A-target,B-target,C+target,D+target][j]/mx;return box(a-20,y,40,262-y,j<2?teal:ochre)+line(a-26,e,a+26,e,ink,3)+text(a,292,'ABCD'[j])+text(a,y-12,r(bar[j],2),ink,15)})+text(159,38,'A + B ⇌ C + D',ink,24)+text(429,38,'正、逆反应速率',ink,20)+path('M331 73V261H565')+[teal,ochre].map((clr,j)=>path(points.map((x,i)=>(i?'L':'M')+(331+228*i/65)+' '+(261-165*R(x)[j]/Math.max(...R(0),.001))).join(''),clr)).join('')+text(440,289,r(T,1)+' s',gray,18)+text(300,334,'短横线表示平衡浓度，绿色为正反应，橙色为逆反应。',gray,17)
 return result(img,[['正速率',r(f,5)],['逆速率',r(b,5)],['净反应进度',r(x,4)+' mol/L']],Math.abs(f-b)<.0001?(f+b<1e-9?'当前没有能够反应的成对微粒。':'正逆速率近似相等，微观反应仍在发生。'):f>b?'正反应较快，产物浓度增加。':'逆反应较快，反应物浓度增加。','假设正逆均为双分子基元反应，速率单位为 mol/(L·s)。催化倍率同步放大两速率常数，平衡常数不变。','v=k_f[A][B]-k_r[C][D],\\quad K=\\frac{k_f}{k_r}')
},{action(s,k){[s.A,s.B,s.C,s.D]=[s.C,s.D,s.A,s.B];s.t=0;s.running=false}})
lab('s','colorcell8','比色法与标准曲线','为什么同样的蓝色溶液，换一只比色皿就会读出不同的浓度？','先调到与标准液相同的光程，再试着用空白校正。拖动右侧曲线游标选择浓度。',/定量分析|比色|吸光度|浓度测定|实验误差|物质的量浓度/, {c:60,b:1,bg:.08,blank:1},[rng('c','样品浓度',0,100,1,' μmol/L'),rng('b','样品光程',.5,2,.1,' cm'),rng('bg','背景吸光度',0,.3,.01),pick('blank','样品空白校正','已扣除','未扣除')],s=>{
 const A=.01*s.c*s.b,meas=A+(s.blank?s.bg:0),T=10**(-A),read=meas*100,x=60+s.b*79;
 let img=text(146,48,'入射光与透射光')+box(60,81,s.b*79,181,'rgba(38,122,166,'+(.12+s.c/165)+')')+path('M60 80V262H'+x+'V80')+line(19,169,60,169,gold,18)+line(60,169,x,169,gold,10)+line(x,169,278,169,'rgba(215,155,43,'+T+')',18)+text(154,294,'样品透光率 '+r(T*100,1)+'%',gray,18)+text(429,48,'1 cm 标准曲线')+path('M326 78V257H568')+line(326,257,558,95,teal,3)+seq(6,j=>dot(326+j*46.4,257-32.4*j,5,teal)+text(326+j*46.4,281,j*20,gray,16))+line(326,257-Math.min(1.1,meas)*162,565,257-Math.min(1.1,meas)*162,ochre,1.6)+dot(326+s.c*2.32,257-A/s.b*162,6,ink)+hit('c',box(314,68,260,219,'transparent'))+text(445,324,'浓度 / μmol·L⁻¹',gray,17)
 return result(img,[['吸光度',r(meas,3)],['按标准曲线反算',read>100?'超出范围':r(read)+' μmol/L']],read>100?'超出校准范围，不能直接外推。':s.blank?'背景未扣除，会使样品吸光度偏高。':s.b===1?'光程一致且已扣除背景，反算值与样品吻合。':'校准曲线和样品光程不同，读数不可直接套用。','假设摩尔吸光系数为 10⁴ L/(mol·cm)。黑点表示相同浓度的标准液，橙线表示样品读数，过高时停在图框上缘。','A=\\varepsilon bc=-\\lg T')
},{pointer(s,k,x){s.c=cap(Math.round((x-326)/2.32),0,100)}})
})();

