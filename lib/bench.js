;(function(){
'use strict'
const V=(x,y)=>planck.Vec2(x,y),K='#1c3335',G='#607571',A='#076d5e',O='#ad452c',B='#295d93',L='#afc7c1',PI=Math.PI,deg=PI/180
const {abs,hypot,sqrt,sin,cos,max,min}=Math,cl=(n,a,b)=>max(a,min(b,n)),f=(v,n=2)=>+v.toFixed(n),seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join(''),dist=(a,b)=>hypot(a.x-b.x,a.y-b.y)
const W=12,H=6.4,D=46,X=x=>24+x*D,Y=y=>19+y*D
const types=['move','box','ball','rail','ramp','spring','wheel','pin','plank','belt','rod','arc'],names=['移动','滑块','小球','轨道','斜面','弹簧','滑轮','支点','木板','传送带','连杆','弧轨']
const title=p=>names[types.indexOf(p.kind)]+p.id
const moving=p=>p&&['box','ball','plank'].includes(p.kind),beam=p=>p&&['ramp','rail','belt'].includes(p.kind),anchor=p=>moving(p)||p?.kind==='pin',link=p=>['spring','rod','wheel'].includes(p?.kind)
const get=(s,id)=>s.parts.find(p=>p.id===id),sel=s=>get(s,s.sel)
const cache=new WeakMap()
function add(s,kind,x,y,data={}){
 let p={id:++s.serial,kind,x,y,a:0}
 if(moving(p))Object.assign(p,{cda:.05,m:1,vx:0,vy:0,fx:0,mu:.14,e:.3,w:kind==='plank'?3:kind==='ball'?.82:1,h:kind==='plank'?.28:kind==='ball'?.82:.8,fixed:kind==='plank'?1:0})
 if(beam(p))Object.assign(p,{len:kind==='rail'?4:5,ang:kind==='ramp'?25:0,mu:.14,belt:1.5})
 if(kind==='arc')Object.assign(p,{r:2,mu:.035,flip:0})
 if(kind==='spring')Object.assign(p,{k:16,b:.22,L:2})
 if(kind==='wheel')p.r=.44
 Object.assign(p,data)
 s.sel=p.id;s.parts.push(p);return p
}
const measures=['水平位置 x','离地高度 h','水平速度 vₓ','竖直速度 vᵧ','速率 v','动能 K','水平动量 pₓ','接触冲量 J','系统机械能','系统水平动量','系统弹性能','相对气流阻力'],units=['m','m','m/s','m/s','m/s','J','N·s','N·s','J','kg·m/s','J','N']
function sample(which='slope'){
 let s={smart:1,serial:0,parts:[],sel:-1,watched:-1,g:9.8,mu:.12,air:0,rho:0,wind:0,tool:0,pending:null,msg:'',clock:0,view:4,t:0,trail:1,history:[],cursor:-1,running:false,show:1}
 let make=(...a)=>add(s,...a),p,q
 if(which==='slope'){
  make('ramp',3.08,5.02,{ang:26,len:5.6,mu:.09})
  p=make('box',1.26,3.566,{a:26*deg,m:1.5,mu:.09,e:.6})
  q=make('box',7.8,5.98,{m:1.2,mu:.08,e:.6})
  let pin=make('pin',11.4,5.98)
  make('spring',0,0,{aId:q.id,bId:pin.id,L:3.6,k:20,b:.4})
  s.mu=.06
 }else if(which==='pulley'){
  p=make('box',4.65,3.8,{m:2});q=make('box',5.75,3.8,{m:1})
  make('wheel',5.2,1,{r:.55,aId:p.id,bId:q.id})
  s.view=3
 }else if(which==='spring'){
  let pin=make('pin',1,3.2)
  p=make('box',6,3.2,{m:1.2})
  make('spring',0,0,{aId:pin.id,bId:p.id,L:3.1,k:12,b:.15})
  s.g=0;s.view=0
 }else if(which==='belt'){
  make('belt',5.5,4.25,{len:8,ang:0,belt:2,mu:.35})
  p=make('box',2.8,3.73,{mu:.35,vx:-1});s.view=2
 }else if(which==='pendulum'){
  let pin=make('pin',6,1)
  p=make('ball',2.5,3.2)
  make('rod',0,0,{aId:pin.id,bId:p.id})
  s.view=1
 }else if(which==='duo'){
  p=make('box',2.5,5.98,{vx:4,mu:0,e:.9})
  q=make('box',7.8,5.98,{vx:-.5,mu:0,e:.9,m:1.5})
  s.view=2
 }else if(which==='board'){
  s.mu=0;s.view=2;s.smart=0
  p=make('box',2.6,5.68,{vx:3.6,mu:.25,e:0,fixed:1})
  q=make('plank',4,6.24,{w:4.6,mu:.25,e:0,m:2})
 }else if(which==='return'){
  s.mu=0;s.g=0;s.view=2
  p=make('box',1.75,3.3,{vx:4,mu:0,e:1,fixed:1})
  q=make('box',6.1,3.3,{mu:0,e:1,fixed:1})
  let pin=make('pin',11.1,3.3)
  make('spring',0,0,{aId:q.id,bId:pin.id,L:5,k:12,b:0})
 }else if(which==='counter'){
  s.view=1
  p=make('box',5.3,3.3,{m:2,e:0})
  q=make('box',6.7,3.3,{m:1,e:0})
  make('wheel',6,.86,{r:.7,aId:p.id,bId:q.id})
  let pin=make('pin',5.3,6.08)
  make('spring',0,0,{aId:p.id,bId:pin.id,L:2.78,k:16,b:.25})
 }else if(which==='cradle'){
  s.view=2
  for(let i=0;i<4;i++){
   let x=4.5+i*1.02,pin=make('pin',x,.85),angle=i===0?.78:0
   let mass=make('ball',x-4*sin(angle),.85+4*cos(angle),{w:1,h:1,mu:0,e:.98})
   if(!i)p=mass
   make('rod',0,0,{aId:pin.id,bId:mass.id})
  }
 }else if(which==='arc'){
  make('arc',4,5.8,{r:3,mu:.02})
  p=make('ball',1.6,2.85,{e:.08,mu:.02})
  make('rail',7.75,5.8,{len:7.5,mu:.02})
  make('box',9,5.27,{e:.4,mu:.05})
 }
 if(p){s.sel=s.watched=p.id}
 sync(s);return s
}
function sync(s){
 let p=sel(s)
 for(let [k,v] of Object.entries(p||{}))if(typeof v==='number')s['p_'+k]=f(v,4)
 if(moving(p))s.p_a=f(p.a/deg,1)
 const mobiles=s.parts.filter(moving)
 if(!mobiles.some(a=>a.id===s.watched))s.watched=mobiles[0]?.id??-1
 s.watch=max(0,mobiles.findIndex(a=>a.id===s.watched))
 s.pick=max(0,s.parts.indexOf(p))
}
function select(s,p){s.sel=p?.id??-1;if(moving(p))s.watched=p.id;sync(s)}
function rewind(s){
 s.history=[];s.t=0;s.running=false;s.cursor=-1;s.clock=0;s.frame=null;s.rem=0;s.slow=false;s.msg='';cache.delete(s)
}
function clip(p){
 if(!p||link(p)&&p.kind!=='wheel')return
 let w=p.w/2||.24,h=p.h/2||.24
 if(p.kind==='wheel')w=h=p.r+.04
 if(beam(p)){
  let a=p.ang*deg
  p.len=min(p.len,Math.floor((H-.25)/max(.01,abs(sin(a)))*10)/10)
  w=abs(cos(a))*p.len/2+.11;h=abs(sin(a))*p.len/2+.11
 }
 if(moving(p)){let c=abs(cos(p.a)),b=abs(sin(p.a));[w,h]=[c*w+b*h,b*w+c*h]}
 if(p.kind==='arc'){p.x=cl(p.x,p.flip?.15:p.r+.15,p.flip?W-p.r-.15:W-.15);p.y=cl(p.y,p.r+.15,H-.11);return}
 p.x=cl(p.x,w+.015,W-w-.015);p.y=cl(p.y,h+.015,H-h-.015)
}
function settle(s,p){
 if(!moving(p))return
 let nearest=.48,best
 for(let r of s.parts.filter(beam)){
  let a=r.ang*deg,c=cos(a),b=sin(a),x=p.x-r.x,y=p.y-r.y
  let u=x*c+y*b,v=-x*b+y*c,d=-.1-p.h/2-.017
  if(abs(u)<r.len/2+.08&&abs(v-d)<nearest){nearest=abs(v-d);best=[r.x+c*u-b*d,r.y+b*u+c*d,a]}
 }
 if(best){[p.x,p.y,p.a]=best;if(p.kind==='ball')p.a=0}
 else if(H-p.y-p.h/2<.24){p.a=0;p.y=H-p.h/2-.016}
 clip(p)
}
function arcpts(p){
 let n=32,pts=[]
 for(let j=0;j<=n;j++){let a=j/n*PI/2;pts.push([p.x+(p.flip?1:-1)*p.r*cos(a),p.y-p.r+p.r*sin(a)])}
 return pts
}
function coords(p,s){
 let r=s.frame?.[p.id]
 return r?{...p,x:r[0],y:r[1],a:r[2],vx:r[3],vy:-r[4],spin:r[5],impulse:r[6]}:p
}
function adopt(s){
 for(let p of s.parts.filter(moving)){
  let q=coords(p,s);for(let k of ['x','y','a','vx','vy'])p[k]=q[k]
  p.a=Math.atan2(sin(p.a),cos(p.a));p.spin=q.spin||0
 }
 rewind(s);sync(s)
}
function makeWorld(s){
 const pl=planck
 pl.Settings.velocityThreshold=.18
 let world=new pl.World(V(0,s.g)),bodies={},springs=[],imp={},maxF={},wheel=[]
 function wall(x,y,w,h,mu){
  const b=world.createBody(V(x,y));b.createFixture(pl.Box(w/2,h/2),{friction:mu,restitution:0})
 }
 wall(6,H+.24,13,.48,s.mu);wall(6,-.25,13,.5,0);wall(-.25,3.2,.5,7,0);wall(W+.25,3.2,.5,7,0)
 for(let p of s.parts){
  let b,m=moving(p)
  if(m){
   let q=coords(p,s),ball=p.kind==='ball',vol=ball?PI*p.w*p.w/4:p.w*p.h
   b=world.createDynamicBody({position:V(q.x,q.y),angle:q.a,angularVelocity:p.fixed?0:q.spin||0,linearVelocity:V(q.vx,-q.vy),fixedRotation:!!p.fixed,linearDamping:s.air,angularDamping:s.air,bullet:true})
   b.createFixture(ball?pl.Circle(p.w/2):pl.Box(p.w/2,p.h/2),{density:p.m/vol,friction:p.mu,restitution:p.e})
  }else if(beam(p)){
   b=world.createBody({position:V(p.x,p.y),angle:p.ang*deg})
   b.createFixture(pl.Box(p.len/2,.1),{friction:p.mu})
  }else if(p.kind==='pin')b=world.createBody(V(p.x,p.y))
  else if(p.kind==='arc'){
   b=world.createBody()
   let pts=arcpts(p)
   for(let i=1;i<pts.length;i++){
    let [x,y]=pts[i-1],[u,v]=pts[i]
    b.createFixture(pl.Box(hypot(u-x,v-y)/2+.003,.1,V((x+u)/2,(y+v)/2),Math.atan2(v-y,u-x)),{friction:p.mu})
   }
  }
  if(b){b.setUserData(p);bodies[p.id]=b}
 }
 for(let p of s.parts.filter(link)){
  let a=bodies[p.aId],b=bodies[p.bId]
  if(!a||!b)continue
  let A=a.getPosition(),B=b.getPosition()
  if(p.kind==='spring')springs.push({p,a,b})
  if(p.kind==='rod')world.createJoint(pl.DistanceJoint({collideConnected:true},a,b,A,B))
  if(p.kind==='wheel'){
   let U=V(p.x-p.r,p.y),V2=V(p.x+p.r,p.y)
   world.createJoint(pl.PulleyJoint({collideConnected:true},a,b,U,V2,A,B,1));wheel.push({a,b,U,V2,p})
  }
 }
 world.on('pre-solve',c=>{
  let a=c.getFixtureA().getBody().getUserData(),b=c.getFixtureB().getBody().getUserData()
  if(a?.kind==='belt'||b?.kind==='belt')c.setTangentSpeed(-(a?.kind==='belt'?a.belt:b.belt))
  if(moving(a)&&moving(b))c.setRestitution(min(a.e,b.e))
 })
 world.on('post-solve',(c,r)=>{
  let a=c.getFixtureA().getBody().getUserData(),b=c.getFixtureB().getBody().getUserData()
  for(let p of [a,b])if(moving(p)){
   let j=(r.normalImpulses[0]||0)+(c.getManifold().pointCount>1?r.normalImpulses[1]||0:0)
   imp[p.id]=(imp[p.id]||0)+j
   if(j>.16*p.m)maxF[p.id]=s.t
  }
 })
 return {world,bodies,springs,wheel,imp,maxF,objs:s.parts.filter(moving)}
}
// Air velocity relative to each body, with Cd*A a user-provided effective area.
// https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/
function dragK(s,p,vx,vy){return .5*(s.rho||0)*(p.cda??.05)*hypot(vx-(s.wind||0),vy)}
function totals(s,q){
 let E=0,P=0,U=0
 for(let p of s.parts){
  if(moving(p)){
   const a=q?.[p.id]||[p.x,p.y,p.a,p.vx,-p.vy,p.fixed?0:p.spin||0,0]
   E+=metric(p,a,5)+p.m*s.g*(H-a[1]);P+=p.m*a[3]
  }
  if(p.kind==='spring'){
   const point=id=>{const r=q?.[id];return r?{x:r[0],y:r[1]}:get(s,id)}
   const a=point(p.aId),b=point(p.bId)
   if(a&&b)U+=.5*p.k*(dist(a,b)-p.L)**2
  }
 }
 return [E+U,P,U]
}
function quantity(s,p,q){
 const a=q?.[p.id]||[p.x,p.y,p.a,p.vx,-p.vy,p.fixed?0:p.spin||0,0]
 if(s.view<8)return metric(p,a,s.view)
 if(s.view===11)return dragK(s,p,a[3],a[4])*hypot(a[3]-(s.wind||0),a[4])
 return (q?.energy11||totals(s,q))[s.view-8]
}
function frame(s,w){
 let q={}
 for(let p of w.objs){
  let b=w.bodies[p.id],x=b.getPosition(),v=b.getLinearVelocity()
  q[p.id]=[x.x,x.y,b.getAngle(),v.x,v.y,b.getAngularVelocity(),w.imp[p.id]||0,w.maxF[p.id]??-100].map(v=>f(v,5))
 }
 q.energy11=totals(s,q)
 return q
}
function tick(s,dt){
 if(!s.parts.some(moving)){s.running=false;s.msg='先在图中放一个滑块或小球。';return}
 if(s.pending){s.running=false;s.msg='请先接好两端，或点移动取消连接。';return}
 if(s.t>=30)rewind(s)
 s.running=true
 let w=cache.get(s)
 if(!w){
  if(s.cursor>=0)s.history=s.history.slice(0,s.cursor+1)
  w=makeWorld(s);cache.set(s,w);s.msg=''
  if(!s.history.length)s.history=[[s.t,frame(s,w)]]
 }
 let h=1/240
 // Playback pacing only. World.step always advances in exact h increments.
 let near=false
 if(s.smart&&w.objs.length>1){
  for(let i=0;i<w.objs.length&&!near;i++)for(let j=i+1;j<w.objs.length;j++){
   let a=w.objs[i],b=w.objs[j],A=w.bodies[a.id],B=w.bodies[b.id]
   let p=A.getPosition(),q=B.getPosition(),v=A.getLinearVelocity(),u=B.getLinearVelocity()
   let x=q.x-p.x,y=q.y-p.y,d=hypot(x,y)
   if(d<.0001)continue
   x/=d;y/=d
   let projection=(a,b)=>a.kind==='ball'?a.w/2:(a.w*abs(x*cos(b)+y*sin(b))+a.h*abs(y*cos(b)-x*sin(b)))/2
   let vrel=(v.x-u.x)*x+(v.y-u.y)*y
   if((vrel>.6&&d-projection(a,A.getAngle())-projection(b,B.getAngle())<vrel*.095+.02)||s.t-(w.maxF[a.id]??-1)<.1&&s.t-(w.maxF[b.id]??-1)<.1){near=true;break}
  }
 }
 s.slow=near
 s.rem=(s.rem||0)+dt*(near?.22:1)
 while(s.rem>=h-1e-10){
  s.rem-=h
  for(let p of w.objs){
   const b=w.bodies[p.id],u=b.getLinearVelocity(),c=dragK(s,p,u.x,u.y)
   if(p.fx||c)b.applyForceToCenter(V(p.fx-c*(u.x-(s.wind||0)),-c*u.y),true)
  }
  for(let {a,b,p}of w.springs){
   let A=a.getPosition(),B=b.getPosition(),u=a.getLinearVelocity(),v=b.getLinearVelocity(),d=dist(A,B)
   if(d<.001)continue
   let c=(B.x-A.x)/d,j=(B.y-A.y)/d,F=p.k*(d-p.L)+p.b*((v.x-u.x)*c+(v.y-u.y)*j)
   a.applyForceToCenter(V(F*c,F*j),true);b.applyForceToCenter(V(-F*c,-F*j),true)
  }
  w.world.step(h,12,5);s.t+=h
  if(w.wheel.some(({a,b,U,V2})=>dist(a.getPosition(),U)<.61||dist(b.getPosition(),V2)<.61)){
   s.msg='重物接近滑轮，已停在绳长边界。可回放或从头调整。';s.running=false;break
  }
  if(s.t>=30-1e-6){s.t=30;s.running=false;s.msg='已记录 30 秒，可拖动曲线回看。';break}
 }
 s.frame=frame(s,w)
 if(s.t-s.history[s.history.length-1][0]>=.04999||!s.running){
  s.history.push([f(s.t,6),s.frame])
  if(s.history.length>202)s.history.splice(0,1)
  for(let key in w.imp)w.imp[key]=0
 }
 s.cursor=-1
}

function startTool(s,j){
 if(s.t>0||s.frame)rewind(s)
 s.tool=j;s.pending=null;s.msg=''
 if(['spring','rod'].includes(types[j]))s.pending={kind:types[j],ids:[]}
}
function connect(s,p){
 let q=s.pending
 if(!anchor(p)||q.kind==='wheel'&&!moving(p)){s.msg=q.kind==='wheel'?'滑轮绳端要接可动物体。':'需要连接滑块、小球、木板或支点。';return}
 if(!q.ids.length){q.ids.push(p.id);select(s,p);s.msg='';return}
 let a=get(s,q.ids[0])
 if(!a||a===p||(!moving(a)&&!moving(p))||dist(a,p)<.28){s.msg='请选择另一个端点，至少一端能运动。';return}
 if(s.parts.length>=20){s.msg='已达 20 件上限，可移除后再连。';return}
 if(q.kind==='wheel'&&p.x<a.x)[a,p]=[p,a]
 let z=add(s,q.kind,q.x||0,q.y||0,{aId:a.id,bId:p.id})
 if(q.kind==='spring')z.L=cl(f(dist(a,p)),.25,12)
 if(q.kind==='wheel')clip(z)
 s.pending=null;s.msg='已连接 '+title(a)+' 和 '+title(p)+'，可选中连接件再调节。';s.tool=0;select(s,z)
}
function put(s,x,y){
 let k=types[s.tool]
 if(k==='move'){select(s,null);s.msg='';return}
 if(s.parts.length>=20){s.msg='已达 20 件上限，可移除后再添加。';return}
 if(s.pending){s.msg='请点图中的连接端点，点「移动」可取消。';return}
 if(k==='wheel'){s.pending={kind:k,x:cl(x,.65,11.35),y:cl(y,.62,5.79),ids:[]};return}
 let p=add(s,k,x,y)
 clip(p);settle(s,p);s.tool=0;select(s,p)
 s.msg='已放置'+title(p)+'，可继续拖动或调节参数。'
}
function remove(s,p){
 if(!p)return
 s.parts=s.parts.filter(q=>q!==p&&q.aId!==p.id&&q.bId!==p.id);s.pending=null
 select(s,s.parts.find(moving)||s.parts[0]);s.tool=0
}
function seek(s,x,byTime=false){
 if(!s.history.length)return
 s.running=false;cache.delete(s)
 let j=cl(Math.round(x*(s.history.length-1)),0,s.history.length-1)
 if(byTime){
  let t=s.history[0][0],target=t+x*(max(3,s.history[s.history.length-1][0])-t)
  for(let i=0;i<s.history.length;i++)if(abs(s.history[i][0]-target)<abs(s.history[j][0]-target))j=i
 }
 s.cursor=j;s.t=s.history[j][0];s.frame=s.history[j][1];s.rem=0;s.msg='回放中 · 点开始从这里继续，或点「回起点」修改布置。'
}
function interact(s,k,x,y,phase){
 if(k==='history'){seek(s,cl((x-50)/521,0,1),true);return}
 let u=cl((x-24)/D,0,W),v=cl((y-19)/D,0,H)
 if(phase==='down'){
  s.running=false;s.msg=''
  if(k==='field'){
   if(s.t>0&&s.tool===0)return
   put(s,u,v);return
  }
  let [type,id]=k.split('_'),p=get(s,+id)
  if(!p)return
  if(s.pending){connect(s,p);return}
  if(s.tool){put(s,u,v);return}
  select(s,p)
  if(type==='connector'&&p.kind!=='wheel')return
  let q=coords(p,s)
  s.drag={key:id,type,u,v,ux:q.x,vy:q.y,edited:false}
  if(beam(p))Object.assign(s.drag,{ax:p.x-Math.sign(type==='right'?1:-1)*cos(p.ang*deg)*p.len/2,ay:p.y-Math.sign(type==='right'?1:-1)*sin(p.ang*deg)*p.len/2})
  return
 }
 let d=s.drag;if(!d)return
 if(phase==='up'&&!d.edited){s.drag=null;return}
 if(hypot(u-d.u,v-d.v)<.04&&!d.edited)return
 if(s.t>0||s.frame)adopt(s)
 d.edited=true
 let p=get(s,+d.key)
 if(!p){s.drag=null;return}
 if(d.type==='left'||d.type==='right'){
  p.x=(u+d.ax)/2;p.y=(v+d.ay)/2;p.len=cl(f(hypot(u-d.ax,v-d.ay)),.8,11.4)
  p.ang=cl(Math.round(Math.atan2((v-d.ay)*Math.sign(u-d.ax||1),abs(u-d.ax))/deg),-89,89)
 }else{p.x=f(d.ux+u-d.u);p.y=f(d.vy+v-d.v)}
 clip(p)
 if(phase==='up'){settle(s,p);s.drag=null}
 sync(s)
}
function change(s,k,v){
 if(k==='tool')return startTool(s,v)
 if(k==='pick'){startTool(s,0);return select(s,s.parts[v])}
 if(k==='watch'){s.watch=v;s.watched=s.parts.filter(moving)[v].id;return}
 if(k==='view'||k==='show'||k==='trail'||k==='smart'){s[k]=v;return}
 if(k.startsWith('p_')){
  let p=sel(s);if(!p)return
  if(s.t>0||s.frame)rewind(s)
  let n=k.slice(2);p[n]=n==='a'?v*deg:v
  if(n==='w'&&p.kind==='ball')p.h=v
  clip(p);sync(s)
 }else{rewind(s);s[k]=v}
}
function action(s,k){
 if(k==='back'){rewind(s);sync(s)}
 else if(k==='adopt')adopt(s)
 else if(k==='rm'){rewind(s);remove(s,sel(s))}
 else if(k==='snap'){rewind(s);let p=sel(s);if(p){settle(s,p);sync(s)}}
 else if(k==='dup'){
  let p=sel(s);if(!p||link(p)||s.parts.length>=20)return
  rewind(s)
  let z={...p,id:++s.serial,x:p.x>8?p.x-1.5:p.x+1.5,y:p.y-.4}
  clip(z);s.parts.push(z);select(s,z)
 }
 else if(k==='seek0')seek(s,0)
 else if(k==='last')seek(s,1)
 else if(k==='clear'||['slope','pulley','spring','belt','pendulum','duo','arc','board','return','counter','cradle'].includes(k)){
  for(let key of Object.keys(s))delete s[key]
  Object.assign(s,sample(k));cache.delete(s)
 }
}
const ln=(x,y,X,Y,c=K,w=2,d='none')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'" stroke-linecap="round"/>'
const dot=(x,y,r,c=K,fill=c,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>'
const txt=(x,y,t,c=K,n=19,d='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" fill="'+c+'" text-anchor="'+d+'">'+t+'</text>'
const path=(d,c,w=2,fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" fill="'+fill+'"/>'
const touch=(k,z)=>'<g data-hit="'+k+'">'+z+'</g>',hit=(k,x,y,r)=>touch(k,dot(x,y,r,'none','transparent',0))
const arrow=(x,y,dx,dy,c)=>{
 let L=hypot(dx,dy)
 if(L<4)return ''
 let X=x+dx,Y=y+dy,h=min(L*.5,9),u=h*dx/L,v=h*dy/L
 return ln(x,y,X,Y,c,3)+path('M'+(X-u-v*.5)+' '+(Y-v+u*.5)+' L'+X+' '+Y+' L'+(X-u+v*.5)+' '+(Y-v-u*.5),c,2,c)
}
function body(p,s){
 let x=X(p.x),y=Y(p.y),active=p.id===s.sel,k=p.kind,cc=active?A:K
 if(beam(p)){
  let r=p.len*D/2,b=p.ang*deg,ends=active?seq(2,j=>dot((j?1:-1)*r,0,7,A,'white')+hit((j?'right_':'left_')+p.id,(j?1:-1)*r,0,18)):''
  let hh=touch('p_'+p.id,ln(-r,0,r,0,'transparent',34)+ln(-r,0,r,0,cc,10)+ln(-r,0,r,0,'#dae7e3',5,k==='belt'?'8 7':'none'))
  if(k==='ramp'){
   let t=(b>=0?-1:1)*r*cos(b),high=y-abs(r*sin(b)),lo=y+abs(r*sin(b))
   hh=touch('p_'+p.id,ln(-r,0,r,0,'transparent',34)+ln(-r,0,r,0,cc,10)+ln(-r,0,r,0,'#cfe1da',5))
   return path('M'+(x+t)+' '+high+'V'+lo+'H'+(x-t)+'Z',L,1,'#f1f6f4')+txt(x+t*.55,lo-8,abs(p.ang)+'°',G,16)+'<g transform="translate('+x+' '+y+') rotate('+p.ang+')">'+hh+ends+'</g>'
  }
  return '<g transform="translate('+x+' '+y+') rotate('+p.ang+')">'+hh+(k==='belt'?arrow(-Math.sign(p.belt)*24,15,Math.sign(p.belt)*48,0,B):'')+ends+'</g>'
 }
 if(k==='arc'){
  const ds=arcpts(p).map(([u,v],i)=>(i?'L':'M')+f(X(u),1)+' '+f(Y(v),1)).join(' ')
  return touch('p_'+p.id,path(ds,'transparent',34)+path(ds,cc,10)+path(ds,'#dae7e3',5))
 }
 if(k==='pin')return touch('p_'+p.id,dot(x,y,12,cc,'white',3)+dot(x,y,5,cc)+ln(x-12,y-12,x+12,y+12,cc)+dot(x,y,21,'none','transparent',0))
 if(link(p)){
  let l=coords(get(s,p.aId),s),r=coords(get(s,p.bId),s),u=X(l.x),v=Y(l.y),U=X(r.x),V=Y(r.y),w=p.r*D
  if(k==='wheel'){
   let rot=(dist(l,{x:p.x-p.r,y:p.y})-dist(get(s,p.aId),{x:p.x-p.r,y:p.y}))/p.r
   return ln(x-w,y,u,v,G,2.6)+ln(x+w,y,U,V,G,2.6)+touch('p_'+p.id,dot(x,y,w,cc,'#e6f1ec',3)+ln(x-cos(rot)*w,y+sin(rot)*w,x+cos(rot)*w,y-sin(rot)*w,cc,2)+ln(x,y-w-9,x,y,cc,3)+ln(x-12,y-w-9,x+12,y-w-9,cc,3)+dot(x,y,4,K)+dot(x,y,w+4,'none','transparent',0))
  }
  let d=hypot(U-u,V-v),z=k==='spring'?path('M0 0 '+seq(21,i=>'L'+f(d*(.13+.74*i/20),2)+' '+(i%20?(i%2?-7:7):0)+' ')+'L'+d+' 0',active?A:O,2.5):ln(0,0,d,0,cc,5)
  return '<g transform="translate('+u+' '+v+') rotate('+Math.atan2(V-v,U-u)/deg+')">'+touch('connector_'+p.id,z+ln(0,0,d,0,'transparent',26))+'</g>'
 }
 let w=p.w*D/2,h=p.h*D/2,color=p.id%2?'#f4deca':'#d4e8ef',stamp=s.frame?.[p.id]?.[7],z='',dt=s.t-stamp
 if(dt>=0&&dt<.12)z+=dot(0,0,w+dt*88,O,'none',max(.2,2.5-18*dt))
 z+=k==='ball'?dot(0,0,w,cc,color,2.5)+ln(0,-w+2,0,-w*.58,cc,2.3):'<rect x="'+(-w)+'" y="'+(-h)+'" width="'+2*w+'" height="'+2*h+'" fill="'+color+'" stroke="'+cc+'" stroke-width="2.4" rx="2"/>'
 let tag=txt(0,6,p.id,cc,min(18,h*1.45))
 return '<g transform="translate('+x+' '+y+')">'+(active?(p.kind==='ball'?dot(0,0,w+5,A,'none',1.5):'<rect transform="rotate('+p.a/deg+')" x="'+(-w-4)+'" y="'+(-h-4)+'" width="'+(2*w+8)+'" height="'+(2*h+8)+'" rx="5" stroke="'+A+'" stroke-width="2" stroke-dasharray="6 4" fill="none"/>'):'')+touch('p_'+p.id,'<g transform="rotate('+p.a/deg+')">'+z+'</g>'+tag+dot(0,0,max(22,min(w,h)),'none','transparent',0))+(s.show?arrow(0,-min(h+8,16),cl(11*p.vx,-72,72),cl(-11*p.vy,-72,72),O):'')+'</g>'
}

function metric(p,q,k){
 let [x,y,a,vx,vy,w,j]=q
 let inertia=p.kind==='ball'?p.m*p.w**2/8:p.m*(p.w**2+p.h**2)/12
 return [x,H-y,vx,-vy,hypot(vx,vy),(p.m*(vx*vx+vy*vy)+inertia*w*w)/2,p.m*vx,j][k]
}
function diagram(s,p){
 let z='',series=s.history,from=series[0]?.[0]||0,to=max(3,series[series.length-1]?.[0]||0)
 if(p){
  let rows=series.map(([t,a])=>[t,quantity(s,p,a)])
  let vals=rows.map(a=>a[1]),lo=min(0,...vals),hi=max(0,...vals,lo+.1),scale=75/(hi-lo),x=v=>50+521*(v-from)/(to-from),y=v=>454-(v-lo)*scale
  z+=txt(18,358,(s.view>=8&&s.view<=10?'全部':title(p))+' · '+measures[s.view]+' / '+units[s.view],K,19,'start')+txt(580,358,f(s.t,3)+' s',A,20,'end')
  z+=ln(50,376,50,455,G,1.5)+ln(50,y(0),572,y(0),G,1.5)+txt(45,386,f(hi,1),G,15,'end')+txt(45,457,f(lo,1),G,15,'end')
  if(rows.length){
   z+=path(rows.map(([t,q],i)=>(i?'L':'M')+f(x(t),1)+' '+f(y(q),1)).join(' '),A,2.6)
   let [t,q]=rows[s.cursor<0?rows.length-1:s.cursor]
   z+=ln(x(t),370,x(t),458,O,1.5,'5 4')+dot(x(t),y(q),4,O)
  }else z+=txt(306,416,'开始后在这里记录运动',G,18)
  z+=txt(51,480,f(from,1)+' s',G,17)+txt(554,480,f(to,1)+' s',G,17)+txt(300,480,'拖动回看 · 最近约 10 秒',G,17)
 }else z+=txt(300,401,'加入运动物体，查看实时曲线。',G,20)
 return z+'<rect data-hit="history" x="0" y="336" width="600" height="157" fill="transparent"/>'
}
function controls(s,p){
 const btn=(k,n,d=false)=>['button',k,n,!!d],range=(k,t,l,h,i,u='')=>['range',k,t,l,h,i,u],choice=(k,n,arr)=>['choose',k,n,arr]
 const a=[btn('back','回起点'),btn('adopt','以此刻为起点',!s.frame),btn('clear','空白台')]
 if(s.parts.length&&p){
  a.push(['section','edit','选中 · '+title(p),true],choice('pick','切换元件',s.parts.map(title)),btn('rm','移除'),btn('dup','复制',link(p)||s.parts.length===20))
  if(moving(p))a.push(range('p_m','质量',.25,8,.25,' kg'),range('p_vx','水平初速度',-10,10,.1,' m/s'),range('p_vy','向上初速度',-10,10,.1,' m/s'),range('p_fx','水平外力',-15,15,.5,' N'),range('p_e','恢复系数',0,1,.05),range('p_mu','摩擦因数',0,1,.01),range('p_w',p.kind==='ball'?'直径':'宽度',.5,p.kind==='plank'?5:2,.05,' m'))
  if(moving(p)&&s.rho)a.push(range('p_cda','有效迎风面积 Cd·A',.005,.15,.005,' m²'))
  if(moving(p)&&p.kind!=='ball')a.push(choice('p_fixed','旋转',['自由转动','锁定朝向']),range('p_a','倾角',-180,180,1,'°'))
  if(beam(p))a.push(range('p_ang','倾角',-89,89,1,'°'),range('p_len','轨道长度',.8,11.4,.1,' m'),range('p_mu','表面摩擦因数',0,1,.01))
  if(p.kind==='belt')a.push(range('p_belt','带速',-6,6,.1,' m/s'))
  if(p.kind==='spring')a.push(range('p_k','劲度系数',1,120,1,' N/m'),range('p_L','弹簧原长',.25,12,.05,' m'),range('p_b','阻尼系数',0,5,.05,' N·s/m'))
  if(p.kind==='wheel')a.push(range('p_r','轮半径',.28,1,.01,' m'))
  if(p.kind==='arc')a.push(range('p_r','弧轨半径',1,5,.1,' m'),choice('p_flip','方向',['向右下滑','向左下滑']),range('p_mu','表面摩擦因数',0,1,.01))
  if(typeof p.x==='number'&&(!link(p)||p.kind==='wheel'))a.push(range('p_x','中心横坐标',0,12,.05,' m'),range('p_y','距上边界',0,6.4,.05,' m'))
 }
 a.push(['section','library','更多元件',false],['tools','tool','选中工具，再点画布',names])
 let ms=s.parts.filter(moving)
 if(ms.length)a.push(['section','graph','数据与回看',true],choice('watch','跟踪目标',ms.map(title)),choice('view','曲线纵轴',measures),choice('smart','物体对碰',['原速','自动慢放']),choice('trail','轨迹',['隐藏','显示']),choice('show','速度箭头',['隐藏','显示']),btn('seek0','记录起点',!s.history.length),btn('last','最新一帧',!s.history.length))
 a.push(['section','env','环境参数',false],range('g','重力加速度',0,20,.1,' m/s²'),range('mu','地面摩擦因数',0,1,.01),range('air','线性阻尼',0,1,.01,' /s'),range('rho','空气密度（0 关闭风阻）',0,1.5,.05,' kg/m³'),...(s.rho?[range('wind','风速（向右为正）',-10,10,.25,' m/s')]:[]))
 return a
}
function draw(s){
 if(s.smart==null)s.smart=1
 s.rho??=0;s.wind??=0;if(moving(sel(s)))s.p_cda=sel(s).cda??.05
 let p=sel(s),t=get(s,s.watched),z='<rect x="24" y="19" width="552" height="294" fill="#fafcfb" stroke="#aec1bc"/>'
 z+=seq(11,i=>ln(X(i+1),19,X(i+1),314,'#dce6e4',1))+seq(6,i=>ln(24,Y(H-i-1),576,Y(H-i-1),'#dce6e4',1)+txt(12,Y(H-i-1)+5,i+1,G,15))
 z+=ln(24,Y(H),576,Y(H),K,3)+seq(7,i=>txt(X(i*2),332,i*2,G,15))+txt(586,332,'m',G,14)
 z+='<rect x="0" y="0" width="600" height="335" data-hit="field" fill="transparent"/>'
 if(!s.parts.length)z+=txt(300,140,'拖入元件，或先选工具再点这里',G,22)+txt(300,178,'每个大格 1 米',G,18)
 if(s.trail&&t&&s.history.length>1)z+=path(s.history.filter(([time])=>time<=s.t+1e-5).map(([time,frm],i)=>(i?'L':'M')+f(X(frm[t.id][0]),1)+' '+f(Y(frm[t.id][1]),1)).join(' '),B,1.9)
 for(let obj of s.parts.filter(p=>!moving(p)&&!link(p)))z+=body(obj,s)
 for(let obj of s.parts.filter(link))z+=body(obj,s)
 for(let obj of s.parts.filter(moving))z+=body(coords(obj,s),s)
 if(s.pending?.kind==='wheel')z+=dot(X(s.pending.x),Y(s.pending.y),19,A,'#d8eee9')+dot(X(s.pending.x),Y(s.pending.y),4)
 if(s.pending?.ids[0]){let v=get(s,s.pending.ids[0]);z+=dot(X(v.x),Y(v.y),28,O,'none')}
 z+=diagram(s,t)
 let now=t&&coords(t,s),val=t?quantity(s,t,s.frame):0
 const [Et,Pt,Us]=s.frame?.energy11||totals(s,s.frame),loss=Et-totals(s,null)[0]
 let status=s.msg||(s.pending?'点第 '+(s.pending.ids.length+1)+' 个端点'+(s.pending.kind==='wheel'?'，选轮下方的两个重物':'，可连接支点或运动物体'):s.tool?'点画布放置'+names[s.tool]:s.running&&s.slow?'物体接近或碰撞 · 自动慢放，横轴为实际运动时间':s.running?'正在跟踪'+(t?title(t):'运动')+' · 点物体暂停，拖曲线回看':s.t?'已暂停 · 改参数会回起点，也可将此刻作为新起点':p?'已选 '+title(p)+' · 拖动位置，点下方调参数':'选上方工具，拖放至画布')
 let note='按 1/240 秒步长计算，轨道按双面薄板计算，斜面底部阴影仅示意。四周有边界。水平向右、竖直向上为正。'
 if(p?.kind==='spring')note='弹簧是连接两点的轻弹簧，可拉伸、可压缩。沿弹簧方向的力还包含相对速度产生的阻尼。原长等于连接时的初始间距，可自行调短。'
 if(p?.kind==='wheel')note='理想定滑轮，绳连接两物体中心并保持总长。竖直悬挂时，重物靠近轮轴会暂停。请让两个物体分别位于左右出绳点下方。'
 if(p?.kind==='rod')note='轻杆两端距离固定。若一端是支点，拉开另一端后释放，可以模拟摆动。'
 if(s.rho)note+=' 风阻沿相对气流方向，大小为 ½ρCdA·v²，可与线性阻尼叠加。风速相对地面测量。'
 if(s.view>=8)note+=' 机械能含平动、转动、重力（地面为零）和弹簧势能。外力、风和传送带可对系统做功，摩擦与非弹性碰撞可耗能，离散积分也可能带来小幅数值漂移。'
 return {svg:z,kit:names,status,controls:controls(s,p),read:now?[[measures[s.view],f(val,3)+' '+units[s.view]],s.view===2?['质量',now.m+' kg']:['水平速度',f(now.vx)+' m/s'],s.view===3?['质量',now.m+' kg']:['竖直速度',f(now.vy)+' m/s'],s.view===1?['水平位置',f(now.x)+' m']:['离地高度',f(H-now.y)+' m'],...(s.view===8?[]:[['系统机械能',f(Et,3)+' J']]),['机械能变化',f(loss,3)+' J'],...(s.view===9?[]:[['系统水平动量',f(Pt,3)+' kg·m/s']]),...(s.view===10?[]:[['系统弹性能',f(Us,3)+' J']])]:[['重力加速度',s.g+' m/s²'],['已放置',s.parts.length+' / 20']],note:note+' 接触按刚体近似，两面摩擦取几何平均值，两个可动物体接触时取较小的恢复系数。曲线每约 0.05 秒取样，冲量为采样段内各次法向冲量大小之和。看弹性形变请选「滑块碰撞」。',formula:p?.kind==='spring'?'F=-k\\Delta x-bv_{\\rm rel}':'\\sum\\vec F=m\\vec a'}
}
Lab.add({id:'bench',editor:true,sub:'phy',title:'自由力学搭建台',ask:'选元件，搭一条自己的运动路线',pattern:/斜面|滑轮|轻绳|弹簧|受力图|牛顿|滑块|摩擦力|机械能|动能定理|传送带|碰撞|曲线运动|运动与速度/,hint:'拖动元件调位置，拖轨道两端调坡度。弹簧要选两个端点。滑轮先放轮轴，再点两个重物。搭错了可撤销。',refs:[['Planck.js · 刚体引擎','https://piqnt.com/planck.js/'],['定滑轮与绳长约束','https://piqnt.com/planck.js/docs/joint/pulley.html'],['OpenStax · 冲量与碰撞','https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions']],height:492,smooth:true,step:1/60,
 cases:[['空白搭建','clear','从滑块、斜面开始，比较不同的落差。'],['斜面碰撞','slope','第一块下滑撞上第二块，弹簧第一次被压缩多长？'],['定滑轮','pulley','把两边质量调成相等，观察系统能否自行启动。'],['水平弹簧','spring','将阻尼调为零，改变质量后再比较周期。'],['传送带','belt','改变带速与初速度方向，判断摩擦力方向何时发生变化。'],['摆动','pendulum','拖动小球改变摆长，记录周期。'],['对碰','duo','改两滑块的质量，比较碰撞前后的水平动量。'],['弧轨下滑','arc','从不同高度释放小球，观察轨道末端速率。'],['板块共速','board','光滑地面上，1 kg 滑块以 3.6 m/s 滑上 2 kg 长板。两者同速时应为 1.2 m/s。改变摩擦，看同速前是否滑出。'],['碰后返程','return','等质量弹性碰撞后，右块压缩弹簧。无阻尼时它回到原处能否再把左块撞回？试着增大阻尼。'],['滑轮弹簧','counter','重块下移使弹簧压缩。第一次速度最大时，重力差是否等于弹力？将阻尼调到零再对照。'],['多球传递','cradle','轻杆约束下的一列摆球。比较首球最低点速度和末球刚被撞开时的速度。改变其中一球的质量再试。']],
 init:()=>sample(),change,action,pointer:interact,tick,draw,drop:(s,x,y)=>{if(y<=322)put(s,cl((x-24)/D,0,W),cl((y-19)/D,0,H))}})
})()
