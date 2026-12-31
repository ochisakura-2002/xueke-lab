;(function(){
'use strict'
const {sin,cos,abs,hypot,max,min,PI,round}=Math,green='#086d63',ink='#172d30',red='#ac472d',blue='#285e92',gray='#5c7677',fade='#bccfca'
const f=(x,n=3)=>+x.toFixed(n),fmt=(x,u='')=>x==null||!Number.isFinite(x)?'—':(x&&abs(x)<.001?(abs(x)<1e-9?'0':x.toExponential(1)):f(x))+' '+u,cl=(v,l,h)=>max(l,min(h,v)),rad=PI/180
const group=(x,y,z,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+z+'</g>'
const line=(x,y,a,b,c=ink,w=2.5,d='none')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+d+'"/>'
const txt=(x,y,t,c=ink,n=18,align='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+n+'" text-anchor="'+align+'">'+t+'</text>'
const box=(x,y,w,h,c=fade,b='white',r=5,z=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke="'+c+'" fill="'+b+'" rx="'+r+'" stroke-width="'+z+'"/>'
const dot=(x,y,r,c=ink,b='white',w=2.4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+b+'" stroke-width="'+w+'"/>'
const hit=(k,z)=>'<g data-hit="'+k+'">'+z+'</g>',path=(d,c,w=2.5)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>'
const arrow=(x,y,a,b,c,w=2.4)=>{let n=hypot(a,b);if(n<.01)return '';let k=min(.5,10/n),u=x+a,v=y+b;return line(x,y,u,v,c,w)+line(u,v,u-a*k+b*k*.48,v-b*k-a*k*.48,c,w)+line(u,v,u-a*k-b*k*.48,v-b*k+a*k*.48,c,w)}
const seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join(''),rng=(k,t,l,h,a=1,u='')=>['range',k,t,l,h,a,u],btn=(k,t,d=false)=>['button',k,t,d],sel=(k,t,...x)=>['choose',k,t,x]
function field(){
 return hit('field',box(6,4,588,344,fade,'#fbfcf9',7)+seq(11,i=>line(50+i*50,6,50+i*50,347,'#e7edea',1))+seq(6,i=>line(7,50+i*50,593,50+i*50,'#e7edea',1)))
}
function graph(s,name){
 const rows=s.rows,T=max(2,s.t),t0=max(0,T-6),vals=rows.map(r=>r[1]),lo=min(0,...vals),hi=vals.some(t=>t!==0)?max(0,...vals,lo+1e-12):1,X=t=>76+485*cl((t-t0)/(T-t0),0,1),Y=v=>470-73*(v-lo)/(hi-lo)
 let z=txt(19,374,name,ink,18,'start')+txt(577,374,fmt(s.t,'s'),green,18,'end')+line(76,391,76,471,gray,1.5)+line(76,Y(0),565,Y(0),gray,1.5)
 let v=x=>abs(x)>1e4||x&&abs(x)<.01?x.toExponential(1):f(x,abs(x)>10?1:3)
 z+=txt(69,401,v(hi),gray,15,'end')+txt(69,471,v(lo),gray,15,'end')+txt(78,495,f(t0,2)+' s',gray,16)+txt(555,495,f(T,2)+' s',gray,16)
 if(rows.length){let d=rows.map(([t,q],i)=>(i?'L':'M')+f(X(t),1)+' '+f(Y(q),1)).join(' ');z+=path(d,green,2.6)+dot(X(s.t),Y(vals.at(-1)),4,red,red)}
 else z+=txt(310,431,'点开始，记录所选量',gray,19)
 return z
}
function sample(s,v){if(!Number.isFinite(v))return;s.rows.push([f(s.t,5),v]);while(s.rows.length>450||s.rows[0][0]<s.t-6)s.rows.shift()}
function setSel(s,p){s.sel=p?p.id:-1;s.pick=s.parts.indexOf(p);if(p)for(let [k,v]of Object.entries(p))if(typeof v==='number')s['p_'+k]=f(v,4)}
const get=(s,id=s.sel)=>s.parts.find(p=>p.id===id),reset=(s,v)=>{for(let k in s)delete s[k];Object.assign(s,v)}
const syl=['普通高中物理课程标准 · 学生必做实验','https://www.pep.com.cn/xw/zt/rjwy/gzkb2020/202205/P020220517520664858048.pdf#page=52']
const C=['移动','接线','电池','开关','电阻','滑变','灯泡','电流表','电压表','拆除','电容','电感','交流源','光敏','热敏','电动机','电阻箱','多用表','接线柱']
const Cname=p=>C[p.k]+p.id
// Lumped resistive filament with thermal storage, conductive and net radiative losses.
// https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance
// https://openstax.org/books/university-physics-volume-2/pages/1-summary
// DC motor: back EMF K*omega, torque K*i. SI units for K, torque and angular speed.
// https://ctms.engin.umich.edu/CTMS/index.php?example=MotorSpeed&section=SystemModeling
function filament(p){
 const T=p.kelvin??293
 return p.r*(1+.0045*(T-293))/(1+.0045*(2300-293))
}
const radiate=(T,p)=>5.670374419e-8*(p.surface??.5)*1e-6*(T**4-293**4)+.00002*(T-293)
function electroThermal(p,d,dt){
 if(p.k===6&&p.thermal){
  // Backward heat losses keep the step stable when the radiative time scale falls.
  const old=p.kelvin??293,h=dt*1000/p.heatC
  let T=old
  for(let n=0;n<7;n++){
   const loss=radiate(T,p),slope=4*5.670374419e-8*p.surface*1e-6*T**3+.00002
   T=max(293,T-(T-old-h*((d.P||0)-loss))/(1+h*slope))
  }
  p.kelvin=T
 }
 if(p.k===15&&p.drive){
  const prev=p.omega||0,b=p.load*.001,J=p.inertia*.001
  p.omega=(prev+dt*p.K*(d.i||0)/J)/(1+dt*b/J)
  p.angle=((p.angle||0)+dt*(prev+p.omega)/2)%(2*PI)
 }
}
function cp(s,k,x,y,d={}){
 const p={id:++s.serial,k,x,y,rot:0,v:0,i:0,sw:1,r:10,u:6,ri:.1,tap:50,cap:20,L:2,hz:1,illum:50,temp:25,mode:0,...d}
 if(k===7&&d.r==null)p.r=.02
 if((k===8||k===17)&&d.r==null)p.r=100000
 if(k===5&&d.r==null)p.r=40
 if(k===6)Object.assign(p,{thermal:1,kelvin:293,heatC:.15,surface:.5})
 if(k===15){Object.assign(p,{drive:1,omega:0,angle:0,K:.04,inertia:.2,load:.3});if(d.u==null)p.u=3}
 s.parts.push(p);return p
}
const cc=[
 ['伏安测阻','电压表跨在待测电阻两端。改变滑片位置，电流表示数是否包含电压表的电流？'],
 ['空白接线','将元件拖到空白处。依次点两个圆端接线。导线交叉处不相通，分支可共用同一端子。'],
 ['串联分压','改变其中一个电阻，比较两端电压之和与电池端电压。'],
 ['并联分流','比较干路与支路的电流。点开关，观察两条支路的变化。'],
 ['测灯功率','调节滑变，让灯两端恰为 2.5 V，再点灯读取功率。点开始观察升温，也可以切回定阻。'],
 ['欧姆定律','固定电阻，调电源电压并记下各组 U、I。想换电阻，怎样保持其电压不变？'],
 ['电动势内阻','调节滑动变阻器，用两组路端电压和电流估测内阻。为何 U–I 图线向下倾斜？'],
 ['电路故障','点开关闭合，观察哪盏灯不亮。试着拆除绕过灯泡的那根线。'],
 ['电容充放','点击开始，充电后点开关断开电源。放电支路中的电流方向发生了什么变化？'],
 ['线圈自感','线圈电流能突变吗？开始后点开关断开电源，观察线圈与并联电阻。'],
 ['交流振荡','修改交流频率，在同一电压峰值下观察串联 RLC 电路的电流振幅。'],
 ['光敏控制','光照增强时，光敏电阻和固定电阻分到的电压怎样变？'],
 ['热敏测温','改变温度，观察负温度系数热敏电阻的阻值与路端电流。'],
 ['电动机','点开始，观察转速升高时反电动势和电流如何变化。增大负载再比较。'],
 ['滑变分压','滑片接在第三端，移动滑片时负载电压怎样变化？'],
 ['电桥平衡','改变左上臂的阻值，使两支路的中点等电势。桥臂电流为零代表什么？'],
 ['电流表内接','电压表跨过电流表和电阻。用两表示数求电阻，会偏大还是偏小？']
].map(([t,q],i)=>[t,'c'+i,q])
function cinit(n=0){
 let s={parts:[],wires:[],serial:0,tool:0,sel:-1,pick:0,t:0,rows:[],running:false,_case:n,view:0,labels:1,pin:null,msg:'',wsel:-1}
 if(n===1)return s
 const add=(...a)=>cp(s,...a),wire=(p,q,i=p===e?0:1,j=q===e?1:0)=>s.wires.push([p.id*3+i,q.id*3+j]),chain=(...ps)=>ps.slice(1).forEach((p,i)=>wire(ps[i],p)),par=(p,q)=>{wire(p,q,0,0);wire(p,q,1,1)}
 // Terminal 0 of the cell is positive; orient the cell so positive current leaves right.
 let e=add(n===10?12:2,112,62,{rot:2,ri:n===6?1:.1,u:n===6?4.5:6}),p
 if(n===15){
   e.x=298
   let r=add(4,117,160,{rot:1,r:12}),q=add(4,117,277,{rot:1}),a=add(4,480,160,{rot:1}),b=add(4,480,277,{rot:1}),m=add(7,300,214,{r:1})
   chain(e,r,q,e);chain(e,a,b,e);wire(r,m);wire(a,m,1,1);p=r
 }else if(n===14){
  e.x=80;e.y=170;e.rot=1
  let r=add(5,226,170,{rot:1}),v=add(8,500,217,{rot:1}),a=add(4,364,217,{rot:1})
  wire(e,r,0,0);wire(r,e,1,1);wire(r,a,2,0);wire(r,a,1,1);par(v,a);p=r
 }else if(n===10){
   let r=add(4,325,62,{r:4}),l=add(11,492,164,{rot:1,L:1}),c=add(10,306,276,{rot:2,cap:25})
   chain(e,r,l,c,e);p=e
 }else if([2,11,12,13].includes(n)){
   p=add(({2:4,11:13,12:14,13:15})[n],344,62,{r:n===13?3:n===2?20:100})
   let r=add(4,346,282,{rot:2,r:n===13?3:n===2?10:100}),v=add(8,344,177)
   chain(e,p,r,e);par(v,p)
 }else if(n===3||n===7||n===8||n===9){
   let a=add(3,315,62),b=add(n===3?7:4,490,62,{r:n===3?.02:n===8?20:6})
   let r=add(n===7?6:4,304,177,{rot:2,r:n===8?120:12}),q=add(n===7?6:n===8?10:n===9?11:4,304,282,{rot:2,r:24,L:2})
   if(n===7){chain(e,a,b,r,q,e);a.sw=0;wire(r,r,0,1);p=r}
   else {chain(e,a,b,q,e);par(q,r);p=q}
   if(n===8)s.view=1
 }else if(n===6){
   let v=add(8,112,204,{rot:2}),a=add(7,349,62),r=add(5,350,263,{rot:2})
   chain(e,a,r);wire(r,e,2,1);par(v,e);p=r
 }else{
   const slide=add(5,303,62,{tap:23}),a=add(7,484,62,{r:n===16?.5:.02}),r=add(n===4?6:4,317,279,{rot:2}),v=add(8,317,176,{rot:2,r:n===0?1000:100000})
   wire(e,slide);wire(slide,a,2,0);chain(a,r,e)
   if(n===16){wire(v,a,0,0);wire(v,r,1,1)}else par(v,r)
   p=n===5?e:slide
 }
 setSel(s,p);return s
}

const terminals=p=>p.k===5?3:p.k===18?1:2
function loc(p,i){
 let a=p.rot*PI/2,dx=i===2||p.k===18?0:i?53:-53,dy=i===2?-39:0
 if(i===2)dx=(p.tap-50)*.72
 return [p.x+dx*cos(a)-dy*sin(a),p.y+dx*sin(a)+dy*cos(a)]
}
const at=(s,k)=>loc(get(s,Math.floor(k/3)),k%3)
function ct(s,k){
 let p=get(s,Math.floor(k/3));return p&&k%3<terminals(p)
}
function csolve(s,step=.0000001,advance=false){
 // Finite internal resistance supplies; backward Euler Norton companions for C and L.
 const id={},N=[],branches=[],edge={},res={},heads={},nodes={}
 for(let p of s.parts)for(let i=0;i<terminals(p);i++){let k=3*p.id+i;id[k]=k;N.push(k)}
 let join=(a,b)=>{let x=id[a],y=id[b];for(let k of N)if(id[k]===y)id[k]=x}
 for(let [a,b]of s.wires)join(a,b)
 for(let p of s.parts)if(p.k===3&&p.sw)join(3*p.id,3*p.id+1)
 const fail=reason=>({ok:false,reason,data:{}})
 let sources=0,bypass=false,sw=false
 for(let p of s.parts){
  const k=p.k,i=p.id*3,a=id[i],b=id[i+1]
  const push=(a,b,r,emf=0,j=0)=>{
   let t={a,b,g:1/r,off:j-emf/r,emf,p}
   branches.push(t);return t
  }
  if(k===18)continue
  if(k===6&&p.thermal&&p.kelvin>3500)return fail('灯丝温度超过模型上限。请降低供电电压或增大限流电阻，再清零储能。')
  if(k===3){if(!p.sw)sw=true;continue}
  if((k===2||k===12)&&a===b)return fail('电源短路，已暂停。请拆除连接两极的导线。')
  if(a===b&&[4,5,6,16].includes(k))bypass=true
  if(k===2||k===12)sources++
  let r=p.r,E=0,j=0
  if(k===2||k===12){E=k===2?p.u:p.u*sin(2*PI*p.hz*(s.t+(advance?step:0)));r=p.ri}
  if(k===5){
   let left=p.r*p.tap/100,right=p.r-left
   heads[p.id]=push(a,id[i+2],max(.001,left))
   edge[p.id]=push(id[i+2],b,max(.001,right))
   res[p.id]=left;continue
  }
  if(k===10){r=step/(p.cap*.001);E=p.v}
  if(k===11){r=p.L/step;j=p.i}
  if(k===13)r=p.r*100/(p.illum+1)
  if(k===14)r=p.r*Math.exp(3400*(1/(p.temp+273.15)-1/298.15))
  if(k===6&&p.thermal)r=filament(p)
  if(k===15)E=p.drive?p.K*p.omega:p.u
  if(k===17)r=p.mode?.02:100000
  if(k===8)r=p.r
  edge[p.id]=push(a,b,r,E,j);res[p.id]=r
 }
 // Choose an independent zero of potential for each floating subnetwork.
 const vertices=[...new Set(N.map(i=>id[i]))]
 for(let v of vertices)nodes[v]=v
 for(let {a,b} of branches){let x=nodes[a],y=nodes[b];if(x!==y)for(let v of vertices)if(nodes[v]===y)nodes[v]=x}
 let vars=vertices.filter(v=>nodes[v]!==v),n=vars.length,A=vars.map(()=>new Float64Array(n+1)),index={}
 vars.forEach((v,k)=>index[v]=k)
 for(let {a,b,g,off}of branches){
  if(a===b)continue
  let u=index[a],v=index[b]
  if(u!=null){A[u][u]+=g;A[u][n]-=off;if(v!=null)A[u][v]-=g}
  if(v!=null){A[v][v]+=g;A[v][n]+=off;if(u!=null)A[v][u]-=g}
 }
 for(let i=0;i<n;i++){
  let m=i
  for(let j=i+1;j<n;j++)if(abs(A[j][i])>abs(A[m][i]))m=j
  if(m!==i)[A[m],A[i]]=[A[i],A[m]]
  let a=A[i],pivot=a[i]
  if(abs(pivot)<1e-13)return fail('极端参数令方程无法稳定求解，请调整电阻或接线。')
  for(let j=i;j<=n;j++)a[j]/=pivot
  for(let j=0;j<n;j++){if(i===j)continue;let b=A[j],d=b[i];if(!d)continue;for(let l=i;l<=n;l++)b[l]-=d*a[l]}
 }
 const V=a=>index[a]==null?0:A[index[a]][n],I=t=>(V(t.a)-V(t.b))*t.g+t.off
 let data={},flow=0,hot=false,source=0
 for(let p of s.parts){
  let k=p.k,u=p.id*3,a=id[u],b=id[u+1],v=nodes[a]===nodes[b]?V(a)-V(b):null
  if(k===18){data[p.id]={v:null,i:null,P:null};continue}
  let t=edge[p.id],i=t?I(t):p.sw?null:0,mid=null,power=i!==null&&v!==null?v*i:null
  if(k===5){let l=heads[p.id];i=I(l);mid=i-I(t);power=(V(l.a)-V(l.b))*i+(V(t.a)-V(t.b))*I(t)}
  if(k===2||k===12)source+=-i
  if(k===11&&v!=null&&abs(v)>5000)return fail('电感两端电压超量程。请检查电流通路或复置储能。')
  if(i!=null){flow=max(flow,abs(i));if(abs(i)>60||((k===7||k===17&&p.mode)&&abs(i)>6))hot=true}
  const clean=x=>x==null?null:abs(x)<1e-10?0:x
  data[p.id]={v:clean(v),i:clean(i),P:clean(power),R:res[p.id],mid:clean(mid)}
 }
 if(hot)return fail('过流保护，已暂停。检查表的接法、内阻和限流电阻。')
 if(!advance){
  // Sum external currents on one side of an ideal switch. Redundant
  // ideal paths can split arbitrarily, so no unique current is displayed.
  for(let sw of s.parts.filter(q=>q.k===3&&q.sw)){
   let links=s.wires.concat(s.parts.filter(q=>q!==sw&&q.k===3&&q.sw).map(q=>[q.id*3,q.id*3+1]))
   let seen=new Set([sw.id*3]),prev=0
   while(prev!==seen.size){
    prev=seen.size
    for(let [a,b] of links)if(seen.has(a)||seen.has(b)){seen.add(a);seen.add(b)}
   }
   data[sw.id].P=0
   if(seen.has(sw.id*3+1))continue
   let I=0
   for(let p of s.parts){
    if(p.k===3||p.k===18)continue
    let d=data[p.id],a=3*p.id
    if(seen.has(a))I-=d.i
    if(seen.has(a+1))I+=d.i-(d.mid||0)
    if(seen.has(a+2))I+=d.mid||0
   }
   data[sw.id].i=abs(I)<1e-9?0:I
  }
 }
 if(advance)for(let p of s.parts){
  let d=data[p.id];if(p.k===10)p.v=d.v||0
  if(p.k===11)p.i=d.i||0
  if(p.k===6||p.k===15)electroThermal(p,d,step)
 }
 let reason=!s.parts.length?'拖入器件，或先选器件再点画布':bypass?'存在被导线旁路的支路':!sources&&flow<1e-8?'没有供电，请放入电源并接成回路':flow>1e-8?'电路有电流':sw?'开关断开，可点开关闭合':'此刻电流为零，检查接线或储能状态'
 return {ok:true,data,reason,source}
}
function ctidy(s,full=false){
 s.t=0;s.rows=[];s.msg='';s.wsel=-1;s.pin=null;s.pos=null;s.drag=null;s.running=false;s.rem=0
 if(full)for(let p of s.parts){p.v=p.i=0;if(p.k===6)p.kelvin=293;if(p.k===15)p.omega=p.angle=0}
}
function cnew(s,x,y){
 if(s.tool<2||s.tool===9||y>356)return
 if(s.parts.length>=20){s.msg='已放置 20 件，请先移除一些器材。';return}
 ctidy(s);let p=cp(s,s.tool,cl(round(x/5)*5,64,536),cl(round(y/5)*5,56,292));s.tool=0;setSel(s,p)
}
function cwire(s,a,b){
 s.pos=null
 if(a===b||a==null||b==null||!ct(s,a)||!ct(s,b))return
 s.pin=null
 if(s.wires.some(q=>q.includes(a)&&q.includes(b))){s.msg='两点已连接，点导线中段可选中并拆除。';return}
 if(s.wires.length>=46){s.msg='最多 46 根导线。';return}
 ctidy(s);s.wires.push([a,b]);s.msg='导线已连接。'+csolve(s).reason
}
function crem(s,i){
 let p=get(s,i);if(!p)return
 s.parts=s.parts.filter(q=>p!==q);s.wires=s.wires.filter(q=>q.every(x=>Math.floor(x/3)!==i))
 ctidy(s);setSel(s,s.parts[0])
}
function caction(s,k){
 if(k[0]==='c'&&/^c\d+$/.test(k))return reset(s,cinit(+k.slice(1)))
 let p=get(s)
 if(k==='remove')return crem(s,s.sel)
 if(k==='unlink'){s.wires.splice(s.wsel,1);ctidy(s)}
 if(k==='unplug'){s.wires=s.wires.filter(q=>q.every(x=>Math.floor(x/3)!==s.sel));ctidy(s)}
 if(k==='restart')ctidy(s,true)
 if(k==='clear')s.rows=[]
 if(k==='switch'&&p){p.sw=1-p.sw;setSel(s,p)}
 if(k==='turn'&&p){
  p.rot=(p.rot+1)%4
  p.x=cl(p.x,65,535);p.y=cl(p.y,64,284);setSel(s,p)
 }
}
function cptr(s,k,x,y,phase){
 let id=+k.slice(1),p=get(s,id)
 if(phase==='down'){
  s.msg='';s.wsel=-1
  if(k[0]==='n'){
   if(s.tool===9){let j=s.wires.map(q=>q.includes(id)).lastIndexOf(true);if(j>=0){s.wires.splice(j,1);ctidy(s)}return}
   if(s.pin===id){s.pin=null;return}
   if(s.pin!=null){cwire(s,s.pin,id);return}
   s.pin=id;s.pos=[x,y];return
  }
  s.pin=null
  if(k[0]==='w'){s.wsel=id;if(s.tool===9)caction(s,'unlink');return}
  if(k==='field'){if(s.tool>=2&&s.tool!==9)cnew(s,x,y);else{s.tool=0;s.msg='点元件可调参数，点两个圆端接线。'}return}
  if(!p)return
  if(s.tool===9)return crem(s,id)
  if(s.sel!==p.id)s.rows=[]
  setSel(s,p);s.tool=0;s.drag={x,y,u:p.x,v:p.y,id}
  return
 }
 if(s.pos&&s.pin!=null){
  s.pos=[x,y]
  if(phase==='up'){
   let winner=null,R=30
   for(let q of s.parts)for(let j=0;j<terminals(q);j++){
    let n=3*q.id+j,[u,v]=loc(q,j),r=hypot(u-x,v-y)
    if(n!==s.pin&&r<R){R=r;winner=n}
   }
   s.pos=null;if(winner!=null)cwire(s,s.pin,winner)
  }
  return
 }
 let d=s.drag
 if(!d)return
 p=get(s,d.id);if(!p){s.drag=null;return}
 if(hypot(x-d.x,y-d.y)>7||d.moved){
  d.moved=true
  let vertical=p.rot%2
  p.x=cl(round((d.u+x-d.x)/5)*5,64,536);p.y=cl(round((d.v+y-d.y)/5)*5,vertical?64:52,vertical?284:295)
 }
 if(phase==='up'){if(!d.moved&&p.k===3)caction(s,'switch');s.drag=null}
}
function cchange(s,k,v){
 s.msg='';s.wsel=-1;s.pin=null
 if(k==='pick'){setSel(s,s.parts[v]);s.rows=[];if(s.view>=4)s.view=0;return}
 if(k==='view'){s.view=v;s.rows=[];return}
 if(k.startsWith('p_')){let p=get(s);if(p){p[k.slice(2)]=v;if(k==='p_thermal'||k==='p_drive'){s.view=0;s.rows=[];if(p.k===6)p.kelvin=293;else p.omega=p.angle=0}setSel(s,p)}return}
 s[k]=v
}
function cval(s,r){
 let x=r.data[s.sel];if(!x)return null
 const p=get(s);return [x.i,x.v,x.P,r.source,p?.k===15?p.omega:p?.kelvin,p?.k===15?p.K*p.omega:x.R][s.view]
}
function cstep(s,dt){if(s.t>=60){ctidy(s,true);s.running=true}
 s.rem=(s.rem||0)+dt
 if(!s.rows.length)sample(s,cval(s,csolve(s)))
 while(s.rem>=.002-1e-10){
  s.rem-=.002
  let r=csolve(s,.002,true)
  if(!r.ok){s.running=false;s.msg=r.reason;return}
  s.t+=.002
  if(!s.rows.length||s.t-s.rows.at(-1)[0]>=.0139)sample(s,cval(s,get(s)?.k===3?csolve(s):r))
  if(s.t>=60){s.running=false;s.msg='已完成 60 秒，点清零储能或重新开始。';break}
 }
}


function wireD(s,a,b){
 let A=at(s,a),B=at(s,b)
 const lead=k=>{
  let p=get(s,Math.floor(k/3)),i=k%3,t=p.rot*PI/2+(i===0?PI:i===1?0:-PI/2),d=p.k===18?0:11
  let [x,y]=at(s,k);return [cl(x+d*cos(t),11,589),cl(y+d*sin(t),10,340)]
 }
 let [x,y]=lead(a),[u,v]=lead(b),cost=Infinity,best
 const candidate=pts=>{
  let val=pts.length*6
  for(let i=1;i<pts.length;i++){
   let [j,k]=pts[i-1],[l,m]=pts[i];val+=hypot(j-l,k-m)
   for(let p of s.parts){
    let dx=p.rot%2?24:42,dy=p.rot%2?42:24
    if(max(j,l)>p.x-dx&&min(j,l)<p.x+dx&&max(k,m)>p.y-dy&&min(k,m)<p.y+dy)val+=200
   }
  }
  if(val<cost){cost=val;best=pts}
 }
 candidate([[x,y],[x,v],[u,v]]);candidate([[x,y],[u,y],[u,v]])
 for(let a of [20,580,(x+u)*.5])candidate([[x,y],[a,y],[a,v],[u,v]])
 for(let b of [15,335,(y+v)*.5])candidate([[x,y],[x,b],[u,b],[u,v]])
 return 'M'+[A,...best,B].map(p=>p.map(q=>f(q,1)).join(' ')).join('L')
}
function cpart(s,p,r){
 let k=p.k,d=r.data[p.id]||{},on=s.sel===p.id,vertical=p.rot%2,desc='',body='',middle='',label=ink
 let b=box(-34,-30,68,60,on?green:'none',on?'#e6f3ef':'#ffffff',9,on?1.7:0)
 if(k===18)return hit('n'+(3*p.id),dot(p.x,p.y,10,ink,s.pin===p.id*3?red:green)+dot(p.x,p.y,25,'none','transparent'))
 if(k===2||k===10){
  let h=k===10?21:10
  body=line(-23,0,-7,0)+line(7,0,23,0)+line(-7,-21,-7,21,ink,3)+line(7,-h,7,h,ink,k===2?6:3)
  if(k===2)body+=txt(-20,-11,'+',red,18)
  else body+=line(-7,18,-7,18-36*cl(abs(p.v)/6,0,1),blue,4)
  desc=k===2?p.u+' V':p.cap+' mF'
 }else if(k===3){
  body=line(-22,0,22,p.sw?0:-23,p.sw?green:red,4)+dot(-22,0,4)+dot(22,0,4);desc=p.sw?'闭合':'断开'
 }else if(k===11){
  body=path('M-23 0'+seq(4,()=> 'a5.75 10 0 0 1 11.5 0'),ink,3);desc=p.L+' H'
 }else if([6,7,8,12,15,17].includes(k)){
  let t=k===6&&p.thermal?cl(((p.kelvin-650)/1800)**3,0,1):cl((d.P||0)/1.5,0,1)
  body=dot(0,0,22,ink,k===6?'rgb(255,'+round(255-55*t)+','+round(255-202*t)+')':'white')
  if(k===6){body+=line(-15,-15,15,15)+line(-15,15,15,-15);desc=f(d.R||p.r,2)+' Ω'}
  else if(k===12){body+=path('M-16 0Q-8 -20 0 0T16 0',blue,2.4);desc=p.hz+' Hz'}
  else{
   let mode=k===7||k===17&&p.mode
   middle=txt(0,8,k===15?'M':mode?'A':'V',ink,22)
   desc=k===15?'E′ '+f(p.drive?p.K*p.omega:p.u,2)+' V':fmt(mode?d.i:d.v,mode?'A':'V');label=green
   if(k===15&&p.drive){let a=p.angle;body+=dot(16*cos(a),16*sin(a),3,green,green)}
   body+=txt(-29,-8,'+',red,17)
  }
 }else{
  body=box(-23,-9,46,18,ink,'white',1,2.5)
  if(k===5){
   let t=(p.tap-50)*.72
   body+=line(-36,0,-23,0)+line(23,0,36,0)+arrow(t,-39,0,27,red,2.8)
   desc=p.tap+'%'
  }else if(k===13)body+=arrow(-15,-26,12,12,blue)+arrow(-2,-26,12,12,blue)
  else if(k===14)body+=line(-19,19,17,-19)+line(-19,19,-8,19)+txt(25,-13,'t',red)
  else if(k===16)body+=seq(3,j=>dot(-13+j*13,0,3,gray))
  if(k!==5)desc=f(d.R||p.r,1)+' Ω'
 }
 let z=hit('p'+p.id,group(0,0,b+line(-53,0,-23,0)+line(23,0,53,0)+body,p.rot*90)+middle)
 if(s.labels){
  const pos=k===5?(p.rot===1?-31:31):p.x>345?-30:30
  z+=txt(vertical?pos:0,vertical?7:(p.k===5&&p.rot===2?-35:45),desc,label,17,vertical?(pos<0?'end':'start'):'middle')
 }
 for(let i=0;i<terminals(p);i++){
  let n=p.id*3+i,[x,y]=loc(p,i),wired=s.wires.some(q=>q.includes(n))
  z+=hit('n'+n,dot(x-p.x,y-p.y,s.pin===n?10:7,s.pin===n?red:green,wired?green:'white',2.7)+dot(x-p.x,y-p.y,20,'none','transparent'))
 }
 return group(p.x,p.y,z)
}
function cform(s,p){
 let list=[btn('restart','清零储能'),btn('clear','清曲线')]
 if(s.wsel!==-1)list.unshift(btn('unlink','拆下此线'))
 if(p){
  let k=p.k
  list.push(['section','edit','选中 · '+Cname(p),true],sel('pick','选择器件',...s.parts.map(Cname)))
  if(k!==18)list.push(btn('turn','旋转 90°'))
  list.push(btn('unplug','拆下接线'),btn('remove','移除元件'))
  if([2,12].includes(k))list.push(rng('p_u',k===2?'电动势':'交流峰值',0,24,.1,' V'),rng('p_ri','内阻',.1,10,.1,' Ω'))
  if(k===12)list.push(rng('p_hz','交流频率',.2,10,.1,' Hz'))
  if(k===3)list.push(btn('switch',p.sw?'断开':'闭合'))
  if(k===5)list.push(rng('p_tap','滑片从首端移过的比例',0,100,1,'%'))
  if([4,5,6,13,14,15,16].includes(k))list.push(rng('p_r',({5:'最大阻值',6:p.thermal?'2300 K 参考阻值':'定值电阻',13:'参考阻值',14:'25°C 阻值',15:'绕组电阻',16:'电阻箱'})[k]||'阻值',.5,k===16?5000:k===6?100:300,.5,' Ω'))
  if(k===7)list.push(rng('p_r','电流表内阻',.01,5,.01,' Ω'))
  if(k===8)list.push(rng('p_r','电压表内阻',100,100000,100,' Ω'))
  if(k===10)list.push(rng('p_cap','电容',1,120,1,' mF'))
  if(k===11)list.push(rng('p_L','电感',.1,15,.1,' H'))
  if(k===13)list.push(rng('p_illum','相对光照',0,100,1,'%'))
  if(k===14)list.push(rng('p_temp','温度',-10,95,1,' °C'))
  if(k===6){
   list.push(sel('p_thermal','灯丝模型','定阻','电热耦合'))
   if(p.thermal)list.push(rng('p_heatC','等效热容',.05,.5,.01,' mJ/K'),rng('p_surface','发射率 × 表面积',.1,2,.05,' mm²'))
  }
  if(k===15){
   list.push(sel('p_drive','反电动势','给定','随转速'))
   if(p.drive)list.push(rng('p_K','电机常数',.01,.1,.005,' V·s/rad'),rng('p_inertia','转动惯量',.2,2,.1,' g·m²'),rng('p_load','黏性负载系数',0,3,.05,' mN·m·s'))
   else list.push(rng('p_u','反电动势',0,12,.1,' V'))
  }
  if(k===17)list.push(sel('p_mode','多用表挡位','电压','电流'))
 }
 list.push(['section','trend','观察与记录',true],sel('view','曲线纵轴','元件电流','端电压','吸收功率','电源输出',...(p?.k===6&&p.thermal?['灯丝温度','灯丝电阻']:p?.k===15&&p.drive?['角速度','反电动势']:[])),sel('labels','标注','隐藏','显示'))
 return list
}
function cdraw(s){
 for(const part of s.parts){
  if(part.k===6&&part.thermal==null)Object.assign(part,{thermal:0,kelvin:293,heatC:.15,surface:.5})
  if(part.k===15&&part.drive==null)Object.assign(part,{drive:0,omega:0,angle:0,K:.04,inertia:.2,load:.3})
 }
 let r=csolve(s),p=get(s),d=r.data[s.sel],z=field(),k=p?.k
 if(p&&((k===6&&s.p_thermal==null)||(k===15&&s.p_drive==null)))setSel(s,p)
 if(s.view>=4&&!((k===6&&p.thermal)||(k===15&&p.drive))){s.view=0;s.rows=[]}
 s.wires.forEach(([a,b],j)=>{
  let D=wireD(s,a,b)
  z+=hit('w'+j,path(D,'transparent',20)+path(D,'white',7)+path(D,j===s.wsel?red:ink,j===s.wsel?4:2.3))
 })
 for(let p of s.parts)z+=cpart(s,p,r)
 if(s.pos&&s.pin!=null)z+=line(...at(s,s.pin),...s.pos,red,3,'6 5')
 if(!s.parts.length)z+='<g pointer-events="none">'+txt(300,150,'拖入电源、开关和用电器',gray,23)+txt(300,188,'点两个圆端接线，也能从一端拖到另一端',gray,18)+'</g>'
 let measure=['电流 / A','端电压 / V','吸收功率 / W','电源合计输出电流 / A',k===15?'角速度 / (rad/s)':'灯丝温度 / K',k===15?'反电动势 / V':'灯丝电阻 / Ω']
 z+=graph(s,(s.view===3?'':p?Cname(p)+' · ':'')+measure[s.view])
 let extra=k===5?'滑变两端是完整电阻，第三端接滑片。图中百分数对应首端到滑片的比例，首端在未旋转的左侧。只接两端时，调滑片不改变总阻值。':k===15?'电动机采用固定反电动势模型。电能分成绕组发热和机械输出。负机械功率表示外部驱动。':k===10||k===11?'电容按当前端电压储能，电感按当前电流储能。断开电感前应保留释放能量的通路，忽略寄生效应。':k===13?'光敏电阻按简化反比关系 R = 100 R₀/(1+光照百分数) 演示。':k===14?'热敏电阻按指数律计算，B 常数取 3400 K。':'点导线选中，点开关切换，拖元件可保留接线。绿色实心圆表示已接线。导线交叉处不相连。'
 let status=!r.ok?r.reason:s.pin!=null?'已选第一端，再点另一端接线。':s.wsel>=0?'选中导线，点「拆下此线」移除。':s.msg|| (s.tool===9?'点元件或导线删除，点「移动」结束。':s.tool===1?'点两个圆端，或从一端拖到另一端。':s.tool>=2?'点空白处放置'+C[s.tool]:r.reason+(p?' · '+Cname(p):''))
 let read=[['端电压',fmt(d?.v,'V')],['首端电流',fmt(d?.i,'A')],['吸收功率',fmt(d?.P,'W')],['电源合计输出',fmt(r.source,'A')]]
 if(k===15)read[3]=['绕组发热',fmt(d==null?null:p.r*d.i*d.i,'W')]
 if(k===6&&p.thermal){
   read.push(['灯丝温度',fmt(p.kelvin,'K')],['当前电阻',fmt(filament(p),'Ω')],['散热功率',fmt(radiate(p.kelvin,p),'W')],['灯丝蓄热',fmt((p.kelvin-293)*p.heatC/1000,'J')])
   extra='点开始看冷灯启动。电流加热灯丝，电阻增大，电功率与散热逐渐平衡。以 293 K 为环境，取示例线性温度系数 0.0045/K、热导 0.02 mW/K 和净辐射散热。亮度仅表示热态变化，不作灯泡额定值或寿命预测。'
 }
 if(k===15&&p.drive){
   read.push(['角速度',fmt(p.omega,'rad/s')],['反电动势',fmt(p.K*p.omega,'V')],['电磁转矩',fmt(d?p.K*d.i:null,'N·m')],['负载功率',fmt(p.load*.001*p.omega**2,'W')],['转动动能',fmt(.0005*p.inertia*p.omega**2,'J')])
   extra='点开始看启动电流。转速升高时反电动势增大。电磁转矩和负载阻力矩相等时转速稳定。按恒定磁通直流电机计算，阻力矩与角速度成正比，忽略电枢电感。'
 }
 if(k===5)read[3]=['滑片流出',fmt(d?.mid,'A')]
 if(k===10||k===11)read[3]=['储能',fmt(!d?null:k===10?.0005*p.cap*d.v**2:.5*p.L*d.i**2,'J')]
 return {svg:z,kit:C,kitGroups:[['常用',[0,1,2,3,4,5,6,7,8,9]],['储能与仪表',[0,1,10,11,12,16,17,18,9]],['传感与动力',[0,1,2,13,14,15,7,8,9]]],aliases:{2:'电源',5:'滑动变阻器',10:'电容器',11:'电感线圈',13:'光敏电阻',14:'热敏电阻',15:'马达',17:'多用电表'},read,controls:cform(s,p),status,note:extra+' 首端为未旋转时左端。电流以流入首端为正，电压取首端减末端。负吸收功率表示供能。电压表有内阻，导线和闭合开关理想化。交流源给出瞬时值。含储能元件时以 2 ms 为步长近似求解，瞬态过快会有误差。',formula:k===6&&p.thermal?'C\\dot T=UI-P_{\\rm loss}(T)':k===15&&p.drive?'U=Ir+K\\omega,\\quad J\\dot\\omega=KI-b\\omega':k===10?'W=\\tfrac12 CU^2':k===11?'W=\\tfrac12 LI^2':k===15?'UI=I^2r+E^{\\prime}I':k===2?'U=\\mathcal E-I_{\\rm out}r':'U=IR,\\quad P=UI'}
}
Lab.add({id:'circuitlab',editor:true,sub:'phy',title:'电学自由搭建台',ask:'自己接线，比较每条支路的读数',height:505,pattern:/电路|电阻|电功|伏安|欧姆|灯泡|内阻|电流表|电压表|多用电表|电容器|传感器|交变电流|电动机|电动势|串联|并联|发热功率|电表|电学|变阻器/,hint:'从工具栏拖入元件，依次点两个圆端接线。点开关通断，点元件调参数。电压表并联，电流表串联。点击开始记录变化。',refs:[syl,['OpenStax · 电路与仪表','https://openstax.org/books/university-physics-volume-2/pages/10-summary'],['PhET · 直流电路','https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc']],cases:cc,init:()=>cinit(),action:caction,change:cchange,drop:cnew,pointer:cptr,tick:cstep,step:.01,draw:cdraw,solve:csolve})


const M=['移动','粒子','电场区','磁场区','接收屏','感应框','通电线','罗盘','场探针','拆除','直导棒','点电荷','狭缝']
const mname=p=>M[p.k]+p.id
const X=x=>x*50,Y=y=>340-y*50
const mc=[
 ['磁场偏转','点开始，比较粒子轨迹与预测半径。电荷变号后，圆心移到速度的哪边？'],
 ['空白布置','先放一个场区，拖动右上角调大小，再放粒子。叠加多个场，或使用探针测合场。'],
 ['电场加速','调节场宽与场强，比较粒子进入和离开场区时的动能。离开后还加速吗？'],
 ['电场偏转','点粒子改初速度，比较它飞出电场后落在屏上的高度。'],
 ['速度选择','向上的电场力和向下的磁场力何时相抵？改变速率，粒子还会通过狭缝吗？'],
 ['质谱分离','两种粒子速度相同、比荷不同。比较回到接收屏的高度差。'],
 ['正负电荷','让两种电荷在同一电场中飞行。调换电场方向，轨迹如何变化？'],
 ['复合场','带电粒子先被电场加速，再进入磁场。加倍场强，磁偏转半径变成多少？'],
 ['线圈进出','观察进入、完全进入和离开磁场时的电动势。线框向右匀速移动，谁在做功？'],
 ['磁通变化','框静止不动，磁场随时间变化。何时磁通量最大、感应电动势为零？'],
 ['直导线磁场','以纸面为截面，拖动罗盘靠近直导线。电流反向时，指针怎样改变？'],
 ['磁场叠加','两根相互平行的直导线之间，哪个位置的合磁场为零？改变右侧电流方向再试。'],
 ['安培力','旋转通电棒，观察磁场方向垂直纸面时力和电流的夹角。拖出一部分，受力怎样变？'],
 ['点电荷场','拖动探针测场强。探针距点电荷加倍，电场强度变成原来的几分之几？'],
 ['等量异号','比较连线中点与中垂线上的合场。将一个电荷变号再探究。'],
 ['多级偏转','相邻且相反的两个电场能把粒子送回原直线吗？分别观察出射方向与位置。'],
 ['相邻磁区','让粒子依次通过方向相反的两个匀强磁场。在哪一侧曲率更大？'],
 ['接力感应','两块等大的磁场方向相反。线框同时跨越两区时，电动势会抵消吗？']
].map(([n,q],j)=>[n,'m'+j,q])
function mp(s,k,x,y,d={}){
 let p={id:++s.serial,k,x,y}
 Object.assign(p,({
  1:{q:1,m:1,v:4,a:0},2:{w:4,h:3,E:3,a:90},3:{w:4,h:4,B:2,hz:0},4:{h:4},5:{w:2,h:2,v:2,N:5,R:10,induct:0,loopI:0,joule:0},
  6:{I:5},7:{},8:{},10:{L:2,a:0,I:3},11:{Q:1},12:{h:4,gap:.4}
 })[k],d)
 s.parts.push(p);mclip(p);return p
}
function mclip(p){
 let a=(p.w||.5)/2,b=(p.h||.5)/2
 if(p.k===10){a=max(a,abs(p.L*cos(p.a*rad))/2);b=max(b,abs(p.L*sin(p.a*rad))/2)}
 if(p.k===12)p.gap=min(p.h-.2,p.gap)
 p.x=f(cl(p.x,a+.15,11.85-a));p.y=f(cl(p.y,b+.05,6.65-b))
}
function mreset(s){
 s.ended=false;s.t=0;s.rows=[];s.running=false;s.rem=0;s.msg='';s.flight={};s.step=0
 for(let p of s.parts)if(p.k===5){p.loopI=0;p.joule=0}
 for(let p of s.parts)if(p.k===1)s.flight[p.id]={x:p.x,y:p.y,vx:p.v*cos(p.a*rad),vy:p.v*sin(p.a*rad),points:[[p.x,p.y]],done:''}
}
const isClock=p=>p&&[1,5,7,8,10].includes(p.k)
function mwatch(s,p){
 if(!isClock(p))return
 s.watch=s.parts.filter(isClock).indexOf(p);s.view=0;s.rows=[]
}
function minit(n=0){
 let s={parts:[],serial:0,tool:0,sel:-1,pick:0,watch:0,view:0,map:0,_case:n,vec:1}
 const make=(...a)=>mp(s,...a)
 let p
 switch(n){
  case 0:make(3,6,3.35,{w:10,h:6,B:2});p=make(1,6,5.35);break
  case 1:break
  case 2:make(2,5,3.3,{w:5,h:3,E:4,a:0});p=make(1,1,3.3,{v:1});make(4,11,3.3);break
  case 3:make(2,4.6,3.4,{w:4,h:4,E:2.5});p=make(1,1,2,{v:5});make(4,11,3.35,{h:6});break
  case 4:make(3,5,3.3,{w:6,h:5,B:1});make(2,5,3.3,{w:6,h:5,E:4});p=make(1,1,3.3);make(12,8.7,3.3,{h:6});make(4,11,3.3,{h:5});break
  case 5:make(3,6.9,3.3,{w:8,h:6,B:2});p=make(1,1,5.8,{m:.7});make(1,1.7,5.8,{m:1.2});make(4,2.9,2.6,{h:4.6});break
  case 6:make(2,5.7,3.3,{w:5,h:5,E:1.2});p=make(1,1,3.3);make(1,1.8,3.3,{q:-1});make(4,11,3.3,{h:6});break
  case 7:make(2,3.3,5.15,{w:2.5,h:2,E:3,a:0});make(3,8.5,3.35,{w:6,h:6,B:2.2});p=make(1,1,5.15,{v:1});break
  case 8:make(3,6,3.3,{w:5,h:4.6,B:1});p=make(5,1.3,3.3);break
  case 9:make(3,6,3.3,{w:6,h:5,B:1,hz:.5});p=make(5,6,3.3,{v:0});break
  case 10:make(6,6,3.3);p=make(7,8.2,3.3);make(7,4.1,3.3);s.map=2;break
  case 11:make(6,3,3.3);make(6,9,3.3);p=make(7,6,3.3);s.map=2;break
  case 12:make(3,6,3.3,{w:5,h:4,B:1.5});p=make(10,6,3.3,{L:3});break
  case 13:make(11,5,3.3);p=make(8,7,3.3);s.map=1;break
  case 14:make(11,3,3.3);make(11,9,3.3,{Q:-1});p=make(8,6,3.3);s.map=1;break
  case 15:make(2,3.5,3.3,{w:3,h:4,E:2});make(2,6.5,3.3,{w:3,h:4,E:2,a:-90});p=make(1,1,2.8);make(4,11,3.3,{h:6});break
  case 16:make(3,3,3.3,{w:3,h:5,B:1});make(3,6,3.3,{w:3,h:5,B:-1});p=make(1,.7,5);break
  case 17:make(3,4.5,3.3,{w:3,h:4,B:1});make(3,7.5,3.3,{w:3,h:4,B:-1});p=make(5,1.3,3.3);break
 }
 setSel(s,p);mreset(s);mwatch(s,p);return s
}
// Coordinates in m and s. Out of page is +z. The wire/compass slice is a
// separate in-plane field layer. Charges in nC give 8.99 Q/r^2 in N/C.
const bval=(p,t)=>p.B*(p.hz?cos(2*PI*p.hz*t):1)
function forces(s,x,y,t){
 let ex=0,ey=0,b=0,bx=0,by=0
 for(let p of s.parts){
  let a=x-p.x,d=y-p.y,R=max(.01,a*a+d*d)
  if(p.k===2||p.k===3){
   if(abs(a)>p.w/2||abs(d)>p.h/2)continue
   if(p.k===3)b+=bval(p,t)
   else{ex+=p.E*cos(p.a*rad);ey+=p.E*sin(p.a*rad)}
  }else if(p.k===6){bx-=.2*p.I*d/R;by+=.2*p.I*a/R}
  else if(p.k===11){ex+=8.99*p.Q*a/R**1.5;ey+=8.99*p.Q*d/R**1.5}
 }
 return {ex,ey,b,bx,by}
}
// External flux, then RL induction with emf averaged from the exact flux difference.
// https://openstax.org/books/university-physics-volume-2/pages/14-summary
function flux(s,p,t){
 let x=p.x+p.v*t,phi=0,g=0,gradient=0
 for(let q of s.parts)if(q.k===3){
  let left=q.x-q.w/2,right=q.x+q.w/2,u=x-p.w/2,v=x+p.w/2
  let w=max(0,min(v,right)-max(u,left)),h=max(0,min(p.y+p.h/2,q.y+q.h/2)-max(p.y-p.h/2,q.y-q.h/2))
  let b=bval(q,t),db=-2*PI*q.hz*q.B*sin(2*PI*q.hz*t)
  // Right-hand time derivative at crossings
  let inside=y=>y+1e-9*p.v>left&&y+1e-9*p.v<right
  let slope=(inside(v)?1:0)-(inside(u)?1:0),dw=slope*p.v
  phi+=b*w*h;g+=h*(b*dw+db*w);gradient+=b*h*slope
 }
 const u=-p.N*g,i=p.induct?p.loopI||0:u/p.R
 return {x,phi,u,i,force:p.N*i*gradient}
}
function advanceCoil(s,p,t,dt){
 const before=flux(s,p,t),after=flux(s,p,t+dt),u=-p.N*(after.phi-before.phi)/dt,target=u/p.R
 if(p.induct){
  const tau=p.induct/p.R,q=-Math.expm1(-dt/tau),b=before.i-target
  p.loopI=before.i-q*b
  // Exact Joule heat on a segment where the emf equals its step average.
  p.joule=(p.joule||0)+max(0,p.R*(target*target*dt+2*target*b*tau*q+b*b*tau*q*(1-q/2)))
 }else{
  p.loopI=after.i;p.joule=(p.joule||0)+p.R*target*target*dt
 }
}
function amp(s,p,t){
 let a=p.a*rad,dx=cos(a),dy=sin(a),K=0
 for(let q of s.parts)if(q.k===3){
  let l=-p.L/2,h=p.L/2
  for(let [d,v,w]of [[dx,q.x-p.x,q.w],[dy,q.y-p.y,q.h]]){
   if(abs(d)<1e-10){if(abs(v)>w/2)h=l-1;continue}
   let a=(v-w/2)/d,b=(v+w/2)/d
   l=max(l,min(a,b));h=min(h,max(a,b))
  }
  K+=max(0,h-l)*bval(q,t)
 }
 return {x:p.I*K*dy,y:-p.I*K*dx,F:abs(p.I*K)}
}
function fly(s,p,d,t){
 let z=s.flight[p.id];if(z.done)return
 let r=p.q/p.m,{x,y,vx,vy}=z
 let {ex,ey,b}=forces(s,x+vx*d*.5,y+vy*d*.5,t+d*.5)
 // Integrate exactly for a constant local E,B pair. The local fields are sampled
 // at the midpoint predictor. Stable Taylor forms cover zero and small omega.
 const omega=r*b,Ax=r*ex+omega*vy,Ay=r*ey-omega*vx
 function integrate(time){
  const th=omega*time,small=abs(th)<.001,h2=th*th
  const cs=small?.5-h2/24+h2*h2/720:(1-cos(th))/h2
  const si=small?1-h2/6+h2*h2/120:sin(th)/th
  const sh=small?th*(1/6-h2/120+h2*h2/5040):(th-sin(th))/h2
  return {a:vx+time*(si*Ax+th*cs*Ay),c:vy+time*(si*Ay-th*cs*Ax),
   dx:time*(vx+time*(cs*Ax+sh*Ay)),dy:time*(vy+time*(cs*Ay-sh*Ax))}
 }
 let {a,c,dx,dy}=integrate(d)
 let fraction=1,reason=''
 function cut(f,why){if(f>1e-9&&f<=fraction){fraction=f;reason=why}}
 for(let m of s.parts){
  if((m.k===4||m.k===12)&&dx){
   let f=(m.x-x)/dx,k=abs(y+f*dy-m.y)
   if(k<=m.h/2&&(m.k===4||k>m.gap/2))cut(f,'撞到'+mname(m))
  }
  if(m.k===11&&hypot(m.x-x-dx,m.y-y-dy)<.105)cut(1,'到达点电荷近区')
 }
 if(dx)cut(((dx>0?11.85:.15)-x)/dx,'离开视野')
 if(dy)cut(((dy>0?6.65:.05)-y)/dy,'离开视野')
 if(fraction<1){const stop=integrate(d*fraction);a=stop.a;c=stop.c}
 z.x+=fraction*dx;z.y+=fraction*dy;z.vx=a;z.vy=c
 z.done=reason
 if(reason){z.stop=t+d*fraction}
 if(reason||s.step%5===0){z.points.push([f(z.x),f(z.y)]);if(z.points.length>400)z.points.shift()}
}
function mdata(s,p){
 if(!p)return [['时间',s.t,'s']]
 if(p.k===1){
  let z=s.flight[p.id],v=hypot(z.vx,z.vy),q=forces(s,z.x,z.y,s.t),force=abs(p.q)*hypot(q.ex+z.vy*q.b,q.ey-z.vx*q.b)
  return [['速率',v,'m/s'],['离地高度',z.y,'m'],['动能',.5*p.m*v*v,'mJ'],['合力',force,'mN'],['横坐标',z.x,'m'],['水平速度',z.vx,'m/s'],['竖直速度',z.vy,'m/s']]
 }
 if(p.k===5){let q=flux(s,p,s.t);return [['感应电动势',q.u,'V'],['单匝磁通',q.phi,'Wb'],['电流',q.i,'A'],['热功率',q.i*q.i*p.R,'W'],['自感储能',.5*(p.induct||0)*q.i*q.i,'J'],['累计焦耳热',p.joule||0,'J'],['水平安培力',q.force,'N'],['维持速度的功率',-q.force*p.v,'W']]}
 if(p.k===10){let q=amp(s,p,s.t);return [['安培力',q.F,'N'],['水平分力',q.x,'N'],['竖直分力',q.y,'N'],['电流',p.I,'A']]}
 let q=forces(s,p.x,p.y,s.t)
 if(p.k===7)return [['合磁场',hypot(q.bx,q.by),'μT'],['水平分量',q.bx,'μT'],['竖直分量',q.by,'μT'],['方位角',hypot(q.bx,q.by)<1e-9?null:Math.atan2(q.by,q.bx)/rad,'°']]
 return [['电场强度',hypot(q.ex,q.ey),'N/C'],['电场水平',q.ex,'N/C'],['电场竖直',q.ey,'N/C'],['垂直磁场',q.b,'T']]
}
const watched=s=>s.parts.filter(isClock)[s.watch]
function mstep(s,dt){
 let w=watched(s)
 if(!w){s.msg='加入粒子、探针、线框、导棒或罗盘再观测。';s.running=false;return}
 if(s.ended){mreset(s);s.ended=false;s.running=true}
 let d=1/300
 s.rem+=dt
 while(s.rem>=d-1e-9){
  s.rem-=d
  for(let p of s.parts){if(p.k===1)fly(s,p,d,s.t);else if(p.k===5)advanceCoil(s,p,s.t,d)}
  s.t+=d;s.step++
  let end=s.t>=30||s.parts.every(p=>p.k===1?s.flight[p.id].done:p.k===5?p.v?flux(s,p,s.t).x>12+p.w/2||flux(s,p,s.t).x< -p.w/2:false:![7,8,10].includes(p.k))
  if(s.step%5===0||end)sample(s,mdata(s,w)[s.view][1])
  if(end){s.running=false;s.ended=true;break}
 }
}


function mnew(s,x,y){
 if(!s.tool||s.tool===9||y>355)return
 if(s.parts.length>=20){s.msg='已放置 20 件，请先移除部分元件。';return}
 let p=mp(s,s.tool,round(x/5)/10,round((340-y)/5)/10)
 s.tool=0;setSel(s,p);mreset(s);mwatch(s,p)
}
function mremove(s,id){
 s.parts=s.parts.filter(p=>p.id!==id);setSel(s,s.parts[0]);s.watch=0;s.view=0;mreset(s)
}
function mact(s,k){
 if(/^m\d+$/.test(k))return reset(s,minit(+k.slice(1)))
 if(k==='remove')mremove(s,s.sel)
 if(k==='restart')mreset(s)
 if(k==='dup'){
  let p=get(s)
  if(!p||s.parts.length>=20)return
  let q={...p,id:++s.serial,x:p.x+(p.x>6?-1:1),y:p.y+(p.y>3.35?-.7:.7)}
  mclip(q);s.parts.push(q);setSel(s,q);mreset(s);mwatch(s,q)
 }
}
function mchange(s,k,v){
 if(k==='tool'){s.msg='';s.tool=v;return}
 if(k==='pick'){let p=s.parts[v];setSel(s,p);mwatch(s,p);return}
 if(k==='watch'){mwatch(s,s.parts.filter(isClock)[v]);return}
 if(k==='view'){s.rows=[];s.view=v;return}
 if(k==='map'||k==='vec'){s[k]=v;return}
 let p=get(s);if(!p)return
 p[k.slice(2)]=v;mclip(p);mreset(s);setSel(s,p)
}
function mpos(s,p){
 return p.k===1?[s.flight[p.id].x,s.flight[p.id].y]:p.k===5?[p.x+p.v*s.t,p.y]:[p.x,p.y]
}
function mptr(s,k,x,y,phase){
 let u=x/50,v=(340-y)/50,p=get(s,+k.slice(1))
 if(phase==='down'){
  s.drag=null;s.msg=''
  if(s.tool>0&&s.tool!==9){mnew(s,x,y);return}
  if(!p)return
  if(s.tool===9){mremove(s,p.id);return}
  s.running=false;setSel(s,p);if(watched(s)!==p)mwatch(s,p)
  let [a,b]=mpos(s,p)
  s.drag={u,v,a,b,id:p.id,size:k[0]==='r'}
  return
 }
 let d=s.drag;if(!d)return
 p=get(s,d.id)
 if(p&&(d.moved||hypot(u-d.u,v-d.v)>.1)){
  d.moved=true
  if(d.size){
   p.w=cl(round(abs(u-p.x)*20)/10,.5,11.5);p.h=cl(round(abs(v-p.y)*20)/10,.5,6.5)
  }else{
   p.x=round((d.a+u-d.u)*10)/10;p.y=round((d.b+v-d.v)*10)/10
  }
  mclip(p);setSel(s,p);mreset(s)
 }
 if(phase==='up')s.drag=null
}
function mform(s,p,w){
 let list=[btn('restart','重回起点')]
 if(p){
  let k=p.k
  list.push(btn('dup','复制',s.parts.length>=20),btn('remove','移除'),['section','edit','选中 · '+mname(p),true],sel('pick','切换元件',...s.parts.map(mname)))
  if(k===1)list.push(rng('p_q','电荷量',-5,5,.1,' mC'),rng('p_m','质量',.2,8,.1,' g'),rng('p_v','初速率',0,12,.1,' m/s'))
  if(k===2)list.push(rng('p_E','电场强度',0,20,.1,' N/C'))
  if(k===3)list.push(rng('p_B','磁场 B₀（正向纸外）',-6,6,.1,' T'),rng('p_hz','余弦变化频率，0 为恒定',0,4,.05,' Hz'))
  if(k===5){s.p_induct=p.induct??0;list.push(rng('p_induct','线框自感',0,8,.05,' H'),rng('p_v','水平速度',-6,6,.1,' m/s'),rng('p_N','匝数',1,100),rng('p_R','总电阻',1,100,1,' Ω'))}
  if(k===6)list.push(rng('p_I','电流（正向纸外）',-20,20,.5,' A'))
  if(k===10)list.push(rng('p_I','沿棒电流',-10,10,.1,' A'),rng('p_L','棒长',.5,6,.1,' m'))
  if(k===11)list.push(rng('p_Q','固定电荷量',-5,5,.1,' nC'))
  if(k===12)list.push(rng('p_gap','狭缝间距',.1,max(.1,f(p.h-.2)),.1,' m'))
  if('a'in p)list.push(rng('p_a',k===1?'初速度方位角':k===2?'场强方位角':'棒的方位角',-180,180,1,'°'))
  if('w'in p)list.push(rng('p_w','宽度',.5,11.5,.1,' m'))
  if('h'in p)list.push(rng('p_h','高度',.5,6.5,.1,' m'))
  list.push(rng('p_x','初始横坐标',0,12,.05,' m'),rng('p_y','初始纵坐标',0,6.7,.05,' m'))
 }
 list.push(['section','obs','场与曲线',true],sel('map','背景箭头','关闭','电场','导线磁场'),sel('vec','粒子矢量','隐藏','速度与力'))
 if(w)list.push(sel('watch','观测目标',...s.parts.filter(isClock).map(mname)),sel('view','纵轴',...mdata(s,w).map(q=>q[0])))
 return list
}
function cross(x,y,p){
 let c=p>0?green:blue,z=dot(x,y,7,c,'white',1.6)
 if(!p)return ''
 return z+(p>0?dot(x,y,2,c,c,1.1):line(x-3,y-3,x+3,y+3,c,1.5)+line(x-3,y+3,x+3,y-3,c,1.5))
}
function vdraw(x,y,dx,dy,c,n=36){
 let d=hypot(dx,dy);if(d<1e-8)return ''
 let l=(n+10*d/(d+1))/d
 return arrow(x,y,dx*l,-dy*l,c,2.8)
}
function mpiece(s,p){
 let [a,b]=mpos(s,p),x=X(a),y=Y(b),k=p.k,d=s.sel===p.id,z='',t='',key='p'+p.id,extra=''
 if(k===2||k===3){
  let w=p.w*50,h=p.h*50,c=k===2?red:blue,B=bval(p,s.t)
  let cell=box(-w/2,-h/2,w,h,c,k===2?'rgba(232,142,65,.074)':'rgba(55,144,185,.08)',3,d?2.7:1.6)
  let n=max(1,Math.floor(w/58)),m=max(1,Math.floor(h/52))
  cell+=seq(n,i=>seq(m,j=>{
   let x=-w/2+w*(i+.5)/n,y=-h/2+h*(j+.5)/m
   if(k===3)return cross(x,y,B)
   let l=p.E?min(27,w*.65,h*.65):0,u=l*cos(p.a*rad),v=-l*sin(p.a*rad)
   return arrow(x-u/2,y-v/2,u,v,c,1.8)
  }))
  let text=(k===3?'B':'E')+p.id
  cell+=box(-w/2,-h/2,37,24,c,'white',4)+txt(-w/2+18,-h/2+18,text,c,16)
  if(d)extra=group(x,y,hit('r'+p.id,dot(w/2,-h/2,9,green,'white')+line(w/2-4,-h/2+4,w/2+4,-h/2-4,green,2)+dot(w/2,-h/2,22,'none','transparent')))
  return group(x,y,hit(key,cell))+extra
 }
 if(k===1){
  let z0=s.flight[p.id],c=p.q>0?red:p.q<0?blue:gray
  z=dot(0,0,12,c,c)+txt(0,6,(p.q>0?'+':p.q<0?'−':'0'),'white',17)
  if(s.vec){
   let F=forces(s,a,b,s.t)
   z+=vdraw(0,0,z0.vx,z0.vy,green,38)+vdraw(0,0,p.q*(F.ex+z0.vy*F.b),p.q*(F.ey-z0.vx*F.b),red,27)
  }
 }else if(k===4||k===12){
  let h=25*p.h,g=25*(p.gap||0)
  z=box(-6,-h,12,h-g,ink,'#ded9cf',2)+box(-6,g,12,h-g,ink,'#ded9cf',2)+box(-18,-h,36,h,'none','transparent')
  if(k===4)z+=seq(Math.floor(p.h*2),i=>line(-5,-h+i*25,5,-h+i*25,gray,1.5))
 }else if(k===5){
  let h=25*p.h,w=25*p.w,t=flux(s,p,s.t),c=t.i>0?red:t.i<0?blue:ink
  z=box(-w,-h,2*w,2*h,c,'transparent',3,4)+box(-w+4,-h+4,2*w-8,2*h-8,c,'transparent',2,1.5)+box(-24,-15,48,30,ink,'white',7)+txt(0,7,p.N+'匝',ink,17)
  if(abs(t.i)>1e-7){let l=Math.sign(t.i)*min(23,w*.8);z+=arrow(l,-h,-l*2,0,c,4)+arrow(-l,h,l*2,0,c,4)}
  if(p.v)z+=arrow(-Math.sign(p.v)*17,22,Math.sign(p.v)*34,0,green)
 }else if(k===6){
  z=dot(0,0,15,ink,'white',2.7)+cross(0,0,p.I)+txt(0,33,p.I+' A',ink,17)
 }else if(k===7){
  const g=forces(s,a,b,s.t),h=hypot(g.bx,g.by)
  z=dot(0,0,23,ink,'white',2)+dot(0,0,2,ink,ink)
  if(h>1e-8)z+=group(0,0,'<path d="M-20 0L0 -5V5Z" fill="'+blue+'"/><path d="M20 0L0 -5V5Z" fill="'+red+'"/>',-Math.atan2(g.by,g.bx)/rad)
 }else if(k===8){
  let q=forces(s,a,b,s.t);z=dot(0,0,9,ink)+line(-15,0,15,0)+line(0,-15,0,15)+vdraw(0,0,q.ex,q.ey,red)
 }else if(k===10){
  let t=amp(s,p,s.t),l=p.L*25,v=Math.sign(p.I)*min(22,l*.8)
  z=group(0,0,box(-l,-5,l*2,10,ink,'#ddd4bd')+arrow(-v,0,2*v,0,green,3)+box(-l,-19,2*l,38,'none','transparent'),-p.a)+vdraw(0,0,t.x,t.y,red,44)
 }else if(k===11){
  let c=p.Q>0?red:p.Q<0?blue:gray
  z=box(-15,-15,30,30,c,c,4)+txt(0,7,p.Q>0?'+':p.Q<0?'−':'0','white',22)
 }
 return group(x,y,hit(key,(d?dot(0,0,22,green,'none',1.7):'')+z+dot(0,0,25,'none','transparent')))
}
function mdraw(s){
 const p=get(s),w=watched(s),data=mdata(s,w),v=data[s.view]||data[0]
 let z=field(),frame='',msg='',note='',formula=''
 for(let q of s.parts.filter(q=>q.k===2||q.k===3))frame+=mpiece(s,q)
 if(s.map)frame+='<g pointer-events="none" opacity=".65">'+seq(11,i=>seq(6,j=>{
  let x=1+i,y=.75+j,q=forces(s,x,y,s.t)
  let a=s.map===1?q.ex:q.bx,b=s.map===1?q.ey:q.by,h=hypot(a,b)
  if(h<1e-7)return ''
  let t=(10+18*h/(1+h))/h
  return arrow(X(x)-a*t/2,Y(y)+b*t/2,a*t,-b*t,s.map===1?red:blue,1.8)
 }))+'</g>'
 for(let q of s.parts.filter(q=>q.k===1)){
  let r=s.flight[q.id]
  if(r.points.length>1)frame+='<g pointer-events="none">'+path(r.points.map(([a,b],i)=>(i?'L':'M')+f(X(a),1)+' '+f(Y(b),1)).join(' '),q.q<0?blue:red,2.1)+'</g>'
 }
 for(let q of s.parts.filter(q=>q.k>3))frame+=mpiece(s,q)
 for(let q of s.parts.filter(q=>q.k===1))frame+=mpiece(s,q)
 if(!s.parts.length)frame+='<g pointer-events="none">'+txt(300,153,'拖入电场、磁场和带电粒子',gray,22)+txt(300,190,'每格 1 米，右为 x 正向，上为 y 正向',gray,18)+'</g>'
 z+='<svg x="6" y="4" width="588" height="344" viewBox="6 4 588 344" overflow="hidden">'+frame+'</svg>'
 z+=graph(s,(w?mname(w)+' · ':'')+v[0]+' / '+v[2])
 if(w?.k===1){
  let q=s.flight[w.id],g=forces(s,q.x,q.y,s.t),h=hypot(g.ex,g.ey),B=abs(g.b*w.q)
  msg=q.done?q.done+' · t = '+fmt(q.stop,'s'):h<1e-7&&B>1e-9?'此刻圆轨道半径 '+fmt(w.m*hypot(q.vx,q.vy)/B,'m'):'绿箭头为速度，红箭头为合力'
  note='磁力总与速度垂直，只有电场力能改变速率。绿、红箭头指示方向，长度只作示意。粒子作为独立试探电荷，忽略重力、相互作用及随时间变化的磁场产生的感生电场。以 1/300 秒步长在中点估计局部场，每步按匀强电磁场解析解推进。场区边界附近仍有离散误差。离开视野或击中屏时停止跟踪。'
  formula='\\vec F=q(\\vec E+\\vec v\\times\\vec B)'
 }else if(w?.k===5){
  let q=flux(s,w,s.t)
  msg=abs(q.i)<1e-7?'此刻线框电流为零':q.i>0?'感应电流逆时针，磁场向外':'感应电流顺时针，磁场向内'
  note='线框以给定速度平移，外力维持其速度。纸面外为正法向，逆时针电流为正。分别计算线框和每个场区的重叠面积，再将磁通相加。自感为零时电流随电动势变化。增大自感后，按每步外磁通差计算平均电动势，积分电流和焦耳热。自感保持常量，忽略场边缘效应，过边界取下一瞬间的变化率。'
  formula='\\mathcal E=-N\\frac{\\mathrm d\\Phi}{\\mathrm dt}=RI+L\\frac{\\mathrm dI}{\\mathrm dt}'
 }else if(w?.k===7){
  msg='红端指向合磁场，中心无指针表示合场为零'
  note='通电线按无限长直导线的横截面表示。罗盘只测通电线产生的纸面内磁场，不含地磁场。背景选「导线磁场」可观察合场方向。距导线小于 0.1 m 的中心区域作平滑近似。'
  formula='B=\\frac{\\mu_0 I}{2\\pi r}'
 }else if(w?.k===10){
  msg='绿箭头为电流方向，红箭头为安培力方向'
  note='导棒位置固定，电流由外部维持。只计算导棒落在磁场区内的长度，分段矢量叠加。改变棒的方向后，比较受力与电流的夹角。'
  formula='\\vec F=I\\int\\mathrm d\\vec l\\times\\vec B'
 }else{
  msg='拖动右上角绿点可调场区大小'
  note='场探针测量纸面内的电场与垂直纸面的磁场。多个场区可重叠，点电荷按库仑定律计算，距源小于 0.1 m 后作平滑近似。选择背景箭头可查看方向。'
  formula='\\vec E=\\sum_i\\vec E_i'
 }
 if(p?.k===2||p?.k===3)msg=mname(p)+' · '+(p.k===2?fmt(p.E,'N/C'):fmt(bval(p,s.t),'T'))+' · 拖右上角调大小'
 if(s.tool===9)msg='点元件移除，点移动结束。'
 else if(s.tool)msg='点画布放置'+M[s.tool]+'，场区可重叠。'
 return {svg:z,kit:M,kitGroups:[['常用',[0,1,2,3,4,5,6,7,8,9]],['场与粒子',[0,1,2,3,4,8,11,12,9]],['电磁感应',[0,3,5,6,7,10,8,9]]],status:s.msg||msg,read:data.slice(0,w?.k===5?8:4).map(([a,b,c])=>[a,fmt(b,c)]),formula,note:note+' 每格 1 m，角度从向右逆时针量起。点表示向外，叉表示向内。通电线与罗盘仅在纸面内互相配合，场区磁场垂直纸面。',controls:mform(s,p,w)}
}
Lab.add({id:'emlab',sub:'phy',title:'电磁自由搭建台',height:505,editor:true,step:.01,ask:'叠加不同的场，预测轨迹与感应电流',pattern:/磁场|电场|洛伦兹|带电粒子|电磁感应|安培力|磁通量|质谱|静电|点电荷|磁感线|电流的磁效应|速度选择器|场强|感应电流|法拉第|楞次|指南针|奥斯特/,hint:'拖入场区，再放粒子、线框或探针。点元件改参数。重叠的元件可在「切换元件」中单独选取。调整位置或参数会从头模拟。',refs:[syl,['OpenStax · 磁场与带电粒子','https://openstax.org/books/university-physics-volume-2/pages/11-summary'],['OpenStax · 磁场的来源','https://openstax.org/books/university-physics-volume-2/pages/12-summary'],['OpenStax · 电磁感应','https://openstax.org/books/university-physics-volume-2/pages/13-summary']],cases:mc,init:()=>minit(),action:mact,change:mchange,drop:mnew,pointer:mptr,tick:mstep,draw:mdraw,measure:mdata,field:forces,flux,amp})
})()

