;(function(){
'use strict'
const A='#086f65',B='#2c6593',R='#ab4827',V='#74519c',L='#d2e1dc',K='#203533',G='#537373',W='#fff'
const {PI,sin,cos,min,max,abs}=Math,seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join(''),cl=(n,a,b)=>max(a,min(b,n)),f=(x,n=2)=>+x.toFixed(n)
const t=(x,y,a,c=K,s=21,p='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+c+'" text-anchor="'+p+'">'+a+'</text>'
const b=(x,y,w,h,c=W,e=L,r=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+e+'" stroke-width="1.5"/>'
const d=(x,y,r,c=A,e=c,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+e+'" stroke-width="'+w+'"/>'
const line=(x,y,z,u,c=G,w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+z+'" y2="'+u+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const h=(k,z)=>'<g data-hit="'+k+'">'+z+'</g>',r=(k,t,a,b,c=1,u='')=>['range',k,t,a,b,c,u],choose=(k,t,v)=>['choose',k,t,v]
const refs=[['人教社 · 九年级化学上册','https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250821.shtml'],['OpenStax · Chemistry 2e','https://openstax.org/books/chemistry-2e/pages/1-introduction']]
function add(o,init,cases){
 o.cases=cases.map(([k,note],i)=>[k,'base'+i,note]);o.sub='chem';o.refs=refs
 o.init=()=>({...init,...cases[0][2],_case:0})
 o.action=(s,k)=>{let i=+k.slice(4);Object.assign(s,init,cases[i][2],{_case:i})}
 Lab.add(o)
}
const sy='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' '),nm='氢氦锂铍硼碳氮氧氟氖钠镁铝硅磷硫氯氩钾钙'
const mass=[1,4,7,9,11,12,14,16,19,20,23,24,27,28,31,32,35,40,39,40]
const charges=[0,0,1,2,0,0,-3,-2,-1,0,1,2,3,0,0,-2,-1,0,1,2]
const layers=n=>[min(2,n),cl(n-2,0,8),cl(n-10,0,8),max(0,n-18)].filter(x=>x)
const col=i=>i===1?7:i===0?0:(i-2)%8
add({id:'atom7',title:'原子结构与电子排布',ask:'离子和原子的电子排布相同，能否断定元素相同？',height:476,
 hint:'点下方元素格查看核电荷和分层排布。切换常见离子，从核外电子数相同的粒子中找出不同元素。',
 pattern:/元素周期|原子结构|电子排布|电子层|离子结构|微粒结构|原子核|元素推断|同位素|核外电子|粒子结构|元素的性质/,
 pointer(s,k){s.z=+k},
 draw(s){
  let i=s.z-1,chg=s.ion?charges[i]:0,el=s.z-chg,a=layers(el),row=layers(s.z).length,c=chg?R:A,name=sy[i]+(chg?(abs(chg)>1?abs(chg):'')+(chg>0?'+':'−'):'')
  let z=t(145,30,nm[i]+'　'+name,c,24)+d(145,154,22,'#f8e4d4',R)+t(145,161,'+'+s.z,R,18)
  z+=seq(a.length,j=>{
   let radius=40+21*j
   return d(145,154,radius,'none',L,2.4)+seq(a[j],k=>{let p=k*2*PI/a[j]+j*.5;return d(145+radius*cos(p),154+radius*sin(p),6.4,c,W,1)})
  })
  z+=t(449,52,'电子层数　'+a.length,G,21)+t(449,99,a.join('  /  '),A,29)+t(449,148,'原子序数　'+s.z)+t(449,187,'第 '+row+' 周期　'+(col(i)<2?col(i)+1:col(i)+11)+' 族',K,19)+t(449,225,'示例质量数　'+mass[i],G,19)
  z+=t(23,273,'前 20 号元素 · 仅列主族和稀有气体',G,18,'start')
  for(let j=0;j<20;j++){
   let x=13+col(j)*72,y=282+(layers(j+1).length-1)*47
   z+=h(j+1,b(x,y,67,42,j===i?A:col(i)===col(j)?'#e4f5f0':W)+t(x+33,y+28,sy[j],j===i?W:K,21))
  }
  return {svg:z,read:[['质子数',s.z],['中子数',mass[i]-s.z],['电子数',el],['电荷数',chg]],formula:'Z=N_{\\mathrm p},\\quad q/e=Z-N_{\\mathrm e}',controls:[r('z','原子序数',1,20),choose('ion','粒子',['原子','常见离子'])],note:(s.ion&&!chg?'这里没有列出该元素的常见简单离子，仍显示中性原子。':'')+'核电荷决定元素种类。得失电子改变电荷，元素在周期表中的位置保持不变。质量数取某一核素，不能直接用作平均相对原子质量。圆圈表示电子层，未表示真实轨道。'}
 }},{z:11,ion:0},[['钠原子','切换到钠离子，哪一层的电子发生变化？',{}],['等电子','比较氧离子、氟离子、氖原子和钠离子。',{z:8,ion:1}],['同主族','从氟切换到氯，最外层电子数与层数分别如何变化？',{z:9}],['核素','氯的质量数与平均相对原子质量相同吗？',{z:17}]])
const lattice=[['简单立方',[1,0,0,0]],['体心立方',[1,0,0,1]],['面心立方',[1,0,1,0]],['氯化钠型',[1,2,1,2]],['氯化铯型',[1,0,0,2]],['钙钛矿型',[1,0,3,2]]],cols=[G,A,R,V]
add({id:'cell7',title:'旋转晶胞与均摊计数',ask:'晶胞边界上的一个粒子，应算到这一个晶胞里多少？',height:420,pattern:/晶胞|晶体结构|均摊|晶格|配位数|晶体类型|晶体模型/,
 hint:'左右拖动晶胞改变观察角度。按顶点、棱心、面心或体心分组高亮，再按不同颜色分别求和。',
 pointer(s,k,x,y,p){if(p==='down'){s.ox=x;s.bx=s.a}s.a=Math.round((s.bx+x-s.ox+720)%360)},
 draw(s){
  let a=s.a*PI/180,c=s.b*PI/180,rot=(x,y,z)=>{let u=x*cos(a)+z*sin(a),v=z*cos(a)-x*sin(a);return [197+102*u,205+102*(v*sin(c)-y*cos(c)),v*cos(c)+y*sin(c)]},list=[],vertices=[],types=lattice[s.type][1],num=[8,12,6,1],den=[8,4,2,1],title=['顶点','棱心','面心','体心']
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
   let kind=3-abs(i)-abs(j)-abs(k),p=rot(i,j,k)
   if(!kind)vertices.push([i,j,k,...p])
   if(types[kind])list.push([...p,kind,types[kind]])
  }
  let z=''
  vertices.forEach(([x,y,v,X,Y],j)=>vertices.slice(j+1).forEach(([u,w,r,H,J])=>{if(abs(x-u)+abs(y-w)+abs(v-r)===2)z+=line(X,Y,H,J,'#6e898c',2.2)}))
  let n=[0,0,0,0]
  for(let [x,y,q,k,id]of list.sort((u,v)=>u[2]-v[2])){
   n[id]+=1/den[k]
   let show=!s.kind||s.kind===k+1
   z+=d(x,y,show?14+q*1.5:6,show?cols[id]:'#dee6e3',W,1.7)
  }
  z+=h('move',b(2,2,380,398,'transparent','transparent'))+t(487,43,lattice[s.type][0],K,21)
  for(let j=0;j<4;j++)z+=b(395,65+56*j,189,50,s.kind===j+1?'#e6f6f1':W)+d(415,90+56*j,7,types[j]?cols[types[j]]:L)+t(501,96+56*j,title[j]+' '+(types[j]?num[j]:0)+' ÷ '+den[j],K,19)
  let total=n.reduce((x,y)=>x+y,0)
  z+=t(490,332,'合计 '+total+' 个',A,25)+t(490,366,'按颜色分开算',G,18)+t(191,401,'拖动旋转',G,18)
  return {svg:z,read:n.slice(1).map((x,i)=>[['青色','橙色','紫色'][i],x+' 个']),formula:'N=\\frac{a}{8}+\\frac{b}{4}+\\frac{c}{2}+d',controls:[choose('type','点阵示意',lattice.map(a=>a[0])),choose('kind','高亮',['全部',...title]),r('a','旋转',0,360,1,'°'),r('b','俯视角',0,90,1,'°')],note:'顶点由 8 个相邻小立方体共有，每个顶点贡献 1/8。棱心、面心分别由 4 个、2 个小立方体共有，体心只计在本晶胞内。颜色表示种类，大小不按比例。'+(s.type===3?'氯化钠型含两种各 4 个离子，最简比为 1∶1。':s.type===5?'角、体、面三类位置分别贡献 1、1、3 个粒子。':'')}
 }},{type:2,a:31,b:24,kind:0},[['面心立方','六个面心一共贡献几个原子？',{}],['体心立方','体心原子由几个晶胞共有？',{type:1}],['氯化钠型','按颜色计数，哪两组位置应合并？',{type:3}],['钙钛矿型','判断三种粒子的最简比。',{type:5}]])

const formulas=[
 ['水','H_2O',{H:2,O:1}],['二氧化碳','CO_2',{C:1,O:2}],['碳酸钙','CaCO_3',{Ca:1,C:1,O:3}],['氧化铁','Fe_2O_3',{Fe:2,O:3}],['硫酸铵','(NH_4)_2SO_4',{N:2,H:8,S:1,O:4}],['尿素','CO(NH_2)_2',{C:1,O:1,N:2,H:4}],['五水硫酸铜','CuSO_4\\cdot5H_2O',{Cu:1,S:1,O:9,H:10}],['葡萄糖','C_6H_{12}O_6',{C:6,H:12,O:6}],['乙醇','C_2H_6O',{C:2,H:6,O:1}],['碳酸氢钠','NaHCO_3',{Na:1,H:1,C:1,O:3}],['氢氧化钙','Ca(OH)_2',{Ca:1,O:2,H:2}],['硫酸','H_2SO_4',{H:2,S:1,O:4}]]
const ar={C:12,H:1,N:14,O:16,Ca:40,S:32,Na:23,Fe:56,Cu:64},cs=[A,R,B,V]
add({id:'ratio7',title:'化学式与元素质量分数',height:402,ask:'原子个数最多的元素，质量分数也最大吗？',pattern:/化学式|相对分子质量|相对原子质量|质量分数|元素含量|化肥|纯度|分子组成|元素质量比|含氮量/,
 hint:'点元素所在行或拖动样品质量。比较两条组成带，观察原子数和质量占比的区别。',
 pointer(s,k){s.el=+k},change(s,k,v){s[k]=v;if(k==='type')s.el=0},
 draw(s){
  let [name,tex,obj]=formulas[s.type],keys=Object.keys(obj),N=keys.reduce((a,e)=>a+obj[e],0),M=keys.reduce((a,e)=>a+obj[e]*ar[e],0),z=''
  for(let j=0;j<2;j++){
   let x=116
   z+=t(14,41+j*57,j?'质量占比':'个数占比',K,19,'start')
   keys.forEach((e,i)=>{let w=463*obj[e]*(j?ar[e]:1)/(j?M:N)
    z+=b(x,12+j*57,w,42,cs[i],W,3)+(w>28?t(x+w/2,40+j*57,e,W,19):'');x+=w})
  }
  z+=t(85,145,'元素',G,19)+t(247,145,'个数 × 相对原子质量',G,18)+t(466,145,'质量分数',G,19)
  keys.forEach((e,i)=>{let y=158+59*i
   z+=h(i,b(12,y,576,53,i===s.el?'#e8f3f0':W)+d(40,y+27,8,cs[i])+t(85,y+35,e,cs[i])+t(247,y+35,obj[e]+' × '+ar[e]+' = '+obj[e]*ar[e])+t(466,y+35,f(obj[e]*ar[e]*100/M)+'%',cs[i]))})
  let e=keys[s.el],rate=obj[e]*ar[e]/M
  return {svg:z,formula:'\\mathrm{'+tex+'}\\quad w(\\mathrm{'+e+'})=\\frac{'+obj[e]+'\\times'+ar[e]+'}{'+M+'}',read:[['相对式量',M],[e+' 的质量分数',f(rate*100)+'%'],[e+' 的质量',f(s.g*rate,3)+' g']],controls:[choose('type','纯净物',formulas.map(a=>a[0])),choose('el','目标元素',keys),r('g','样品质量',1,250,1,' g')],note:'按常见题设取近似相对原子质量。原子个数占比只数个数，质量占比还要乘每种原子的相对质量。改变纯净物的取样量时，两条组成带都不会改变。'+(s.type===6?'结晶水中的氧和氢也计入总式量。':'')}
 }},{type:2,el:0,g:50},[['钙的含量','50 g 纯碳酸钙里含多少克钙？',{}],['比较氮肥','取相同质量的尿素和硫酸铵，谁的含氮量更大？',{type:5,el:2}],['结晶水','五水硫酸铜中共有多少个氧原子计入一个化学式单位？',{type:6,el:2}],['个数与质量','水分子里氢原子个数较多，它的质量占比呢？',{type:0}]])
const changes=[
 ['酸碱中和','H_2SO_4','NaOH','Na_2SO_4','H_2O',1,2,1,2],
 ['金属置换','Fe','CuSO_4','FeSO_4','Cu',1,1,1,1],
 ['沉淀反应','Na_2CO_3','CaCl_2','CaCO_3','NaCl',1,1,1,2],
 ['氢氧化铜','CuSO_4','NaOH','Cu(OH)_2','Na_2SO_4',1,2,1,1],
 ['氢氧化镁','MgCl_2','NaOH','Mg(OH)_2','NaCl',1,2,1,2]]
const mNames=[['硫酸','氢氧化钠','硫酸钠','水'],['铁','硫酸铜','硫酸亚铁','铜'],['碳酸钠','氯化钙','碳酸钙','氯化钠'],['硫酸铜','氢氧化钠','氢氧化铜','硫酸钠'],['氯化镁','氢氧化钠','氢氧化镁','氯化钠']]
add({id:'limit7',title:'微粒守恒与限量反应物',ask:'哪种反应物先用完？生成物最多有几份？',pattern:/限量|过量|定量|物质的量|化学方程式|微粒|守恒|化学计算|化学计量|阿伏加德罗|粒子数|置换|反应前后/,height:423,
 hint:'调节起始份数，再拖动进度。一个圆代表一个化学计量单位，观察每轮有几个圆消失、几个圆出现。',
 pointer(s,k,x){s.p=cl(Math.round((x-60)/4.8),0,100)},
 draw(s){
  let v=changes[s.type],a=v[5],q=v[6],n=Math.min(Math.floor(s.a/a),Math.floor(s.b/q)),j=Math.round(s.p*n/100),names=mNames[s.type]
  let count=[s.a-j*a,s.b-j*q,j*v[7],j*v[8]],z=''
  for(let i=0;i<4;i++){
   let y=23+i*72
   z+=t(18,y+26,names[i],cs[i],19,'start')+b(140,y-2,387,54)
   z+=seq(count[i],l=>d(158+31*(l%12),y+(l<12?13:37),9,cs[i]))
   z+=t(565,y+31,count[i],cs[i],24)
  }
  let shortest=s.a*q===s.b*a?'恰好配比':s.a*q<s.b*a?names[0]:names[1]
  z+=t(300,329,'已完成 '+j+' 组　·　最多 '+n+' 组',K,22)+line(60,372,540,372,L,6)+line(60,372,60+s.p*4.8,372,A,6)+d(60+s.p*4.8,372,11,A)+t(60,414,'起始',G,18)+t(540,414,'终态',G,18)+h('p',b(28,335,545,86,'transparent','transparent'))
  let term=i=>(v[i+4]===1?'':v[i+4])+v[i]
  return {svg:z,formula:'\\mathrm{'+term(1)+'+'+term(2)+'\\to '+term(3)+'+'+term(4)+'}',read:[['限量判断',shortest],[names[0]+'余量',count[0]+' 份'],[names[1]+'余量',count[1]+' 份']],controls:[choose('type','反应',changes.map(v=>v[0])),r('a',names[0],1,12),r('b',names[1],1,12),r('p','反应进度',0,100,1,'%')],note:'每个圆代表一份式量单位，按方程式完整配组。限量判断比较起始份数与各自化学计量数的比。这里用整数组模型，不能凑成完整一组的圆会保留。宏观物质的量计算应保留小数。本题只追踪总反应，忽略中间过程及溶剂。'}
 }},{type:0,a:4,b:6,p:100},[['谁先用完','固定酸的份数，把碱逐渐加到刚好够用。',{}],['质量守恒','置换后，圆的数量不变是否足以证明质量守恒？',{type:1,a:4,b:5}],['沉淀上限','固定碳酸钠的量，氯化钙越来越多时，沉淀量何时不再上升？',{type:2,a:5,b:7}],['守恒与配平','为何 1 份硫酸铜需要 2 份氢氧化钠？',{type:3,a:5,b:10}]])
})()

