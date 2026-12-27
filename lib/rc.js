;(function(){
'use strict'
// R in kOhm, C in microfarads, time in s, voltage in V, current in mA.
// A stored segment is [switching time, initial voltage, EMF, R, position].
// Analytic propagation keeps Uc continuous at every switch, even at fast replay.
const K='#19292c',A='#0c7068',O='#b0472d',B='#285e91',G='#647478',L='#cfdbdf',W='#fff'
const modeNames=['充电','断开','放电']
const f=(x,d=3)=>+x.toFixed(d),fmt=x=>Math.abs(x)>0&&Math.abs(x)<.0005?'≈ 0':String(f(x))
const line=(x,y,X,Y,c=K,w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>'
const text=(x,y,t,c=K,anchor='middle',size=20)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+t+'</text>'
const path=(d,c=K,w=2.4,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const rec=(x,y,w,h,fill,c='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>'
const dot=(x,y,r,fill=W,c=K)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>'
const hit=(k,x,y,w,h)=>'<g data-hit="'+k+'" style="cursor:pointer">'+rec(x,y,w,h,'transparent')+'</g>'
const last=s=>s.log[s.log.length-1]
const tau=s=>s.r*s.c/1000
function sample(s,q,t){
 const [start,u0,e,r,m]=q,goal=m===0?e:0
 const u=m===1?u0:goal+(u0-goal)*Math.exp(-(t-start)*1000/(r*s.c))
 const ur=m===1?0:goal-u
 return [u,ur,s.c*u,ur/r]
}
function segment(s,v){
 if(last(s)?.[0]===s.t)s.log.pop()
 s.log.push([s.t,v,s.e,s.r,s.mode])
}
function clean(s,v){
 s.running=false;s.log=[];s.t=0;segment(s,v)
}
function change(s,k,v){
 if(k==='probe'||k==='span'){s[k]=v;return}
 if(s[k]===v)return
 let before=sample(s,last(s),s.t)[0]
 s[k]=v
 if(k==='c')clean(s,0)
 else segment(s,before)
}
function advance(s,dt){
 s.t=f(s.t+dt,8)
 // Keep the latest 30 seconds and the preceding boundary needed for the curve.
 while(s.log.length>1&&s.log[1][0]<s.t-30)s.log.shift()
}
function action(s,k){
 if(k==='empty')clean(s,0)
 if(k==='full'){s.mode=2;clean(s,s.e)}
 if(k==='clear')clean(s,sample(s,last(s),s.t)[0])
 if(k==='tau'){s.running=false;advance(s,tau(s))}
}
function layout(s,U,I){
 let v=text(151,31,'单刀双掷开关',K)
 // The lower switch contact and the negative terminal share the bottom rail.
 v+=path('M32 203V77H110M32 217V330H277V250M110 177V330M180 127H202M254 127H277V220')
 v+=line(9,203,55,203,K,3.5)+line(20,217,44,217,K,3.5)+text(67,203,'+',O)+text(67,230,'−',B)
 v+=text(65,269,s.e+' V')
 v+=rec(202,115,52,24,W,K)+text(232,97,s.r+' kΩ',s.probe===1?O:K)
 v+=line(234,220,320,220,K,4)+line(234,250,320,250,K,4)+text(219,243,s.c+' μF',s.probe!==1?O:K,'end')
 let count=U>.005?2*Math.ceil(U/4):0
 for(let j=0;j<count;j++){
  let x=277+14*(j-(count-1)/2)
  v+=line(x-5,209,x+5,209,O,2.5)+line(x,204,x,214,O,2.5)+line(x-5,261,x+5,261,B,2.5)
 }
 v+=dot(110,330,4,K)+line(180,127,110,77+50*s.mode,A,5)
 for(let j=0;j<3;j++){
  let y=77+50*j
  if(j!==1)v+=dot(110,y,6,s.mode===j?A:W,K)
  else v+=dot(110,y,5,W,G)
  v+=text(96,y-10,modeNames[j],s.mode===j?A:G,'end',19)
 }
 v+=dot(180,127,6,W,K)
 if(Math.abs(I)>.0005){
  let forward=I>0
  v+=line(305,161,305,187,O,3)
  v+=path(forward?'M299 179L305 187L311 179':'M299 169L305 161L311 169',O,3)
  v+=text(289,181,'I',O)
 }
 v+=text(198,289,'Q / μC',G)+text(198,316,fmt(U*s.c),A)
 v+=text(167,378,'τ = RC = '+f(tau(s))+' s',K,'middle',22)
 v+=hit('gate',48,40,144,163)+hit('r',195,70,112,80)+hit('c',230,195,94,81)
 return v
}
const nice=a=>{
 if(!a||a<1e-9)return 1
 let m=Math.pow(10,Math.floor(Math.log10(a)))
 return [1,1.5,2,2.5,3,4,5,6,8,10].find(x=>x*m>=a-1e-10)*m
}
function plot(s,ch,y,scope,high,low){
 // Duplicate the switching instant for a vertical current step but no Uc jump.
 const x0=390,x1=576,h=112
 let left=Math.max(0,s.t-scope),right=left+scope
 const X=t=>x0+(t-left)*(x1-x0)/scope
 const Y=v=>y+h-h*(v-low)/(high-low)
 let color=ch===3?B:ch===1?O:A
 let label=['Uᴄ / V','Uʀ / V','Q / μC','I / mA'][ch]
 let v=text(366,y-17,label,color,'start',21)+text(582,y-17,fmt(sample(s,last(s),s.t)[ch]),color,'end',20)
 v+=line(x0,y-3,x0,y+h,K)+line(x0,Y(0),x1+5,Y(0),G)
 for(let z of [low,(low+high)/2,high]){
  if(z!==0)v+=line(x0,Y(z),x1,Y(z),L,1.8,'5 4')
  v+=text(x0-9,Y(z)+7,f(z,4),G,'end',19)
 }
 v+=text(x0,y+h+26,f(left,1),G,'middle',19)+text(x1,y+h+26,f(right,1),G,'end',19)+text((x0+x1)/2,y+h+26,'t / s',G)
 let curve=''
 for(let i=0;i<s.log.length;i++){
  let q=s.log[i],a=Math.max(left,q[0]),b=s.log[i+1]?.[0]??s.t
  if(b<left)continue
  const n=Math.max(1,Math.ceil((b-a)*200/scope))
  for(let j=0;j<=n;j++){
   let t=a+(b-a)*j/n
   curve+=(curve?'L':'M')+f(X(t),2)+' '+f(Y(sample(s,q,t)[ch]),2)
  }
 }
 v+=path(curve,color,3)+dot(X(s.t),Y(sample(s,last(s),s.t)[ch]),5.5,color,W)
 if(ch!==3)v+=hit('probe',344,y-40,250,178)
 return v
}
Lab.add({
 id:'rc',sub:'phy',title:'电容器的充电与放电',ask:'切到放电时，电流和电容电压谁会突变？',
 hint:'点开始，再拨动开关。点电阻或电容切换上图测量点，点上图还能查看电荷。更换电容会清空电荷和曲线。',
 height:412,pattern:/电容|放电|电荷与|电场能|电阻与电路测量|闭合电路与电功率|电压与电阻|电路与电源/,
 refs:[['OpenStax · RC 电路充放电','https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits']],
 init:()=>({c:100,e:6,r:10,log:[[0,0,6,10,0]],mode:0,t:0,probe:0,span:1,running:false}),
 change,action,tick:advance,
 pointer(s,k,x,y,phase){
  if(k==='gate'){
   if(phase!=='up'&&!(phase==='down'&&x>139))change(s,'mode',y<102?0:y<152?1:2)
  }else if(phase==='down')s.probe=k==='r'?1:k==='c'?0:(s.probe+1)%3
 },
 draw(s){
  let now=sample(s,last(s),s.t),u=now[0],i=now[3],scope=[5,12,30][s.span]
  let uMax=0,iMax=0
  for(const q of s.log){
   uMax=Math.max(uMax,q[1],q[2])
   iMax=Math.max(iMax,Math.abs(sample(s,q,q[0])[3]),q[2]/q[3])
  }
  const lim=nice(s.probe===2?uMax*s.c:uMax),im=nice(iMax)
  let svg=layout(s,u,i)+plot(s,s.probe,53,scope,lim,s.probe===1?-lim:0)+plot(s,3,250,scope,im,-im)
  let note=s.mode===1?'开关断开，理想电容没有放电路径，电流为零，电容电压保持不变。':s.mode===2?(u>0?'电容通过电阻放电，电流反向。每过一个 τ，电压约为原来的 36.8%。':'电容还没有储存电荷。点「预充再放电」，再开始观察。'):i<0?'电动势低于电容电压，接电源时电流也能反向。': '接电源后电容电压逐渐接近电动势。每过一个 τ，剩余电压差缩小到约 36.8%。'
  return {svg,read:[['仿真时刻',f(s.t,2)+' s'],['上板电荷',fmt(now[2])+' μC'],['电容电压',fmt(u)+' V'],['通过电阻',fmt(i)+' mA']],
   formula:s.mode===1?'I=0,\\quad Q=CU_C':'U_C=U_\\infty+(U_0-U_\\infty)e^{-\\Delta t/(RC)}',
   note:note+' 电流以流入上极板为正，电阻电压取左端减右端。忽略内阻与漏电。',
   controls:[['choose','mode','开关位置',modeNames],['choose','probe','上图测量',['电容电压','电阻电压','上板电荷']],['button','tau','走一个 τ',false],['button','full','预充再放电',false],['range','r','电阻 R',5,50,1,' kΩ'],['range','c','更换电容 C',20,200,10,' μF'],['range','e','电动势 E',1,12,.5,' V'],['choose','span','记录窗口',['5 秒','12 秒','30 秒']],['button','clear','清图并保留电荷',false]]}
 }
})
})()

