;(function(){
'use strict'
const I='#18292b',O='#ac452a',A='#0a6f65',G='#758684',S='#c5d5ce'
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),f=(x,n=3)=>+x.toFixed(n),fmt=(v,u)=>v==null?'—':f(v)+' '+u
const line=(x,y,a,b,c=I,w=2.6,d='none')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+d+'"/>'
const text=(x,y,t,c=I,n=19,g='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+n+'" text-anchor="'+g+'">'+t+'</text>'
const circle=(x,y,r,fill,c=I,w=2.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+fill+'" stroke-width="'+w+'"/>'
const ids=Array.from({length:12},(_,i)=>i),points=ids.map(i=>[58+161*(i%4),44+118*Math.floor(i/4)])
const E=Array.from({length:17},(_,j)=>j<9?[j+Math.floor(j/3),j+Math.floor(j/3)+1]:[j-9,j-5])
const tools=['操作','导线','电源','开关','电阻','灯泡','电流表','电压表','擦除']
function initial(k=0){
 const parts=Array(17).fill(0)
 if(k!==2){
  for(let i of [0,9,12,13,16,6,8])parts[i]=1
  parts[1]=3;parts[2]=6;parts[9]=2;parts[7]=5
  if(!k){parts[8]=4;parts[4]=7;parts[14]=1;parts[15]=1}
  else {parts[4]=4;parts[3]=1;parts[5]=1}
 }
 return {parts,r:parts.map(()=>10),sw:parts.map(()=>0),sel:k===2?-1:1,tool:0,res:10,U:6,t:0,history:[],running:false,start:-1,pos:null}
}
// Ideal wires and closed switches collapse into nodes. Only a meter adds 0.01 ohm.
function solve(s){
 let id=ids.slice(),join=(u,v)=>{let x=id[u],y=id[v];id=id.map(a=>a===x?y:a)}
 s.parts.forEach((k,j)=>{if(k===1||k===3&&s.sw[j])join(...E[j])})
 const source=s.parts.indexOf(2),fail=reason=>({valid:false,reason,amps:[],volts:[],total:null,watt:null})
 if(source<0)return fail('缺少电源')
 const pos=id[E[source][0]],neg=id[E[source][1]]
 if(pos===neg)return fail('短路保护')
 let active=new Set([pos,neg]),R=s.parts.map((p,i)=>p===6?.01:p===5?12:p===4?s.r[i]:0)
 for(let j=0;j<12;j++)E.forEach(([u,v],i)=>{if(R[i]&&(active.has(id[u])||active.has(id[v]))){active.add(id[u]);active.add(id[v])}})
 let vars=[...active].slice(2),n=vars.length,V={[pos]:s.U,[neg]:0},M=vars.map(()=>Array(n+1).fill(0))
 E.forEach(([l,r],i)=>{
  if(!R[i])return
  for(let [u,v] of [[id[l],id[r]],[id[r],id[l]]]){
   let j=vars.indexOf(u);if(j<0)continue
   M[j][j]+=1/R[i]
   if(v in V)M[j][n]+=V[v]/R[i];else M[j][vars.indexOf(v)]-=1/R[i]
  }
 })
 for(let j=0;j<n;j++){
  let p=M[j][j];if(Math.abs(p)<1e-11)return fail('回路未确定')
  for(let k=j;k<=n;k++)M[j][k]/=p
  for(let i=0;i<n;i++)if(i!==j){
   let q=M[i][j]
   for(let k=j;k<=n;k++)M[i][k]-=q*M[j][k]
  }
 }
 vars.forEach((u,j)=>V[u]=M[j][n])
 let volts=E.map(([u,v])=>id[u]===id[v]?0:id[u] in V&&id[v] in V?V[id[u]]-V[id[v]]:null)
 let total=0,watt=0,amps=volts.map((d,i)=>{
  if(!R[i]||d==null)return 0
  let q=d/R[i],u=id[E[i][0]],v=id[E[i][1]]
  if(u===pos)total+=q
  if(v===pos)total-=q
  if(s.parts[i]===5)watt+=q*d
  return q
 })
 if(total>50||amps.some((q,i)=>s.parts[i]===6&&Math.abs(q)>5))return fail('过流保护')
 return {valid:true,volts,amps,total,watt,reason:total>1e-7?'通路':'无电流'}
}
function hit(s,j){
 let k=s.tool
 if(!k){
  s.sel=j
  if(s.parts[j]===3)s.sw[j]=1-s.sw[j]
 }else{
  if(k===2){let prev=s.parts.indexOf(2);if(prev>=0)s.parts[prev]=0}
  s.parts[j]=k===8?0:k;s.sw[j]=0;s.r[j]=s.res;s.sel=j
 }
 if(s.parts[j]===4)s.res=s.r[j]
}
function place(s){
 let r=solve(s)
 if(!s.running||!r.valid)return
 s.history.push([s.t,r.total]);while(s.history.length>1&&s.history[1][0]<s.t-10)s.history.shift()
}
function paintPart(s,j,r){
 let k=s.parts[j],[u,v]=E[j],[x1,y1]=points[u],[x2,y2]=points[v],x=(x1+x2)/2,y=(y1+y2)/2,h=x1!==x2,w=h?80.5:59
 let q=r.amps[j]||0,volts=r.volts[j],g='',desc=''
 if(k&&k!==1)g+=line(-w,0,-24,0)+line(24,0,w,0)
 if(!k)g+=line(-w+6,0,w-6,0,S,1.5,'3 8')+line(0,-7,0,7,S,2)+line(-7,0,7,0,S,2)
 if(k===1)g+=line(-w,0,w,0)
 if(k===2){g+=line(-24,0,-7,0)+line(7,0,24,0)+line(-7,-22,-7,22,I,3.2)+line(7,-11,7,11,I,5)+text(-26,-8,'+',O,22)+text(26,-8,'−',I,19);desc=s.U+' V'}
 if(k===3)g+=line(-23,0,21,s.sw[j]?0:-24,s.sw[j]?A:O,4)+circle(-23,0,4,'white')+circle(23,0,4,'white')
 if(k===4){g+='<rect x="-25" y="-10" width="50" height="20" stroke="'+I+'" fill="#f7f8f4" stroke-width="2.5"/>';desc=s.r[j]+' Ω'}
 if(k===5){
  let br=clamp(Math.abs(q)*1.8,0,1)
  if(br>.01)g+='<circle r="32" fill="#f8bb24" opacity="'+(.25*br)+'"/>'
  g+=circle(0,0,24,'rgb(255,'+Math.round(255-50*br)+','+Math.round(255-213*br)+')')+line(-17,-17,17,17)+line(-17,17,17,-17)
 }
 if(k===6||k===7){
   g+=circle(0,0,24,'white')
   desc=r.valid?(k===6?fmt(Math.abs(q),'A'):fmt(volts==null?null:Math.abs(volts),'V')):'—'
 }
 let z=s.sel===j?'<rect x="'+(x-34)+'" y="'+(y-33)+'" rx="8" width="68" height="66" stroke="'+A+'" fill="#e8f6f2" stroke-dasharray="5 4" stroke-width="2"/>':''
 z+='<g transform="translate('+x+' '+y+') rotate('+(h?0:90)+')">'+g+'</g>'
 if(k===6||k===7)z+=text(x,y+8,k===6?'A':'V',I,23)
 if(desc)z+=text(h?x:x>450?x-28:x+30,h?y+43:y+6,desc,k===6||k===7?A:I,18,h?'middle':x>450?'end':'start')
 z+='<rect x="'+(x-(h?57:33))+'" y="'+(y-(h?32:38))+'" width="'+(h?114:66)+'" height="'+(h?64:76)+'" data-hit="part'+j+'" fill="transparent"/>'
 return z
}
Lab.add({id:'wires',sub:'phy',title:'自由接线与电流测量',ask:'开关闭合后，灯泡两端的电压是多少？',height:470,pattern:/电路|串联|电流|电压|电阻|电功率|欧姆|灯泡|电表|并联|电学/,hint:'操作模式点开关通电。选元件再点虚线或已有元件进行放置，拖动相邻两个黑点接导线。点开始，改变电压，观察电流图。',refs:[['PhET · 直流电路搭建','https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc']],init:()=>initial(),solve,
 change(s,k,v){s[k]=v;if(k==='res'&&s.parts[s.sel]===4)s.r[s.sel]=v;place(s)},
 action(s,k){
  if(k==='switch'){let j=s.parts[s.sel]===3?s.sel:s.parts.indexOf(3);if(j>=0){s.sel=j;s.sw[j]=1-s.sw[j]}}
  else if(k==='clear'){s.history=[];s.t=0}
  else if(k==='remove'){s.parts[s.sel]=0;s.sel=-1}
  else Object.assign(s,initial(({series:0,parallel:1,blank:2})[k]))
  place(s)
 },
 pointer(s,k,x,y,phase){
  if(k.startsWith('part')){
   if(phase==='down'){hit(s,+k.slice(4));place(s)}return
  }
  if(phase==='down')s.start=+k.slice(1)
  s.pos=[x,y]
  if(phase==='up'){
   let n=points.findIndex(([X,Y])=>Math.hypot(x-X,y-Y)<=36)
   let i=E.findIndex(p=>n!==s.start&&p.includes(n)&&p.includes(s.start))
   if(i>=0){s.parts[i]=1;s.sel=i;place(s)}
   s.start=-1;s.pos=null
  }
 },
 tick(s,d){s.t+=d;place(s);if(s.t>=90)s.running=false},
 draw(s){
  let r=solve(s),k=s.parts[s.sel]||0,z=E.map((p,j)=>paintPart(s,j,r)).join('')
  z+=points.map(([x,y],i)=>circle(x,y,4,I)+('<circle cx="'+x+'" cy="'+y+'" r="21" data-hit="n'+i+'" fill="transparent"/>')).join('')
  if(s.pos&&s.start>=0)z+=line(...points[s.start],...s.pos,A,3,'6 3')
  let h=s.history,t0=Math.max(s.t-10,0),max=Math.max(.5,...h.map(v=>v[1]),r.total||0),X=v=>65+48.5*clamp(v-t0,0,10),Y=v=>428-68*v/max
  z+=line(17,332,582,332,S,1.5)+text(20,355,'电源电流 / A',G,17,'start')+text(574,356,r.reason+' · '+f(s.t,1)+' s',r.valid?A:O,19,'end')+line(65,360,65,428,G,1.5)+line(65,428,551,428,G,1.5)+text(58,374,f(max,2),G,16,'end')+text(53,432,'0',G,16,'end')+text(65,453,f(t0,1),G,17)+text(541,453,f(t0+10,1)+' s',G,17)
  if(h.length)z+='<path d="'+h.map(([t,v],j)=>(j?'L':'M')+f(X(t),1)+' '+f(Y(v),1)).join(' ')+'" fill="none" stroke="'+A+'" stroke-width="2.8"/>'
  if(r.valid)z+=circle(X(s.t),Y(r.total),4,A,A)
  let probe=k===3?(s.sw[s.sel]?'闭合':'断开'):k===4?s.r[s.sel]+' Ω':k===5?'12 Ω':k===2?s.U+' V':k===6&&r.valid?fmt(Math.abs(r.amps[s.sel]),'A'):k===7&&r.valid?fmt(r.volts[s.sel]==null?null:Math.abs(r.volts[s.sel]),'V'):k===1?'理想导线':'—'
  let note=r.valid?(r.total>1e-7?'电流表要串进支路，电压表要跨在被测元件两端。':'电源没有输出电流。检查开关与导线，电压表不能代替导线。'):r.reason==='缺少电源'?'先放一个电源。电池长线一侧为正极。':'已切断模拟供电。检查是否用导线或电流表直接连通电源两端。'
  return {svg:z,read:[['电源电流',fmt(r.total,'A')],['灯泡总功率',fmt(r.watt,'W')],[k?'选中 · '+tools[k]:'未选中',probe]],note:note+' 固定电阻灯泡，电流表内阻 0.01 Ω，电压表理想开路。表显绝对值，悬空端电压用横线表示。一个电源，放置新电源会替换原有电源。',formula:'U=IR,\\quad P=UI',
  controls:[['button','switch',s.sw[k===3?s.sel:s.parts.indexOf(3)]?'断开开关':'闭合开关',!s.parts.includes(3)],['button','remove','移除选中',!k],['choose','tool','操作或放置元件',tools],['range','U','电源电压',.5,15,.5,' V'],['range','res',k===4?'选中电阻':'新电阻阻值',1,60,1,' Ω'],['button','series','串联测量'],['button','parallel','并联支路'],['button','blank','空白实验台'],['button','clear','清空曲线']]}
 }
})

})()
