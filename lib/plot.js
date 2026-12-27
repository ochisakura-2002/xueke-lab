(()=>{
'use strict'
// Grammar for a small real-valued graphing calculator. Nodes are closures over
// tokens from this whitelist. No user text is inserted into executable code.
const functions={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,exp:Math.exp,ln:Math.log,log:Math.log10,abs:Math.abs,sqrt:Math.sqrt}
const binary={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y,'/':(x,y)=>x/y,'^':Math.pow}
const err=m=>{throw Error(m)}
const finite=Number.isFinite
const cap=(x,a,b)=>Math.max(a,Math.min(b,x))
const normal=r=>String(r).trim().toLowerCase().replace(/[\s　]/g,'').replace(/π/g,'pi').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[⋅×·]/g,'*').replace(/÷/g,'/').replace(/[−－]/g,'-').replace(/＝/g,'=').replace(/（/g,'(').replace(/）/g,')').replace(/＋/g,'+').replace(/√/g,'sqrt')
const num=/^(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:e[+-]?\d+)?/
const name=/^(asin|acos|atan|sin|cos|tan|exp|ln|log|sqrt|abs|pi|[axye])/ // identifier tokens
function parse(raw){
 if(!raw)err('请补全等号两边')
 if(raw.length>112)err('请将表达式缩短到 112 个字符以内')
 let ts=[],i=0
 for(let rest=raw;rest;){
  const n=rest.match(num),nm=rest.match(name)
  if(n){
   if(typeof ts[ts.length-1]==='number'||!finite(+n[0]))err('数字格式不正确')
   ts.push(+n[0]);rest=rest.slice(n[0].length)
  }else if(nm){ts.push(nm[0]);rest=rest.slice(nm[0].length)}
  else if('()+-*/^'.includes(rest[0])){ts.push(rest[0]);rest=rest.slice(1)}
  else err('仅支持数字、变量 x y a、常数 pi e 与常用函数')
 }
 const expr=(min=0)=>{
  let t=ts[i++],fn,tex=String(t)
  if(typeof t==='number')fn=()=>t
  else if(t==='pi'){fn=()=>Math.PI;tex='\\pi '}
  else if(t==='e')fn=()=>Math.E
  else if(t==='x')fn=x=>x
  else if(t==='y')fn=(x,y)=>y
  else if(t==='a')fn=(x,y,a)=>a
  else if(t==='-'||t==='+'){let arg=expr(3);fn=t==='-'?(x,y,a)=>-arg(x,y,a):arg;tex=t+arg.tex}
  else if(t==='('){fn=expr();if(ts[i++]!==')')err('缺少右括号');tex='('+fn.tex+')'}
  else if(Object.prototype.hasOwnProperty.call(functions,t)){
   if(ts[i++]!=='(')err('函数名后要用括号，如 sin(x)')
   let arg=expr(),f=functions[t];if(ts[i++]!==')')err('函数内缺少右括号')
   fn=(x,y,a)=>f(arg(x,y,a))
   tex=t==='sqrt'?'\\sqrt{'+arg.tex+'}':t==='abs'?'\\lvert '+arg.tex+'\\rvert ':'\\'+(t.startsWith('a')?'arc'+t.slice(1):t)+'('+arg.tex+')'
  }else err('请补全括号内或运算符旁的式子')
  while(i<ts.length&&ts[i]!==')'){
   let op=ts[i],prec=op==='+'||op==='-'?1:op==='^'?4:2
   if(prec<min)break
   let explicit=typeof op==='string'&&'+-*/^'.includes(op)
   if(explicit)i++
   else op='*'
   let r=expr(prec+(op==='^'?0:1)),l=fn,f=binary[op]
   fn=(x,y,a)=>f(l(x,y,a),r(x,y,a))
   tex=op==='/'?'\\frac{'+tex+'}{'+r.tex+'}':op==='^'?'{'+tex+'}^{'+r.tex+'}':tex+(op==='*'?(explicit?'\\cdot ':' '):op)+r.tex
  }
  fn.tex=tex
  return fn
 }
 let fn=expr()
 if(i!==ts.length)err('括号未配对')
 return {fn,x:ts.includes('x'),y:ts.includes('y'),a:ts.includes('a')}
}
function compile(input,a){
 const eq=normal(input),parts=eq.split('=')
 if(parts.length>2)err('每行只能使用一个等号')
 if(parts.length===1)parts.unshift('y')
 let [p,q]=parts.map(parse)
 const bind=cue=>(x,y)=>cue.fn(x,y,a)
 let F=(x,y)=>p.fn(x,y,a)-q.fn(x,y,a),f=null,kind=0
 if(!p.x&&!q.x&&!p.y&&!q.y)err('方程须含 x 或 y')
 if(parts[0]===parts[1])err('等式两边相同，不能确定一条曲线')
 if(parts[0]==='y'&&!q.y){f=bind(q);kind=1}
 else if(parts[1]==='y'&&!p.y){f=bind(p);kind=1}
 else if(parts[0]==='x'&&!q.x){f=bind(q);kind=2}
 else if(parts[1]==='x'&&!p.x){f=bind(p);kind=2}
 return {F,kind,f,eq,tex:p.fn.tex+'='+q.fn.tex,parameter:p.a||q.a}
}
const W=560,H=400,X=20,Y=56,M=X+W/2,N=Y+H/2
function view(s){
 let z=s.scale
 return {px:x=>M+(x-s.x)*z,py:y=>N-(y-s.y)*z,x:p=>s.x+(p-M)/z,y:p=>s.y+(N-p)/z,z}
}
const inBox=(x,y,p=0)=>x>=X-p&&x<=X+W+p&&y>=Y-p&&y<=Y+H+p
function cut(segs,x,y,u,v){
 if(segs.length>=4500||!finite(x+y+u+v))return
 if(!inBox(x,y)||!inBox(u,v)){
  let ax=x,ay=y,dx=u-x,dy=v-y,i=0,j=1
  if(!inBox(x,y)&&!inBox(u,v)&&((x<X&&u<X)||(x>X+W&&u>X+W)||(y<Y&&v<Y)||(y>Y+H&&v>Y+H)))return
  if(dx){let a=(X-x)/dx,b=(X+W-x)/dx;i=Math.max(i,Math.min(a,b));j=Math.min(j,Math.max(a,b))}
  if(dy){let a=(Y-y)/dy,b=(Y+H-y)/dy;i=Math.max(i,Math.min(a,b));j=Math.min(j,Math.max(a,b))}
  if(j<i)return
  x=ax+dx*i;y=ay+dy*i;u=ax+dx*j;v=ay+dy*j
 }
 if(Math.abs(u-x)+Math.abs(v-y)>1e-6)segs.push([x,y,u,v])
}
function explicit(g,b){
 const vert=g.kind===2,at=vert?t=>b.px(g.f(0,b.y(t))):t=>b.py(g.f(b.x(t),0))
 let out=[],start=vert?Y:X,end=start+(vert?H:W)
 let boundaries=0
 function edge(x,u,y){
  if(++boundaries>40)return
  let a=x,c=u,w=y
  for(let i=0;i<48;i++){
   let m=(a+c)/2,v=at(m)
   if(finite(v)){a=m;w=v}else c=m
  }
  if(!finite(w)||Math.abs(w-y)>85)return
  if(vert)cut(out,y,x,w,a);else cut(out,x,y,a,w)
 }
 function part(x,u,y,v,d){
   if(!finite(y)&&!finite(v))return
   if(!d&&(!finite(y)||!finite(v)))return finite(y)?edge(x,u,y):edge(u,x,v)
   if(!finite(y)||!finite(v)||Math.abs(y-v)>11){
    let m=(x+u)/2,w=at(m)
    if(!finite(w)||!finite(y)||!finite(v)||Math.abs(w-(y+v)/2)>.32){
     if(d){part(x,m,y,w,d-1);part(m,u,w,v,d-1)}
     return
    }
   }
   if(vert)cut(out,y,x,v,u)
   else cut(out,x,y,u,v)
 }
 let y=at(start)
 for(let x=start;x<end;x+=1.25){
  let v=at(x+1.25)
  part(x,x+1.25,y,v,5);y=v
 }
 return out
}
// Isocontour of F = 0. At a saddle use the sign at the cell center.
// Re-check edge roots to avoid drawing a pole such as 1/(x-y)=0.
function implicit(g,b){
 let out=[],gap=4,n=W/gap,m=H/gap,f=(x,y)=>g.F(b.x(x),b.y(y)),row=new Float64Array(n+1),next=new Float64Array(n+1)
 for(let i=0;i<=n;i++)row[i]=f(X+i*gap,Y)
 function root(x,y,dx,dy,u,v){
  let a=0,h=1,t=u/(u-v),best=Math.min(Math.abs(u),Math.abs(v))
  if(!best)return !u?[x,y]:[x+dx,y+dy]
  for(let j=0;j<5;j++){
   let w=f(x+t*dx,y+t*dy)
   if(!finite(w))return
   if(Math.abs(w)<=best*1e-4)return [x+t*dx,y+t*dy]
   if((w<0)===(u<0)){u=w;a=t}else{v=w;h=t}
   t=a+(h-a)*u/(u-v)
  }
  if(Math.abs(f(x+t*dx,y+t*dy))<best*.5)return [x+t*dx,y+t*dy]
 }
 for(let j=0;j<m;j++){
  let y=Y+j*gap
  for(let i=0;i<=n;i++)next[i]=f(X+i*gap,y+gap)
  for(let i=0;i<n;i++){
   let a=row[i],c=row[i+1],d=next[i+1],e=next[i],x=X+i*gap
   if(!finite(a+c+d+e)||Math.min(a,c,d,e)>=0||Math.max(a,c,d,e)<0)continue
   let l=[]
   if((a<0)!==(c<0))l.push(root(x,y,gap,0,a,c))
   if((c<0)!==(d<0))l.push(root(x+gap,y,0,gap,c,d))
   if((e<0)!==(d<0))l.push(root(x,y+gap,gap,0,e,d))
   if((a<0)!==(e<0))l.push(root(x,y,0,gap,a,e))
   if(l.length===4&&(f(x+gap/2,y+gap/2)<0)!==(a<0))l.unshift(l.pop())
   for(let k=0;k<l.length;k+=2)if(l[k]&&l[k+1])cut(out,...l[k],...l[k+1])
   if(out.length>=4500)return out
  }
  let cache=next;next=row;row=cache
 }
 return out
}

// A short Newton refinement is run only on nearby visible strokes, never on
// arbitrary guesses across the plane. Singular and coincident pairs are skipped.
function refine(A,B,s,t,b){
 let x=b.x(s),y=b.y(t),d=.0008/b.z
 for(let i=0;i<26;i++){
  let u=A(x,y),v=B(x,y)
  if(!finite(u+v)||Math.abs(b.px(x)-s)>16||Math.abs(b.py(y)-t)>16)return
  if(u===0&&v===0&&inBox(b.px(x),b.py(y),.001))return [b.px(x),b.py(y)]
  let ax=(A(x+d,y)-A(x-d,y))/(2*d),ay=(A(x,y+d)-A(x,y-d))/(2*d)
  let bx=(B(x+d,y)-B(x-d,y))/(2*d),by=(B(x,y+d)-B(x,y-d))/(2*d)
  let det=ax*by-ay*bx,nn=Math.hypot(ax,ay),mm=Math.hypot(bx,by)
  if(!finite(det)||Math.abs(det)<=1e-11*nn*mm)return
  let dx=(by*u-ay*v)/det,dy=(ax*v-bx*u)/det
  if(!finite(dx+dy))return
  if(Math.hypot(dx,dy)*b.z<2e-6&&Math.abs(u)<nn*1e-7/b.z&&Math.abs(v)<mm*1e-7/b.z){
   x-=dx;y-=dy
   if(inBox(b.px(x),b.py(y),.001)&&finite(A(x,y)+B(x,y)))return [b.px(x),b.py(y)]
   return
  }
  x-=dx;y-=dy
 }
}
function gridCells(a,margin,fn){
 let u=Math.floor((Math.min(a[0],a[2])-margin)/10),v=Math.floor((Math.max(a[0],a[2])+margin)/10)
 let l=Math.floor((Math.min(a[1],a[3])-margin)/10),h=Math.floor((Math.max(a[1],a[3])+margin)/10)
 for(let i=u;i<=v;i++)for(let j=l;j<=h;j++)fn(i+128*j)
}
function pairs(gs,b){
 let found=[],overlap=false,truncated=false
 for(let j=0;j<gs.length;j++){
  let p=gs[j]
  if(!p.segs.length)continue
  let cover=new Map()
  for(let e of p.segs)gridCells(e,0,k=>{if(!cover.has(k))cover.set(k,[]);cover.get(k).push(e)})
  for(let i=j+1;i<gs.length;i++){
   let q=gs[i],A=p.F,B=q.F,calls=0,total=0
   if(!q.segs.length)continue
   let same=0
   for(let h=0;h<9;h++){
    let [u,v]=q.segs[Math.floor(h*q.segs.length/9)],x=b.x(u),y=b.y(v)
    if(Math.abs(A(x,y))<1e-12&&Math.abs(B(x,y))<1e-12)same++
   }
   if(p.eq===q.eq||same===9&&q.segs.length>10){overlap=true;continue}
   for(let a of q.segs){
    if(calls>440||total>54000||found.length>=80){truncated=true;break}
    let best=Infinity,candidate=null
    gridCells(a,1.6,k=>{
     let around=cover.get(k);if(!around)return
     for(let c of around){
      if(++total>54000)return
      let dx=Math.max(Math.min(a[0],a[2])-Math.max(c[0],c[2]),Math.min(c[0],c[2])-Math.max(a[0],a[2]),0)
      let dy=Math.max(Math.min(a[1],a[3])-Math.max(c[1],c[3]),Math.min(c[1],c[3])-Math.max(a[1],a[3]),0)
      let d=dx*dx+dy*dy
      if(d>2.56||d>=best)continue
      best=d;candidate=c
     }
    })
    if(!candidate)continue
    let c=candidate,s=(Math.max(Math.min(a[0],a[2]),Math.min(c[0],c[2]))+Math.min(Math.max(a[0],a[2]),Math.max(c[0],c[2])))/2
    let t=(Math.max(Math.min(a[1],a[3]),Math.min(c[1],c[3]))+Math.min(Math.max(a[1],a[3]),Math.max(c[1],c[3])))/2
    calls++
    let at=refine(A,B,s,t,b)
    if(!at){
     for(let v of [a,c]){
      for(let h of [0,2]){
       let u=b.x(v[h]),w=b.y(v[h+1])
       if(A(u,w)===0&&B(u,w)===0){at=[v[h],v[h+1]];break}
      }
      if(at)break
     }
    }
    if(!at)continue
    let exists=found.find(z=>Math.hypot(z.x-at[0],z.y-at[1])<.12)
    if(exists){exists.set.add(p.i);exists.set.add(q.i)}
    else found.push({x:at[0],y:at[1],set:new Set([p.i,q.i])})
   }
  }
 }
 return {found:found.sort((a,b)=>Math.abs(a.x-b.x)>.01?a.x-b.x:b.y-a.y),overlap,truncated}
}
const colors=['#086c62','#b1442c','#245a99'],ink='#19292c',gray='#59696a',white='#ffffff'
const round=x=>Math.round(x*100)/100
const show=(x,precision=5)=>Math.abs(x)<1e-8?'0':String(+x.toFixed(precision))
const safe=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const text=(x,y,t,c=ink,n=20,a='middle',bold=false)=>'<text x="'+round(x)+'" y="'+round(y)+'" font-size="'+n+'" text-anchor="'+a+'" fill="'+c+'" font-weight="'+(bold?650:400)+'">'+safe(t)+'</text>'
const line=(x,y,u,v,c=gray,w=2,d='')=>'<line x1="'+round(x)+'" y1="'+round(y)+'" x2="'+round(u)+'" y2="'+round(v)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>'
const rect=(x,y,w,h,c,f=white,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="2"/>'
const dot=(x,y,r,c,f=white,w=2)=>'<circle cx="'+round(x)+'" cy="'+round(y)+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>'
function grid(b){
 let x0=b.px(0),y0=b.py(0)
 let unit=10**Math.floor(Math.log10(65/b.z)),step=[1,2,5,10].map(u=>unit*u).find(u=>u*b.z>=61)
 let g=rect(X,Y,W,H,'#becdca'),labels=''
 let min=Math.ceil(b.x(X)/step),max=Math.floor(b.x(X+W)/step)
 let top=cap(y0+22,Y+25,Y+H-8),left=cap(x0-8,X+46,X+W-14)
 for(let i=min;i<=max;i++){
  let u=b.px(step*i),str=show(step*i)
  if(i!==0)g+=line(u,Y,u,Y+H,'#e1ebe9',1.3)
  if(u>X+8+str.length*5&&u<X+W-8-str.length*5&&str.length*10<step*b.z-1)
   labels+=text(i?u:u-13,top,str,gray,19)
 }
 min=Math.ceil(b.y(Y+H)/step);max=Math.floor(b.y(Y)/step)
 for(let i=min;i<=max;i++){
  let v=b.py(step*i),str=show(step*i)
  if(i!==0)g+=line(X,v,X+W,v,'#e1ebe9',1.3)
  if(i!==0&&v>Y+21&&v<Y+H-15&&Math.abs(v+6-top)>17)labels+=text(Math.max(left,X+str.length*11+2),v+6,str,gray,19,'end')
 }
 if(x0>X&&x0<X+W)g+=line(x0,Y,x0,Y+H,ink,2)+text(x0+9,Y+20,'y',ink,19,'start',true)
 if(y0>Y&&y0<Y+H)g+=line(X,y0,X+W,y0,ink,2)+text(X+W-7,y0-8,'x',ink,19,'end',true)
 return g+labels
}
function svgPath(g){
 let lastX,lastY,d=''
 for(let [x,y,u,v] of g.segs){
  if(x!==lastX||y!==lastY)d+='M'+round(x)+' '+round(y)
  d+='L'+round(u)+' '+round(v)
  lastX=u;lastY=v
 }
 return '<path d="'+d+'" fill="none" stroke="'+colors[g.i]+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
}
let stored=null
function build(s){
 let items=[s.f1,s.f2,s.f3],stamp=JSON.stringify([items,s.x,s.y,s.a,s.scale,s.hide])
 if(stored&&stored.stamp===stamp)return stored
 let b=view(s),gs=[],errors=[],legend='',hasA=false,dense=false
 items.forEach((raw,i)=>{
  let label=normal(raw),x=13+i*195,vis=!s.hide[i],cl=vis?colors[i]:gray
  if(label==='')return
  try{
   let g=compile(raw,s.a)
   hasA=hasA||g.parameter
   if(vis){
    g.i=i;g.segs=g.kind?explicit(g,b):implicit(g,b)
    if(g.segs.length>=4500)dense=true
    gs.push(g)
   }
  }catch(e){errors.push('第 '+(i+1)+' 行 · '+e.message);label='请检查输入';cl=colors[1]}
  label=label.replace(/\^([0123456789]+)(?![\d.^])/g,(m,n)=>[...n].map(ch=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+ch]).join('')).replace(/pi/g,'π').replace(/\*/g,'·')
  let short=label.length>13?label.slice(0,12)+'…':label
  legend+='<g data-hit="plot'+i+'">'+rect(x,3,184,46,vis?cl:'#c7d1d5',vis?white:'#edf1f2',7)+dot(x+20,26,8,cl,vis?cl:white)+text(x+36,33,short,cl,19,'start',true)+'</g>'
 })
 let calc=pairs(gs,b),scene=legend+grid(b)+gs.map(svgPath).join('')
 let r={stamp,scene,gs,b,errors,hasA,dense,...calc}
 stored=r
 return r
}
function nearest(gs,x,y){
 let point=null,best=Infinity
 for(let g of gs)for(let [u,v,a,b] of g.segs){
  let dx=a-u,dy=b-v,k=cap(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy),0,1)
  let sx=u+dx*k,sy=v+dy*k,d=(x-sx)**2+(y-sy)**2
  if(d<best){best=d;point={x:sx,y:sy,id:g.i}}
 }
 return point
}
function describe(p,b){return '('+show(b.x(p.x))+', '+show(b.y(p.y))+')'}
function point(s,g){
 if(s.trace)return {...s.trace,title:'曲线 '+(s.trace.id+1)}
 let k=s.index%g.found.length,p=g.found[k]
 if(!p)return null
 return {...p,title:'交点 '+(k+1)+' · '+[...p.set].sort().map(i=>i+1).join('与')}
}
function focus(s,x,y){
 let {gs,found}=build(s),best=24,near=-1
 found.forEach((p,i)=>{let d=Math.hypot(p.x-x,p.y-y);if(d<=best){best=d;near=i}})
 if(near>=0){s.index=near;s.trace=null}
 else s.trace=nearest(gs,x,y)
}
function clearFocus(s){s.trace=null;s.index=0;s.drag=null}
function resetView(s){s.x=0;s.y=0;s.scale=47;clearFocus(s)}
const defaults=()=>({f1:'y=x^2',f2:'2x+y-3=0',f3:'',a:1,scale:34,x:-1,y:4.5,mode:0,index:0,hide:[false,false,false],drag:null,trace:null})
const presets={
 parabola:['y=x^2','2x+y-3=0',''],
 oval:['x^2/4+y^2/9=1','y=a*x',''],
 sine:['y=sin(x)','y=cos(x)','y=a/2'],
 roots:['y=x^2-2x+a','y=0','']
}
const act=(k,t,disabled=false)=>['button',k,t,disabled]

