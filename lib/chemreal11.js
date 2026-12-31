;(function(){
'use strict'
// Reference conditions 298.15 K, Kw = 1e-14. C in mol/L, n in mmol and V in mL.
const refs={
 carbonate:['碳酸两级电离常数 · LibreTexts','https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Equilibrium_Constants/E1%3A_Acid_Dissociation_Constants_at_25C'],
 calcite:['方解石溶度积 · 美国地质调查局','https://www.usgs.gov/publications/solubilities-calcite-aragonite-and-vaterite-co2-h2o-solutions-between-0-and-90degc-and'],
 acid:['滴定曲线 · LibreTexts','https://chem.libretexts.org/Bookshelves/General_Chemistry/Chem1_%28Lower%29/13%3A_Acid-Base_Equilibria/13.05%3A_Acid_Base_Titration'],
 heat:['热容与量热 · LibreTexts','https://chem.libretexts.org/Bookshelves/General_Chemistry/Book%3A_General_Chemistry%3A_Principles_Patterns_and_Applications_%28Averill%29/05%3A_Energy_Changes_in_Chemical_Reactions/5.06%3A_Calorimetry'],
 nernst:['非标准条件下的电动势 · LibreTexts','https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Supplemental_Modules_%28Analytical_Chemistry%29/Electrochemistry/Nonstandard_Conditions%253A_The_Nernst_Equation'],
 extract:['液液萃取 · LibreTexts','https://chem.libretexts.org/Courses/BethuneCookman_University/B-CU%3A_CH-345_Quantitative_Analysis/Book%3A_Analytical_Chemistry_2.1_%28Harvey%29/07%3A_Obtaining_and_Preparing_Samples_for_Analysis/7.07%3A_Liquid-Liquid_Extractions'],
 rate:['温度与速率系数 · LibreTexts','https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/The_Live_Textbook_of_Physical_Chemistry_%28Peverati%29/15%3A_Chemical_Kinetics/15.04%3A_Temperature_Dependence_of_the_Rate_Coefficients']
}
const {min,max,log10,sqrt,exp,abs,log}=Math,clamp=(x,a,b)=>min(b,max(a,x)),round=(v,n=3)=>+v.toFixed(n)
const range=(k,t,a,b,h,u='')=>['range',k,t,a,b,h,u],pick=(k,t,...choices)=>['choose',k,t,choices]
const ink='#1d3d3d',green='#147469',blue='#296792',rust='#ab492d',light='#d3e2df'
const txt=(x,y,t,c=ink,n=19,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+n+'" text-anchor="'+a+'">'+t+'</text>'
const path=(d,c=ink,w=2,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-linejoin="round" stroke-linecap="round"/>'
const line=(a,b,x,y,c=light,w=1)=>path('M'+a+' '+b+'L'+x+' '+y,c,w)
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const hit=(k,t)=>'<g data-hit="'+k+'">'+t+'</g>'
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const fsmall=x=>x===0?'0':abs(x)<.001?x.toExponential(2):String(round(x,5))
function extend(id,defaults,dependencies,render,modify){
 const o=Lab.all[id];if(!o)return
 const {init,draw,change,action}=o
 o.refs=(o.refs||[]).concat(dependencies.map(i=>refs[i]))
 o.init=(...args)=>({...defaults,...init(...args)})
 // Keep saved work from previous versions readable.
 o.draw=raw=>{const s={...defaults,...raw};return render(s,draw)}
 o.change=(s,k,v)=>{
  if(Object.hasOwnProperty.call(defaults,k)){s[k]=v;return}
  if(change)change(s,k,v);else s[k]=v
 }
 if(action&&o.cases)o.action=(s,k)=>{
  if(o.cases.some(c=>c[1]===k))Object.assign(s,defaults)
  action(s,k)
 }
 if(modify)modify(o)
}
const kw=1e-14,k1=10**-6.35,k2=10**-10.33,ksp=10**-8.48
function pHbyCharge(fn){
 let lo=-1,hi=15
 for(let i=0;i<48;i++){
  const p=(lo+hi)/2,H=10**(-p)
  if(fn(H)+H-kw/H>0)lo=p;else hi=p
 }
 return (lo+hi)/2
}
// At a fixed pH, [Ca][CO3] = Ksp in contact with solid. Solve the quadratic
// for free calcium by rationalizing the small root before charge balancing.
function carbonate(Ca,C,other){
 function species(h){
  const den=h*h+k1*(h+k2),a1=k1*h/den,a2=k1*k2/den
  const diff=Ca-C,q=ksp/a2,root=Math.hypot(diff,2*sqrt(q))
  const ca=min(Ca,diff>=0?(diff+root)/2:2*q/(root-diff))
  const solid=max(0,Ca-ca),liq=max(0,C-solid)
  return {ca,solid,co:liq*a2,hco:liq*a1,co2:liq*h*h/den}
 }
 const ph=pHbyCharge(h=>{const m=species(h);return (typeof other==="function"?other(h):other)+2*m.ca-m.hco-2*m.co})
 return {...species(10**-ph),ph}
}
const carbNote='25 ℃ 下联立物料守恒、电荷守恒、碳酸两级电离与方解石溶度积。按浓度估算，忽略离子缔合、活度修正和与空气的交换。'
extend('chemco',{chemEq:1,portion:.04,absorb:100},['carbonate','calcite'],(s,draw)=>{
 const choice=pick('chemEq','计算方式','计量示意','溶解平衡')
 if(!s.chemEq){const d=draw(s);d.controls.push(choice);return d}
 const n=s.caught*s.absorb/100*s.portion,v=100,Ca=s.b?0:3*s.portion
 const m=carbonate(Ca/v,n/v,0),z=m.solid*v,part=z/s.portion
 // Reuse the apparatus and moving bubbles, but feed it equilibrium turbidity.
 const d=draw({...s,caught:part<1e-6?0:min(3,part)})
 d.controls.push(choice,range('portion','每份对应物质的量',.02,.2,.01,' mmol'),range('absorb','入液后留存比例',20,100,5,' %'))
 const state=part<1e-6?(s.caught>3&&!s.b?'重新澄清':'无固相'):'有白色沉淀'
 d.svg=d.svg.replace(/(石灰水|清水) · (有白色沉淀|澄清|重新澄清)/,'$1 · '+state)
 d.read=[['生成 CO₂',s.formed+' 份'],['通入本杯',s.caught+' 份'],['右杯沉淀',round(z*100.09,3)+' mg'],['余下液滴',8-s.doses+' 份'],['留存总碳',round(n,4)+' mmol'],['pH',round(m.ph)],['游离 Ca²⁺',fsmall(m.ca*1000)+' mM'],['HCO₃⁻',fsmall(m.hco*1000)+' mM']]
 const desc=s.b?'没有钙源。即使溶入碳，杯中也不会生成碳酸钙。':!s.caught?'右杯 100 mL，起始含 3 份氢氧化钙。把导管插入杯中再观察。':n<=Ca?'二氧化碳使溶液碱性减弱，碳酸根与钙离子形成固体。':'继续通气时，碳酸根更多地转为碳酸氢根。是否完全变清还和溶液浓度有关。'
 d.note=(s.msg||desc)+' 留存比例是可调假设，每次改动按所有已通入的份数重算。'+carbNote
 d.formula=s.b?'\\mathrm{CO_2(aq)+H_2O\\rightleftharpoons H^++HCO_3^-}':n>Ca?'\\mathrm{CaCO_3+CO_2+H_2O\\rightleftharpoons Ca^{2+}+2HCO_3^-}':d.formula
 return d
})
function filterState(s){
 const v=20+5*(s.ca+s.co),out=s.filt||0
 const m=carbonate(max(0,s.ca-out)/v,max(0,s.co-out)/v,2*(s.co-s.ca)/v)
 const inside=max(0,m.solid*v)
 return {...m,v,inside:inside<1e-9?0:inside}
}
function recover(s){
 const m=filterState(s)
 if(m.inside){s.filt+=m.inside;s.flow=1;s.running=true;s.cloud=0}
}
extend('chemcaco',{},['carbonate','calcite'],(s,draw)=>{
 const m=filterState(s),total=s.filt+m.inside
 const d=draw({...s,filt:min(s.ca,s.co)-m.inside})
 // The original droppers and liquid animations keep their touch targets.
 let svg=d.svg.replace(/液相离子 \/ mmol[\s\S]*?(?=<line x1="279" y1="187")/,'液相离子 / mmol</text>')
 const ions=[['Ca²⁺',m.ca*m.v],['CO₃²⁻',m.co*m.v],['Na⁺',2*s.co],['Cl⁻',2*s.ca]]
 svg+=rect(263,36,337,146,'#fff')+rect(418,211,182,77,'#fff')
 for(let j=0;j<4;j++){
  const [symbol,n]=ions[j],y=60+j*33
  svg+=txt(339,y+5,symbol,ink,18,'end')+rect(351,y-8,145,16,'#ecf5f3')+rect(351,y-8,145*n/20,16,j===0?green:blue)+txt(586,y+6,round(n,4),ink,17,'end')
 }
 svg+=txt(504,235,'累计滤渣')+txt(504,273,round(s.filt*100,3)+' mg',green,23)
 d.svg=svg
 d.read=[['加入 CaCl₂',s.ca+' mmol'],['加入 Na₂CO₃',s.co+' mmol'],['杯内沉淀',round(m.inside*.1,5)+' g'],['累计生成',round(total*.1,5)+' g'],['收集滤渣',round(s.filt*100,3)+' mg'],['pH',round(m.ph)],['HCO₃⁻',fsmall(m.hco*m.v)+' mmol'],['离子积 / Ksp',round(m.ca*m.co/ksp,4)]]
 d.note='初始 20 mL 水，每次加入 5 mL 溶液含盐 1 mmol。过滤取走当前固体，滤液中的钙和溶解碳仍留在杯里。按教材取碳酸钙摩尔质量 100 g/mol。'+carbNote
 d.controls[2][3]=d.controls[3][3]=!m.inside
 d.formula='\\mathrm{Ca^{2+}+CO_3^{2-}\\rightleftharpoons CaCO_3(s)}'
 return d
},o=>{
 const {pointer,action}=o
 o.pointer=(s,k,x,y,p)=>{if(k==='filter'){if(p==='down')recover(s)}else pointer(s,k,x,y,p)}
 o.action=(s,k)=>k==='filter'?recover(s):action(s,k)
})


// One weak acid HA and a known strong-acid background, titrated by NaOH.
// Explicit extra abscissae resolve the sharp jump even on narrow screens.
function titration(a,v,b,pKa,blank){
 const k=10**(-pKa),eq=a*v/b+blank
 function ph(u){
  const c=a*v/(v+u),diff=b*(u-blank)/(v+u)
  return pHbyCharge(h=>diff-c*k/(k+h))
 }
 return {ph,eq}
}
function trace(fn,eq,top,X,Y){
 const u=Array.from({length:181},(_,i)=>top*i/180)
 for(const f of [0,1e-8,1e-7,1e-6,1e-5,1e-4,.001,.005,.01]){
  u.push(clamp(eq-f*top,0,top),clamp(eq+f*top,0,top))
 }
 return path(u.sort((a,b)=>a-b).map((x,i)=>(i?'L':'M')+round(X(x),4)+' '+round(Y(fn(x)),4)).join(''),green,3)
}
function mark(k,text){return ['button',k,text,false]}
const indicator=(a,b,f)=>'rgb('+a.map((x,j)=>Math.round(x+(b[j]-x)*f)).join(',')+')'
extend('chemtitrate',{acid11:0,drop11:.05},['acid'],(s,draw)=>{
 const v=round(s.v,3),a=[.05,.1,.15][s.a],eq=10*(s.a+1)
 const d=draw({...s,v:Math.round(v*20)/20})
 const ph=u=>s.acid11?titration(a,20,.1,4.76,0).ph(u):7-Math.asinh((a*20-.1*u)/(20+u)/2e-7)/Math.LN10
 const p=ph(v),fraction=1/(1+10**((s.i?9.4:7.1)-p)),X=u=>309+256*u/40,Y=y=>279-212*y/14
 const color=s.i?indicator([223,237,241],[231,73,151],fraction):indicator([243,219,76],[61,139,205],fraction)
 const label=s.i?p<8.2?'无色':p<10?'浅粉':'粉红':p<6?'黄色':p<=7.6?'过渡色':'蓝色'
 d.svg=d.svg.replace(/<path d="M309 [^"]{300,}"[^>]*\/>[\s\S]*?(?=<g data-hit="curve")/,()=>trace(ph,eq,40,X,Y)+line(X(v),67,X(v),279,rust,1.6)+dot(X(v),Y(p),6,rust)+txt(568,45,'pH '+p.toFixed(2),rust,21,'end'))
  .replace(/fill="(?:#f3d560|#78c69a|#5c9bdd|#fbb7d5|#e666a4)"/g,'fill="'+color+'"')
  .replace(/(<path d="M[^"]+H[^"]+L200 331Q[^"]+" stroke="none"[^>]*fill=")[^"]+"/,(_,t)=>t+color+'"')
  .replace('起始盐酸',s.acid11?'起始醋酸':'起始盐酸')
  .replace(/(<text x="183" y="99"[^>]+>)[^<]*/,(_,t)=>t+v.toFixed(2))
 d.read=[['已加入',v.toFixed(2)+' mL'],['pH',p.toFixed(3)],['指示剂',label],['恰好中和',eq+' mL'],['再一滴 ΔpH',v+s.drop11<=40?round(ph(v+s.drop11)-p,4):'超量程'],['碱式指示剂占比',round(fraction*100,2)+'%']]
 d.controls[1][2]='一滴 '+s.drop11.toFixed(2)+' mL'
 d.controls[1][3]=v+s.drop11>40
 d.controls.find(c=>c[1]==='a')[2]='初始酸浓度（mol/L）'
 d.controls.push(pick('acid11','酸的种类','盐酸','醋酸'),range('drop11','单滴体积',.01,.1,.01,' mL'),mark('half11','半中和'),mark('eq11','到当量点'))
 d.note=(v===eq?(s.acid11?'当量点有乙酸根水解，pH 大于 7。':'强酸强碱恰好中和，pH 为 7。'):v<eq?'观察一滴引起的 pH 变化。缓冲区与突跃区的响应不同。':'碱过量，回到当量点再试一滴。')+' 按 25 ℃ 一元酸、充分混匀与理想溶液计算。醋酸 pKₐ 取 4.76，指示剂色阶按单一变色平衡插值，忽略指示剂自身耗碱。'
 if(s.acid11)d.formula='\\mathrm{CH_3COOH+OH^-\\to CH_3COO^-+H_2O}'
 return d
},o=>{
 const {action,pointer}=o
 o.action=(s,k)=>{
  if(k==='one'||k==='half11'||k==='eq11'){
   s.v=k==='one'?min(40,round(s.v+(s.drop11??.05),2)):(s.a+1)*(k==='eq11'?10:5)
   s.running=false;s.fall=0
  }else if(k==='tap'&&s.running){s.v=round(s.v,2);s.running=false;s.fall=0}
  else action(s,k)
 }
 o.pointer=(s,k,x,y,phase)=>{
  if(k==='tap'&&phase==='down')o.action(s,k)
  else if(k==='curve'){s.v=clamp(round((x-309)*40/256,2),0,40);s.running=false}
  else pointer(s,k,x,y,phase)
 }
})
function curveSpec(s){
 const {eq,ph}=titration(s.a,s.v,s.b,s.p,s.blank),top=max(40,(eq-s.blank)*1.45+s.blank)
 return {eq,ph,top}
}
extend('ccurve',{detail11:0},['acid'],(s,draw)=>{
 const {eq,ph,top}=curveSpec(s),u=s.t*top,q=ph(u),mid=(eq+s.blank)/2
 const frac=1/(1+10**(s.p-q)),X=x=>63+500*x/top,Y=y=>335-213*y/14
 const col=s.ind?(q<3.1?'红':q<4.4?'橙':'黄'):(q<8.2?'无色':q<10?'浅红':'红')
 let svg=txt(300,31,'等量读数 '+round(eq)+' mL　·　指示剂 '+col,ink,21)
 for(let i=0;i<=7;i++)svg+=line(63,Y(i*2),563,Y(i*2))+txt(53,Y(i*2)+5,i*2,ink,16,'end')
 const band=s.ind?[3.1,4.4]:[8.2,10]
 svg+=rect(63,Y(band[1]),500,Y(band[0])-Y(band[1]),s.ind?'#fff0cb':'#fce4ec')
 svg+=line(63,Y(0),563,Y(0),ink,1.5)+line(63,Y(0),63,Y(14),ink,1.5)
 for(const [x,t,c]of [[mid,'半中和',blue],[eq,'当量点',green]]){
  svg+=line(X(x),104,X(x),335,c,1.5)+txt(clamp(X(x),97,521),x===mid?80:104,t,c,17)
 }
 svg+=trace(ph,eq,top,X,Y)+line(X(u),116,X(u),335,rust,2)+dot(X(u),Y(q),6,rust)
 svg+=txt(56,97,'pH',ink,18,'end')+txt(63,362,'0')+txt(566,362,round(top,2)+' mL',ink,18,'end')+txt(305,362,'NaOH 体积',ink,18)
 const read=[['滴定读数',round(u,4)+' mL'],['校正后',round(max(0,u-s.blank),4)+' mL'],['pH',round(q)],['酸根占比',round(100*frac,2)+'%'],['半中和 pH',round(ph(mid))],['等量点 pH',round(ph(eq))]]
 if(s.detail11){
  const v=s.v+u,acid=s.a*s.v/v
  read.push(['HA',fsmall(acid*(1-frac))+' M'],['A⁻',fsmall(acid*frac)+' M'],['Na⁺',fsmall(s.b*u/v)+' M'],['空白阴离子',fsmall(s.b*s.blank/v)+' M'])
 }
 return {svg:hit('x',svg+rect(30,86,553,292,'transparent')),read,controls:[
  range('t','读数 / 满刻度',0,1,.0001),mark('half11','半中和'),mark('eq11','到当量点'),pick('ind','指示剂','酚酞','甲基橙'),range('a','酸的浓度',.01,.6,.0001,' mol/L'),range('v','酸的体积',10,50,.1,' mL'),range('b','滴定碱液浓度',.01,.6,.0001,' mol/L'),range('p','酸的 pKa',-5,9,.01),range('blank','等效空白消耗',0,4,.1,' mL'),pick('detail11','物料明细','收起','展开')],
 formula:'[H^+]+[Na^+]=[OH^-]+[A^-]+[X^-]',
 note:'浅色带为指示剂变色区。把空白视作样品中强酸 HX 的等效消耗，起点就有 X⁻，未扣完空白前 pH 也会变化。按 25 ℃ 理想溶液联立电荷、物料与电离平衡。半中和点 pH 接近 pKₐ 需缓冲近似成立。'}
},o=>{
 const {action}=o
 o.action=(s,k)=>{
  if(k==='half11'||k==='eq11'){
   const {eq,top}=curveSpec(s)
   s.t=(k==='eq11'?eq:(eq+s.blank)/2)/top;s.running=false
  }else action(s,k)
 }
})


// Non-isothermal A <=> B. Split heat transfer from each reaction step.
// Frozen-temperature reversible first order flow is integrated analytically,
// preserving positivity for fast hot reactions and large catalyst settings.
const R=8.314462618
function rates(s,T){
 const dt=1/T-1/298.15,K=s.K*exp(-1000*s.H/R*dt)
 const kf=.055*s.cat*exp(-1000*s.E11/R*dt)
 return {K,kf,kr:kf/K}
}
let lastRun='',saved
function kinetics(s){
 const key=[s.T,s.K,s.H,s.E11,s.c,s.b,s.cat,s.exchange11].join('/')
 if(key===lastRun)return saved
 const T0=273.15+s.T,C=4180,N=s.c+s.b
 let T=T0,b=s.b,track=[{T,b}]
 const dt=.05,damping=s.exchange11===0?0:s.exchange11===1?1:exp(-dt/60)
 for(let j=1;j<=1800;j++){
  const {K,kf,kr}=rates(s,T)
  const step=(N*K/(K+1)-b)*(-Math.expm1(-(kf+kr)*dt))
  b+=step
  T=T0+(T-T0-step*s.H*1000/C)*damping
  if(j%10===0)track.push({T,b})
 }
 lastRun=key
 return saved=track
}
extend('chemkin',{E11:35,exchange11:0},['rate'],(s,draw)=>{
 const d=draw(s),data=kinetics(s),at=s.t*180,j=min(179,Math.floor(at)),f=at-j
 const mix=k=>data[j][k]*(1-f)+data[j+1][k]*f,b=mix('b'),T=mix('T'),N=s.c+s.b
 const {kf,kr,K}=rates(s,T),vf=kf*(N-b),vr=kr*b,be=N*K/(1+K)
 const X=i=>63+500*i/180,Y=x=>320-211*x/max(N,.1)
 let svg=txt(300,28,'A ⇌ B　·　当前 '+round(T-273.15,2)+' ℃',ink,21)
 svg+=txt(69,68,'B 浓度 / (mol·L⁻¹)',green,17,'start')+txt(548,68,'当前温度下的平衡值',blue,17,'end')
 for(let i=0;i<5;i++){const x=max(N,.1)*i/4;svg+=line(63,Y(x),563,Y(x))+txt(55,Y(x)+5,round(x),ink,15,'end')}
 svg+=line(63,100,63,320,ink,1.7)+line(63,320,567,320,ink,1.7)
 for(let i=0;i<=6;i++)svg+=txt(X(i*30),343,i*15,ink,16)
 svg+=path(series(181,i=>{let k=rates(s,data[i].T).K;return(i?'L':'M')+round(X(i))+' '+round(Y(N*k/(1+k)))}),blue,1.8)
 svg+=path(series(181,i=>(i?'L':'M')+round(X(i))+' '+round(Y(data[i].b))),green,3.4)+line(X(at),101,X(at),320,rust,1.7)+dot(X(at),Y(b),6,rust)+txt(307,373,'时间 / s')
 d.svg=hit('x',svg+rect(25,88,552,295,'transparent'))
 d.controls.push(pick('exchange11','与周围换热','恒温','绝热','向环境散热'),range('E11','正向活化能',30,80,1,' kJ/mol'))
 d.read=[['时间',round(90*s.t,2)+' s'],['平衡常数',round(K,4)],['B 浓度',round(b,5)+' M'],['B 净速率',round(vf-vr,5)+' M/s'],['正速率',fsmall(vf)+' M/s'],['逆速率',fsmall(vr)+' M/s'],['当前温度',round(T-273.15)+' ℃'],['当前平衡 B',round(be,5)+' M']]
 d.formula='\\frac{d[B]}{dt}=k_f[A]-k_r[B],\\quad k_r=k_f/K(T)'
 d.note='实线为反应轨迹，细蓝线为各时刻温度对应的平衡浓度。按一阶可逆反应、恒定反应焓与阿伦尼乌斯关系计算，25 ℃ 无催化时正向速率常数为 0.055 s⁻¹。热容取 4180 J/(L·K)，散热时间常数取 60 s。催化同时改变正、逆速率。'
 return d
})
// A heat pulse at t=0 followed by Newton cooling. The observed thermometer
// follows first-order response. The formula covers identical time constants.
function probe(Ti,Tinf,slope,t,tau){
 if(!tau)return Tinf+(Ti-Tinf)*exp(-slope*t)
 const r=1/tau
 const g=abs(r-slope)<1e-9?(1+r*t)*exp(-r*t):(r*exp(-slope*t)-slope*exp(-r*t))/(r-slope)
 return Tinf+(Ti-Tinf)*g
}
extend('calor',{wait11:0,loss11:.8,room11:20},['heat'],(s,draw)=>{
 if(s.kind)return draw(s)
 const H=4.18*s.m+s.C,T=s.room11+(s.Tf-s.room11)*exp(-s.loss11*s.wait11/H)
 const d=draw({...s,Tf:round(T,2)})
 d.svg=d.svg.replace('近似绝热','延迟读数').replace('终温 ','读数 ')
 const q=H*(s.Tf-s.Ti),naive=-H*(T-s.Ti)/s.n
 d.controls[1][2]='反应瞬间温度'
 d.controls.push(range('wait11','读数延迟',0,300,5,' s'),range('loss11','传热系数',0,3,.05,' W/K'),range('room11','环境温度',5,40,.5,' ℃'))
 d.read=[['温差',round(T-s.Ti)+' K'],['溶液与容器',round((T-s.Ti)*H,2)+' J'],['反应焓',round(-q/s.n,3)+' kJ/mol'],['读数时温度',round(T,3)+' ℃'],['传给环境',round(H*(s.Tf-T),2)+' J'],['忽略换热所得焓',round(naive,3)+' kJ/mol']]
 d.note='左杯是初温，右杯是延迟后的读数。用反应刚结束的温度算焓变，再比较延迟读数造成的偏差。传给环境的热量为负表示吸热。模型假设反应瞬间完成、溶液始终均匀，之后按牛顿冷却定律换热。'
 d.formula='T(t)=T_a+(T_f-T_a)e^{-kt/(mc+C)}'
 return d
})
extend('thermal7',{cup11:18,tau11:6,room11:20},['heat'],(s,draw)=>{
 if(s.kind===3)return draw(s)
 const d=draw(s),blend=s.kind===4,C=s.m*4.18+s.cup11
 d.controls.push(range('cup11','容器热容',0,100,1,' J/K'))
 if(blend){
  const val=((s.cold*4.18+s.cup11)*s.T+4.18*s.m*s.hot)/((s.cold+s.m)*4.18+s.cup11)
  d.svg=d.svg.replace(/平衡温度 [\d.]+/,'平衡温度 '+round(val,2))
  d.read[0][1]=round(val,2)+' ℃'
  if(d.read[1][1]!=='—')d.read[1][1]=round(val,2)+' ℃'
  d.read.push(['容器吸热',round((val-s.T)*s.cup11,1)+' J'])
  d.note='冷水与容器初始同温。按绝热混合计算，热水放出的热量由冷水和容器共同吸收。将容器热容调为零可恢复仅按水量计算的结果。'
  d.formula='T=\\frac{(m_1c+C)T_1+m_2cT_2}{(m_1+m_2)c+C}'
  const y=round(s.bulb-11-val*.95),h=round(14+val*.95)
  d.svg=d.svg.replace(/<rect x="149" y="[^"]+" width="8" height="[^"]+"/,'<rect x="149" y="'+y+'" width="8" height="'+h+'"')
  return d
 }
 const rate=s.kind===1?6:[1.1,.35,1.8][s.container],base=s.kind===1?s.bath:s.room11
 const P=s.kind===0?s.power:0,end=base+P/rate,r=rate/C
 const boil=end>100?-log((end-100)/(end-s.T))/r:Infinity
 const temp=t=>t>=boil?100:end+(s.T-end)*exp(-r*t)
 const response=t=>t<=boil?probe(s.T,end,r,t,s.tau11):s.tau11?100+(probe(s.T,end,r,boil,s.tau11)-100)*exp(-(t-boil)/s.tau11):100
 const evaporated=max(0,P-rate*(100-base))*max(0,s.t-boil)/2257
 const ok=s.bulb>258-1.14*(s.m-evaporated)+10&&s.bulb<244
 const val=temp(s.t),reading=response(s.t),X=t=>327+238*t/360,Y=u=>285-2.1*u
 // Reuse the old apparatus but replace the single ideal trace with both time series.
 const arr=fn=>path(series(121,i=>(i?'L':'M')+round(X(3*i))+' '+round(Y(fn(3*i)))),fn===temp?green:rust,fn===temp?3.3:1.9)
 d.svg=d.svg.replace(/<path d="M327 [^"]{300,}"[^>]*\/>/,()=>arr(temp)+(ok?arr(response):''))
 const level=258-1.14*(s.m-evaporated)
 d.svg=d.svg.replace(/<rect x="78" y="[^"]+" width="156" height="[^"]+"/,'<rect x="78" y="'+round(level)+'" width="156" height="'+round(258-level)+'"')
 d.svg=d.svg.replace(/<rect x="149" y="[^"]+" width="8" height="[^"]+"[^>]*\/>/,ok?rect(149,round(s.bulb-11-reading*.95),8,round(14+reading*.95),'#df6e42'):'')
 d.svg=d.svg.replace(/玻璃泡位置合适|未完全浸没，向下拖|接近杯底，移高探头/,ok?'绿为水温 · 橙为示数':s.bulb>=244?'接近杯底，移高探头':'未完全浸没，向下拖')
 d.controls.push(range('tau11','探头响应时间',0,25,1,' s'))
 if(s.kind!==1)d.controls.push(range('room11','室温',5,40,1,' ℃'))
 d.status=ok?'探头位置合适。曲线按探头始终浸没计算。':'探头不在有效位置。'
 d.read=[['实际水温',round(val,2)+' ℃'],['温度计',ok?round(reading,2)+' ℃':'—'],['内杯水量',round(s.m-evaporated)+' g'],['探头示值差',ok?round(reading-val)+' ℃':'—']]
 if(s.kind===0)d.read.push(['沸腾汽化',round(evaporated)+' g'])
 d.formula='(mc+C)\\dot T=P-k(T-T_a),\\quad \\tau\\dot T_p=T-T_p'
 d.note='容器与水一起升降温。温度计从初温出发，示值逐渐追上水温，响应时间取零表示即刻读出。'+(s.kind===1?'恒温水浴传热系数取 6 W/K。':'环境换热系数为 '+rate+' W/K。')+'标准气压下达到 100 ℃ 后，净输入热量按 2257 J/g 折算汽化量，忽略沸腾前的蒸发。'
 return d
})


// Faraday's law with finite material, solution composition and charge-efficiency.
extend('galvan',{cu11:.1,zn11:.1,ml11:100,eta11:92},['nernst'],(s,draw)=>{
 const i=s.mode,used=s.on*s.I*s.t*s.tm*60*1000/(2*96485)
 if(i===0){
  const limit=s.cu11*s.ml11,passed=min(used,limit),empty=used>=limit-1e-12
  const d=draw({...s,t:empty?passed*2*96485/(1000*s.I*s.tm*60):s.t})
  const ca=s.zn11+passed/s.ml11,cc=max(0,s.cu11-passed/s.ml11)
  d.controls.push(range('ml11','每个半池体积',20,200,5,' mL'),range('cu11','初始铜离子浓度',.01,.5,.01,' M'),range('zn11','初始锌离子浓度',.01,.5,.01,' M'))
  d.read[0][1]=(empty?0:s.on*s.I)+' A'
  d.read.push(['Zn²⁺',fsmall(ca)+' M'],['Cu²⁺',fsmall(cc)+' M'],['可逆电动势',empty?'反应物耗尽':round(1.10-(R*298.15/(2*96485))*log(ca/cc),4)+' V'],['最多通电',round(limit*2*96485/(1000*s.I*60),2)+' min'])
  d.note=(empty?'已到铜离子耗尽上限，累积电量与质量不再增加。':'改变两侧浓度，再比较电动势。')+' 以给定恒流需求作计量上界，锌片充足。25 ℃ 的可逆电动势以浓度估算活度，标准值取 1.10 V，不代表有内阻、极化时的端电压。改开关后从起点重算。'
  if(empty){
   d.svg=d.svg.replace(/<circle cx="[^"]+" cy="66" r="6" fill="#ad4529"\/>/,'').replace('e⁻ →','').replace('闭合','耗尽')
  }
  d.formula='E=E^\\circ-\\frac{RT}{2F}\\ln\\frac{a(\\mathrm{Zn}^{2+})}{a(\\mathrm{Cu}^{2+})}'
  return d
 }
 const d=draw(s)
 if(i===2){
  d.controls.push(range('eta11','阳极铜电流效率',30,100,1,' %'))
  d.read[2][1]=round(used*s.eta11*.01*63.55,2)+' mg'
  d.read.push(['溶液中铜离子净变化',round(used*(s.eta11*.01-1),4)+' mmol'])
  d.note=d.note.replace('92%',s.eta11+'%')
 }
 return d
})
extend('ionice',{hydrate11:0,bind11:36,acid11:0,aqueous11:5,pka11:4.76},['extract'],(s,draw)=>{
 const d=draw(s)
 if(s.type===3){
  const n=1+Math.round(7*s.t),V=s.V/n,D=s.K/(1+(s.acid11?10**(s.aqueous11-s.pka11):0))
  const f=s.w/(s.w+D*V),left=f**n,taken=(1-f)*f**(n-1)
  // Rectangular viewing section, equal area so both heights scale with volume.
  const h=196*V/(V+s.w)
  let svg=txt(300,29,'第 '+n+' 次分层 · 有机相在上',ink,20)
  svg+=rect(47,78,162,h,'#f5df9f')+rect(47,78+h,162,196-h,'#bddfeb')
  svg+=path('M46 53V275H210V53')+line(47,78+h,209,78+h,ink,1.4)+txt(128,310,'末次相体积比',ink,17)
  svg+=txt(254,67,'水相中的剩余量',green,18,'start')
  for(let j=0;j<=n;j++){
   const y=88+27*j
   svg+=txt(244,y+12,j,ink,16,'end')+rect(256,y,213,13,'#e7f2ee')+rect(256,y,213*f**j,13,green)+txt(580,y+12,round(100*f**j,2)+'%',ink,16,'end')
  }
  svg+=txt(300,369,'本次转入有机相 '+round(100*taken)+'%　·　累计 '+round(100*(1-left))+'%',rust)
  d.svg=svg
  d.controls[1][2]='中性分子分配系数'
  d.controls.push(pick('acid11','溶质','不电离','一元弱酸'))
  if(s.acid11)d.controls.push(range('aqueous11','缓冲水相 pH',1,12,.1),range('pka11','酸的 pKa',2,10,.01))
  d.read[2][1]=round(100*left,4)+'%'
  d.read.push(['分配比 D',fsmall(D)],['累计萃取',round(100*(1-left),4)+'%'],['一次用完可萃取',round(100*(1-s.w/(s.w+D*s.V)),4)+'%'])
  d.formula=s.acid11?'D=\\frac{K}{1+10^{\\mathrm{pH}-\\mathrm{p}K_a}}':'f=(1+K V_o/(nV_w))^{-n}'
  d.note='左图是末次两相体积，右图逐次列出剩余量。每次用等量新鲜有机溶剂，只允许中性分子转入有机相，假定水相 pH 由缓冲液维持。所有百分数均以最初溶质总量为分母。'
  return d
 }
 if(s.type===2){
  const p=14*s.t,q=log10(s.c)+s.z*(p-14)+s.exp
  d.read.push(['沉淀前 lg(Q/Ksp)',round(q)],['饱和状态',q>1e-9?'固液共存':q< -1e-9?'未饱和':'恰好饱和'])
  return d
 }
 if(s.type===0){
  d.controls.push(pick('hydrate11','析出晶体','无水晶体','水合晶体'))
  if(s.hydrate11){
   d.controls.push(range('bind11','每 100 g 无水盐结合水',5,150,1,' g'))
   const cap=s.start+(s.end-s.start)*s.t,g=s.start*s.w/100,r=s.bind11/100
   if(r*s.start/100>=1){
    d.svg=txt(300,130,'当前晶体中的盐比例太低',rust,22)+txt(300,185,'降低结合水量或初始溶解度后再试',ink,20)+txt(300,245,'需要满足  初始溶解度 × 结合水量 ＜ 10000',blue,18)
    d.read=[['相平衡','超出二相模型适用区']]
    d.note='要从饱和溶液中析出更富盐的晶体，晶体的盐水比需高于初液。这里不外推至干涸或多种固相共存的区域。'
    return d
   }
   const precip=cap<s.start?(g-s.w*cap/100)/(1-r*cap/100):0
   const bound=precip*r,w=s.w-bound,salt=g-precip,crystal=precip+bound
   d.read=[['晶体',round(crystal)+' g'],['水',round(w)+' g'],['液相质量分数',round(salt/(w+salt)*100,2)+'%'],['晶体中无水盐',round(precip)+' g'],['结晶水',round(bound)+' g'],['母液',round(w+salt)+' g']]
   let svg=txt(300,38,'初始总质量 '+round(g+s.w)+' g',ink,22)
   const total=g+s.w
   for(let i=0;i<2;i++){
    const y=114+i*119,a=i?precip:salt,b=i?bound:w
    svg+=txt(44,y-13,(i?'晶体':'母液')+'　盐 '+round(a)+' g　水 '+round(b)+' g',ink,19,'start')
    svg+=rect(44,y,512,44,'#eef3f2')+rect(44,y,a*512/total,44,green)+rect(44+a*512/total,y,b*512/total,44,'#9bc6e1')
   }
   d.svg=svg+txt(300,340,'绿色为盐，蓝色为水。两条合计恰好一整条。',ink,18)
   d.formula='m_0-x=(m_w-rx)S/100'
   d.note='x 表示晶体中无水盐的质量，r 是随每克盐析出的水量。计算剩余母液时，盐和水要同时扣除。任意指定的溶解度和水合比只是题设参数。'
  }
 }
 return d
})


// The free bench keeps a ledger of actual transfers and captured mmol.
// Conversions below never change the material held by a vessel.
function gasVolume(s,n,d){
 d.controls.push(range('gasT11','折算温度',0,60,.5,' ℃'),range('gasP11','折算压强',70,150,.025,' kPa'))
 d.read.push(['干气折算体积',round(n*R*(s.gasT11+273.15)/s.gasP11,3)+' mL'])
 d.note+=' 对同一份已收集气体，用 PV=nRT 折算另一温度和压强的干气体积。原瓶仍按 25 ℃、1 atm 记录，不改变容器容量。'
}
extend('chembench',{gasT11:0,gasP11:101.325},['carbonate','calcite'],(s,draw)=>{
 const d=draw(s),obj=s.ob.find(o=>o.id===s.sel),o=obj?.host?s.ob.find(x=>x.id===obj.host):obj
 if(o?.k===4)gasVolume(s,o.m.ct,d)
 else if(o?.m.v>0&&o.b?.ph!=null&&o.m.ct>0){
  const b=o.b
  d.read.push(['溶解 CO₂',fsmall(b.free*1000)+' mM'],['HCO₃⁻',fsmall(b.bi*1000)+' mM'],['CO₃²⁻',fsmall(b.co*1000)+' mM'])
  if(o.m.ca>0)d.read.push(['离子积 / Ksp',round(b.ca*b.co/3.36e-9,4)])
 }
 return d
})
// Only calculate the selected vessel when all relevant solutes are in the supported set.
// The free assembly ledger itself retains the lesson's conservative stoichiometric rules.
const simple=new Set('H OH Na K Cl Li N Br I Ca cc HA Ac B C CO NH ink red bt ora cab aq sand'.split(' '))
extend('chemstudio',{gasT11:0,gasP11:101.325},['carbonate','calcite','acid'],(s,draw)=>{
 const d=draw(s),o=s.ob.find(x=>x.id===s.sel),u=o?.u
 if(!u)return d
 if(d.read[0]?.[0]==='气体'){gasVolume(s,Object.values(o.gas).reduce((x,y)=>x+y,0),d);return d}
 const v=u.v,q=u.q
 if(!v||u.limit||Object.keys(q).some(k=>q[k]>1e-8&&!simple.has(k)))return d
 const n=k=>q[k]||0
 const cat=(n('Na')+n('K')+n('Li')-n('N')-n('Cl')-n('I')-n('Br'))/v
 const ca=(n('Ca')+n('cc'))/v,c=(n('B')+n('C')+n('CO')+n('cc'))/v
 const ac=(n('HA')+n('Ac'))/v,am=n('NH')/v
 if(!ca&&!c&&!ac&&!am)return d
 const m=carbonate(ca,c,h=>cat-ac*1.8e-5/(h+1.8e-5)+am*h/(h+10**-9.25))
 d.read.push(['平衡 pH',round(m.ph,3)])
 if(c)d.read.push(['平衡 HCO₃⁻',fsmall(m.hco*1000)+' mM'])
 if(c&&ca)d.read.push(['平衡 CaCO₃',round(m.solid*v*100,3)+' mg'])
 if(ac)d.read.push(['乙酸电离形态占比',round(100*1.8e-5/(1.8e-5+10**-m.ph),2)+'%'])
 if(am)d.read.push(['游离氨',fsmall(am/(1+10**(9.25-m.ph))*1000)+' mM'])
 d.note+=' “平衡”读数另用当前杯内余量联立电荷与物料守恒，25 ℃、不与空气交换，忽略离子缔合。原计量结果用于转移和过滤，二者可比较。'
 return d
})
// Extra numerical checks retain all original exam prompts, slider defaults and answer keys.
function fullCase(uid,augment){
 const m=window.Cases8?.[uid]
 if(!m)return
 const {draw}=m
 m.draw=s=>{const d=draw(s);augment(s,d);return d}
}
fullCase('s-2022-chem_19',(s,d)=>{
 const ml=s.v0
 if(!(ml>0))return
 const ph=titration(.1104,20+ml,.1,4.76,0).ph(22.08)
 d.read.push(['联立平衡 pH',round(ph,5)],['与缓冲近似之差',round(ph-4.76-log10(20/ml),5)])
 d.note+=' 与上一小问同取醋酸 0.1104 mol/L、碱 0.1000 mol/L。补酸后联立电荷守恒与电离平衡，可检查缓冲近似。'
})
fullCase('s-2025-chem_21',(s,d)=>{
 const oh2=10**(2*(s.v0-14))
 for(const [name,c,k]of [['Cu²⁺',s.v1,2.2e-20],['Ni²⁺',s.v2,5.5e-16]]){
  const left=min(c,k/oh2)
  d.read.push([name+' 剩余',fsmall(left)+' M'],[name+' 沉淀比例',round(100*(1-left/c),4)+'%'])
 }
 d.note+=' 补充读数把 pH 视作外部稳定控制的量，忽略络合和体积变化。恰到沉淀起点时，用离子积等于溶度积校核。'
})
fullCase('s-2022-chem_12',(s,d)=>{
 const x=s.v0,added=s.v1===2?1:0
 d.read.push(['再平衡 Δξ',round(x*added/4,5)+' mol'],['再平衡 H₂',round((4+added)*(1-x),5)+' mol'],['再平衡 H₂O',round((4+added)*x,5)+' mol'])
 d.note+=' 设两种纯固体始终共存。恒温再平衡时水蒸气与氢气的摩尔比须恢复原值，故可从气相总量反推新组成。'
})
})()
