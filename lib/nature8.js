
;(function(){
'use strict'
const {round,ceil,floor,cos,sin,atan2,sqrt,PI,pow,hypot,max,min,abs}=Math,rad=PI/180
const G='#117362',B='#286992',R='#af4524',D='#203d40',M='#60767b',F='#d7e7e1',S='#ebf4f0',W='#fff'
const clamp=(n,a,b)=>min(b,max(n,a)),num=(n,k=2)=>+n.toFixed(k),seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),sum=ns=>ns.reduce((a,b)=>a+b,0)
const txt=(x,y,t,c=D,size=20,a='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+a+'" fill="'+c+'">'+t+'</text>'
const p=(coords,c=D,w=2,fill='none')=>'<path d="'+coords+'" stroke-linecap="round" stroke-linejoin="round" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>'
const line=(x,y,u,v,c=D,w=2)=>p('M'+x+' '+y+'L'+u+' '+v,c,w)
const rect=(x,y,w,h,c=F,fill=S,r=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" stroke="'+c+'" fill="'+fill+'" stroke-width="2"/>'
const dot=(x,y,r=5,c=G,k=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+k+'" stroke-width="2"/>'
const arrow=(x,y,X,Y,c=G,w=3)=>{let b=atan2(Y-y,X-x);return line(x,y,X,Y,c,w)+p('M'+(X-10*cos(b+.5))+' '+(Y-10*sin(b+.5))+'L'+X+' '+Y+'L'+(X-10*cos(b-.5))+' '+(Y-10*sin(b-.5)),c,w)}
const drag=(name,svg)=>'<g data-hit="'+name+'" style="cursor:grab;touch-action:none">'+svg+'</g>'
const range=(k,n,l,h,step=1,u='')=>['range',k,n,l,h,step,u], opt=(k,n,a)=>['choose',k,n,a.split('|')]
function reg(id,sub,lv,title,ask,hint,pattern,init,controls,draw,ext={}){
 Lab.add({id,sub,lv,title,ask,hint,pattern,init:()=>({...init,t:0,running:false}),draw(s){
  let [svg,status,read,note,formula='']=draw(s)
  return {svg,status,read:Object.entries(read).map(([k,n])=>[k,''+n]),note,formula,controls,height:360}
 },...ext})
}
function rng(seed){let a=seed>>>0;return ()=>((a=(Math.imul(a,1664525)+1013904223)>>>0)/4294967296)}
function lottery(n,m,seed){
 let rand=rng(seed),a=Array.from({length:n},(_,i)=>i)
 for(let i=0;i<m;i++){let j=i+floor((n-i)*rand());[a[i],a[j]]=[a[j],a[i]]}
 return a.slice(0,m)
}
reg('scope8','bio','j','显微镜视野与装片移动','装片向右推，为什么视野里的字母向左走？','拖动左侧装片中的 F，也可在右侧视野里直接拖像。先把目标移到中央，再更换高倍物镜。',/显微镜|目镜|物镜|装片|放大倍数|视野|倒像/,{x:1.4,y:.8,n:0,m:0},[opt('n','物镜','4×|10×|40×'),opt('m','目镜','10×|15×'),range('x','装片向右',-2,2,.05,' mm'),range('y','装片向上',-1.3,1.3,.05,' mm')],s=>{
 let a=[4,10,40][s.n],b=[10,15][s.m],diam=18/a,scale=222/diam,x=432-s.x*scale,y=180+s.y*scale
 let letter=(x,y,scale)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+p('M-7 13V-13H8M-7 -2H4',G,4)+dot(8,10,2.5,R)+'</g>'
 let svg=txt(141,41,'装片 · 实物',G)+txt(432,41,'视野 · '+a*b+'×',B)+rect(20,97,246,166,M,'#eef6f7')+rect(59,105,166,150,F,W)+line(43,180,241,180,F)+line(142,110,142,250,F)+dot(142,180,4,M,W)
 svg+=drag('slide8',letter(142+s.x*50,180-s.y*50,1)+rect(20,97,246,166,'transparent','transparent'))
 svg+='<defs><clipPath id="n8eye"><circle cx="432" cy="180" r="111"/></clipPath></defs>'+dot(432,180,113,D,'#eff7e8')+'<g clip-path="url(#n8eye)">'+line(321,180,543,180,F)+line(432,69,432,291,F)+letter(x,y,-scale/50)+'</g>'
 svg+=drag('field8',dot(432,180,110,'transparent','transparent'))+txt(142,301,'红点在右下',R,17)+txt(432,330,'实际直径约 '+num(diam,3)+' mm',B,18)
 return [svg,hypot(s.x,s.y)>diam/2?'目标中心在视野外。换回低倍镜，先将目标移到中央。':'物像与实物相对中心旋转 180°，左右和上下都相反。',{总放大倍数:a*b+' 倍',物镜视野直径:num(diam,3)+' mm',偏离中心:num(hypot(s.x,s.y),2)+' mm'},'两种目镜均假设视场数为 18 mm。图面归一到相同圆框，只模拟实际视野大小和方向。','M=M_{\\rm obj}M_{\\rm eye},\\quad d=18/M_{\\rm obj}']
},{pointer(s,key,x,y,phase){if(phase==='down'){s.ox=x;s.oy=y;s.ix=s.x;s.iy=s.y;return}let u=key==='slide8'?50:-222*[4,10,40][s.n]/18
 s.x=clamp(round((s.ix+(x-s.ox)/u)*20)/20,-2,2);s.y=clamp(round((s.iy-(y-s.oy)/u)*20)/20,-1.3,1.3)}})
reg('elbow8','bio','j','肘关节与屈肘力臂','手里同样重的书，伸远一点，肌肉需要多用力吗？','拖动书本改变前臂姿势，再调节书本到肘关节的距离。观察力臂和肌肉拉力。',/关节|骨骼肌|屈肘|肱二头肌|运动系统|杠杆|力臂/,{a:15,d:32,m:1.5,r:4},[range('a','前臂仰角',0,55,1,'°'),range('d','书本到肘关节',18,35,1,' cm'),range('m','书本质量',.5,3,.1,' kg'),range('r','肌肉附着点到肘',3,6,.5,' cm')],s=>{
 let o=[133,289],p0=[133,61],hand=[o[0]+s.d*8*cos(s.a*rad),o[1]-s.d*8*sin(s.a*rad)],joint=[o[0]+s.r*8*cos(s.a*rad),o[1]-s.r*8*sin(s.a*rad)]
 let len=hypot(joint[0]-p0[0],joint[1]-p0[1]),arm=s.r*cos(s.a*rad)*228/len,lever=s.d*cos(s.a*rad),force=9.8*s.m*lever/arm
 let svg=txt(304,33,'前臂静止 · 支点为肘关节',G)+line(...o,...p0,M,13)+line(...o,...hand,M,13)+dot(...o,13,D,W)+dot(...p0,8,M,W)+line(...p0,...joint,G,7)+arrow(...joint,...p0,G)
 let foot=[joint[0]+(p0[0]-joint[0])*((o[0]-joint[0])*(p0[0]-joint[0])+(o[1]-joint[1])*(p0[1]-joint[1]))/(len*len),joint[1]+(p0[1]-joint[1])*((o[0]-joint[0])*(p0[0]-joint[0])+(o[1]-joint[1])*(p0[1]-joint[1]))/(len*len)]
 svg+=line(...o,...foot,R,3)+dot(...joint,5,R)+txt(61,157,'肌肉拉力',G,17)+txt(78,319,'肘关节',D,18)+line(...o,hand[0],o[1],B)+line(hand[0],hand[1],hand[0],o[1],F)
 svg+=drag('book8',rect(hand[0]-36,hand[1]-43,72,43,B,'#d3e7f2')+txt(hand[0],hand[1]-16,'书',B,19))+arrow(...hand,hand[0],min(343,hand[1]+95),R)+txt(hand[0]+62,min(340,hand[1]+49),'重力',R,18)+txt(471,160,'阻力臂',B,18)+txt(471,187,num(lever,1)+' cm',B,20)
 return [svg,'前臂保持不动时，肌肉拉力矩和书本重力矩大小相等。',{重力:num(s.m*9.8)+' N',肌肉力臂:num(arm)+' cm',所需拉力:num(force,1)+' N'},'示意肌肉连线随姿势变化。为隔离杠杆效应，忽略前臂自重和其他肌群，不代表人体实际负荷。','F_{肌}\\,l_{肌}=mg\\,l_{重}']
},{pointer(s,k,x,y){s.a=clamp(round(atan2(289-y,max(1,x-133))/rad),0,55);s.d=clamp(round(hypot(x-133,289-y)/8),18,35)}})
reg('circulate8','bio','j','心脏四腔与双循环','肺动脉和肺静脉里，哪一条流的是含氧较多的血？','点开始跟随小圆点。切换观察血氧或血管方向，比较经过肺和全身组织前后的变化。',/血液循环|体循环|肺循环|心脏|动脉|静脉|心室|心房|毛细血管/,{i:0,mode:0},[range('i','路径位置',0,99,1,'%'),opt('mode','着色依据','含氧状况|流动方向')],s=>{
 let ps=[[203,137,'右心房'],[203,225,'右心室'],[64,225,'肺动脉'],[64,48,''],[300,48,'肺'],[399,48,'肺静脉'],[399,137,'左心房'],[399,225,'左心室'],[540,225,'主动脉'],[540,318,''],[300,318,'全身组织'],[203,318,'腔静脉'],[106,318,''],[106,137,'']]
 let names=['房室通路','肺动脉','肺动脉','肺动脉','肺静脉','肺静脉','房室通路','主动脉','体动脉','体动脉','体静脉','体静脉','腔静脉','腔静脉'],j=floor(s.i*ps.length/100),d=s.i*ps.length/100-j
 let rich=k=>k>=4&&k<10,going=k=>(k>=1&&k<4)||(k>=7&&k<10)
 let tint=k=>s.mode?(k===0||k===6?M:going(k)?G:B):rich(k)?R:B
 let svg=rect(156,100,291,160,F,W,21)+txt(300,180,'心脏',D,18)+ps.map(([x,y],k)=>{let [u,v]=ps[(k+1)%ps.length];return line(x,y,u,v,tint(k),5)+arrow(.53*x+.47*u,.53*y+.47*v,.43*x+.57*u,.43*y+.57*v,tint(k),3)}).join('')
 svg+=ps.map(([x,y,v],k)=>!v?'':rect(x-43,y-19,86,38,tint(k),W,9)+txt(x,y+6,v,D,17)).join('')
 let [x,y]=ps[j],[u,v]=ps[(j+1)%ps.length],cx=x+(u-x)*d,cy=y+(v-y)*d
 svg+=line(106,214,106,236,W,10)+line(106,213,106,237,tint(12),5)
 let hit=ps.find(([mx,my,label])=>label&&abs(mx-cx)<49&&abs(my-cy)<25)
 svg+=hit?rect(hit[0]-46,hit[1]-22,92,44,'#c89316','none',11)+dot(hit[0]+40,hit[1]-18,6,D,'#f3bd52'):dot(cx,cy,9,D,'#f3bd52')
 return [svg,s.mode?'绿色离开心脏，蓝色返回心脏。灰色为心脏内部通路。':'橙色表示相对富氧，蓝色表示相对贫氧。颜色仅作区分。',{所在通路:names[j],血液含氧:rich(j)?'较多':'较少',下一处气体交换:rich(j)?'全身组织':'肺'},'图中左右按人体解剖命名。动脉与静脉按血流相对心脏的方向区分。等时间逐段展示路径，未模拟真实血流速度。']
},{tick(s,dt){s.i=(s.i+dt*7.8)%100}})


reg('quadrats8','bio','s','样方法与草地种群密度','只挑长得最密的地方，推算整块草地会怎样？','草地共 36 个等面积网格。点选样方或随机重抽，记录两次结果，再比较均匀和聚集分布。',/样方法|样方|种群密度|五点取样|随机取样|样本误差/,{layout:1,n:5,seed:3,custom:null},[opt('layout','植物分布','均匀趋势|聚集趋势'),range('n','抽取样方数',1,36,1,' 个'),['button','resample','随机重抽'],['button','dense','只取最密的格']],s=>{
 const counts=quadData(s.layout),ids=s.custom||lottery(36,s.n,9817*s.seed),measured=sum(ids.map(i=>counts[i])),total=sum(counts),avg=measured/ids.length
 let svg=txt(187,31,'每格 1 m² · 点击选取',G,19)+seq(36,k=>{
   let x=45+47*(k%6),y=48+47*floor(k/6),selected=ids.includes(k),n=counts[k]
   return drag('q'+k,rect(x,y,46,46,selected?G:F,selected?'#bce4d2':W,2)+seq(n,a=>dot(x+7+10.5*(a%4),y+7+10.5*floor(a/4),2.1,selected?G:M)))
 })
 svg+=txt(456,82,'样方合计',M,18)+txt(456,119,measured+' 株',D,25)+txt(456,174,'推算整片',M,18)+txt(456,208,num(avg*36,1)+' 株',B,25)+txt(456,264,'全数清点',M,18)+txt(456,296,total+' 株',G,25)
 return [svg,ids.length===36?'调查全部网格时，样本均值与这片草地的真实均值一致。':'任意点击可以观察选点偏差。随机抽取时，每个格子被选中的机会相同。',{样方面积:ids.length+' m²',样本密度:num(avg)+' 株/m²',估计偏差:num((36*avg/total-1)*100,1)+'%'},'每个点表示一株，未设置压线个体。比较两种空间分布时使用各自的全数清点值。','\\hat N=\\frac{\\sum_i n_i}{\\sum_i S_i}S_{总}']
},{pointer(s,key,x,y,phase){if(phase!=='down')return;let k=Number(key.slice(1)),picked=s.custom||lottery(36,s.n,9817*s.seed);if(picked.includes(k)){if(picked.length===1)return;picked=picked.filter(x=>x!==k)}else picked=[...picked,k];s.n=picked.length;s.custom=picked},change(s,k,v){s[k]=v;s.custom=null},action(s,k){if(k==='dense'){let data=quadData(s.layout);s.custom=data.map((v,i)=>i).sort((a,b)=>data[b]-data[a]).slice(0,s.n)}else{s.seed++;s.custom=null}}})
function quadData(layout){
 let r=rng(8373)
 return Array.from({length:36},(_,i)=>layout?min(16,floor(14*Math.exp(-.37*((i%6-1)**2+(floor(i/6)-2)**2))+4*r())):2+floor(5*r()))
}
reg('sample8','bio','s','标记重捕与估算偏差','第二次样本里的标记个体越少，估算的种群就越小吗？','先随机抽取，再改变样本量或模拟标记丢失。蓝框标出第二次样本，实心点有可识别的标记。',/标记重捕|种群数量|种群调查|随机抽样|重捕率/,{m:32,n:40,loss:0,seed:4},[range('m','首次标记',8,80,4,' 个'),range('n','第二次抽样',8,100,4,' 个'),range('loss','标记丢失比例',0,100,5,'%'),['button','again','重新抽第二次样本']],s=>{
 const total=144,marked=lottery(total,s.m,8349),retained=marked.slice(0,round(s.m*(100-s.loss)/100)),pick=lottery(total,s.n,539*s.seed+89)
 let hits=pick.filter(x=>retained.includes(x)).length,count=pick.filter(x=>marked.includes(x)).length,N=hits?s.m*s.n/hits:null
 let svg=txt(300,36,'模拟封闭种群 · 144 个虚拟个体',G,21)+seq(total,i=>{let x=39+i%18*30.5,y=70+floor(i/18)*32;return (pick.includes(i)?rect(x-13,y-13,26,26,B,'#e4f0f7',4):'')+dot(x,y,5.3,retained.includes(i)?G:marked.includes(i)?R:M,retained.includes(i)?G:W)})+txt(300,337,'实心有标记 · 橙色空圈为丢失标记',M,18)
 return [svg,hits===0?'样本中没有可识别标记，分母为零，不能用这个公式估计。':hits<count?'标记丢失使观察到的重捕数变小，估计值偏大。':'用第二次样本中的标记比例估计整个种群的标记比例。重新抽样会有波动。',{实际再次抽到:count,识别出标记:hits,估算总数:hits?'约 '+round(N)+' 个':'无法估计',相对误差:hits?num((N/total-1)*100,1)+'%':'—'},'模拟等概率抽样，假设两次之间没有迁入、迁出、出生和死亡。丢失数取整。估计偏差还来自样本的随机性。','\\hat N=\\frac{M n}{m}']
},{action(s){s.seed++}})
reg('light8','bio','s','光补偿点与净光合曲线','为什么光下仍可能出现二氧化碳净释放？','拖动曲线读数线改变光强。保持光合上限不变，调整呼吸速率，比较横轴交点的位置。',/光补偿点|光饱和点|净光合|总光合|呼吸速率|光合作用/,{i:250,b:250,r:4,m:25},[range('i','光照强度',0,1500,10),range('r','呼吸速率',1,8,.5),range('m','总光合上限',15,35,1),range('b','半饱和光强',100,500,10)],s=>{
 let X=x=>64+490*x/1500,Y=y=>250-5.2*y,g=x=>s.m*x/(s.b+x),n=x=>g(x)-s.r,c=s.b*s.r/(s.m-s.r)
 let curve=(fn,color)=>p('M'+seq(121,i=>(i?'L':'')+num(X(12.5*i))+' '+num(Y(fn(12.5*i)))),color,3)
 let svg=txt(175,32,'总光合速率',B)+txt(409,32,'净光合速率',G)+line(X(0),51,X(0),305,M)+line(X(0),250,X(1500),250,M)+seq(4,i=>txt(X(500*i),329,i*500,M,17))+seq(5,i=>txt(46,Y(i*10-10)+5,i*10-10,M,15))+curve(g,B)+curve(n,G)
 svg+=line(X(c),Y(0),X(c),291,R,1.5)+dot(X(c),250,5,R)+txt(clamp(X(c),116,493),303,'补偿点 '+round(c),R,17)
 svg+=drag('probe',rect(55,50,512,233,'transparent','transparent')+line(X(s.i),57,X(s.i),278,M,2)+dot(X(s.i),Y(g(s.i)),6,B)+dot(X(s.i),Y(n(s.i)),6,G))
 return [svg,abs(n(s.i))<1e-7?'两速率相等，净交换为零。':n(s.i)>0?'总光合速率大于呼吸速率，净吸收二氧化碳。':'呼吸速率更大，净释放二氧化碳。',{总光合:num(g(s.i)),呼吸:s.r,净光合:num(n(s.i)),补偿光强:num(c)},'用双曲饱和曲线演示，不是具体物种的实测记录。光强单位为 μmol 光子/(m²·s)，速率以 μmol CO₂/(m²·s) 计。','P_{净}=\\frac{P_{max}I}{K+I}-R']
},{pointer(s,k,x,y){s.i=clamp(round((x-64)*150/490)*10,0,1500)}})
reg('zone8','geo','j','经度、地方时与区时','北京和广州都用北京时间，当地太阳也在同一时刻过中天吗？','拖动下方经线。比较同一时刻两地的地方时和按理想时区计算的区时，再把时刻调到午夜附近。',/经线|经度|区时|地方时|时区|北京时间|日界线|地球自转/,{a:116,b:113,t0:720},[range('a','甲地经度（西负东正）',-179,179,1,'°'),range('b','乙地经度（西负东正）',-179,179,1,'°'),range('t0','北京时间零时起分钟',0,1435,5,' min')],s=>{
 let local=a=>s.t0+4*(a-120),zone=a=>s.t0+60*(round(a/15)-8),X=a=>300+a*1.45
 let time=t=>{let d=floor(t/1440),v=t-d*1440;return (d<0?'前日 ':d>0?'次日 ':'')+String(floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')}
 let clock=(x,a,k,c)=>{let t=local(a)/720*PI*2;return dot(x,109,64,M,W)+seq(12,j=>{let phi=j*PI/6;return line(x+51*sin(phi),109-51*cos(phi),x+59*sin(phi),109-59*cos(phi),M,2)})+arrow(x,109,x+36*sin(t),109-36*cos(t),c,4)+arrow(x,109,x+51*sin(t*12),109-51*cos(t*12),D,2)+dot(x,109,4,D)+txt(x,27,k+'地地方时',c,18)+txt(x,200,time(local(a)),c)}
 let svg=clock(155,s.a,'甲',G)+clock(445,s.b,'乙',B)+seq(24,i=>rect(X(-180+i*15),244,21.75,48,F,i%2?S:W,0))+seq(5,i=>txt(X(-180+i*90),345,['180°','90°W','0°','90°E','180°'][i],M,16))
 svg+=drag('a',rect(33,211,534,55,'transparent','transparent')+line(X(s.a),233,X(s.a),267,G,4)+txt(X(s.a),230,'甲',G,18))+drag('b',rect(33,267,534,55,'transparent','transparent')+line(X(s.b),267,X(s.b),294,B,4)+txt(X(s.b),317,'乙',B,18))
 return [svg,'同一时刻，向东每增加 1°，地方时增加 4 分钟。色条表示每 15° 的经度间隔。',{北京时间:time(s.t0),甲地理论区时:time(zone(s.a)),乙地理论区时:time(zone(s.b)),地方时差:4*(s.b-s.a)+' min'},'以东经 120° 的地方时为北京时间。理想时区按最接近的 15° 整数倍计算，现实行政时区可能不同，不计均时差和夏令时。','\\Delta t=4(\\lambda_{乙}-\\lambda_{甲})\\ \\mathrm{min}']
},{pointer(s,k,x){s[k]=clamp(round((x-300)/1.45),-179,179)}})


reg('breeze8','geo','j','海陆热力差异与海陆风','海边一到夜里，近地面风向为什么可能反过来？','点开始，跟踪一昼夜的海陆温度和空气环流。增大陆地温度日较差，再比较近地面的箭头。',/海陆风|海风|陆风|热力环流|海陆热力差异|气压差|比热容/,{h:14,amp:12,a:0},[range('h','当地时刻',0,23.75,.25,' h'),range('amp','陆地气温日较差',4,22,1,'℃')],s=>{
 let phase=s.h*2*PI/24,land=22+s.amp/2*cos(phase-14*PI/12),sea=22+1.5*cos(phase-16*PI/12),d=land-sea,k=Math.sign(d),weak=abs(d)<.1
 let svg=txt(300,36,'当地 '+String(floor(s.h)).padStart(2,'0')+':'+String(floor(60*(s.h%1))).padStart(2,'0'),D,21)
 svg+=rect(22,257,276,67,'#b1dbe8','#c6e6ef',2)+p('M300 257Q340 242 394 246T578 253V324H300Z','#d0c799',2,'#dce4bb')+txt(158,299,'海洋  '+num(sea,1)+'℃',B)+txt(443,299,'陆地  '+num(land,1)+'℃',G)
 svg+=seq(4,j=>p('M'+(36+j*64)+' 266q11 -9 23 0t22 0',B,2))
 if(!weak){
  let c=d>0?B:R
  svg+=arrow(300-146*k,204,300+146*k,204,c)+arrow(300+146*k,80,300-146*k,80,M)
  for(let sign of [-1,1]){let v=sign*k,x=300+175*sign;svg+=arrow(x,142+53*v,x,142-53*v,v>0?R:B)+txt(x+sign*49,148,v>0?'上升':'下沉',v>0?R:B,18)}
  svg+=txt(300,190,d>0?'近地面海风':'近地面陆风',c,20)+txt(300,66,'高空回流',M,17)
  let pts=[[125,204],[475,204],[475,80],[125,80]]
  svg+=seq(12,j=>{let u=((s.a+j/3)%4+4)%4,i=floor(u),b=u-i,[x,y]=pts[i],[v,w]=pts[(i+1)%4];return dot((1-b)*x+b*v,(1-b)*y+b*w,3.5,i===0?c:M)})
 }else svg+=txt(300,156,'海陆温差很小',M,23)
 return [svg,weak?'热力差异弱，近地面风向不明显。':d>0?'陆面较暖，空气上升，近地面气流由海向陆。':'海面较暖，空气上升，近地面气流由陆向海。',{陆地温度:num(land,1)+'℃',海面温度:num(sea,1)+'℃',陆减海:num(d,1)+'℃',近地面风:weak?'弱':k>0?'海风':'陆风'},'用日均 22℃、海面日较差 3℃ 的理想正弦曲线描述两地温度，海面峰值滞后 2 小时。忽略背景风与地形，粒子只显示方向。']
},{tick(s,dt){s.h=(s.h+dt*.8)%24;let t=s.h*PI/12;s.a=(s.a+dt*(s.amp/2*cos(t-14*PI/12)-1.5*cos(t-16*PI/12))*.25+4)%4}})
reg('rainshadow8','geo','s','地形雨、凝结高度与焚风','空气越过山脉后，为什么两侧山脚温度会不同？','点开始，沿剖面追踪气团。先使山峰低于凝结高度，再升高山峰，比较背风坡山脚温度。',/地形雨|焚风|迎风坡|背风坡|绝热|凝结高度|垂直地带/,{h:3000,L:1250,start:25,progress:65},[range('h','山顶海拔',500,4000,50,' m'),range('L','抬升凝结高度',500,4000,50,' m'),range('start','起点气温',15,33,1,'℃'),range('progress','沿路径位置',0,100,1,'%')],s=>{
 let moist=max(0,s.h-s.L),top=s.start-.01*min(s.h,s.L)-.006*moist,final=top+.01*s.h,z=s.h*(1-abs(s.progress-50)/50)
 let temp=s.progress<=50?s.start-.01*min(z,s.L)-.006*max(0,z-s.L):top+.01*(s.h-z)
 let Y=m=>292-m*.054,H=Y(s.h),X=59+4.82*s.progress,xl=59+241*s.L/s.h
 let svg=txt(300,30,'迎风坡上升冷却，背风坡下沉增温',D,20)+p('M59 302L300 '+(H+10)+'L541 302Z',M,2,'#e2edde')+line(300,H,541,292,R,4)
 if(moist){
  svg+=line(59,292,xl,Y(s.L),B,3)+line(xl,Y(s.L),300,H,G,5)+line(33,Y(s.L),xl,Y(s.L),M,1.5)
  svg+=txt(clamp(xl-58,100,228),Y(s.L)-12,'凝结高度',B,17)
  let w=300-xl
  if(w>20)svg+=seq(5,i=>{let x=xl+w*(i+.5)/5,y=292-(x-59)/241*s.h*.054;return line(x,y+12,x-3,y+27,B,2)})
  svg+=dot(278,H-11,12,'#bcd6e0','#deeff5')+dot(296,H-20,18,'#bcd6e0','#deeff5')+dot(314,H-9,12,'#bcd6e0','#deeff5')
 }else svg+=line(59,292,300,H,B,3)
 svg+=txt(400,H-10,'山顶 '+num(top,1)+'℃',M,18)+txt(95,337,'起点 '+s.start+'℃',B)+txt(491,337,'终点 '+num(final,1)+'℃',R)
 svg+=drag('parcel8',rect(40,56,520,252,'transparent','transparent')+dot(X,Y(z),12,G,'#ffd16b')+txt(clamp(X,82,530),Y(z)-26,num(temp,1)+'℃',D,19))
 return [svg,!moist?'未超过凝结高度，升降均取干绝热近似。':s.progress>50?'背风坡失去部分水汽的气团下沉，按干绝热近似增温。':z>=s.L?'气团饱和，凝结释放潜热，降温变慢。':'未达到饱和，气团按干绝热近似降温。',{当前高度:round(z)+' m',当前温度:num(temp,1)+'℃',越岭后增温:num(final-s.start,1)+'℃',饱和抬升:moist+' m'},'示意假设干绝热递减率为 1℃/100 m，湿绝热递减率为 0.6℃/100 m。设凝结水已降落，下降时不再蒸发降温。图形纵向放大。','\\Delta T=0.004\\max(0,H-H_c)']
},{tick(s,dt){if(s.progress>=100)s.progress=0;s.progress=min(100,s.progress+dt*10);if(s.progress===100)s.running=false},pointer(s,k,x){s.progress=clamp(round((x-59)/4.82),0,100)}})
reg('meander8','geo','s','河流曲流、凹岸侵蚀与凸岸堆积','同一侧河岸，为什么经过下一个弯道就可能从侵蚀变成堆积？','拖动河面上的橙色标记，观察主流线与两岸的距离。调大弯曲程度，再对照两处弯道。',/河流地貌|曲流|凹岸|凸岸|河曲|河流侵蚀|河流堆积|侧蚀/,{i:25,a:62,phase:0},[range('i','沿河位置',1,99,1,'%'),range('a','弯曲幅度',0,70,1,' 格')],s=>{
 let X=i=>51+4.92*i,angle=i=>i*PI/50,Y=i=>157+s.a*sin(angle(i)),jet=i=>Y(i)+s.a*.23*sin(angle(i))
 let k=sin(angle(s.i))*s.a,sg=abs(k)<.01?0:Math.sign(k)
 let path=fn=>'M'+seq(101,i=>(i?'L':'')+num(X(i))+' '+num(fn(i)))
 let svg=txt(300,30,'俯视 · 水流从左向右',D)+p(path(Y),M,66)+p(path(Y),'#c7e5f1',62)+p(path(jet),B,3)+seq(9,i=>{let t=(s.phase+i*100/9)%100;return dot(X(t),jet(t),4,B,W)})
 // Draw the actual local normal across the reach and label the opposite banks.
 let slope=s.a*PI/50*cos(angle(s.i))/4.92,h=hypot(slope,1),x=X(s.i),y=Y(s.i),v=[-slope/h,1/h]
 let pts=[-1,1].map(d=>[x+d*32*v[0],y+d*32*v[1]])
 svg+=line(...pts[0],...pts[1],D,2)+pts.map(([u,w],i)=>dot(u,w,6,(i?1:-1)===sg?R:G)).join('')+drag('section8',rect(32,40,535,230,'transparent','transparent')+dot(x,y,10,D,'#ffbc64'))
 svg+=txt(300,303,sg?'橙色为凹岸，绿色为凸岸':'此处局部近似顺直',sg?D:M,19)+txt(300,337,sg?'转弯外侧偏侵蚀，内侧偏堆积':'不判定凹岸和凸岸',M,18)
 return [svg,sg?'外弯一侧为凹岸，主流线通常更靠近这一侧。对岸水流相对缓，容易堆积。':'比较前后两个弯道。经过拐点，内侧与外侧的位置交换。',{凹岸位置:!sg?'无明显侧别':sg>0?'图下侧':'图上侧',凸岸位置:!sg?'无明显侧别':sg>0?'图上侧':'图下侧',主流偏移:num(abs(jet(s.i)-Y(s.i)),1)+' 格'},'俯视图按正弦中心线绘制，蓝线用局部弯曲方向偏移。这里只显示水流方向和河岸趋势，不预测实际流速、侵蚀率或河岸后退距离。']
},{tick(s,dt){s.phase=(s.phase+dt*11)%100},pointer(s,k,x){s.i=clamp(round((x-51)/4.92),1,99)}})
})()

