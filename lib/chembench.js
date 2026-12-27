;(function(){
'use strict'
// Free workbench. Extensive state in mL, mmol, mg. All reactions and transfers
// are computed before visual playback; restoring a snapshot never duplicates matter.
const K='#19292c',A='#0c7068',O='#b0472d',B='#285e91',G='#63777a',L='#d3dfe1',W='#fff'
const N=['烧杯','锥形瓶','试管','量筒','集气筒','过滤漏斗','pH 探头','电子秤','滴管']
const M=['移动','加样','转移','接管','装配','拆除']
const cap=[100,100,25,50,100,0,0,0,5]
const Re=['纯水','稀白醋','小苏打水','纯碱液','氯化钙液','稀石灰水','紫甘蓝汁','食盐水','砂粒']
const short=['水','白醋','小苏打','纯碱','钙液','石灰水','甘蓝汁','盐水','砂']
const colors=['#438091','#af512b','#3571a7','#4c7392','#687682','#1c8078','#824596','#678290','#a46e35']
const dense=[1,1,1,1,1,1,1,1]
const MM=100.09,MGAS=44.01,VM=24.465,EPS=1e-8
const labels=['v','ac','na','cl','ca','ct','ink','sand','mass']
const blank=()=>({v:0,ac:0,na:0,cl:0,ca:0,ct:0,ink:0,sand:0,mass:0})
const plus=(a,b,f=1)=>{for(let k of labels){a[k]+=b[k]*f;if(Math.abs(a[k])<1e-10)a[k]=0}return a}
const rnd=(x,p=2)=>+x.toFixed(p)
const fmt=(x,p=2)=>Math.abs(x)<1e-7?'0':Math.abs(x)<Math.pow(10,-p)/2?'≈0':String(rnd(x,p))
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const mat=(id,v)=>{
 const m=blank()
 if(id===8){m.mass=m.sand=v*10;return m}
 m.v=v;m.mass=v*1000*dense[id]
 if(id===1)m.ac=.1*v
 if(id===2)m.na=m.ct=.1*v
 if(id===3){m.ct=.05*v;m.na=.1*v}
 if(id===4){m.ca=.05*v;m.cl=.1*v}
 if(id===5)m.ca=.002*v
 if(id===6)m.ink=v
 if(id===7)m.na=m.cl=.1*v
 return m
}
const gas=n=>({...blank(),ct:n,mass:n*MGAS})
const solid=(n,sand)=>({...blank(),ct:n,ca:n,sand,mass:n*MM+sand})
const vessel=o=>o&&(o.k<4||o.k===8)
const jar=o=>o&&o.k<4
const get=(s,i)=>s.ob.find(v=>v.id===i)
const selected=s=>get(s,s.sel)
const att=(s,o,k)=>o&&s.ob.find(v=>v.host===o.id&&v.k===k)
const title=o=>o?o.id+'号'+N[o.k]:'未选中'
const host=(s,o)=>o?.host?get(s,o.host):o
// Solve electroneutrality with ideal activities at 25 C. CaCO3 precipitation
// obeys (CaT-P)(CT-P)alpha2=Ksp whenever the ion product is supersaturated.
function balance(m){
 if(m.v<EPS)return {ph:null,p:Math.min(m.ct,m.ca),free:0,c:0,ca:0,co:0,bi:0}
 let a=m.ac/m.v,t=m.ct/m.v,r=m.ca/m.v,f=(m.na-m.cl)/m.v
 let low=0,high=14,z=7,p=0,f0,f1,f2
 const k=1.8e-5,k1=4.3e-7,k2=4.7e-11,sp=3.36e-9
 for(let j=0;j<49;j++){
  z=(low+high)*.5
  const h=10**(-z),den=h*h+k1*(h+k2)
  f0=h*h/den;f1=k1*h/den;f2=k1*k2/den
  if(r*t*f2>sp){
   const q=sp/f2,d=Math.abs(r-t)
   p=Math.max(0,Math.min(r,t)-2*q/(Math.sqrt(d*d+4*q)+d))
  }else p=0
  const excess=h+f+2*(r-p)-1e-14/h-a*k/(h+k)-(t-p)*(f1+2*f2)
  if(excess>0)low=z;else high=z
 }
 return {ph:z,p:p*m.v,free:(t-p)*f0,c:t-p,ca:r-p,co:(t-p)*f2,bi:(t-p)*f1}
}
const noChem=()=>({ph:null,p:0,free:0,c:0,ca:0,co:0,bi:0})
function eq(o){
 o.b=o.k===4?noChem():balance(o.m)
 return o.b
}
function equilibrate(o,lim){
 let b=eq(o)
 if(b.free<=lim+1e-12)return 0
 let lo=0,hi=o.m.ct,t={...o.m}
 for(let i=0;i<40;i++){
  t.ct=(lo+hi)*.5
  if(balance(t).free>lim)hi=t.ct;else lo=t.ct
 }
 let n=o.m.ct-(lo+hi)*.5
 plus(o.m,gas(n),-1);eq(o);return n
}
function log(s,m){
 s.msg=m
 if(m&&s.events[0]!==m){s.events.unshift(m);s.events.length=Math.min(4,s.events.length)}
}
function pulse(s,o,k,t=1){
 if(!o)return
 o[k]=t;s.running=true
}
function flow(s,o,t,kind){
 s.trans={a:o.id,b:t.id,k:kind,v:1};s.running=true
}
function state(){
 return {ob:[],next:1,sel:0,mode:0,stock:1,dose:5,take:0,quantity:0,items:-1,src:0,drag:null,running:false,trans:null,events:[],msg:'',formula:'',caseId:'empty',input:blank(),waste:blank(),out:0,guide:0,inspect:0,tool:-1,chart:0}
}
const formulas={
 acid:'\\small\\begin{gathered}\\mathrm{CH_3COOH+HCO_3^-}\\\\\\mathrm{\\to CH_3COO^-+CO_2\\uparrow+H_2O}\\end{gathered}',
 gas:'\\small\\mathrm{CO_2(aq)\\rightleftharpoons CO_2(g)}',
 precip:'\\small\\mathrm{Ca^{2+}+CO_3^{2-}\\to CaCO_3\\downarrow}',
 lime:'\\small\\begin{gathered}\\mathrm{Ca(OH)_2+CO_2}\\\\\\mathrm{\\to CaCO_3\\downarrow+H_2O}\\end{gathered}',
 clear:'\\small\\begin{gathered}\\mathrm{CaCO_3+CO_2+H_2O}\\\\\\mathrm{\\to Ca^{2+}+2HCO_3^-}\\end{gathered}',
 dissolve:'\\small\\begin{gathered}\\mathrm{CaCO_3+2H^+}\\\\\\mathrm{\\to Ca^{2+}+CO_2\\uparrow+H_2O}\\end{gathered}',
 water:'\\small\\mathrm{CO_2+H_2O\\rightleftharpoons HCO_3^-+H^+}',
 buffer:'\\small\\mathrm{CH_3COOH\\rightleftharpoons H^++CH_3COO^-}',
 acetate:'\\small\\mathrm{CH_3COOH+OH^-\\to CH_3COO^-+H_2O}'
}
function equations(s){
 let out=formulas[s.formula],src=formulas[s.sourceReaction]
 if(!out)return ''
 if(!src||src===out)return out
 const strip=t=>t.replace('\\small','').replace('\\begin{gathered}','').replace('\\end{gathered}','').replace('\\\\','')
 return '\\small\\begin{gathered}'+strip(src)+'\\\\'+strip(out)+'\\end{gathered}'
}
// A vessel can have one outgoing hose; incoming streams may merge. The
// disallowance of a directed cycle is also checked by the connection editor.
function pass(s,o,n,notes){
 for(let guard=0;n>EPS&&guard<=s.ob.length;guard++){
  const t=get(s,o.to)
  if(!t){s.out+=n;notes.push('逸出 '+fmt(n,3)+' mmol CO₂');return}
  o.sent+=n;pulse(s,o,'stream');pulse(s,t,'bubble')
  if(t.k===4){
   const take=Math.min(n,Math.max(0,cap[4]/VM-t.m.ct))
   plus(t.m,gas(take));n-=take
   notes.push(t.id+'号收集 '+fmt(take*VM)+' mL 气体')
   if(n>EPS){s.out+=n;notes.push('超量已逸出')}
   return
  }
  if(t.m.v>EPS){
   let old=t.b.p,received=n
   plus(t.m,gas(n));n=equilibrate(t,.004)
   const dp=t.b.p-old
   notes.push(t.id+'号吸收 '+fmt(received-n,3)+' mmol')
   if(dp>EPS){s.formula='lime';notes.push('白色沉淀增加 '+fmt(dp*MM)+' mg');pulse(s,t,'foam')}
   else if(dp<-EPS){s.formula='clear';notes.push('过量 CO₂ 使沉淀减少 '+fmt(-dp*MM)+' mg')}
   else if(!s.formula)s.formula='water'
  }else notes.push(t.id+'号没有液体，气体通过')
  o=t
 }
 if(n>0)s.out+=n
}
function receive(s,o,m,notes){
 s.formula='';s.sourceReaction=''
 let residue=att(s,o,5)
 if(residue){
  let trapped=solid(balance(m).p,m.sand)
  if(trapped.mass>EPS){
   plus(residue.m,trapped);plus(m,trapped,-1);eq(residue)
   notes.push('滤纸截留 '+fmt(trapped.mass)+' mg 固体');pulse(s,residue,'flash')
  }else notes.push('溶液通过滤纸')
 }
 let start=o.b.p+balance(m).p,acid=o.m.ac+m.ac
 let old=o.b.ph
 plus(o.m,m)
 let n=equilibrate(o,.004),delta=o.b.p-start
 if(delta>EPS){s.formula='precip';notes.push('新生成 '+fmt(delta*MM)+' mg 白色沉淀');pulse(s,o,'foam')}
 else if(delta<-EPS){s.formula=n>EPS?'dissolve':'';notes.push('固体溶解 '+fmt(-delta*MM)+' mg')}
 else if(n>EPS)s.formula=acid>EPS?'acid':'gas'
 else if(acid>EPS)s.formula=m.ac>EPS&&old>7?'acetate':'buffer'
 if(o.m.ink&&old!==null&&Math.abs(old-o.b.ph)>.5)notes.push('指示剂呈'+palette(o)[1])
 if(n>EPS){
  pulse(s,o,'bubble')
  if(o.to)notes.push('产生 '+fmt(n,3)+' mmol CO₂')
  s.sourceReaction=s.formula
  pass(s,o,n,notes)
 }else if(n>0)s.out+=n
}
function dose(s,o,id=s.stock,v=s.dose){
 if(!vessel(o))return log(s,'请点烧杯、锥形瓶、试管、量筒或滴管加样。')
 const m=mat(id,v)
 if(o.m.v+m.v>cap[o.k]+EPS)return log(s,title(o)+'容量不足。剩余 '+fmt(cap[o.k]-o.m.v)+' mL，请减少用量或换大容器。')
 if(o.k===8&&id===8)return log(s,'滴管只能吸取溶液。')
 if(id===8&&o.m.sand+m.sand>1000)return log(s,'杯底砂粒已多，请先分离固体。')
 const notes=[title(o)+'加入'+Re[id]+' '+(id===8?fmt(m.mass)+' mg':fmt(v)+' mL')]
 plus(s.input,m)
 receive(s,o,m,notes)
 o.color=id;pulse(s,o,'drip');s.sel=o.id;s.src=0
 log(s,notes.join('，')+'。')
}
function transfer(s,from,to){
 if(!from||!to||from===to)return log(s,'需要两个不同的容器。')
 if(!vessel(to))return log(s,'请选择可以接收液体的容器。')
 let q=blank(),msg=[],qty=s.quantity?Infinity:s.dose
 if(from.k===5){
  if(!from.m.mass)return log(s,'滤纸上还没有固体。')
  if(to.k===8)return log(s,'不能用滴管装滤渣。')
  if(att(s,to,5))return log(s,'请先移开目标容器上的漏斗，再转入滤渣。')
  plus(q,from.m);msg.push('移入全部滤渣 '+fmt(q.mass)+' mg')
 }else if(vessel(from)){
  if(from.m.mass<EPS)return log(s,'源容器为空，先加入试剂。')
  let space=cap[to.k]-to.m.v,n=Math.min(qty,from.m.v,space)
  if(from.m.v>EPS&&n<EPS)return log(s,'目标已满，请换容器。')
  let clear=s.take===1||to.k===8||from.k===8
  let z=solid(from.b.p,from.m.sand)
  if(from.m.v<EPS&&clear)return log(s,'只有固体，改用「摇匀转移」或先补水。')
  plus(q,from.m)
  if(clear)plus(q,z,-1)
  let fraction=from.m.v>EPS?n/from.m.v:1
  for(const k of labels)q[k]*=fraction
  msg.push(from.id+'号 → '+to.id+'号，'+(clear?'上清液 ':'混合物 ')+fmt(n)+' mL')
  if(n+EPS<Math.min(qty,from.m.v))msg.push('只转到接收器装满')
 }else return log(s,'只能从容器或装有滤渣的漏斗转移。')
 plus(from.m,q,-1);eq(from)
 receive(s,to,q,msg);flow(s,from,to,'liquid');s.sel=to.id;s.src=0
 log(s,msg.join('，')+'。')
}


// Repeated independent apparatus, with optional mounted accessories.
function freePlace(s,o){
 const spots=[]
 for(let y of [309,144])for(let x of [81,226,371,516])spots.push([x,y])
 const score=([x,y])=>s.ob.filter(a=>!a.host&&a!==o).reduce((r,t)=>Math.min(r,Math.hypot(x-t.x,(y-t.y)*.81)),999)
 let best=spots.sort((a,b)=>score(b)-score(a))[0]
 if(score(best)<55)best=[76+(s.next*227%447),174+(s.next*79%135)]
 return best
}
function place(s,o,x,y){
 if(!o)return
 let lower=att(s,o,5)||att(s,o,6)?251:jar(o)||o.k===8?185:166
 let upper=att(s,o,7)?316:346
 o.x=rnd(clamp(x,72,528));o.y=rnd(clamp(y,lower,upper))
 let f=att(s,o,5),p=att(s,o,6),w=att(s,o,7)
 if(f){f.x=o.x+(p?-27:0);f.y=o.y-93}
 if(p){p.x=o.x+((f?37:1)*(o.x>518?-1:1));p.y=o.y-95}
 if(w){w.x=o.x;w.y=o.y+70}
}
function mount(s,a,o){
 if(!a||![5,6,7].includes(a.k)||!jar(o))return log(s,'把漏斗、探头或电子秤拖到杯、瓶、试管或量筒上。')
 if(att(s,o,a.k)&&att(s,o,a.k)!==a)return log(s,title(o)+'已有这个配件，请先将它拖离。')
 let old=get(s,a.host);a.host=o.id
 if(old)place(s,old,old.x,old.y)
 place(s,o,o.x,o.y)
 log(s,title(a)+'已装到'+title(o)+'。'+['向它转移混合液，滤纸拦住悬浮固体。','探头给出液体的 pH 近似值。','已去皮，只读出内容物质量。'][a.k-5])
}
function detach(s,a){
 if(!a?.host)return
 let old=get(s,a.host);a.host=0
 if(old)place(s,old,old.x,old.y)
}
function make(s,k,x,y){
 let o={id:s.next++,k,x,y,host:0,m:blank(),to:0,sent:0,stream:0,drip:0,bubble:0,flash:0,foam:0,color:0}
 if(x==null)[x,y]=freePlace(s,o)
 s.ob.push(o);eq(o);place(s,o,x,y)
 return o
}
function addTool(s,k){
 if(!N[k])return
 const prev=host(s,selected(s))
 let o=make(s,k)
 s.sel=o.id;s.src=0;s.tool=k;s.mode=0;s.drag=null;s.lastNew=o.id
 if(k>=5&&k<=7&&jar(prev)&&!att(s,prev,k))mount(s,o,prev)
 else log(s,'已放入'+title(o)+'。'+(k===4?'从产气容器向它接管，可测集气体积。':k===8?'用「转移」可吸取最多 5 mL 上清液，再送到别处。':vessel(o)?'拖动调整位置，或把下方试剂拖到这里。':'拖到容器上装配。'))
}
function near(s,x,y,skip,fn=()=>true){
 let best=null,dist=1.22
 for(const o of s.ob){
  if(o===skip||!fn(o))continue
  let d=Math.hypot((o.x-x)/70,(o.y-y)/(jar(o)?86:65))
  if(d<dist){best=o;dist=d}
 }
 return best
}
function drop(s,x,y){
 const o=get(s,s.lastNew)
 if(!o)return
 detach(s,o)
 let t=near(s,x,y,o,jar)
 if(o.k>=5&&o.k<=7&&t&&!att(s,t,o.k))mount(s,o,t)
 else {place(s,o,x,y);log(s,title(o)+'已放好，拖动可改变位置。')}
 s.lastNew=0;s.tool=-1
}
function disconnect(s,o){
 if(!o)return
 if(o.to){log(s,'已移去 '+o.id+' → '+o.to+' 号导管。');o.to=0;o.sent=0;o.stream=0;return}
 let q=s.ob.find(b=>b.to===o.id)
 if(q)return disconnect(s,q)
 log(s,'这里没有导管。先选「接管」，从气源拖到接收器。')
}
function pipe(s,o,t){
 if(!jar(o)||!jar(t)&&t?.k!==4)return log(s,'气源必须是容器。可接到另一容器或集气筒。')
 if(t===o)return log(s,'气源与接收器应为两个不同容器。')
 for(let q=t;q;q=get(s,q.to))if(q===o)return log(s,'这会构成回路。给气路留出开放的出口。')
 if(o.to===t.id)return disconnect(s,o)
 const old=o.to
 o.to=t.id;o.sent=0;s.src=0
 log(s,(old?'改接':'已连接')+' '+o.id+' → '+t.id+' 号。'+(t.k===4?'集气筒记录气体体积。':t.m.v>EPS?'先经过接收液，未吸收部分再走后续气路。':'接收器没有液体，先加试剂才能吸收气体。'))
}
function discard(s,o){
 if(!o)return
 plus(s.waste,o.m)
 o.m=blank();eq(o);o.bubble=o.foam=o.flash=o.drip=0
}
function remove(s,o){
 if(!o)return
 detach(s,o);discard(s,o)
 for(let a of s.ob){
  if(a.host===o.id){a.host=0;place(s,a,...freePlace(s,a))}
  if(a.to===o.id){a.to=0;a.sent=0;a.stream=0}
 }
 s.ob=s.ob.filter(a=>a!==o)
 s.sel=0;s.src=0;s.formula=''
 log(s,'已移去'+title(o)+'，内容物计入废弃量。可以撤销。')
}
function mode(s,v){
 s.mode=v;s.tool=-1;s.src=0;s.drag=null
 let o=selected(s)
 if(v===2&&(vessel(o)||o?.k===5)&&o.m.mass>EPS)s.src=o.id
 if(v===3&&jar(o))s.src=o.id
 if(v===4&&[5,6,7].includes(o?.k))s.src=o.id
 s.msg=['点器材看数据，拖到空处移动。配件拖到瓶身可装配。','点一个容器加入所选试剂，或把下方试剂拖到杯中。','先点源容器，再点接收容器。也可以从源拖到目标。','点气源再点接收器，或者拖动接管。重复连接同一对可断开。','先点配件，再点要安装的容器。配件也能直接拖到瓶上。','点器材可移出实验台，点导管箭头可断开。撤销可以还原。'][v]
}
function connectAction(s,a,b){
 if(!a||!b)return
 if(s.mode===2)transfer(s,a,b)
 if(s.mode===3)pipe(s,a,b)
 if(s.mode===4)mount(s,a,b)
 s.src=0
}
function selectPair(s,o){
 if(!o)return
 let a=get(s,s.src)
 if(a&&a!==o)return connectAction(s,a,o)
 s.sel=o.id
 if(s.mode===2&&(!vessel(o)&&o.k!==5||o.m.mass<EPS))return log(s,'转出物不能为空。先向容器添加试剂。')
 if(s.mode===3&&!jar(o))return log(s,'先选择气源容器，再选择接收器。')
 if(s.mode===4&&![5,6,7].includes(o.k))return log(s,'先点独立配件，再点接收它的容器。')
 s.src=o.id;s.msg=title(o)+'已选作起点，请点目标容器。'
}
function pointer(s,key,x,y,phase){
 const type=key[0],i=+key.slice(1)
 if(phase==='down'){
  s.drag=null
  if(type==='g'){s.chart=((s.chart||0)+1)%5;return}
  if(type==='m'){mode(s,i);return}
  if(type==='l'){disconnect(s,get(s,i));return}
  if(type==='a'){s.src=0;return}
  if(type==='r'){s.stock=i;mode(s,1);s.drag={type,i,x,y,x0:x,y0:y,move:false};return}
  if(type!=='o')return
  const o=get(s,i);if(!o)return
  if(s.mode===5){remove(s,o);return}
  if(s.mode===1){return dose(s,host(s,o))}
  s.drag={type,i,x,y,x0:x,y0:y,dx:o.x-x,dy:o.y-y,move:false}
  if(s.mode===0){s.sel=i;s.tool=-1;s.msg=title(o)+'。'+describe(s,o)}
  return
 }
 let g=s.drag
 if(!g)return
 g.x=rnd(x);g.y=rnd(y)
 if(Math.hypot(g.x-g.x0,g.y-g.y0)>9)g.move=true
 const o=g.type==='o'?get(s,g.i):null
 if(o&&g.move&&s.mode===0){detach(s,o);place(s,o,g.x+g.dx,g.y+g.dy)}
 if(phase!=='up')return
 s.drag=null
 if(g.type==='r'){
  if(!g.move)return
  let t=near(s,x,y,null,vessel)
  if(!t)return log(s,'没有落在容器里，未添加试剂。')
  dose(s,t);s.mode=0;return
 }
 if(!o)return
 if(s.mode===0){
  if(g.move&&[5,6,7].includes(o.k)){
   const t=near(s,x,y,o,jar)
   if(t)mount(s,o,t)
   else s.msg=title(o)+'处于独立状态。拖到瓶身上可重新安装。'
  }
  return
 }
 if(g.move){
  let t=near(s,x,y,o,t=>vessel(t)||t.k===4)
  if(!t)return log(s,'没有选到接收器。请拖到另一个容器的中心。')
  connectAction(s,o,t)
 }else selectPair(s,s.src&&o.host&&(s.mode!==2||s.src!==o.id)?host(s,o):o)
}
function change(s,k,v){
 if(k==='tool'||k==='items')return addTool(s,v)
 if(k==='mode')return mode(s,v)
 if(k==='stock'){s.stock=v;mode(s,1);return}
 s[k]=v
}
function tick(s,dt){
 let go=false
 for(let o of s.ob)for(let [k,speed]of [['bubble',.58],['foam',.44],['flash',1.4],['drip',2.6],['stream',.59]]){
  if(o[k]>0){o[k]=Math.max(0,o[k]-dt*speed);if(o[k])go=true}
 }
 if(s.trans){s.trans.v-=dt*1.4;if(s.trans.v<=0)s.trans=null;else go=true}
 s.running=go
}


// SVG is painted from the numerical state and from short-lived visual effects.
const text=(x,y,t,c=K,size=20,anchor='middle')=>'<text x="'+rnd(x)+'" y="'+rnd(y)+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+c+'">'+t+'</text>'
const ln=(x,y,u,v,c=K,w=2,d='')=>'<line x1="'+rnd(x)+'" y1="'+rnd(y)+'" x2="'+rnd(u)+'" y2="'+rnd(v)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+(d||'none')+'"/>'
const rect=(x,y,w,h,fill=W,c='none',r=0)=>'<rect x="'+rnd(x)+'" y="'+rnd(y)+'" width="'+rnd(w)+'" height="'+rnd(Math.max(0,h))+'" rx="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>'
const dot=(x,y,r,fill,c='none')=>'<circle cx="'+rnd(x)+'" cy="'+rnd(y)+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="1.8"/>'
const path=(d,c=K,fill='none',w=2.3)=>'<path d="'+d+'" stroke-linecap="round" stroke-linejoin="round" stroke="'+c+'" fill="'+fill+'" stroke-width="'+w+'"/>'
const hit=(k,data)=>'<g data-hit="'+k+'" style="cursor:pointer">'+data+'</g>'
const offset=(x,y,s)=>'<g transform="translate('+rnd(x)+' '+rnd(y)+')">'+s+'</g>'
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function palette(o){
 const p=o.b.ph
 if(!o.m.ink||p===null)return ['#beddea','无色']
 return p<3.4?['#dd406a','红色']:p<5.5?['#b64a8b','紫红']:p<7.4?['#79549c','紫色']:p<8.2?['#3c6bbe','蓝色']:p<9.6?['#238484','蓝绿']:p<11.8?['#64a756','绿色']:['#bfa93a','黄色']
}
const fillY=o=>o.k===1?39-65*(1-Math.sqrt(1-.84*o.m.v/cap[o.k]))/.6:39-(o.k===8?48:o.k===2?76:84)*o.m.v/cap[o.k]
const width=o=>[50,50,23,27,39,42,40,49,14][o.k]
function glass(o){
 const k=o.k,h=width(o),y=fillY(o)
 const [c]=palette(o)
 let v='',outer='',inside=''
 if(k===0){
  outer='M-62 -50L-50 -39V35Q-50 45 -40 45H40Q50 45 50 35V-50H59'
  inside='M-48 '+y+'H48V35Q48 43 39 43H-39Q-48 43 -48 35Z'
 }else if(k===1){
  outer='M-25 -55H-17V-21L-52 34Q-58 45 -45 45H45Q58 45 52 34L17 -21V-55H25'
  const u=clamp(15+(.63*(y+21)),15,49)
  inside='M-'+u+' '+y+'H'+u+(y< -21?'V-21':'')+'L50 35Q56 43 44 43H-44Q-56 43 -50 35L-'+u+' '+Math.max(-21,y)+'Z'
 }else if(k===2){
  outer='M-29 -54H-23V22A23 23 0 0 0 23 22V-54H29'
  inside='M-21 '+y+'H21V22A21 21 0 0 1 -21 22Z'
 }else if(k===3){
  outer='M-36 -62L-27 -53V40H27V-62H32'
  v+=rect(-44,40,88,9,W,K,2)
  inside='M-25 '+y+'H25V39H-25Z'
 }else if(k===4){
  const Y=35-76*o.m.ct*VM/cap[4]
  v+=rect(-38,-52,76,96,W,K,4)+rect(-36,Y,72,42-Y,'#e4f0f0')
  v+=path('M-9 44V53H9V44')+rect(-35,Y-6,70,7,K)
  v+=ln(0,-72,0,Y-6,K,5)+ln(-25,-72,25,-72,K,4)
  v+=seq(6,j=>ln(-38,35-j*15.2,-25,35-j*15.2,G))
  v+=rect(-54,4,108,28,W,L,5)+text(0,25,fmt(o.m.ct*VM,1)+' mL',A)
  return v
 }else if(k===8){
  v+=rect(-16,-55,32,35,O,K,10)
  outer='M-13 -24H13V28L4 40V54H-4V40L-13 28Z'
  inside='M-11 '+(y-10)+'H11V27L2 39V51H-2V39L-11 27Z'
 }
 v+=path(outer,'none',W)
 if(o.m.v>EPS){
  let alpha=o.m.ink?Math.min(.93,.28+1.72*Math.sqrt(o.m.ink/o.m.v)):.93
  v+='<g opacity="'+rnd(alpha)+'">'+path(inside,'none',c)+'</g>'
 }
 v+=path(outer)
 if(k===0||k===3)v+=seq(9,i=>ln(-h,-38+8.4*i,-h+(i%2?9:17),-38+8.4*i,G))
 if(k===8)v+=seq(5,i=>ln(-13,22-9*i,-6,22-9*i,G))
 let w=h-(k===2?10:7)
 if(o.m.sand>EPS)v+=seq(clamp(Math.ceil(o.m.sand/6),4,32),j=>{
  let Y=37-(j%3)*3.2
  if(o.foam&&o.m.v>EPS)Y-=o.foam*Math.max(0,Y-y-3)*((j*47)%39/39)
  return dot((-1+((j*73)%31)/15)*(k===1?Math.min(21,w):w),Y,3,'#c99c5c','#976f37')
 })
 if(o.b.p>EPS){
  let n=clamp(Math.ceil(o.b.p*MM*1.8),5,36)
  if(o.foam>.2&&o.m.v>EPS)v+='<g opacity="'+rnd(.44*o.foam)+'">'+path(inside,'none',W)+'</g>'
  v+=seq(n,j=>{
   let x=(-1+((j*29)%37)/18)*w,Y=38-(j%4)*2.6
   if(o.foam&&o.m.v>EPS)Y-=o.foam*Math.max(0,Y-y-3)*((j*47)%39/39)
   if(k===1)x=clamp(x,-Math.max(10,23+.58*Y),Math.max(10,23+.58*Y))
   return dot(x,Y,2.7,W,'#89989a')
  })
 }
 if(o.bubble>0&&o.m.v>EPS&&k!==8)v+=seq(11,i=>{
  let x=(.5-((i*7)%11)/11)*Math.min(43,w*1.7),f=((1-o.bubble)*(2+i%3*.36)+i*.74)%1
  return dot(x,33-f*Math.max(12,30-y),2+i%3,W,B)
 })
 if(o.drip>0){
  let x=k===1?0:7,Y=-85+(1-o.drip)*(y+65),c=colors[o.color]
  v+=path('M'+x+' '+Y+'q-12 15 0 15q12 0 0 -15',c,o.color===6?c:'#d4e8ed')
 }
 return v
}
function device(s,o){
 const t=get(s,o.host),k=o.k
 let v=''
 if(k===5){
  v+=path('M-37 -22H37L6 12V50H-6V12Z',K,W)+path('M-29 -18L0 12L29 -18',G,'none',2)
  if(o.m.mass>EPS){
   let h=Math.min(22,7+Math.sqrt(o.m.mass))
   v+=path('M-'+h+' '+(12-h)+'Q0 '+(-h)+' '+h+' '+(12-h)+'L0 12Z',G,o.m.sand>0?'#dbc495':'#edf2f0')
  }
  v+=text(0,-32,t?(o.m.mass>EPS?fmt(o.m.mass,1)+' mg':'过滤'):N[k],o.flash?O:K,19)
 }else if(k===6){
  let shift=t?clamp(t.x-o.x,-30,30):0
  if(t)v+=path('M0 10L'+shift+' 37V130',K,'none',7)+path('M0 10L'+shift+' 37V130',W,'none',3)
  else v+=rect(-4,12,8,47,W,K,3)
  v+=rect(shift-6,t?117:51,12,13,G,K,2)
  v+=rect(-39,-22,78,39,W,A,5)+text(0,4,t&&t.b.ph!==null?t.b.ph.toFixed(2):'—',A,22)+text(0,-32,t?'pH':N[k],K,19)
 }else if(k===7){
  v+=rect(-58,-21,116,10,'#edf2f0',K,3)+rect(-51,-10,102,36,W,K,6)
  v+=text(0,15,t?fmt(t.m.mass/1000,3)+' g':'0 g',A,19)
 }
 return v
}
function apparatus(s,o){
 const k=o.k,hot=s.sel===o.id||s.src===o.id,mnt=!!o.host,h=o.host?k===7?44:81:151
 let w=mnt?(k===7?120:77):k===8?93:128
 let top=mnt?k===7?-19:-49:-69
 let v=rect(-w/2,top,w,h,hot?'#e5f3ee':'transparent',hot?A:'none',8)
 if(k<5||k===8)v+=glass(o);else v+=device(s,o)
 const wgt=att(s,o,7),probe=att(s,o,6),funnel=att(s,o,5)
 if(!mnt){
  let label=title(o)
  if(k===5)label=o.id+'号漏斗'
  v+=text(0,wgt?117:k===4?82:73,label,hot?A:K,19)
  if(vessel(o)&&!probe&&!funnel&&o.m.v>EPS){
   const label=fmt(o.m.v,1)+' mL'
   v+=rect(-46,-88,92,27,W,L,5)+text(0,-68,label,hot?A:G,19)
  }
 }
 return offset(o.x,o.y,hit('o'+o.id,v))
}
function channel(s,o,t){
 const start=o.x+8,end=t.x-(t.k===4?0:12),sign=end<start?-1:1
 let yA=o.y-50,yB=t.k===4?t.y+49:t.y-52
 let h=Math.max(93,Math.min(yA,t.y-62)-58),mid=(start+end)/2
 if(Math.abs(start-end)<78){
  mid=start>446?Math.min(start,end)-76:Math.max(start,end)+76
 }
 const vPath=t.k===4
 const pts=Math.abs(start-end)<78?[[start,yA],[start,h],[mid,h],[mid,t.y+54],[end,t.y+54],[end,yB]]:[[start,yA],[start,h]].concat(vPath?[[end-61*sign,h],[end-61*sign,t.y+54],[end,t.y+54],[end,yB]]:[[end,h],[end,yB]])
 const d=pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('')
 let v=path(d,K,'none',9)+path(d,W,'none',5)
 if(o.stream){
  let lengths=pts.slice(1).map(([x,y],i)=>Math.abs(x-pts[i][0])+Math.abs(y-pts[i][1])),l=lengths.reduce((a,b)=>a+b,0)
  v+=seq(6,i=>{
   let id=0,f=(((1-o.stream)*1.5+i/6)%1)*l
   while(id<lengths.length-1&&f>=lengths[id])f-=lengths[id++]
   let a=pts[id],b=pts[id+1],p=f/(lengths[id]||1)
   return dot(a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p,3,A)
  })
 }
 return v+hit('l'+o.id,rect(mid-36,h-21,72,42,'transparent')+rect(mid-33,h-15,66,30,W,A,6)+text(mid,h+7,o.id+'→'+t.id,A,19))
}
function bottle(i){
 let c=colors[i]
 return path('M-9 -19H9V-10L18 -4V14H-18V-4L-9 -10Z',K,W)+rect(-10,-24,20,9,c,K,1)+rect(-16,0,32,12,i===6?c:i===8?'#e7c79b':'#cde2ed')+ln(-9,1,-9,8,W)
}
function rack(s){
 return seq(9,i=>{
  let x=36+i*66,selected=s.stock===i&&s.mode===1
  return offset(x,474,hit('r'+i,rect(-31,-29,62,75,selected?'#e4f5f0':W,selected?A:L,6)+bottle(i)+text(0,39,short[i],selected?A:K,19)))
 })
}
function indicator(s){
 const o=selected(s),d=s.drag
 if(d?.move&&d.type==='r')return '松开加到容器中'
 if(s.mode===1)return Re[s.stock]+'　'+(s.stock===8?s.dose*10+' mg':s.dose+' mL')+'　点容器加入'
 if(s.mode===2)return (s.src?s.src+'号 → 点接收器':'点源或拖向目标')+'　'+(s.quantity?'尽量倒完':s.dose+' mL')
 if(s.mode===3)return s.src?s.src+'号气源 → 点接收器':'从气源拖到接收器'
 if(s.mode===4)return s.src?'已选'+s.src+'号，点目标容器':'配件 → 容器'
 if(s.mode===5)return '点器材移除 · 点箭头拆管'
 return o?title(o)+(vessel(o)?'　'+fmt(o.m.v)+' / '+cap[o.k]+' mL':'　已选中'):'拖入仪器，自由组合'
}
function drawScene(s){
 let svg=hit('a',rect(0,0,600,530,W))+seq(M.length,i=>hit('m'+i,rect(i*99+5,4,94,47,s.mode===i?A:W,s.mode===i?A:L,7)+text(i*99+52,35,M[i],s.mode===i?W:K,21)))
 svg+=text(268,79,indicator(s),s.mode===5?O:A,20)
 svg+=hit('g',rect(498,56,97,39,s.chart?'#e8f4ee':W,A,5)+text(546,82,['作图','pH','固体','逸气','收图'][s.chart||0],A))
 if(!s.ob.length)svg+=rect(28,126,544,260,'#f9fbfa',L,9)+text(300,204,'从上栏拖入一件仪器',A,25)+text(300,254,'把下方试剂拖进容器，观察变化。',K)+text(300,295,'向杯中转移液体前，试试先装上漏斗。',G,19)
 for(let o of s.ob)if(o.to&&get(s,o.to))svg+=channel(s,o,get(s,o.to))
 let order=s.ob.filter(a=>!a.host)
 if(s.sel)order.sort((a,b)=>(a.id===s.sel)-(b.id===s.sel))
 for(let o of order){
  svg+=apparatus(s,o)
  if(o.to)svg+=ln(o.x+8,o.y-52,o.x+8,o.y-38,G,5)
  if(jar(o)&&s.ob.some(a=>a.to===o.id))svg+=ln(o.x-12,o.y-57,o.x-12,o.y+32,G,6)+ln(o.x-12,o.y-57,o.x-12,o.y+32,W,2)
  for(let a of s.ob)if(a.host===o.id)svg+=apparatus(s,a)
 }
 if(s.trans){
  let {a,b,v}=s.trans,u=get(s,a),t=get(s,b)
  if(u&&t){
   let x=(1-v)*t.x+v*u.x,y=(1-v)*t.y+v*u.y-53
   svg+=ln(u.x,u.y-53,t.x,t.y-53,B,2,'4 6')+dot(x,y,7,B,W)
  }
 }
 svg+=rack(s)
 let g=s.drag
 if(g?.move){
  if(g.type==='r')svg+=offset(clamp(g.x,28,572),clamp(g.y-32,43,480),'<g transform="rotate(-75)">'+bottle(g.i)+'</g>')
  else if(s.mode>1)svg+=ln(g.x0,g.y0,g.x,g.y,A,3,'6 4')+dot(g.x,g.y,8,A,W)
 }
 if(s.chart)svg+=historyPanel(s)
 return svg
}
function historyPoint(s,o){
 return [o.b.ph,rnd((o.k===4?0:o.b.p*MM)+o.m.sand,6),rnd(s.out,8),rnd(o.m.mass/1000,7),rnd(o.m.v,6),rnd(o.sent,7)]
}
function mark(s,reset=false){
 let changed=false
 for(let o of s.ob){
  if(!vessel(o)&&o.k!==4&&o.k!==5)continue
  const y=historyPoint(s,o)
  if(reset||!o.trace){o.trace=[[0,...y]];continue}
  const a=o.trace[o.trace.length-1]
  if(y.some((v,j)=>v!==a[j+1]))changed=true
 }
 if(!changed)return
 for(let o of s.ob)if(o.trace){
  let t=o.trace[o.trace.length-1][0]+1
  o.trace.push([t,...historyPoint(s,o)])
  if(o.trace.length>24)o.trace.shift()
 }
}
function historyPanel(s){
 let obj=selected(s),o=obj?.k===5?obj:host(s,obj),c=s.chart
 let v=rect(6,530,588,168,'#fbfcfb',L,8)
 if(!o?.trace?.length)return v+text(300,613,'先选一件有读数的仪器。',G)
 let labels=['','pH','固体 / mg','逸出 CO₂ / mmol','净质量 / g'],a=o.trace
 const max=c===1?14:Math.max(.001,...a.map(q=>q[c]||0)),x=j=>86+470*j/Math.max(6,a.length-1),y=n=>660-n/max*76
 let color=c===3?O:A
 v+=text(24,561,(c===3?'全台':title(o))+' · '+labels[c],K,20,'start')+text(571,561,'横轴为操作序号',G,19,'end')
 v+=ln(86,581,86,660,G)+ln(86,660,566,660,G)+ln(86,584,566,584,L,2,'5 6')+text(77,590,fmt(max,max<1?3:1),G,19,'end')+text(77,662,'0',G,19,'end')
 for(let j=0;j<a.length;j++){
  let t=a[j]
  if(t[c]!==null){
   if(j&&a[j-1][c]!==null)v+=ln(x(j-1),y(a[j-1][c]),x(j),y(t[c]),color,2.6)
   v+=dot(x(j),y(t[c]),j===a.length-1?6:4,color,W)
  }
  if(j===0||j===a.length-1||j%Math.ceil(a.length/6)===0&&j<a.length-2)v+=text(x(j),686,t[0],G,19)
 }
 if(c===1&&a.every(t=>t[1]===null))v+=text(318,631,'此处还没有可测溶液。',G)
 return v
}


const cases=[
 ['气体检验','gas','基础　少量、过量 CO₂ 通入石灰水，为什么出现相反现象？'],
 ['空台自建','empty','任选容器和部件。能否设计一个让两杯颜色不同的对照实验？'],
 ['双杯对照','color','对照　两杯都加小苏打水，哪一杯产生 CO₂？控制哪些量才公平？'],
 ['沉淀过滤','filter','变式　把滤纸拆掉再转移，比较接收杯的固体质量。'],
 ['质量守恒','mass','二轮　反应后秤的示数减小，少掉的质量去了哪里？'],
 ['气路改接','series','二轮　把集气筒直接接到气源，读数和串过吸收液有何区别？']
]
function start(key='gas'){
 let s=state(),a,b,c
 s.caseId=key;s._case=cases.findIndex(q=>q[1]===key)
 if(key==='gas'||key==='series'){
  let multi=key==='series'
  a=make(s,1,multi?99:150,280);b=make(s,0,multi?307:450,280)
  dose(s,a,2,20);dose(s,b,5,40);pipe(s,a,b)
  if(multi){c=make(s,4,499,280);pipe(s,b,c)}
  else mount(s,make(s,6),b)
  s.stock=1;s.sel=a.id;s.dose=1
  s.msg=multi?'1号装小苏打水，2号装稀石灰水，3号为空集气筒。给1号加白醋，再换成直连。':'1号有 20 mL 小苏打水，2号有 40 mL 稀石灰水。把白醋拖进1号，逐份添加观察右杯。'
 }else if(key==='color'){
  a=make(s,0,144,266);b=make(s,0,456,266)
  for(let t of [a,b]){dose(s,t,0,8);dose(s,t,6,1)}
  dose(s,a,1,5);dose(s,b,0,5)
  mount(s,make(s,6),a);mount(s,make(s,6),b)
  s.sel=a.id;s.stock=2;s.dose=5
  s.msg='两杯都有水和甘蓝汁，1号另加 5 mL 白醋，2号另加等量水。点「各杯同加」再比较。'
 }else if(key==='filter'){
  a=make(s,0,148,278);b=make(s,1,445,278)
  dose(s,a,4,20);dose(s,a,3,20);mount(s,make(s,5),b)
  s.sel=a.id;s.quantity=1;s.mode=2;s.src=a.id
  s.msg='1号混合了各 20 mL 的氯化钙液和纯碱液。直接点2号，把混合液倒入过滤漏斗。'
 }else if(key==='mass'){
  a=make(s,1,146,256);b=make(s,3,452,256)
  dose(s,a,2,20);dose(s,b,1,20);mount(s,make(s,7),a);mount(s,make(s,7),b)
  s.sel=b.id;s.quantity=1;s.mode=2;s.src=b.id;s.inspect=2
  s.msg='1号有小苏打水，2号有稀白醋。先记下净质量，再点1号合并，比较两秤之和。'
 }else{s.msg='点上方器材或把它拖进图中。可以放入同类器材，随时改装。'}
 s.events=[];s.formula='';s.running=false
 for(let o of s.ob)o.drip=o.bubble=o.foam=o.stream=o.flash=0
 mark(s,true)
 return s
}
function action(s,k){
 if(cases.some(q=>q[1]===k)){Object.assign(s,start(k));return}
 const obj=selected(s),o=host(s,obj)
 if(k==='dose'||k==='one')return dose(s,o,s.stock,k==='one'?.1:s.dose)
 if(k==='all'){
  const ar=s.ob.filter(jar)
  if(!ar.length)return log(s,'请先放入液体容器。')
  if(ar.some(t=>s.stock!==8&&t.m.v+s.dose>cap[t.k]+EPS||s.stock===8&&t.m.sand+s.dose*10>1000))return log(s,'至少一个容器的余量不足，各杯都未加样。')
  for(let t of ar)dose(s,t)
  s.sel=o?.id||ar[0].id
  return log(s,'已向 '+ar.length+' 个容器分别加入'+Re[s.stock]+' '+(s.stock===8?s.dose*10+' mg':s.dose+' mL')+'。')
 }
 if(k==='pipe')return mode(s,3)
 if(k==='pour')return mode(s,2)
 if(k==='unlink')return disconnect(s,o)
 if(k==='remove')return remove(s,obj)
 if(k==='clear'&&obj){
  discard(s,obj);s.formula=''
  return log(s,title(obj)+'已清空。原内容物全部移到废弃记录中。')
 }
 if(k==='detach'&&obj?.host){
  detach(s,obj);place(s,obj,...freePlace(s,obj))
  return log(s,title(obj)+'已经取下。')
 }
 if(k==='shake'&&vessel(o)){
  if(o.b.p<=EPS&&!o.m.sand)return log(s,'没有可见的沉降固体。')
  pulse(s,o,'foam');return log(s,'搅动形成悬浊液，静置后沉降。转移时可选摇匀或只取上清液。')
 }
 if(k==='next'){
  const i=s.ob.findIndex(x=>x.id===s.sel)
  let a=s.ob[(i+1)%s.ob.length]
  if(a){s.sel=a.id;s.mode=0;s.src=0;log(s,title(a)+'。'+describe(s,a))}
 }
}
function inventory(s){
 const total=blank()
 for(const o of s.ob)plus(total,o.m)
 return total
}
function describe(s,obj){
 if(!obj)return '选中器材可查看读数。'
 if(obj.k===5)return (obj.host?'装在'+obj.host+'号。':'未安装。')+'滤渣 '+fmt(obj.m.mass)+' mg，包含砂 '+fmt(obj.m.sand)+' mg。'
 if(obj.k===4)return '已收集 '+fmt(obj.m.ct,3)+' mmol CO₂，按 25 ℃、1 atm 估算。'
 if(!vessel(obj)&&!obj.host)return '拖到容器上即可测量。'
 let o=host(s,obj)
 if(!o.m.mass)return '空容器，可添加试剂。'
 let a=[]
 if(o.m.v>EPS)a.push(fmt(o.m.v)+' mL '+palette(o)[1]+'液体，pH ≈ '+o.b.ph.toFixed(2))
 if(o.b.p>EPS)a.push('含 CaCO₃ 固体 '+fmt(o.b.p*MM)+' mg')
 if(o.m.sand)a.push('含砂 '+fmt(o.m.sand)+' mg')
 if(o.to)a.push('到'+o.to+'号已输送 '+fmt(o.sent,3)+' mmol CO₂')
 return a.join('，')+'。'
}
function readings(s,obj){
 let o=host(s,obj)
 if(s.inspect===2||!o){
  let v=inventory(s)
  return [['总加入',fmt(s.input.mass/1000,4)+' g'],['台上净质量',fmt(v.mass/1000,4)+' g'],['逸出 CO₂',fmt(s.out*MGAS,2)+' mg'],['废弃物',fmt(s.waste.mass,2)+' mg']]
 }
 if(obj.k===5)return [['滤纸 '+obj.id,fmt(obj.m.mass)+' mg'],['碳酸钙',fmt(obj.b.p*MM)+' mg'],['砂粒',fmt(obj.m.sand)+' mg'],['安装位置',o===obj?'未装':o.id+'号']]
 if(o.k===4)return [['集气筒 '+o.id,fmt(o.m.ct*VM)+' mL'],['气体物质的量',fmt(o.m.ct,3)+' mmol'],['净质量',fmt(o.m.mass)+' mg'],['剩余容量',fmt(cap[4]-o.m.ct*VM)+' mL']]
 if(!vessel(o))return [['器材',N[o.k]],['安装位置','尚未连接']]
 if(s.inspect===1){
  if(!o.m.v)return [['容器',o.id+'号'],['状态','无液体']]
  return [['Ca²⁺',fmt(o.b.ca*1000)+' mM'],['CO₃²⁻',fmt(o.b.co*1000)+' mM'],['HCO₃⁻',fmt(o.b.bi*1000)+' mM'],['CO₂(aq)',fmt(o.b.free*1000)+' mM']]
 }
 if(s.inspect===3)return [['气路',o.id+' → '+(o.to||'空气')],['管内累计',fmt(o.sent,3)+' mmol'],['全台逸出',fmt(s.out,3)+' mmol'],['可见固体',fmt(o.m.sand+o.b.p*MM)+' mg']]
 return [[o.id+'号体积',fmt(o.m.v)+' mL'],['pH 估计',o.b.ph===null?'—':o.b.ph.toFixed(2)],['固体',fmt(o.m.sand+o.b.p*MM)+' mg'],['净质量',fmt(o.m.mass/1000,3)+' g']]
}
const explain=[
 '用「移动」点选仪器。拖动容器会带动其附件，单独拖动附件即可拆下。接管时，箭头从气源指向接收器。点击箭头可断开。',
 '先选择转出容器，再用「转移」点接收容器。漏斗带理想滤纸，只有进入该漏斗的固体会被截留。可把滤渣转到其他杯中，滴管只取上清液。',
 '稀白醋、小苏打水和食盐水按 0.10 mol/L，纯碱液、氯化钙液按 0.050 mol/L，稀石灰水按 0.0020 mol/L。指示剂示色近似，忽略其酸碱贡献。一份砂量按刻度的十倍毫克计。',
 '仅供屏幕探究。取 25 ℃ 理想溶液，用电荷守恒、乙酸和碳酸平衡及 CaCO₃ 溶度积求近似 pH。忽略络合、活度和体积收缩。mM 表示 mmol/L。',
 '用 4 mmol/L 作本模型溶解 CO₂ 的逸气阈值，超过部分立即沿箭头通过下一杯。忽略装置残气和气路阻力。阈值为演示设定，气量不代表真实实验产率。',
 '假设储液密度均为 1 g/mL。取 1 mmol CO₂ 质量 44.01 mg，1 mmol 碳酸钙质量 100.09 mg。对比加入量与台上净质量、逸出气体和废弃物质量之和时，先统一单位。'
]
function controls(s,obj){
 let o=host(s,obj)
 return [
  ['section','first','加样与转移',true],
  ['choose','stock','试剂',Re],
  ['range','dose',s.stock===8?'砂量刻度（每格 10 mg）':'单次加样或转移',1,25,1,s.stock===8?' 格':' mL'],
  ['button','dose',s.stock===8?'加砂 '+s.dose*10+' mg':'加 '+s.dose+' mL',!vessel(o)],
  ['button','one',s.stock===8?'加砂 1 mg':'滴加 0.1 mL',!vessel(o)],
  ['button','all','各杯同加',!s.ob.some(jar)],
  ['choose','quantity','转移量',['按刻度','尽量倒完']],
  ['choose','take','转移方式',['摇匀转移','只取上清液']],
  ['button','pour','转移到…',!obj],['button','shake','搅动',!vessel(o)],
  ['section','devices','选取和拆改',false],
  ['tools','items','添加一件',N],
  ['button','next','切换选中',!s.ob.length],['button','detach','取下配件',!obj?.host],
  ['button','unlink','断开导管',!o],['button','clear','清空内容',!obj?.m.mass],
  ['button','remove','移走选中器材',!obj],
  ['section','metrics','测量与模型',true],
  ['choose','inspect','读数',['当前','离子','总质量','气路']],
  ['choose','chart','随操作作图（最近 24 次）',['关闭','pH','固体质量','全台逸气','净质量']],
  ['choose','guide','查看原理或操作',['装配','分离','试剂表','溶液平衡','气路假设','称量','最近操作','二轮思考']]
 ]
}
const prompts={
 gas:'二轮思考　右杯第一次和最后一次都澄清，成分是否相同？依次点右杯、作图、固体，再逐次加入白醋。沉淀先增后减，末态有溶解的钙离子和碳酸氢根。',
 filter:'二轮思考　沉淀被截留后，滤液中的钙离子浓度会降到零吗？点接收器，再切换「离子」读数。滤纸只能截留固体，不能移除溶解的离子。',
 mass:'二轮思考　改把气源接到集气筒再混合。对照两次全台质量变化，先确认秤是否把集气筒算在内，再解释差值。',
 color:'二轮思考　比较前先控制两杯溶液的体积、指示剂用量及加入的小苏打质量。两杯可能颜色相近，但产气量不同。如何用第二条证据区别它们？',
 series:'二轮思考　用相同体积的白醋，比较直接收集和经过石灰水后的读数。差值对应吸收液留下的气体。为什么只读集气筒不能判断产气总量？',
 empty:'二轮思考　搭建两组装置，只改变其中一个条件。提前选好测量项目，用「记一组」保存起点和终点。'
}
Lab.add({
 id:'chembench',title:'自由化学实验台',sub:'chem',height:530,manual:true,editor:true,
 ask:'改变装置或试剂，观察发生了什么',
 hint:'从上方拖入仪器，从下方拖入试剂。接管或转移时，按先后顺序点两个容器，或从一个拖到另一个。',
 pattern:/实验|变化与证据|离子反应|质量守恒|酸碱|二氧化碳|碳单质|碳和碳的氧化物|分离|沉淀|溶液|电离|水解|单元 盐|酸和碱|走进化学世界|化学方程式/,
 cases,init:()=>start(),
 pointer(s,k,x,y,p){pointer(s,k,x,y,p);if(p!=='move')mark(s)},
 change(s,k,v){change(s,k,v);mark(s)},
 action(s,k){action(s,k);mark(s)},tick,drop,
 refs:[
 ['英国皇家化学会 · 石灰水及过量二氧化碳','https://edu.rsc.org/experiments/separating-salts-from-seawater/484.article'],
 ['美国化学会 · 指示剂与二氧化碳','https://www.acs.org/education/whatischemistry/adventures-in-chemistry/experiments/lose-blues-co2.html'],
 ['OpenStax · 弱酸电离常数','https://openstax.org/books/chemistry/pages/h-ionization-constants-of-weak-acids'],
 ['多伦多大学 · 溶度积与沉淀','https://chem.libretexts.org/Courses/University_of_Toronto/UTSC%3A_First-Year_Chemistry_Textbook_%28Fall_2025%29/16%3A_Solubility_and_Complex-Ion_Equilibria/16.01%3A_Solubility_Product_Constant_Ksp'],
 ['LibreTexts · 碳酸平衡与总无机碳','https://chem.libretexts.org/Bookshelves/General_Chemistry/Chem1_%28Lower%29/13%253A_Acid-Base_Equilibria/13.06%253A_Applications_of_Acid-Base_Equilibria'],
 ['LibreTexts · 重力过滤','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/01%3A_General_Techniques/1.05%3A_Filtering_Methods/1.5C%3A_Gravity_Filtration']
 ],
 draw(s){
  const obj=selected(s)
  return {svg:drawScene(s),height:s.chart?704:530,kit:['烧杯','锥形瓶','试管','量筒','集气筒','漏斗','pH 计','天平','滴管'],status:s.msg,
   read:readings(s,obj),controls:controls(s,obj),formula:equations(s),
   note:(obj?title(obj)+'　'+describe(s,obj)+' ':'')+(s.guide===6?(s.events.length?'最近四步，由新到旧　'+s.events.join('　'):'还没有操作记录。'):s.guide===7?prompts[s.caseId]:explain[s.guide])}
 }
})
})()

