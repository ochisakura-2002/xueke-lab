;(function(){
'use strict'
// Coordinates in cm. The y-axis points down. Surface normals are unit vectors.
const {sin,cos,tan,atan2,asin,acos,abs,min,max,PI,sqrt,hypot,round}=Math,DEG=PI/180,EPS=1e-6
const K='#193234',G='#607373',A='#006e63',R='#ae4929',B='#265998',I='#b46c14'
const clamp=(x,a,b)=>min(max(x,a),b),f=(x,n=2)=>+x.toFixed(n),vec=a=>[cos(a*DEG),sin(a*DEG)],per=v=>[-v[1],v[0]],mul=(v,t)=>[v[0]*t,v[1]*t],add=(v,u,t=1)=>[v[0]+u[0]*t,v[1]+u[1]*t],dot=(v,u)=>v[0]*u[0]+v[1]*u[1],cross=(v,u)=>v[0]*u[1]-v[1]*u[0],unit=v=>mul(v,1/(hypot(...v)||1)),pt=p=>[p.x,p.y]
const cols=['#c53825','#d7711c','#b48e06','#198345','#058eab','#295db3','#713baf'],names=['移动','单光线','平行光','点光源','凸透镜','凹透镜','平面镜','光屏','玻璃砖','三棱镜','半圆砖','水槽','白光','遮光板','狭缝','量角器','半透镜','针孔灯']
const keys=['move','ray','beam','spot','plus','minus','mirror','screen','block','prism','half','water','white','stop','slit','gauge','split','pair']
const kitGroups=[['常用',[0,1,2,3,4,5,6,7,8,9]],['光源与屏',[0,1,2,3,12,17,7,13,14,15]],['透镜与介质',[0,4,5,6,16,8,9,10,11,15]]]
const title=p=>p.id+' · '+names[keys.indexOf(p.k)],source=p=>['ray','beam','spot','white','pair'].includes(p.k),lens=p=>p.k==='plus'||p.k==='minus',medium=p=>['block','water','prism','half'].includes(p.k)
const box=[[0,0],[112,0],[112,72],[0,72]]
function polygon(p){
 let coords=p.k==='prism'?[[0,-2*p.h/3],[p.w/2,p.h/3],[-p.w/2,p.h/3]]:[[-p.w/2,-p.h/2],[p.w/2,-p.h/2],[p.w/2,p.h/2],[-p.w/2,p.h/2]]
 let n=vec(p.a)
 return coords.map(([x,y])=>add(add(pt(p),n,x),per(n),y))
}
const cases=[
 ['凸透镜','lens','把光屏从清晰位置移开，顶端的光斑会怎样变化？再改变物距，把屏调到新的像面。'],
 ['空白搭建','clear','先拖入一束光，再添加镜片与光屏。拖空心圆柄可转向。'],
 ['反射','reflection','固定光源，转动镜面 5°。比较入射角和反射角，再看出射方向转了多少。'],
 ['水面折射','refraction','改变入射角，光从空气进入水时向哪边偏？试着让它沿法线射入。'],
 ['全反射','tir','光由玻璃射向空气，逐渐减小入射角。在哪个角度附近，折射光重新出现？'],
 ['色散','prism','白光经过棱镜后哪种颜色偏折更多？把色散量设为零做对照。'],
 ['平面镜像','image','拖动点光源，观察虚像与镜面的距离。把光屏放在镜后，能接到光吗？'],
 ['光纤','fiber','玻璃条两侧均为空气。调入射方向，寻找光从侧面逸出的条件。'],
 ['凹透镜','concave','比较光束通过镜片前后的张角，打开反向延长线找虚像。'],
 ['玻璃砖','slab','穿过两平行界面，出射方向与入射方向有什么关系？改变砖厚，比较侧移。'],
 ['潜望镜','periscope','让两面镜始终平行，比较入射与最终出射方向。只转一面镜会怎样？'],
 ['近视矫正','eye','模拟近视眼的晶状体把平行光会聚在视网膜前。调凹透镜的焦距，使光斑最小。'],
 ['测焦距','focus','用平行光入射。移动光屏，观察光斑最小时屏与透镜的距离。'],
 ['临界角','critical','入射角接近临界角时，以 0.1° 为步长调节。测出临界角，反求折射率。'],
 ['望远镜','telescope','设物镜焦距 20 cm、目镜焦距 8 cm。改变镜间距，何时恢复平行出射？'],
 ['放大镜','magnifier','物距小于焦距时，沿出射光反向延长。把物点移近焦点，虚像如何变化？'],
 ['小孔成像','pinhole','上、下两个发光点发出不同颜色的光。比较它们在屏上的次序，试着增大孔宽。'],
 ['分光','split','理想半透镜同时反射、透射。把两块光屏放在两束光的路径上。'],
 ['双镜反射','corner','让两镜垂直。无论入射方向如何，发生两次反射后的传播方向与原来是什么关系？']
]
function append(s,k,x,y,v={}){
 if(s.parts.length>=22){s.msg='最多放置 22 件，可先移除不用的元件。';return}
 let p={k,id:++s.uid,x,y,a:0,h:34,w:23}
 if(source(p))Object.assign(p,{color:0,count:7,span:30,h:20})
 if(lens(p))Object.assign(p,{f:15,h:40})
 if(medium(p))Object.assign(p,{n:1.5,disp:.025,w:30,h:42})
 if(k==='water')Object.assign(p,{w:58,h:31,n:1.333,disp:.011})
 if(k==='prism')Object.assign(p,{w:48,h:42,n:1.52,disp:.044})
 if(k==='slit')Object.assign(p,{gap:2,h:54})
 if(k==='gauge')Object.assign(p,{h:28})
 if(k==='split'){p.a=-45;p.reflect=50}
 if(k==='screen')p.h=54
 Object.assign(p,v)
 s.parts.push(p);return p
}
function radial(s){
 let p=s.parts[0],m=s.parts[1]
 if(!p||!m||m.k!=='half')return
 p.a=-s.inc;let [x,y]=add(pt(m),vec(p.a),-32);p.x=x;p.y=y
}
function sample(k='lens'){
 const s={parts:[],uid:0,sel:0,tool:0,grid:1,normal:1,extension:1,trace:0,rayNo:0,pick:0,light:0,inc:k==='critical'?41.8:50,radial:false,step:0,scan:0,mark:1,tag:0,polar:0,secondary:0,air:1,msg:'',running:false,_case:cases.findIndex(a=>a[1]===k)}
 const m=(...a)=>append(s,...a)
 switch(k){
  case 'lens':m('spot',12,29,{a:11,span:34});m('plus',57,36,{f:15});m('screen',79.5,36);break
  case 'reflection':m('ray',19,12,{a:45});m('mirror',56,49,{a:90,h:73});m('gauge',56,49,{a:90,h:38});break
  case 'refraction':m('ray',17,8,{a:40});m('water',56,53,{w:111,h:38});break
  case 'critical':case 'tir':m('ray',8,36);m('half',55,35,{h:48});s.radial=true;radial(s);s.step=1;break
  case 'prism':m('white',8,41,{a:-20});m('prism',52,37,{h:44,w:51});m('screen',102,39,{h:62});s.normal=0;break
  case 'image':m('spot',20,29,{a:8,span:57});m('mirror',56,36,{h:56});break
  case 'fiber':m('ray',5,31,{a:34});m('block',58,36,{w:84,h:15});s.step=1;break
  case 'concave':m('spot',12,29,{a:9,span:25});m('minus',56,36);break
  case 'slab':m('ray',9,12,{a:30});m('block',55,36,{w:28,h:55});m('screen',103,45,{h:52});break
  case 'periscope':m('beam',8,14,{h:9,count:3});m('mirror',46,14,{h:28,a:-45});m('mirror',46,56,{h:28,a:-45});m('screen',99,54,{h:32});break
  case 'eye':m('beam',9,36,{h:15});m('minus',41,36,{f:23});m('plus',57,36,{f:15});m('screen',78,36);s.sel=2;break
  case 'focus':m('beam',11,36);m('plus',48,36,{f:21});m('screen',84,36);break
  case 'telescope':m('beam',8,36,{h:17});m('plus',36,36,{f:20});m('plus',64,36,{f:8,h:22});m('screen',99,36);break
  case 'magnifier':m('spot',50,30,{a:18,span:47});m('plus',63,36,{f:21});break
  case 'pinhole':m('pair',12,36,{h:17,count:13,span:9});m('slit',54,36,{gap:1,h:66});m('screen',101,36);s.normal=0;break
  case 'split':m('ray',10,17);m('split',55,17);m('screen',97,18,{h:31});m('screen',55,61,{h:52,a:90});break
  case 'corner':m('ray',11,11,{a:25});m('mirror',84,31,{h:52});m('mirror',57,57,{a:90,h:54});break
 }
 s.sel=s.sel||s.parts[0]?.id||0
 s.normal=+(!['lens','concave','eye','focus','telescope','magnifier','pinhole','prism','periscope'].includes(k))
 sync(s);return s
}
function selected(s){return s.parts.find(p=>p.id===s.sel)}
function sync(s){
 let p=selected(s)
 s.pick=max(0,s.parts.indexOf(p))
 for(let k in p)if(typeof p[k]==='number')s['o_'+k]=f(p[k],3)
 let L=s.parts.filter(source);s.light=clamp(s.light,0,max(0,L.length-1))
 s.step=clamp(s.step,0,27)
}


function build(s){
 const surfaces=[],media=[]
 // Geometric interfaces are thin, so refractive volumes are sampled on both sides of the crossing.
 function edge(a,b,p){
  const e=add(b,a,-1);surfaces.push({a,e,n:unit(per(e)),p})
 }
 function poly(coords,p){for(let j=0;j<coords.length;j++)edge(coords[j],coords[(j+1)%coords.length],p)}
 poly(box,null)
 for(let p of s.parts){
  if(source(p)||p.k==='gauge')continue
  let c=pt(p),n=vec(p.a),v=per(n),a=add(c,v,-p.h/2),b=add(c,v,p.h/2)
  if(medium(p)){
   if(p.k==='half'){
    let r=p.h/2
    surfaces.push({circle:true,c,r,n,p});edge(a,b,p)
    media.push({p,inside:x=>{let t=add(x,c,-1);return dot(n,t)<0&&dot(t,t)<=r*r}})
   }else{
    let pts=polygon(p);poly(pts,p)
    media.push({p,inside:x=>pts.every((a,j)=>cross(add(pts[(j+1)%pts.length],a,-1),add(x,a,-1))>=0)})
   }
  }else if(p.k==='slit'){
   let h=min(p.gap,p.h)/2;edge(a,add(c,v,-h),p);edge(add(c,v,h),b,p)
  }else edge(a,b,p)
 }
 function region(x){for(let j=media.length-1;j>=0;j--)if(media[j].inside(x))return media[j].p;return null}
 function meet(x,d){
  let t=1e12,surf=null,n
  for(let u of surfaces){
   if(u.circle){
    let q=add(x,u.c,-1),b=dot(q,d),dis=b*b-dot(q,q)+u.r*u.r
    if(dis<0)continue
    for(let v of [-b-sqrt(dis),-b+sqrt(dis)]){
     if(v<=EPS||v>=t)continue
     let z=add(q,d,v)
     if(dot(u.n,z)>0)continue
     t=v;surf=u;n=unit(z)
    }
   }else{
    let den=cross(d,u.e)
    if(abs(den)<EPS)continue
    let q=add(u.a,x,-1),v=cross(q,u.e)/den
    if(v<=EPS||v>=t)continue
    let ratio=cross(q,d)/den
    if(ratio<0||ratio>1)continue
    t=v;surf=u;n=u.n
   }
  }
  if(!surf)return null
  return {at:add(x,d,t),t,p:surf.p,n:dot(d,n)>0?n:mul(n,-1)}
 }
 return {meet,region}
}
function emission(p,s){
 let res=[],n=vec(p.a),v=per(n)
 function ray(x,d,r=0,col=cols[2*p.color%7],band=-1){res.push({x,d,col,r,band,p})}
 if(p.k==='white'){
  for(let i=0;i<7;i++)ray(pt(p),n,i-3,cols[i],i)
 }else if(p.k==='ray')ray(pt(p),n)
 else{
  let m=(p.count-1)/2
  const q=s.parts.find(a=>a.k==='slit')
  for(let i=-m;i<=m;i++){
   if(p.k==='beam')ray(add(pt(p),v,i*p.h/(2*m)),n,i)
   if(p.k==='spot')ray(pt(p),vec(p.a+i*p.span/(2*m)),i)
   if(p.k==='pair')for(let j of [-1,1]){
    let x=add(pt(p),v,p.h*j/2),a=q?atan2(q.y-x[1],q.x-x[0])/DEG:p.a
    ray(x,vec(a+i*p.span/(2*m)),i+j*.1,j<0?R:B)
   }
  }
 }
 return res.sort((a,b)=>abs(a.r)-abs(b.r))
}
// Power Fresnel coefficients at a lossless, nonmagnetic interface in a plane.
// https://phys.libretexts.org/Bookshelves/Optics/BSc_Optics_%28Konijnenberg_Adam_and_Urbach%29/01%3A_Basic_Electromagnetic_and_Wave_Optics/1.10%3A_Reflection_and_Transmission_at_an_Interface
function fresnel(n1,n2,ci,ct){
 if(abs(n1-n2)<1e-12)return [0,0]
 const sq=(a,b)=>((a-b)/(a+b))**2
 return [sq(n1*ci,n2*ct),sq(n2*ci,n1*ct)]
}
function trace(s){
 const {region,meet}=build(s),queue=[],paths=[],sources=s.parts.filter(source),screens=s.parts.filter(p=>p.k==='screen').map(p=>({p,hits:[]}))
 let over=false,segCount=0,clash=false
 for(let p of sources)queue.push(...emission(p,s))
 while(queue.length&&paths.length<110&&segCount<750){
  let ray=queue.shift(),{x,d,band}=ray,events=[],length=ray.length||0,ps=ray.ps??[.5,1,0][s.polar??0],pp=ray.pp??[.5,0,1][s.polar??0],weight=ps+pp
  function idx(p){
   if(!p)return s.air
   // Two-term Cauchy dispersion, indexed to green; p.disp = n(violet)-n(red).
   const wave=[700,620,580,550,500,460,400][band]||550
   return max(1,p.n+p.disp*(1/wave**2-1/550**2)/(1/400**2-1/700**2))
  }
  let path={ray,events};paths.push(path)
  for(let step=0;step<28;step++){
   let h=meet(x,d);if(!h)break
   let {p,at,n,t}=h,cin=clamp(dot(d,n),0,1),angle=acos(cin)/DEG
   const a=region(add(at,d,-EPS*4)),b=region(add(at,d,EPS*4))
   let before=weight,ratio=null,Rs=null,Rp=null,n1=idx(a),n2=idx(b),v=n,what='边界',critical=n1>n2?asin(n2/n1)/DEG:null,bounce=false,exit=false
   if(!p)exit=true
   else if(p.k==='screen'){
    let z=dot(add(at,pt(p),-1),per(vec(p.a)))
    screens.find(t=>t.p===p).hits.push({at,z,ray,weight})
    exit=true;what='光屏'
   }else if(p.k==='stop'||p.k==='slit'){exit=true;what='遮挡'}
   else if(lens(p)){
    const tangent=per(n),z=dot(add(at,pt(p),-1),tangent)
    const u=dot(d,tangent)/max(EPS,cin)-z/(p.k==='plus'?p.f:-p.f)
    v=unit(add(n,tangent,u));what='薄透镜'
   }else if(p.k==='mirror'||p.k==='split'){
    if(p.k==='split'){
     ratio=(p.reflect??50)/100
     if(weight*(1-ratio)>1e-5)queue.push({...ray,x:at,d,branch:true,length:length+t,ps:ps*(1-ratio),pp:pp*(1-ratio)})
     ps*=ratio;pp*=ratio;weight=ps+pp
    }
    bounce=true;what=p.k==='mirror'?'反射':'分光反射'
   }else if(medium(p)){
    let tang=mul(add(d,n,-cin),n1/n2),sin2=dot(tang,tang)
    if(p!==a&&p!==b)clash=true
    if(sin2>1+1e-10){bounce=true;what='全反射';ratio=Rs=Rp=1}
    else{
     const ct=sqrt(max(0,1-sin2))
     v=unit(add(tang,n,ct));what=abs(sin2-1)<1e-9?'临界折射':'折射'
     ;[Rs,Rp]=fresnel(n1,n2,cin,ct)
     const reflected=ps*Rs+pp*Rp
     ratio=before>0?reflected/before:0
     if(s.secondary&&!ray.reflected&&reflected>.0001)queue.push({...ray,x:at,d:add(d,n,-2*cin),branch:true,reflected:true,length:length+t,ps:ps*Rs,pp:pp*Rp})
     ps*=1-Rs;pp*=1-Rp;weight=ps+pp
    }
   }
   if(bounce)v=add(d,n,-2*cin)
   let out=acos(clamp(abs(dot(v,n)),0,1))/DEG
   segCount++
   events.push({p,at,x,d,v,n,n1,n2,what,critical,angle,out,t,length,weight,before,ratio,Rs,Rp,exit})
   length+=t
   if(exit||weight<=1e-12)break
   d=v;x=at
   if(step===27)over=true
  }
 }
 return {paths,sources,screens,clash,over:over||!!queue.length,segCount}
}
function probe(s,q){
 let src=q.sources[s.light],rays=q.paths.filter(path=>path.ray.p===src&&!path.ray.branch),ray=rays[s.rayNo]||rays[0],rows=ray?.events.filter(e=>e.p)||[]
 let step=min(s.step,rows.length-1),event=rows[step],p=selected(s)
 let screen=q.screens.find(z=>z.p===p)||q.screens[0]
 const span=screen?.hits.map(h=>h.z)||[]
 const width=span.length?max(...span)-min(...span):null
 return {src,rays,ray,rows,event,step,screen,width}
}
function image(s,q,pr){
 // A conjugate construction is shown only when this is the first and only powered surface.
 const p=s.parts.find(o=>lens(o)||o.k==='mirror'),u=pr.src
 if(!p||!u||!['beam','spot'].includes(u.k)||s.parts.some(o=>o!==p&&(lens(o)||medium(o)||o.k==='split'||o.k==='mirror')))return null
 const hits=pr.rays.map(r=>r.events[0]).filter(v=>v?.p===p)
 if(hits.length<2||p.k==='mirror'&&u.k==='beam')return null
 const m=pt(p),obj=pt(u),n0=vec(p.a),n=dot(n0,vec(u.a))>0?n0:mul(n0,-1),v=per(n)
 const a=add(m,obj,-1),dist=dot(a,n),h=dot(a,v)
 if(dist<=0)return null
 const mirror=p.k==='mirror',focal=p.f*(p.k==='plus'?1:-1)
 if(!mirror&&u.k==='spot'&&abs(dist-focal)<1e-5)return {p,parallel:true,dist,hits}
 let d=mirror?dist:u.k==='beam'?focal:dist*focal/(dist-focal)
 let y=mirror?-h:u.k==='beam'?d*dot(vec(u.a),v)/max(EPS,dot(vec(u.a),n)):d*h/dist
 let pos=add(add(m,n,d),v,y),base=add(m,n,d)
 return {p,dist,y,pos,base,obj,foot:add(m,n,-dist),virtual:mirror||d<0,d,hits,mirror,h}
}


const at=([x,y])=>f(x,3)+' '+f(y,3)
const path=(coords,c=K,w=.45,bg='none',dash='',seal=false)=>'<path d="M'+coords.map(at).join(' L')+(seal?' Z':'')+'" stroke="'+c+'" fill="'+bg+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>'
const dotSvg=([x,y],r,bg,c='none',w=.42)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+r+'" fill="'+bg+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const text=([x,y],t,c=K,z=3.7,anchor='middle')=>'<text x="'+f(x)+'" y="'+f(y)+'" text-anchor="'+anchor+'" font-size="'+z+'" fill="'+c+'">'+t+'</text>'
const hit=(key,d)=>'<g data-hit="'+key+'">'+d+'</g>'
function arrow(x,y,c,w=.48){
 let u=unit(add(x,y,-1)),v=per(u)
 return path([x,y],c,w)+path([add(add(y,u,1.65),v,.95),y,add(add(y,u,1.65),v,-.95)],c,w)
}
function shape(p,s){
 const k=p.k,h=p.h/2,active=p===selected(s),c=active?A:K
 let z='',glow='',touch=''
 if(medium(p)){
  let tint=k==='water'?'#dfedf7':'#e5f3ef'
  if(k==='half')z='<path d="M0 '+(-h)+' A'+h+' '+h+' 0 0 0 0 '+h+'Z" stroke="'+c+'" fill="'+tint+'" stroke-width=".5"/>'
  else z=path(polygon({...p,x:0,y:0,a:0}),c,.45,tint,'',true)
  let pos=k==='half'?[-h*.51,1.5]:[0,k==='prism'?h*.48:h-1.2]
  if(s.tag||active)z+=text(pos,'n '+f(p.n,3),B,3.2)
  touch=z.replace(/fill="[^"]*"/g,'fill="transparent"').replace(/stroke="[^"]*"/g,'stroke="transparent"')
 }else if(source(p)){
  let color=k==='white'?'#f0db8b':cols[2*p.color%7]
  if(k==='beam'){
   z=path([[-3,-h],[0,-h],[0,h],[-3,h]],c,.5,'#fbefe2','',true)
   for(let j=0;j<p.count;j++)z+=dotSvg([0,h*(2*j/(p.count-1)-1)],.64,color)
  }else if(k==='spot'){
   z=dotSvg([0,0],1.7,'#fff5d0',c)+dotSvg([0,0],.8,color)
  }else if(k==='pair'){
   z=path([[0,-h],[0,h]],c,.6)+dotSvg([0,-h],1.55,R)+dotSvg([0,h],1.55,B)
  }else{
   z=path([[-6,-1.8],[-1,-1.8],[0,-1],[0,1],[-1,1.8],[-6,1.8]],c,.5,'#e3efef','',true)+path([[-4.5,-1.7],[-4.5,1.7]],G,.42)+dotSvg([0,0],1.1,color,c,.25)
  }
  touch=dotSvg([0,0],5,'transparent')
  if(k==='beam'||k==='pair')touch+=path([[0,-h],[0,h]],'transparent',7)
 }else if(k==='gauge'){
  z=dotSvg([0,0],h,'none','#acbdb9',.22)+path([[-h,0],[h,0]],G,.28,'none','.8 1')+path([[0,-h],[0,h]],G,.28,'none','.8 1')
  for(let j=-180;j<180;j+=5){
   let u=vec(j)
   z+=path([mul(u,h),mul(u,h-(j%30===0?1.9:j%10===0?1.1:.6))],G,.24)
  }
  touch=dotSvg([0,0],h,'none','transparent',4.5)
 }else{
  if(k==='mirror'){
   z=path([[0,-h],[0,h]],K,1.1)
   for(let t=-h;t<h;t+=2)z+=path([[.5,t],[2,t-1.3]],G,.3)
  }else if(k==='split')z=path([[0,-h],[0,h]],B,1,'none','2 .9')
  else if(k==='screen'){
   z=path([[-.65,-h],[.65,-h],[.65,h],[-.65,h]],K,.3,'#dce2de','',true)
   for(let t=-floor5(h);t<=h;t+=5)z+=path([[.7,t],[t%10===0?2.25:1.55,t]],K,.27)
  }else if(lens(p)){
   const t=k==='plus'?0:3.2,r=k==='plus'?min(h*.32,5):-1.9
   z='<path d="M'+(-t)+' '+(-h)+' Q'+(-r)+' 0 '+(-t)+' '+h+' L'+t+' '+h+' Q'+r+' 0 '+t+' '+(-h)+'Z" fill="#d9f0ef" stroke="'+c+'" stroke-width=".45"/>'
   z+=path([[0,-h],[0,h]],A,.27,'none','.7 1.1')
   if(active||s.mark){
    for(let j of [-1,1]){
     z+=dotSvg([j*p.f,0],.62,B)
     z+=text([j*p.f,3.6],j===1?'F′':'F',B,3.1)
    }
    z+=path([[-165,0],[165,0]],'#91aeae',.2,'none','1 1')
   }
  }else if(k==='slit'){
   let w=min(h,p.gap/2)
   z=path([[0,-h],[0,-w]],K,1.15)+path([[0,w],[0,h]],K,1.15)
  }else z=path([[0,-h],[0,h]],K,1.35)
  touch=path([[0,-h],[0,h]],'transparent',7.3)
 }
 let transform='<g transform="translate('+at(pt(p))+') rotate('+p.a+')">'
 if(active)glow=dotSvg([0,0],3.05,'none',A,.42)
 if(s.tag)glow+=text([0,5.4],p.id,A,3.1)
 return {art:transform+z+'</g>',glow:transform+glow+'</g>',touch:transform+hit('o'+p.id,touch)+'</g>'}
}
function floor5(v){return Math.floor(v/5)*5}
function handle(p){
 let alpha=source(p)?0:-90,r=source(p)?11:min(29,max(10,p.h/2+2))
 function end(){return add(pt(p),vec(p.a+alpha),r)}
 function bad([x,y]){return x<2||y<2||x>110||y>70}
 if(bad(end()))alpha+=180
 if(bad(end())){r=10;if(bad(end()))alpha+=180}
 return {point:end(),alpha}
}
function drawRays(q,pr,s){
 let z='',dots='',n=max(q.paths.length,1)
 for(let pathObj of q.paths){
  let {ray,events}=pathObj
  let col=ray.col,important=pathObj===pr.ray
  let w=important?.54:n>10?.25:.36
  z+='<g opacity="'+(important?1:.78)+'">'
  let optical=0
  for(let e of events){
   const {x,at:y,d,t}=e
   z+='<g opacity="'+f(.12+.88*sqrt(e.before),3)+'">'+path([x,y],col,w)+'</g>'
   if(important&&t>9){
    let a=add(x,d,t*.61),v=per(d)
    z+=path([add(add(a,d,-1.9),v,1.02),a,add(add(a,d,-1.9),v,-1.02)],col,.42)
   }
   if(s.running||s.scan>0){
    let length=t*e.n1
    for(let v=((s.scan-optical)%22+22)%22;v<length;v+=22)dots+=dotSvg(add(x,d,v/e.n1),.78,col,'white',.15)
    optical+=length
   }
   if(e.p?.k==='screen')dots+=dotSvg(y,.35+.65*sqrt(e.before),col,'white',.13)
  }
  z+='</g>'
 }
 return z+dots
}
function drawBoard(s,q,pr,im){
 let z='<defs><clipPath id="rtClip"><rect width="112" height="72"/></clipPath></defs><g transform="translate(20 38) scale(5)">'
 const p=selected(s),list=s.parts.slice().sort((a,b)=>zindex(a)-zindex(b)),layers=list.map(a=>shape(a,s))
 function zindex(a){return medium(a)?0:a.k==='gauge'?1:source(a)?3:2}
 z+=text([0,-2.1],p?title(p):'光路搭建区',K,3.8,'start')+text([112,-2.1],q.segCount>0?'追迹 '+q.segCount+' 段　·　cm':'每大格 10 cm',G,3.25,'end')
 z+='<g clip-path="url(#rtClip)">'
 z+=path(box,'#c2d6ce',.45,'#fcfdfb','',true)
 if(s.grid){
  for(let j=5;j<=110;j+=5)z+=path([[j,0],[j,72]],j%10?'#edf2ef':'#d6e1dd',.2)
  for(let j=5;j<=70;j+=5)z+=path([[0,j],[112,j]],j%10?'#edf2ef':'#d6e1dd',.2)
 }
 if(!s.parts.length)z+=text([56,32],'拖入元件，或先选工具再点位置',G,4)+text([56,40],'先试一束光和一面镜子',G)
 z+=layers.map(x=>x.art).join('')
 if(im&&im.pos&&s.extension){
  if(im.virtual)for(let h of im.hits)z+=path([h.at,im.pos],B,.27,'none','1 1.2')
  if(pr.src.k==='spot'){
   if(!im.mirror){
    z+=arrow(im.foot,im.obj,K,.53)
    if(abs(im.y)>.5)z+=arrow(im.base,im.pos,B,.55)
   }
   z+=dotSvg(im.pos,.92,'white',B,.43)+text(add(im.pos,[im.pos[0]>101?-2.5:2.5,im.pos[1]<8?8:-6]),im.virtual?'虚像':'像点',B,3.45,im.pos[0]>101?'end':'start')
  }
 }
 z+=drawRays(q,pr,s)
 if(s.normal&&pr.event&&!pr.event.exit){
  let e=pr.event,n=e.n,x=e.at
  z+=path([add(x,n,-22),add(x,n,22)],A,.35,'none','1.3 1.1')+dotSvg(x,.68,A)
  const arc=(a,b,r,c)=>{
   let angle=atan2(cross(a,b),dot(a,b))
   if(abs(angle)<.03)return ''
   let start=atan2(a[1],a[0])/DEG
   return path(Array.from({length:17},(_,i)=>add(x,vec(start+angle*i/16/DEG),r)),c,.38)
  }
  z+=arc(mul(n,-1),mul(e.d,-1),5.6,R)+arc(dot(e.v,n)<0?mul(n,-1):n,e.v,6.8,B)
 }
 z+=layers.map(x=>x.glow).join('')
 if(p&&p.k!=='gauge'){
  let {point:a}=handle(p)
  z+=path([pt(p),a],A,.34,'none','.7 .7')+dotSvg(a,2.05,'white',A,.54)+dotSvg(a,.62,A)
 }
 z+='</g>'
 for(let j=0;j<=110;j+=10)z+=path([[j,72],[j,72.85]],G,.23)+text([j,76],j,G,3)
 for(let j=10;j<=70;j+=10)z+=text([-1.95,j+1],j,G,2.7)
 let e=pr.event,screen=pr.screen
 let left=e?('第 '+(pr.step+1)+' 处　'+e.what+'　'+(e.exit?'':f(e.angle,1)+'° → '+f(e.out,1)+'°')):q.sources.length?'未遇到元件':'等待光源'
 let right=screen?'屏 '+screen.p.id+' 命中 '+screen.hits.length+' 条':e?('方向 '+f(atan2(e.v[1],e.v[0])/DEG,1)+'°'):'坐标原点在左上'
 z+=text([0,81.1],left,A,3.55,'start')+text([112,81.1],right,G,3.4,'end')
 z+=hit('field','<rect x="-3" y="-1" width="118" height="75" fill="transparent"/>')
 z+='<g clip-path="url(#rtClip)">'+layers.map(x=>x.touch).join('')+'</g>'
 if(p)z+=hit('o'+p.id,dotSvg(pt(p),4.4,'transparent'))+(p.k==='gauge'?'':hit('rot',dotSvg(handle(p).point,4.75,'transparent')))
 return z+'</g>'
}


function readings(s,q,pr,im){
 let {src,event:e,screen,width}=pr
 const cm=x=>x==null?'—':f(x)+' cm',deg=x=>x==null?'—':f(x,1)+'°'
 let readings=[]
 if(!src)return [['元件数量',s.parts.length+' / 22'],['大格间距','10 cm'],['光源数量','0']]
 let widthLabel=screen&&screen.hits.length===1?'屏上偏移':'光斑跨度',screenMetric=screen&&[widthLabel,cm(screen.hits.length===1?screen.hits[0].z:width)]
 if(im){
  if(src.k==='spot')readings.push(['物距',cm(im.dist)])
  if(!im.mirror)readings.push(['焦距',cm(im.p.f*(im.p.k==='plus'?1:-1))])
  readings.push([im.virtual?'虚像距':'像距',im.parallel?'无穷远':cm(im.d)])
  if(!im.parallel&&src.k==='spot')readings.push(['放大率',im.mirror?'1':String(f(-im.d/im.dist,3))])
  if(screenMetric)readings.push(screenMetric)
  if(readings.length>4)readings.splice(1,1)
 }else if(e&&!e.exit){
  const reflected=e.what.includes('反射'),refr=medium(e.p)
  let v=pr.rows.filter(a=>!a.exit).slice(-1)[0]||e
  readings.push(['入射角',deg(e.angle)],[reflected?'反射角':refr?'折射角':'出射角',deg(e.out)])
  if(refr&&e.critical!=null)readings.push(['临界角',deg(e.critical)])
  else if(refr)readings.push(['折射率',f(e.n1,3)+'→'+f(e.n2,3)])
  else readings.push(['末段方向',deg(atan2(v.v[1],v.v[0])/DEG)])
  if(screenMetric)readings.push(screenMetric)
  else readings.push(['全反射',pr.rows.filter(row=>row.what==='全反射').length+' 次'])
 }else{
  readings.push(['光源',src.id+' 号'],['光线数',pr.rays.length+' 条'],['命中屏幕',q.screens.reduce((a,t)=>a+t.hits.length,0)+' 条'])
  if(screenMetric)readings.push(screenMetric)
 }
 if(e&&e.ratio!=null){
  readings.push(['界面反射率',f(e.ratio*100,4)+'%'],['界面透射率',f((1-e.ratio)*100,4)+'%'])
  if(e.Rs!=null)readings.push(['布儒斯特角',deg(Math.atan(e.n2/e.n1)/DEG)])
 }
 if(screen&&pr.rays.length){
  const w=screen.hits.filter(h=>h.ray.p===src).reduce((acc,h)=>acc+h.weight,0)
  readings.push(['屏 '+screen.p.id+' · 收光占比',f(w*100/pr.rays.length,4)+'%'])
 }
 return readings
}
function explainer(s,q,pr,im){
 let {event:e,src,screen}=pr,p=selected(s)
 let formula='',note='',status=''
 if(im){
  if(im.mirror){formula="d_{\\rm o}=d_{\\rm i}";note='镜前反射光的反向延长线交在镜后。像点到镜面的垂直距离等于物点到镜面的垂直距离，镜后光屏接不到这束虚像。'}
  else{formula='\\dfrac1f=\\dfrac1u+\\dfrac1v';note='把光源当作物点，焦距随透镜类型取正或负。光斑跨度取整个光屏上最远两处命中的间距。'}
  if(im.parallel)status='物点落在焦平面内，出射光平行，有限距离的光屏无法聚焦。'
  else if(im.virtual)status=s.extension?'蓝色虚线是反向延长线，虚像接不到光屏上。':'打开物像构造，沿出射光反向延长找虚像。'
  else if(screen&&screen.hits.length>=2&&pr.width<.05)status='屏上光线会聚在同一点。移动光屏，观察光斑如何散开。'
  else status='调物距和焦距，拖动光屏寻找最清晰的位置。'
 }else if(e){
  if(medium(e.p)){
   formula=e.critical!=null?'\\sin C=\\dfrac{n_2}{n_1}':'n_1\\sin i=n_2\\sin r'
   note=e.critical!=null?'光从光密介质进入光疏介质。入射角大于临界角才发生全反射，临界状态的折射角为 90°。':'观察光线相对法线的偏折。进入折射率更大的透明介质时，斜射光会靠近法线，反之会偏离法线。'
   status=s.normal?'沿主光线逐面测量。红弧读入射角，蓝弧读出射角。':'打开法线与角度，沿主光线逐面测量。'
  }else if(lens(e.p)){
   formula="\\tan\\theta'=\\tan\\theta-\\frac{h}{f}"
   note='透镜按薄透镜近轴模型计算。h 为光线在镜片上的有向高度。组合多片时，前一片的出射光将成为下一片的入射光。'
   status='调节镜间距和焦距，比较屏上光斑的跨度。'
  }else if(!e.exit){
   formula='i=r';note='入射角、反射角都从法线量起。固定入射方向，镜面转过一个小角度，反射方向会转过它的两倍。'
   status='拖空心圆柄转向，观察光路和法线。'
  }else status='光线到达'+names[keys.indexOf(e.p.k)]+'。可拖动元件，比较光屏上的亮点。'
 }else status=!src?'放入光源，再添加镜片或介质。':'主光线还没碰到元件。拖动光源或转动空心圆柄。'
 if(src?.k==='white'){
  note+=' 白光以七条代表光线示意。以 550 nm 的折射率和 400、700 nm 两端折射率差确定柯西色散式。选择探测光线可分别读取各色偏折。'
  status='展开光路读数，切换测量不同颜色的光线。'
 }
 if(src?.k==='pair')note+=' 针孔灯上、下端各自朝第一道狭缝发射扇形光束，屏上用不同颜色标记。狭缝在此表示小孔的二维截面。'
 if(s.parts.some(t=>t.k==='split'))note+=' 选中分光镜可改变反射比例，探测沿反射支路。点击光屏读取该屏所收功率占当前光源的比例。'
 if(src&&!note)note='几何光学近似下，均匀介质中的光线是直线。用遮光板、狭缝和屏幕可以比较透光范围。'
 note+=' 图中右向为 0°，顺时针为正。传播动画只标示方向。无吸收界面用菲涅耳公式分别跟踪 s、p 偏振功率，临界角处透射功率为零。选「一次反射」追踪功率高于光线初值 0.01% 的一次反射支路，忽略更高阶反射及干涉。屏上功率按等权发射光线求和，线条亮度经过增强。薄透镜适用于小角度近轴光，物像构造以无遮挡单镜为准。请避免介质重叠及光线直穿棱角。'
 if(q.over)status='达到追迹上限。每支最多 28 段，请减少光线数或反射次数。'
 if(q.clash)status='介质重叠，请先分开。重合区域按后放入的介质处理。'
 if(p&&p.k==='gauge')status='长刻线每隔 30°，短刻线每隔 5°。拖动圆心或外圈对准入射点。'
 if(s.tool)status='已选 '+names[s.tool]+'，点画布放置。选「移动」取消。'
 return {formula,note,status:s.msg||status}
}
function controls(s,q,pr,im){
 const range=(k,t,x,y,st=1,u='')=>['range',k,t,x,y,st,u],button=(k,t,d=false)=>['button',k,t,d],choice=(k,t,a)=>['choose',k,t,a]
 let a=[],p=selected(s)
 if(p){
  a.push(['section','object','选中 · '+title(p),true],choice('pick','选择元件',s.parts.map(title)),button('rm','移除'),button('dup','复制',s.parts.length>=22))
  if(s.radial&&source(p))a.push(range('inc','半圆砖入射角',0,82,.1,'°'))
  if(lens(p))a.push(range('o_f','焦距大小',3,60,.5,' cm'))
  if(medium(p))a.push(range('o_n','折射率',1,2.5,.001),range('o_disp','色散量',0,.09,.001))
  if(p.k==='split')a.push(range('o_reflect','反射比例',1,99,1,'%'))
  if(p.k==='slit')a.push(range('o_gap','孔宽',.2,min(18,p.h),.2,' cm'))
  if(p.k==='spot'||p.k==='pair')a.push(range('o_span','光束张角',2,156,1,'°'))
  if(['beam','spot','pair'].includes(p.k))a.push(range('o_count','每束光线数',3,15,2,' 条'))
  if(source(p)&&!['pair','white'].includes(p.k))a.push(choice('o_color','单色标记',['红','黄','青','紫']))
  a.push(range('o_a',source(p)?'传播方向':medium(p)||p.k==='gauge'?'转角':'法线方向',-180,180,.1,'°'))
  if(!['spot','ray','white'].includes(p.k))a.push(range('o_h',p.k==='half'||p.k==='gauge'?'直径':p.k==='beam'?'光束宽度':p.k==='pair'?'点间距':'高度',4,94,.5,' cm'))
  if(medium(p)&&p.k!=='half')a.push(range('o_w','宽度',3,112,.5,' cm'))
  a.push(range('o_x','横坐标',1,111,.1,' cm'),range('o_y','距上边界',1,71,.1,' cm'))
  if(p.k==='screen'&&im&&!im.parallel&&!im.virtual)a.push(button('align','移到像面'))
 }
 a.push(['section','measure','光路读数',true])
 if(s.parts.some(medium))a.push(choice('polar','入射偏振',['自然光','s 偏振','p 偏振']),choice('secondary','折射界面支路',['主光路','一次反射']))
 if(q.sources.length>1)a.push(choice('light','观察光源',q.sources.map(title)))
 if(pr.rays.length>1){
  let list=pr.rays.map(({ray},i)=>ray.band>=0?['红光','橙光','黄光','绿光','青光','蓝光','紫光'][ray.band]:(i?'光线 '+(i+1):'中心光线'))
  a.push(choice('rayNo','探测光线',list))
 }
 if(pr.rows.length>1)a.push(choice('step','查看相交处',pr.rows.map((v,i)=>(i+1)+' · '+v.what+' · '+v.p.id+'号')))
 a.push(choice('normal','法线与角度',['隐藏','显示']),choice('extension','物像构造',['隐藏','显示']),choice('mark','焦点与光轴',['仅选中','全部']),choice('grid','方格',['隐藏','显示']),choice('tag','元件编号',['隐藏','显示']),button('clear','清空搭建台'))
 return a
}
function select(s,p){
 s.sel=p?.id||0;s.tool=0
 if(p&&source(p)){
  let idx=s.parts.filter(source).indexOf(p)
  if(s.light!==idx){s.light=idx;s.rayNo=s.step=0}
 }
 sync(s)
}
function place(s,x,y){
 let k=keys[s.tool];if(!k||s.tool===0)return
 let p=append(s,k,clamp(f(x,1),1,111),clamp(f(y,1),1,71))
 if(!p)return
 select(s,p);s.msg='已放置 '+title(p)+'。拖动位置，空心圆柄转向。'
}
function pointer(s,key,x,y,phase){
 x=(x-20)/5;y=(y-38)/5
 if(phase==='down'){
  s.drag=null;s.msg=''
  if(s.tool){place(s,x,y);return}
  if(key==='field'){select(s,null);return}
  let rot=key==='rot',p=rot?selected(s):s.parts.find(v=>v.id===+key.slice(1))
  if(!p)return
  select(s,p);s.drag={rot,dx:x-p.x,dy:y-p.y,alpha:handle(p).alpha,x,y}
  return
 }
 const p=selected(s),d=s.drag;if(!d||!p)return
 if(phase==='up')s.drag=null
 if(hypot(x-d.x,y-d.y)<.07&&!d.moved)return
 d.moved=true
 if(s.radial&&s.parts.indexOf(p)<2)s.radial=false
 if(d.rot)p.a=f((((atan2(y-p.y,x-p.x)/DEG-d.alpha)+540)%360)-180,1)
 else{p.x=f(clamp(x-d.dx,1,111),1);p.y=f(clamp(y-d.dy,1,71),1)}
 sync(s)
}
function change(s,k,v){
 s.msg=''
 if(k==='tool'){s.tool=v;return}
 if(k==='pick')return select(s,s.parts[v])
 if(k==='inc'){s.inc=v;radial(s);sync(s);return}
 if(k.startsWith('o_')){
  let p=selected(s);if(!p)return
  let field=k.slice(2)
  if(s.radial&&s.parts.indexOf(p)<2&&['x','y','a'].includes(field))s.radial=false
  p[field]=v
  if(p.k==='slit')p.gap=min(p.gap,p.h)
  if(field==='count')s.rayNo=0
  sync(s);return
 }
 if(k==='light'){s.rayNo=s.step=0}
 if(k==='rayNo')s.step=0
 s[k]=v
}
function action(s,k){
 s.msg=''
 if(cases.some(c=>c[1]===k)){
  for(let key in s)delete s[key]
  Object.assign(s,sample(k));return
 }
 let p=selected(s);if(!p)return
 if(k==='rm'){
  s.radial=false;s.parts.splice(s.parts.indexOf(p),1);s.rayNo=s.step=0
  select(s,s.parts.slice(-1)[0])
 }
 if(k==='dup'){
  let next=append(s,p.k,p.x,p.y)
  if(next){
   Object.assign(next,p,{id:next.id,x:p.x>96?p.x-10:p.x+10,y:p.y>63?p.y-6:p.y+6})
   select(s,next)
  }
 }
 if(k==='align'&&p.k==='screen'){
  const q=trace(s),pr=probe(s,q),im=image(s,q,pr)
  if(!im||im.parallel||im.virtual)return
  if(im.base[0]<1||im.base[0]>111||im.base[1]<1||im.base[1]>71){s.msg='像面在画布外，请减小焦距或增加物距。';return}
  p.a=im.p.a;p.x=f(im.base[0],3);p.y=f(im.base[1],3);sync(s)
 }
}
function draw(s){
 s.polar??=0;s.secondary??=0
 if(selected(s)?.k==='split')s.o_reflect=selected(s).reflect??50
 const q=trace(s),pr=probe(s,q),im=image(s,q,pr)
 return {svg:drawBoard(s,q,pr,im),kit:names,kitGroups,read:readings(s,q,pr,im),controls:controls(s,q,pr,im),...explainer(s,q,pr,im)}
}
Lab.add({id:'raylab',editor:true,sub:'phy',title:'自由光学搭建台',height:454,ask:'搭一条光路，看看光线会到哪里',hint:'从上方拖入光源和元件，或点工具再点画布。拖空心圆柄转向，点元件调参数。展开「光路读数」选择不同界面或颜色。',cases,
 pattern:/反射|光现象|折射|平面镜|色散|全反射|临界角|透镜|光的传播|光学|棱镜|光纤|眼睛|光的直线传播|光路|小孔成像|玻璃砖|折射率|显微镜|望远镜|焦距/,
 init:()=>sample(),action,change,pointer,drop:(s,x,y)=>place(s,(x-20)/5,(y-38)/5),tick:(s,t)=>{s.scan=(s.scan+22*t)%22},draw,
 refs:[['菲涅耳反射与透射','https://phys.libretexts.org/Bookshelves/Optics/BSc_Optics_%28Konijnenberg_Adam_and_Urbach%29/01%3A_Basic_Electromagnetic_and_Wave_Optics/1.10%3A_Reflection_and_Transmission_at_an_Interface'],['人教版 · 八年级上册第四、五章','https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250823.shtml'],['普通高中物理课程标准 · 选择性必修一','https://www.pep.com.cn/xw/zt/rjwy/gzkb2020/202205/P020220517520664858048.pdf#page=35'],['OpenStax · 折射与全反射','https://openstax.org/books/physics/pages/16-2-refraction'],['OpenStax · 薄透镜成像','https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses']]})
})()