Lab.add({id:'plot',sub:'math',title:'函数与方程绘图仪',ask:'两条曲线相交时，交点为什么能同时满足两个方程？',
 hint:'输入方程后回车，点顶栏开关曲线。拖动画布平移，点交点读数，切到描点可沿曲线滑动。试试加入参数 a。',
 pattern:/函数|曲线|二次方程|方程组|数形结合|直角坐标|直线的方程|圆的方程|定义域|抛物线|椭圆|双曲线|三角比|图像与性质|基本导数|切线方程/,
 refs:[['Desmos · 图形计算器使用说明','https://help.desmos.com/hc/en-us/articles/202529279-Desmos-Graphing-Calculator-User-Guide'],['OpenStax · 非线性方程组与图像','https://openstax.org/books/intermediate-algebra/pages/11-5-solve-systems-of-nonlinear-equations'],['École Polytechnique · 等值线绘制方法','https://www.enseignement.polytechnique.fr/profs/informatique/Eric.Goubault/presentation_NuwanHerath.pdf#page=12']],
 init:defaults,height:512,
 draw(s){
  const g=build(s),b=g.b,p=point(s,g),num=g.found.length
  let svg=g.scene
  if(p){
   svg+=line(p.x,Y,p.x,Y+H,'#5d7076',1.6,'5 4')+line(X,p.y,X+W,p.y,'#5d7076',1.6,'5 4')
  }
  for(let v of g.found)svg+=dot(v.x,v.y,5,ink,white,2.4)
  if(p)svg+=dot(p.x,p.y,8,ink,'#ffcb56',3)
  let status=g.errors[0]||(!g.gs.length?'请添加或显示一条曲线':!g.gs.some(o=>o.segs.length)?'视窗内暂未画出曲线，试试缩小':p?p.title+'　'+describe(p,b):'点曲线取近似坐标')
  if(status.length>42)status=status.slice(0,41)+'…'
  svg+='<g data-hit="sheet">'+rect(X,Y,W,H,'none','transparent')+'</g>'+text(300,492,status,g.errors.length?colors[1]:ink,status.length>34?19:22,'middle',true)
  let note=(g.errors.length?g.errors.join('。')+'。':g.overlap?'有曲线可能重合，未列举重合部分的交点。':g.dense||g.truncated?'图线过密，仅显示部分结果。请放大或降低频率。':num?'交点满足相交的两个方程，读出坐标后分别代入验证。':'可输入 y=x^2、2x+y=3 或 x^2/4+y^2/9=1，角度用弧度。')
  note+=' 数值采样仅供估读，密集曲线、孤立点和相切处可能漏检。'
  let controls=[['text','f1','曲线 1 · 绿','y=x^2'],['text','f2','曲线 2 · 赭','2x+y-3=0'],['text','f3','曲线 3 · 蓝','x^2/4+y^2/9=1'],
   ['choose','mode','拖动方式',['移动视窗','沿线描点']],act('zoom','＋ 放大',s.scale>=800),act('out','− 缩小',s.scale<=5),act('center','视窗归位'),act('next','下一交点',!num)]
  if(g.hasA)controls.push(['range','a','参数 a',-4,4,.05,''])
  controls.push(act('parabola','直线与抛物线'),act('oval','椭圆与动直线'),act('sine','三角函数'),act('roots','实根个数'))
  let eqs=g.gs.filter(v=>!p||(p.set?p.set.has(v.i):p.id===v.i)).map(v=>v.tex)
  let formula=eqs.length&&eqs.every(t=>t.length<90)?(eqs.length===1?eqs[0]:'\\begin{gathered}'+eqs.join('\\\\')+'\\end{gathered}'):''
  return {svg,read:[['视窗交点',String(num)+(g.truncated?' +':'')],['选中坐标',p?describe(p,b):'—'],['横轴范围',show(b.x(X),2)+' 至 '+show(b.x(X+W),2)]],note,controls,formula}
 },
 change(s,k,v){
  s[k]=v
  if(/^f[123]$/.test(k))s.hide[+k[1]-1]=false
  clearFocus(s)
 },
 action(s,k){
  if(k==='next'){let n=build(s).found.length;if(n)s.index=(s.index+1)%n;s.trace=null;return}
  if(k==='zoom'||k==='out'){
   let g=build(s),p=point(s,g)
   if(k==='zoom'&&p){s.x=g.b.x(p.x);s.y=g.b.y(p.y)}
   s.scale=cap(s.scale*(k==='zoom'?1.5:2/3),5,800);clearFocus(s)
   if(p)focus(s,k==='zoom'?M:p.x,k==='zoom'?N:p.y)
   return
  }
  if(k==='center'){resetView(s);return}
  if(Object.prototype.hasOwnProperty.call(presets,k)){
   let [f1,f2,f3]=presets[k];Object.assign(s,defaults(),{f1,f2,f3});if(k!=='parabola')resetView(s)
  }
 },
 pointer(s,k,x,y,phase){
  if(k.startsWith('plot')){
   if(phase==='down'){let i=+k[4];s.hide[i]=!s.hide[i];clearFocus(s)}
   return
  }
  if(phase==='down'){
   s.drag={x,y,x0:s.x,y0:s.y,moved:false};if(s.mode)focus(s,x,y)
   return
  }
  if(!s.drag)return
  let dx=x-s.drag.x,dy=y-s.drag.y
  if(Math.hypot(dx,dy)>4)s.drag.moved=true
  if(s.mode)focus(s,x,y)
  else if(s.drag.moved){
   s.x=cap(s.drag.x0-dx/s.scale,-999,999);s.y=cap(s.drag.y0+dy/s.scale,-999,999);s.trace=null;s.index=0
  }else if(phase==='up')focus(s,x,y)
  if(phase==='up')s.drag=null
 }
})
})()

