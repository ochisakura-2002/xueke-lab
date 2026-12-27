(()=>{
'use strict'
const {PI,sin,cos,hypot,atan2,exp,sqrt,min,max,abs,round}=Math,d=PI/180,r=(n,k=1)=>+n.toFixed(k),cl=(v,a,b)=>max(a,min(b,v)),arr=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const C='#0c7068',R='#b0472d',B='#285e91',I='#19292c',G='#657477',L='#cfdad5',W='white',F='#dcedea',Y='#f2b643'
const line=(x,y,u,v,c=I,w=2,ds='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(ds?'stroke-dasharray="'+ds+'"':'')+'/>'
const txt=(x,y,t,c=I,size=20,align='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" text-anchor="'+align+'">'+t+'</text>'
const circ=(x,y,radius,c=C,bg=c,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+bg+'"/>'
const box=(x,y,w,h,c=L,bg='none',radius=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke="'+c+'" fill="'+bg+'" stroke-width="2" rx="'+radius+'"/>'
const path=(p,c,w=2,bg='none',ds='')=>'<path d="'+p+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+bg+'" stroke-linejoin="round" stroke-linecap="round" '+(ds?'stroke-dasharray="'+ds+'"':'')+'/>'
const plot=(n,fn)=>Array.from({length:n+1},(_,i)=>(i?'L':'M')+fn(i/n).map(x=>r(x,2)).join(' ')).join('')
const hit=(k,body)=>'<g data-hit="'+k+'">'+body+'</g>'
const handle=(k,x,y,c=C)=>hit(k,circ(x,y,11,c,W,3)+circ(x,y,5,c)+circ(x,y,25,'none','transparent'))
const range=(k,l,a,b,q,u='')=>['range',k,l,a,b,q,u]
const btn=(k,l)=>['button',k,l,false]
const R0=1.65,PX=70,X0=165,Y0=201,U=16/PX,XB=(333-X0)/PX,XA=XB-2*U,gravity=9.8
const x=v=>X0+v*PX,y=v=>Y0-v*PX
const ks=[25,50,100],base='https://openstax.org/books/university-physics-volume-1/pages/'
let previous=null
// The angle measured from the downward vertical has
// sin(theta/2)=k cos(phi). This removes the endpoint singularity at release.
function descent(A){
 if(previous&&previous.A===A)return previous
 const k=sin(A/2),f=a=>sqrt(R0/gravity/(1-(k*cos(a))**2)),n=100,h=.5*PI/n,T=[0]
 for(let i=0;i<n;i++)T.push(T[i]+h*(f(i*h)+4*f((i+.5)*h)+f((i+1)*h))/6)
 function angle(t){
   let l=0,u=n
   while(u-l>1){let j=(u+l)>>1;if(T[j]<t)l=j;else u=j}
   return 2*Math.asin(k*cos(h*(l+(t-T[l])/(T[u]-T[l]))))
 }
 return previous={A,T:T[n],angle}
}
function solve(s){
 const A=s.angle*d,m=s.mass,K=ks[s.spring],M=s.catch?1+m:1,k=descent(A)
 const H=R0*(1-cos(A)),speed=sqrt(2*gravity*H),energy=m*gravity*H,w=sqrt(K/M)
 const t0=k.T,collision=t0+XA/speed,va=s.catch?m*speed/(1+m):(m-1)*speed/(1+m),vb=s.catch?va:2*m*speed/(1+m)
 const contact=collision+s.gap/vb,end=contact+PI/(2*w),loss=s.catch?energy-.5*M*vb**2:0,maxX=vb/w
 const pct=t=>100*t/end
 // The moving pair grips on impact in the sticky case. In the elastic case,
 // xA stays on the straight segment for all allowed settings until end.
 function at(t){
   t=cl(t,0,end)
   let i=0,a=0,xa=0,xb=XB,ua=0,ub=0,h=0,q=0,c=0
   if(t<t0){
    a=k.angle(t);xa=-R0*sin(a);h=R0*(1-cos(a));ua=sqrt(max(0,2*gravity*(H-h)))
   }else if(t<collision-1e-10){
    i=1;xa=(t-t0)*speed;ua=speed
   }else{
    q=loss
    if(t<contact-1e-10){i=2;ub=vb;xb+=vb*(t-collision)}
    else{
     i=3
     let phase=cl(w*(t-contact),0,PI/2)
     c=maxX*sin(phase);ub=vb*cos(phase);xb+=s.gap+c
     if(t>end-1e-10)i=4
    }
    if(s.catch){xa=xb-2*U;ua=ub}
    else{xa=XA+va*(t-collision);ua=va}
   }
   return {t,i,a,xa,xb,ua,ub,h,c,q,potential:m*gravity*h,kinetic:.5*(m*ua*ua+ub*ub),elastic:.5*K*c*c}
 }
 return {at,t0,collision,contact,end,energy,speed,maxX,va,vb,H,pct,K,loss}
}
function body(px,py,angle,c,bg,label,v){
 let len=v*11
 let p=box(-16,-16,32,32,c,bg,6)
 if(abs(len)>3)p+=line(0,-27,len,-27,c,3)+path('M'+(len-6*Math.sign(len))+' -32L'+len+' -27L'+(len-6*Math.sign(len))+' -22',c,2.7)
 return '<g transform="translate('+px+' '+py+') rotate('+angle+')">'+p+'</g>'+txt(px,py+7,label,c,20)
}
function spring(X){
 const a=X+8,z=565
 return line(X,185,X,217,I,4)+line(X,201,a,201,I)+path(plot(28,t=>[a+(z-a)*t,201+12*sin(t*14*PI)]),I,2.5)+line(z,201,576,201)+line(576,163,576,217,I,4)+arr(6,i=>line(576,165+i*10,585,157+i*10,G))
}
Lab.add({
id:'track',sub:'phy',title:'从圆弧到碰撞再到弹簧',ask:'如果碰撞后两个滑块粘在一起，弹簧还能压得和原来一样深吗？',hint:'沿圆弧拖起点，横拖弹簧左端调间距。先播放，再拖速度图回看碰撞前后。点乙块可以换碰头。',height:497,pattern:/动量|碰撞|弹性势能|机械能守恒|弹簧|滑块|能量转化|功与动能定理|圆弧轨道/,
refs:[['OpenStax · 机械能守恒',base+'8-3-conservation-of-energy'],['OpenStax · 弹性与非弹性碰撞',base+'9-4-types-of-collisions'],['OpenStax · 弹簧运动',base+'15-1-simple-harmonic-motion']],
init:()=>({angle:65,mass:.8,catch:0,gap:1,spring:1,t:0}),
draw(s){
 const p=solve(s),{at,t0,collision,contact,end,energy,speed,maxX,va,vb,H,pct,K,loss}=p
 const {i,t,a,xa,xb,ua,ub,c,q,potential,kinetic,elastic}=at(end*s.t/100)
 const release=x(-R0*sin(s.angle*d)),rh=y(H),sx=x(XB+U+s.gap+c),origin=x(XB+U+s.gap)
 let stage=['圆弧下滑','匀速滑行','碰后滑行','压缩弹簧','首次压缩最深'][i]
 let svg=txt(22,31,stage,I,24,'start')+txt(574,31,'t = '+t.toFixed(3)+' s',G,23,'end')
 svg+=line(24,49,576,49,L)
 svg+=path(plot(54,f=>[X0-(PX*R0+16)*sin((1-f)*PI/2),Y0-R0*PX+(R0*PX+16)*cos((1-f)*PI/2)]),I,3.2)+line(X0,217,576,217,I,3.2)
 svg+=line(X0,Y0-R0*PX,release,rh,L,2,'5 5')+line(X0,Y0-R0*PX,X0,Y0,L,2,'5 5')
 svg+=line(release,rh,release,Y0,G,2,'4 5')+line(release,Y0,X0,Y0,G,2,'4 6')
 svg+=path(plot(36,t=>[X0-R0*PX*sin(t*85*d),Y0-R0*PX*(1-cos(t*85*d))]),C,2,'none','3 7')
 svg+=txt(174,79,'落差 '+r(H,2)+' m',G,19,'start')+txt(174,111,'甲 '+s.mass+' kg',C,20,'start')
 svg+=txt(562,79,'k = '+K+' N/m',I,19,'end')+txt(562,111,s.catch?'粘连碰头':'弹性碰头',R,19,'end')
 svg+=txt(331,146,'乙 1 kg',B,19)+line(333,153,333,179,L,2,'3 5')+line(origin,154,origin,220,G,2,'4 4')
 if(i>=3)svg+=line(origin,157,sx,157,R,4)+txt(max(435,(sx+origin)/2),145,r(c*100,1)+' cm',R,19)
 svg+=spring(sx)
 svg+=handle('angle',release,rh,C)
 svg+=body(x(xa),y(R0*(1-cos(a))),a/d,C,F,'甲',ua)
 svg+=body(x(xb),Y0,0,B,'#e0edf6','乙',ub)
 if(i>=2&&s.catch)svg+=line(x(xa)+16,192,x(xa)+16,210,R,4)
 svg+=hit('angle',path(plot(40,t=>[X0-R0*PX*sin((.12+.88*t)*86*d),Y0-R0*PX*(1-cos((.12+.88*t)*86*d))]),'transparent',50))
 svg+=hit('coupler',box(x(xb)-24,175,48,50,'none','transparent'))
 svg+=hit('spring',line(sx,178,sx,216,'transparent',36)+circ(sx,176,6,R,W,2))
 const names=['重力','动能','弹性','损失'],colors=['#adcea9',C,B,R],v=[potential,kinetic,elastic,q]
 let cursor=19
 svg+=arr(4,j=>{
  let w=562*v[j]/energy,X=20+j*144
  let el=box(cursor,237,w,15,'none',colors[j])+box(X,264,12,12,'none',colors[j])+txt(X+18,277,names[j]+' '+v[j].toFixed(2),I,19,'start')
  cursor+=w;return el
 })
 svg+=txt(22,316,'沿轨速度 / (m·s⁻¹)',G,19,'start')+txt(321,316,'甲',C,21)+txt(386,316,'乙',B,21)+txt(578,316,'时间 / s',G,19,'end')
 const X=t=>57+498*t/end,Y=u=>425-85*u/speed
 svg+=line(57,330,57,458)+line(57,Y(0),565,Y(0))+line(57,Y(speed),555,Y(speed),L,2,'4 5')
 svg+=txt(49,431,0,G,19,'end')+txt(49,Y(speed)+6,r(speed),G,19,'end')
 const before=plot(60,f=>[X(f*t0),Y(at(f*t0).ua)])+'L'+X(collision)+' '+Y(speed)
 svg+=path(before,C,3.5)+line(X(collision),Y(speed),X(collision),Y(va),C,2.2,'4 5')
 svg+=line(X(collision),Y(0),X(collision),Y(vb),B,2,'4 5')+line(57,Y(0),X(collision),Y(0),B,3)
 svg+=arr(2,j=>path(plot(90,f=>{let z=collision+(end-collision)*f,o=at(z);return [X(z),Y(j?o.ub:o.ua)]}),j?B:C,j?3.2:4,'none',j&&s.catch?'5 6':''))
 svg+=line(X(contact),331,X(contact),457,G,2,'4 5')+line(X(t),329,X(t),457,R,2.4)
 svg+=arr(3,j=>txt(X([0,collision,end][j]),484,[(0),'碰撞 '+collision.toFixed(2),end.toFixed(2)][j],G,19))
 svg+=circ(X(t),Y(ua),6,C)+circ(X(t),Y(ub),5,B)+hit('time',box(37,326,548,146,'none','transparent'))
 let lesson=i<2?'沿光滑圆弧下滑，重力势能转化为动能。碰前速率只取决于落差。':i===2?'碰撞瞬间总动量守恒。'+(s.catch?'碰头粘合，动能减少 '+loss.toFixed(2)+' J。':'理想弹性碰撞，动能也守恒。'):'接触弹簧后，弹力持续改变滑块的动量。'+(va<0?'最深处乙瞬时静止，甲仍在反向滑行。':'压到最深时，两块的速度都为零。')
 return {svg,read:[['甲速度',r(ua,3)+' m/s'],['乙速度',r(ub,3)+' m/s'],['当前压缩',r(c*100,2)+' cm'],['动能损失',r(q,2)+' J']],note:lesson+'忽略摩擦、转动和弹簧质量，g 取 9.8 m/s²。能量条单位为 J。观察至首次最大压缩。',controls:[range('t','时间进度',0,100,.1,'%'),btn('start','回到释放点'),btn('before','碰撞前'),btn('after','碰撞后'),btn('touch','刚碰到弹簧'),btn('end','最大压缩'),['choose','catch','更换碰头',['弹性碰撞','碰后粘连']],['choose','spring','更换弹簧',['软 25','中 50','硬 100']],range('angle','释放角',20,85,1,'°'),range('mass','甲质量',.5,1,.05,' kg'),range('gap','乙与弹簧的间距',.5,1.3,.05,' m')],formula:i<2?'mgh=\\frac12mv^2':i===2?'m_1v=m_1v_1+m_2v_2':s.catch?'(m_1+m_2)v_2^2=kx_{\\max}^2':'m_2v_2^2=kx_{\\max}^2'}
},
change(s,k,v){s.running=false;s[k]=v;if(k!=='t')s.t=0},
pointer(s,k,u,v,phase){
 s.running=false
 if(k==='time')s.t=cl(100*(u-57)/498,0,100)
 if(k==='angle'){s.t=0;s.angle=cl(round(atan2(X0-u,v-Y0+R0*PX)/d),20,85)}
 if(k==='coupler'&&phase==='down'){s.catch=1-s.catch;s.t=0}
 if(k==='spring'){s.t=0;s.gap=cl(round(20*(u-349)/PX)/20,.5,1.3)}
},
action(s,k){
 s.running=false
 const p=solve(s)
 s.t=({start:0,before:p.pct(p.collision-1e-6),after:p.pct(p.collision),touch:p.pct(p.contact),end:100})[k]
},
tick(s,dt){if(s.t>=100)s.t=0;s.t=min(100,s.t+100*dt/solve(s).end);if(s.t>=100)s.running=false}
})
})()

