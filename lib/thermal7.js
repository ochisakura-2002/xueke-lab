;(function(){
'use strict'
const {min,max,exp,round,PI}=Math
const C='#1d3437',G='#526664',A='#117269',R='#ad4227',B='#2a6396',L='#bbcecb'
const f=x=>+x.toFixed(2),cl=(n,l,h)=>min(h,max(n,l)),seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=C,n=18,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" fill="'+c+'" font-size="'+n+'">'+t+'</text>'
const path=(d,c=C,w=2,fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="'+fill+'"/>'
const line=(x,y,a,b,c=C,w=2)=>path('M'+x+' '+y+'L'+a+' '+b,c,w)
const box=(x,y,w,h,c=L,b='#fff',r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+b+'" stroke="'+c+'" stroke-width="1.8" rx="'+r+'"/>'
const range=(k,n,a,b,s,u='')=>['range',k,n,a,b,s,u],choose=(k,n,a)=>['choose',k,n,a]
const cases=[['酒精灯与陶土网','lamp','改变水量，比较相同时间内的升温。'],['恒温水浴','bath','把水浴调温到 60 ℃，水温为什么越来越难升高？'],['冷却曲线','cool','换成保温杯，读出三分钟后两杯水的温差。'],['温度计位置','bulb','向下拖动探头，使玻璃泡完全浸没且不触底。'],['液柱灵敏度','scale','内径减半，液柱对同一温差的响应会变成几倍？'],['冷热水混合','blend','只改变冷水量。末温一定等于两杯水温的算术平均数吗？']]
function init(i=0){return {running:false,t:0,_case:i,kind:[0,1,2,0,3,4][i],container:0,m:100,T:i===2?80:20,power:60,bath:60,bulb:i===3?120:226,diam:1,v:1.2,delta:10,cold:80,hot:70}}
const hit=(key,d)=>'<g data-hit="'+key+'">'+d+'</g>'
function draw(s){
 const k=s.kind
 if(k===3){
  let d=4*.0008*s.v*1000*s.delta/(PI*s.diam**2)
  let z=text(300,35,'液体膨胀量相同，细管的液面上升更多')
  for(let j=0;j<2;j++){
   let x=j?425:170,D=j?s.diam:1,H=j?d:d*s.diam**2,w=D*11,y=276-180*H/max(d,d*s.diam**2)
   z+=box(x-w/2,68,w,221,C,'#f3f5f5')+box(x-w/2+1,y,w-2,291-y,R,'#d47451')+box(x-24,276,48,37,R,'#d47451',17)+text(x,344,D+' mm · '+f(H)+' mm',j?R:B)
  }
  return {svg:z,read:[['内径',s.diam+' mm'],['示数上升',f(d)+' mm'],['灵敏度',f(d/s.delta)+' mm/K']],controls:[range('diam','毛细管内径',.5,2,.05,' mm'),range('v','玻璃泡液体体积',.5,3,.1,' mL'),range('delta','温差',1,25,1,' K')],formula:'\\Delta h=4\\beta V\\Delta T/(\\pi d^2)',note:'左侧内径固定为 1 mm，两管纵向共用自动缩放标尺。取示例液体的体膨胀系数 0.0008/K，忽略玻璃容器膨胀。下方各标注内径和上升高度。'}
 }
 let t=s.t,m=s.m,ambient=20,loss=[1.1,.35,1.8][s.container],cap=m*4.18,rate=k===1?6:loss,end=k===1?s.bath:k===0?ambient+s.power/loss:ambient
 let temp=a=>k===4?(s.cold*s.T+m*s.hot)/(s.cold+m):min(100,end+(s.T-end)*exp(-a*rate/cap))
 let val=temp(t),level=258-1.14*(s.m+(k===4?s.cold:0))*(k===4?.53:1),ok=s.bulb>level+10&&s.bulb<244
 let z=text(22,28,['酒精灯供热','水浴换热','自然冷却','','混合量热'][k],A,19,'start')+text(574,28,k===4?'混合后':f(t)+' s',G,19,'end')
 z+=line(39,45,39,361,C,5)+line(18,362,245,362,C,6)+line(39,66,162,66,G,6)+box(126,57,48,16,G,'#c4d2cd')
 if(k===1)z+=box(54,156,202,131,A,'#c5e9e2')+text(154,314,s.bath+' ℃ 水浴',A)
 z+=box(78,level,156,258-level,'none','#c8e8fa')+path('M69 50L77 60V258H235V60L242 50',C,s.container===1?6:2.6)
 z+=hit('probe',box(146,s.bulb-117,15,122,C,'white')+box(149,s.bulb-11-val*.95,8,14+val*.95,R,'#df6e42')+box(141,s.bulb-9,24,18,R,'#d56443',8)+box(126,s.bulb-119,54,140,'none','transparent'))
 z+=text(181,83,'℃',G,16)
 if(k===0){
  z+=line(51,267,251,267,C,4)+seq(24,i=>line(52+i*8,262,59+i*8,272,G,1.2))+line(84,269,61,358,G,4)+line(217,269,235,358,G,4)
  z+=box(106,325,92,29,C,'#eee7d0',13)+box(139,309,26,16,C,'#eeeeee')
  if(s.power>0)z+=path('M152 310 Q129 302 152 '+(291-s.power*.16)+' Q174 299 152 310Z','#cb693b',2,'#ffcc69')
 }else if(k===4)z+=text(152,313,s.cold+' g + '+m+' g',G)
 const X=a=>327+238*a/360,Y=T=>285-T*2.1
 if(k!==4){
 z+=line(327,68,327,285)+line(327,285,571,285)+seq(5,i=>text(317,Y(i*25)+6,i*25,G,15,'end')+line(327,Y(i*25),565,Y(i*25),L,1))
 z+=path(seq(121,i=>(i?'L':'M')+X(i*3)+' '+Y(temp(i*3))),A,3)+line(X(t),75,X(t),285,R,2)+text(449,311,'时间 0 – 360 s',G,17)+text(326,53,'水温 / ℃',G,17,'start')
 z+=hit('seek',box(305,54,277,263,'none','transparent'))
 }else z+=text(429,147,s.T+' ℃   ＋   '+s.hot+' ℃',B)+text(429,205,'平衡温度 '+f(val)+' ℃',A,19)
 z+=text(439,347,ok?'玻璃泡位置合适':s.bulb>=244?'接近杯底，移高探头':'未完全浸没，向下拖',ok?A:R,17)
 return {svg:z,status:ok?'测量位置合适 · 可上下拖动温度计。':'温度计暂不读数，先改变探头位置。',read:[['实际水温',f(val)+' ℃'],['温度计',ok?f(val)+' ℃':'—'],[k===4?'混合水量':'内杯水量',(s.m+(k===4?s.cold:0))+' g']],controls:[...(k!==4?[range('t','时间',0,360,1,' s')]:[]),range('bulb','探头位置',120,252,1),range('m',k===4?'热水质量':'水量',45,160,5,' g'),range('T',k===4?'冷水温度':'初温',5,k===4?45:90,1,' ℃'),...(k===0?[range('power','有效热功率',0,90,5,' W')]:k===1?[range('bath','水浴温度',30,90,1,' ℃')]:k===4?[range('hot','热水温度',50,95,1,' ℃'),range('cold','冷水质量',45,150,5,' g')]:[]),...([0,2].includes(k)?[choose('container','散热条件',['普通','隔热','通风'])]:[])],formula:k===4?'T=\\frac{m_1T_1+m_2T_2}{m_1+m_2}':'mc\\,dT/dt=P-k(T-T_0)',note:'只作水的热量模型。'+(k===4?'混合按绝热处理，忽略容器吸热。':'环境 20 ℃，水浴模式只与恒温浴换热，直接供热取有效热功率。未计容器热容、探头滞后和蒸发。水温达到 100 ℃ 后截断。图中的曲线可拖动。')}
}
Lab.add({id:'thermal7',sub:'chem',height:375,title:'水浴、温度计与量热',ask:'把玻璃泡移到哪里，读数才有意义？',hint:'拖动探头，改变水量和加热方式，比较同一时刻的温度。',pattern:/温度计|热传递|能量变化|水浴|热效应|实验基本操作|加热|化学与能量/,cases,init,draw,action(s,k){Object.assign(s,init(cases.findIndex(c=>c[1]===k)))},pointer(s,k,x,y){if(k==='probe')s.bulb=cl(round(y),120,252);if(k==='seek'){s.t=cl(round((x-327)*360/238),0,360);s.running=false}},change(s,k,v){s[k]=v},tick(s,dt){if(s.kind>=3){s.running=false;return}if(s.t>=360)s.t=0;s.t=min(360,s.t+dt*35);if(s.t===360)s.running=false},refs:[['量热 · OpenStax','https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry']]})
})()

