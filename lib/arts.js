(()=>{
'use strict'
const ink='#19292c',teal='#0c7068',blue='#285e91',red='#b0472d',gold='#e4ae43',pale='#e6f3ed',soft='#e9f1fa',peach='#fff0db',gray='#627577',faint='#d3dfde',white='white'
const cap=(x,l,h)=>Math.max(l,Math.min(h,x)),seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),arr=(a,f)=>a.map(f).join('')
const txt=(x,y,t,c=ink,n=22,b=false,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+n+'" font-weight="'+(b?650:400)+'" fill="'+c+'">'+t+'</text>'
const ln=(x,y,u,v,c=ink,w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+(d||'none')+'"/>'
const rect=(x,y,w,h,c=ink,f=white,r=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+f+'"/>'
const dot=(x,y,r,c=ink,f=white)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+f+'"/>'
const path=(d,c=ink,f='none',w=2)=>'<path d="'+d+'" stroke="'+c+'" fill="'+f+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+w+'"/>'
const hit=(k,g)=>'<g data-hit="'+k+'">'+g+'</g>'
const group=(x,y,g,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+g+'</g>'
const btn=(k,x,y,w,h,t,on=false,c=teal,n=22)=>hit(k,rect(x,y,w,h,on?c:faint,on?c:white)+txt(x+w/2,y+h/2+n*.34,t,on?white:c,n,true))
const opt=(k,t,vs)=>['choose',k,t,vs],act=(k,t,d=false)=>['button',k,t,d]
const boat=(x,y)=>group(x,y,path('M-25 0 H25 L16 11 H-14 Z',ink,peach)+path('M-12 -3 V-27 L10 -3 Z',ink,white)+ln(-12,-30,-12,0))
const walker=(x,y,c)=>group(x,y,dot(0,-35,8,ink,peach)+path('M-10 -6 L-6 -25 H6 L10 -6 Z',ink,c)+path('M-8 0 L-4 -6 M8 0 L4 -6 M-6 -22 L-15 -12 M6 -22 L15 -12',ink,'none',3))
const qing=[
 ['氵','清','qīng','清澈','河水清澈见底。','三点水提示与水有关。'],
 ['日','晴','qíng','晴天','晴天适合晒被子。','日字旁提示与日光、天气有关。'],
 ['忄','情','qíng','心情','收到来信，我的心情很好。','竖心旁提示与内心的感受有关。'],
 ['讠','请','qǐng','邀请','我邀请你来做客。','言字旁提示与说话有关。'],
 ['目','睛','jīng','眼睛','眼睛能看见远处的风筝。','目字旁提示与眼有关。声旁相同，读音也可能有差别。']
]
function assemble(s,i){s.i=i;if(!s.seen.includes(i))s.seen.push(i)}
Lab.add({
 id:'cnqing',sub:'cn',title:'偏旁拼字台',ask:'同一个“青”，换个偏旁会变成什么字？',hint:'把下方的偏旁拖进左边的虚线格，或直接点它。找两个读音完全相同、意思不同的字。',pattern:/偏旁|字形|字族|形声字|小青蛙|汉字|口耳目|识字加油站|四声/,
 refs:[['人民教育出版社 · 统编教材的识字与写字编排','https://www.pep.com.cn/bks/xxyw/jzjd/202505/W020250531413572751916.pdf#page=3']],
 init:()=>({i:0,seen:[0],drag:null}),
 draw(s){
  let [rad,z,p,w,ex,why]=qing[s.i]
  let svg=txt(117,37,'形旁',teal,22,true)+txt(250,37,'声旁',blue,22,true)+txt(465,37,p,red,27,true)
  svg+='<g stroke-dasharray="7 5">'+rect(59,52,116,124,teal,pale)+'</g>'+rect(192,52,116,124,blue,soft)+txt(117,139,rad,teal,71,true)+txt(250,139,'青',blue,71,true)
  svg+=path('M322 115 h42 m-12 -10 l12 10 l-12 10',ink,'none',3)+rect(398,52,134,124,ink,white,2)+ln(465,53,465,176,faint,2,'6 6')+ln(398,114,532,114,faint,2,'6 6')+txt(465,147,z,ink,96,true)
  svg+=txt(300,220,ex,ink,27,true)+ln(24,238,576,238,faint)
  svg+=arr(qing,([r,z],i)=>btn('r'+i,26+112*i,249,98,65,r,s.i===i,teal,36)+txt(75+112*i,345,s.seen.includes(i)?z:'·',s.seen.includes(i)?ink:gray,22))
  if(s.drag){let [j,x,y]=s.drag;svg+=group(cap(x,46,554),cap(y,43,317),rect(-40,-38,80,76,teal,peach)+txt(0,16,qing[j][0],ink,45,true))}
  return {svg,read:[['组词',w],['读音',p],['已拼出',s.seen.length+' / 5']],note:why+(s.seen.includes(1)&&s.seen.includes(2)?'“晴”和“情”同音，分辨它们要看语境。':'“青”能提示读音，读的时候还要留心声调。'),controls:[act('next','试下一个偏旁')]}
 },
 action(s){assemble(s,(s.i+1)%5)},
 pointer(s,k,x,y,phase){
  if(phase==='down')s.drag=[+k.slice(1),x,y,x,y]
  let d=s.drag;if(!d)return
  d[1]=x;d[2]=y
  if(phase==='up'){if(Math.hypot(x-d[3],y-d[4])<28||(x>=30&&x<=193&&y>=25&&y<=203))assemble(s,d[0]);s.drag=null}
 }
})
function say(s,m){s.m=m;s.running=true}
Lab.add({
 id:'cnstop',sub:'cn',title:'问号改变了结局',ask:'一个问号，能让门外的客人留下来吗？',hint:'拖动问号越过“不”字，或点空格。分别扮演客人和主人读一遍，看“不”字归谁说。',pattern:/停顿|断句|标点|对话|语气|潜台词|人物语言|句式调整|劝说|语言与人物/,
 refs:[['教育部 · 标点符号用法 GB/T 15834—2011','https://www.moe.gov.cn/ewebeditor/uploadfile/2015/01/13/20150113091548267.pdf']],
 manual:true,init:()=>({m:0,t:0,running:false}),
 draw(s){
  let swift=s.m,ask=swift?'留我不？':'留我？',reply=swift?'留！':'不留！',x=120+s.t*274
  let svg=txt(300,36,'下雨天，留客天。',ink,24,true)+txt(115,111,'留我',ink,42,true)+txt(284,111,'不',red,42,true)+txt(471,111,'留！',ink,42,true)
  svg+=seq(2,i=>btn('m'+i,178+163*i,58,56,72,swift===i?'？':' · ',swift===i,teal,37))
  svg+=ln(28,150,572,150,faint)+txt(115,193,'客人　'+ask,teal,24,true)+txt(464,193,'主人　'+reply,red,24,true)
  svg+=seq(36,i=>{let x=40+i*8,z=220+(i*19)%72;return ln(x,z,x-5,z+10,'#9dbbcc',2)})
  svg+=path('M325 258 L450 209 L575 258 H325 Z',ink,soft)+path('M344 258 V338 H551 V258',ink,white)+rect(367,265,67,73,ink,peach,0)+ln(22,338,578,338,ink,3)+walker(501,336,red)+walker(x,336,teal)
  if(s.t<.71)svg+=path('M'+(x-42)+' 279 q42 -61 84 0 Z',ink,teal)+ln(x,279,x,288)
  return {svg,read:[['客人问',ask],['主人答',reply],['结果',swift?'留下':'离开']],note:swift?'“不”跟在问句末尾，带有口语中“留不留”的意思。主人回答“留”，客人进屋。':'问句到“我”字结束。“不”跟着后面的动词“留”，主人拒绝留客。这是用民间断句趣题演示的两种读法。',controls:[act('swap','换一种读法'),act('replay','重演结局')]}
 },
 action(s,k){if(k==='replay')s.t=1-s.m;say(s,k==='swap'?1-s.m:s.m)},
 pointer(s,k,x,y,p){if(p==='down')say(s,+k[1]);else if(p==='move')say(s,+(x>285))},
 tick(s,dt){s.t=cap(s.t+dt*(s.m?1:-1)*.85,0,1);if(s.t===s.m)s.running=false}
})

const sites=[[4,0,'Library','图书馆'],[1,0,'Park','公园'],[4,2,'Café','咖啡馆'],[2,2,'Shop','商店']]
const road=(x,y)=>[64+118*x,68+84*y],motion=['Go straight.','Turn left.','Turn right.']
function step(at,k){
 let [x,y,d]=at
 if(k)return [x,y,(d+(k===1?3:1))%4]
 let a=x+[0,1,0,-1][d],b=y+[-1,0,1,0][d]
 return a<0||a>4||b<0||b>2?null:[a,b,d]
}
function route(s,i){
 if(s.running)return
 let a=step(s.path[s.path.length-1],i)
 if(!a){s.error='前方没有街道，先转身再走。';return}
 if(s.moves.length>=32){s.error='已记录 32 条口令。可以回放路线，或回到起点重新规划。';return}
 s.error='';s.moves.push(i);s.path.push(a);s.t=s.moves.length
}
function startEn(){return {target:0,face:1,t:0,moves:[],path:[[0,2,1]],error:'',running:false}}
Lab.add({
 id:'enroad',sub:'en',title:'街角指路员',ask:'面向不同方向时，Turn left 会带你转向哪里？',hint:'点英文口令控制箭头。转弯只改变朝向，直行走一格。点地名换目的地，回放时试着自己说出路线。',pattern:/方向与交通|房间与社区|指路|问路|directions|Where is|物品在哪里|请求、建议|交通方式|post office|neighbourhood/i,
 refs:[['British Council · Giving directions','https://learnenglishteens.britishcouncil.org/skills/listening/a2-listening/giving-directions']],manual:true,init:startEn,
 draw(s){
  const i=Math.min(s.moves.length,Math.floor(s.t)),[x,y,d]=s.path[i],frac=s.t-i,[nx,ny,nd]=s.path[i+1]||s.path[i],[u,v]=road(x+(nx-x)*frac,y+(ny-y)*frac)
  const [tx,ty,name,cn]=sites[s.target],[a,b]=road(tx,ty)
  const dist=Math.abs(tx-x)+Math.abs(ty-y),blocks=s.moves.slice(0,i).filter(m=>!m).length
  let svg=seq(4,col=>seq(2,r=>rect(78+col*118,82+r*84,90,56,faint,(r+col)%3?pale:soft,8)))
  svg+=seq(5,k=>ln(64+118*k,68,64+118*k,236,faint,3))+seq(3,k=>ln(64,68+84*k,536,68+84*k,faint,3))
  svg+=seq(5,k=>seq(3,r=>dot(...road(k,r),4,gray,white)))+dot(a,b,23,red,peach)+txt(64,278,'Start',blue,21,true)
  svg+=arr(sites,([l,r,n],j)=>btn('site'+j,road(l,r)[0]-57,r===0?4:250,114,46,n,j===s.target,red,21))
  svg+=seq(i,j=>ln(...road(...s.path[j]),...road(...s.path[j+1]),teal,5))+ln(...road(x,y),u,v,teal,5)
  const turn=nd===d?0:(d+1)%4===nd?1:-1
  svg+=group(u,v,dot(0,0,21,teal,white)+path('M0 -16 L13 13 L0 7 L-13 13 Z',teal,teal),90*(d+frac*turn))
  svg+=btn('1',15,305,165,51,'Turn left')+btn('0',189,305,222,51,'Go straight',false,blue)+btn('2',420,305,165,51,'Turn right')
  let last=motion[s.moves[frac?i:i-1]],near=dist===0&&!frac
  let note=s.error||(near?'You’re at the '+name.toLowerCase()+'! 你已到达'+cn+'。'+(blocks===tx+2-ty?'直行的格数已经最少了。':'能用更少的街区到达吗？'):(last||'How do I get to the '+name.toLowerCase()+'?')+'　'+(last?['向前走一个街区。','向左转。','向右转。'][s.moves[frac?i:i-1]]:'现在面向东。')+' 目的地是'+cn+'，左右要按箭头的朝向判断。')
  return {svg,read:[['面向',['North','East','South','West'][d]],['第几步',i+' / '+s.moves.length],['最少还走',dist+' 格']],note,controls:[opt('target','目的地',sites.map(v=>v[3])),act('replay',s.running?'停止回放':'回放口令',!s.moves.length),act('restart','回到起点')]}
 },
 change(s,k,v){s[k]=v;s.error=''},
 action(s,k){
  if(k==='restart'){let t=s.target;Object.assign(s,startEn(),{target:t});return}
  s.error='';s.running=!s.running;s.t=s.running?0:s.moves.length
 },
 pointer(s,k,x,y,p){if(p!=='down')return;if(k.startsWith('site')){s.target=+k[4];s.error=''}else route(s,+k)},
 tick(s,dt){s.t=Math.min(s.t+dt*1.5,s.moves.length);if(s.t===s.moves.length)s.running=false}
})
function gear(s,k){
 if(k==='head')s.n=3-s.n
 if(k==='tail')s.m=4-s.m
 if(k==='verb')s.v=3-s.v
 if(k==='hide')s.hide=1-s.hide
}
Lab.add({
 id:'enagree',sub:'en',title:'谁在指挥谓语？',ask:'把盒里的球从一个变为三个，is 就该变成 are 吗？',hint:'点图里的盒子、球和动词，观察主谓连线。先盖住修饰语再读一遍，换个场景试试。',pattern:/主谓一致|主语与谓语|语法填空|单复数|短文填空|词形|核心成分|there be|subject.verb/i,
 refs:[['Purdue OWL · Subject-Verb Agreement','https://owl.purdue.edu/owl/general_writing/grammar/subject_verb_agreement.html']],
 init:()=>({n:1,m:3,v:2,scene:0,hide:0}),
 draw(s){
  let ok=s.v===s.n,cv=ok?teal:red,verb=s.v===1?'is':'are',e=s.scene,head=(e?'cup':'box')+(s.n===2?e?'s':'es':''),obj=(e?'pen':'ball')+(s.m===3?'s':''),modifier='with '+(s.m===1?'a ':'')+obj
  let svg=txt(300,31,'每'+(e?'杯':'盒')+'里有 '+s.m+' '+(e?'支笔':'个球'),gray,21)
  svg+=seq(s.n,i=>{
   let x=s.n===1?300:169+i*262
   let h=rect(-95,-54,190,114,'none','transparent')+(e?path('M-74 -20 H74 L57 58 H-57 Z',ink,soft,3):rect(-88,-44,176,102,ink,peach,5))
   h+=txt(0,47,(e?'cup':'box')+(s.n===1?'':' '+(i+1)),ink,19,true)
   let m=seq(s.m,j=>{
    let u=(j-(s.m-1)/2)*45
    return e?group(u,0,rect(-6,-61,12,66,teal,pale,3)+ln(-6,-41,6,-41,teal,3),(j-1)*7):dot(u,-9,18,blue,soft)+path('M'+(u-10)+' -9 q2 -9 10 -9',blue,'none',3)
   })
   return group(x,109,hit('head',h)+hit('tail',rect(-71,-59,142,83,'none','transparent')+m))
  })
  svg+=ln(36,168,564,168,ink,4)+path('M68 172 V185 M532 172 V185',ink,'none',5)
  svg+=path('M92 250 V226 H385 V250 M377 241 l8 9 l8 -9',cv,'none',3)+rect(149,198,180,39,'none',white)+txt(239,224,ok?'一致':'检查单复数',cv,21,true)
  svg+=btn('head',13,257,160,53,'The '+head,true,teal,23)+btn('hide',179,257,162,53,s.hide?'…':modifier,false,gray,21)+btn('verb',348,257,78,53,verb,true,cv,23)+txt(508,291,'on the desk.',ink,22)
  svg+=txt(91,342,'主语中心词',teal,20)+txt(260,342,s.hide?'还原':'暂时盖住',gray,20)+txt(388,342,'谓语',cv,20)
  return {svg,read:[['中心词',head],['修饰语中的名词',obj],['搭配',head+' '+(s.n===1?'is':'are')]],note:(ok?'搭配正确。':'试着点一下动词。')+'句子说的是'+s.n+'个'+(e?'杯子':'盒子')+'在桌上，with 短语只交代里面装了什么。即使'+(e?'笔':'球')+'的数量改变，谓语仍要跟 '+head+' 保持一致。',controls:[opt('scene','换场景',['盒子与球','杯子与笔']),act('head','换主语数量'),act('tail','换物品数量'),act('verb','切换 is / are')]}
 },
 action:gear,pointer(s,k,x,y,p){if(p==='down')gear(s,k)}
})

const realms=[['契丹 / 辽',916,1125],['北宋',960,1127],['西夏',1038,1227],['金',1115,1234],['南宋',1127,1279],['蒙古政权',1206,1271],['元',1271,1368]]
const atYear=t=>realms.filter(([name,a,b])=>a<=t&&b>=t).map(r=>r[0])
const yrX=t=>123+1.36*(t-960)
function travel(s,y){s.year=cap(Math.round(y),960,1290);s.running=false}
Lab.add({
 id:'histime',sub:'his',title:'同一年，几条历史线？',height:410,ask:'从 1120 年走到 1141 年，哪些政权还在，哪些发生了变化？',hint:'横拖竖线选年。点“固定对照年”，再拖到另一年。看赭色虚线与绿色实线各穿过几条色带。',pattern:/辽宋夏金|北宋|南宋|元朝|契丹|西夏|蒙古兴起|蒙古族的兴起|宋元时期|两宋|多政权|民族政权/,
 refs:[['国家文物局 · 馆藏文物登录规范附录 F 中国历史年代简表','https://lbw.tourzj.gov.cn/UploadFile/Others/4ed13ed4-3f5d-4c84-9a32-61b09e980602.pdf#page=32'],['中国驻哈萨克斯坦使馆 · 宋、元、明、清','https://kz.china-embassy.gov.cn/chn/gyzg/zggk/jianshi/201008/t20100804_1364731.htm']],
 init:()=>({year:1120,ref:1060,running:false,t:0}),
 draw(s){
  let y=s.year,old=atYear(s.ref),now=atYear(y),line=yrX(y)
  let svg=txt(25,30,'对照 '+s.ref+' 年',red,21,true,'start')+txt(572,30,'观察 '+y+' 年',teal,22,true,'end')
  svg+=arr([960,1020,1080,1140,1200,1260],v=>ln(yrX(v),69,yrX(v),370,faint)+txt(yrX(v),60,v,gray,19))
  svg+=arr(realms,([n,a,b],i)=>{
   let on=now.includes(n),top=73+43*i,u=yrX(Math.max(a,960)),v=yrX(Math.min(1290,b))
   return txt(13,top+24,n,on?teal:gray,20,on,'start')+rect(u,top,v-u,32,on?teal:faint,on?pale:'#f7f9fa',4)+
    txt(v-u>121?(u+v)/2:u-9,top+23,a+'—'+b,on?teal:gray,19,on,v-u>121?'middle':'end')
  })
  svg+=ln(yrX(s.ref),67,yrX(s.ref),376,red,3,'6 5')+ln(line,67,line,376,teal,2.4)+dot(line,384,12,teal,white)+dot(line,384,4,teal,teal)
  svg+=txt(16,387,'公元 / 年',gray,19,false,'start')
  let removed=old.filter(n=>!now.includes(n)),added=now.filter(n=>!old.includes(n))
  let note=(added.length?'新出现的有'+added.join('、')+'。':'')+(removed.length?'不再见到'+removed.join('、')+'。':'')||'两个年份在图上穿过的政权相同。'
  note+='图中只列部分政权。建国和结束年都计入，同年出现未必同时并立。'
  if(y===1271||s.ref===1271)note+='1271 年忽必烈改国号为元，是同一政权的前后变化。'
  if(y===1127||s.ref===1127)note+='1127 年北宋灭亡，南宋建立。'
  return {svg:hit('timeline',svg+rect(102,37,495,371,'none','transparent')),read:[['对照年 '+s.ref,old.join('、')],['观察年 '+y,now.join('、')]],note,controls:[['range','year','观察年份',960,1290,1,' 年'],act('pin','固定对照年'),act('song','到 1141 年'),act('yuan','到 1275 年')]}
 },
 action(s,k){if(k==='pin')s.ref=s.year;else travel(s,k==='song'?1141:1275)},
 change(s,k,v){travel(s,v)},pointer(s,k,x,y,p){if(p!=='up')travel(s,960+(x-123)/1.36)},
 tick(s,dt){if(s.year===1290)s.year=960;s.t+=dt*19;let n=Math.floor(s.t);s.t-=n;s.year=Math.min(s.year+n,1290);if(s.year===1290)s.running=false}
})
const rivers=['海河','黄河','淮河','长江','钱塘江'],canals=['永济渠','通济渠','邗沟','江南河'],jets=[278,122,275,307,361]
const port=i=>[jets[i],55+79*i]
function dredge(s,i){s.links[i]=!s.links[i];s.running=false;s.at=4;s.k=i}
function block(s){let i=4;while(i>0&&s.links[i-1])i--;return i}
Lab.add({
 id:'hiscanal',sub:'his',title:'运河通到哪里？',height:434,ask:'割断一段运河，从余杭出发的粮船还能到洛阳吗？',hint:'点右侧河段或图中虚线接通河道，再点一次断开。点“发船”追踪粮船，观察缺少哪一段会停航。',pattern:/隋朝|大运河|江南河|漕运|隋唐|隋与初唐|隋的统一|隋的兴亡|水运|隋炀帝/,
 refs:[['淮安政协文史 · 隋唐大运河的四段与五大水系','https://zx.huaian.gov.cn/col/14169_262675/art/16908192/1691657173249WiSDTG6q.html']],
 manual:true,init:()=>({links:[true,false,true,true],k:1,running:false,at:4}),
 draw(s){
  let stop=block(s),i=Math.min(Math.floor(s.at),3),u=s.at-i,bx=jets[i]*(1-u)+jets[i+1]*u,by=55+s.at*79
  let svg=txt(19,26,'北 ↑　水系联系示意',gray,19,false,'start')+txt(501,28,'通航设置',teal,22,true)+ln(414,14,414,416,faint)
  svg+=arr(rivers,(r,j)=>{
   let [x,y]=port(j)
   return path('M95 '+y+' q70 -11 144 0 t152 0',blue,'none',3)+txt(12,y+6,r,blue,20,false,'start')
  })
  svg+=arr(canals,(n,j)=>{
    let [x,y]=port(j),[X,Y]=port(j+1),on=s.links[j],k='s'+j
    return hit(k,ln(x,y,X,Y,on?teal:red,on?8:4,on?'':'8 9')+ln(x,y,X,Y,'transparent',52))+btn(k,432,y+8,151,61,n+(on?' · 通':' · 断'),on,on?teal:red,21)
  })
  svg+=seq(5,j=>dot(...port(j),5,ink,white))
  svg+=txt(345,47,'涿郡',ink,21,true)+txt(115,179,'洛阳',ink,21,true)+txt(333,410,'余杭',ink,21,true)
  svg+=boat(bx,by-1)+txt(507,411,'点河段切换',gray,20)
  let msg=s.running?'粮船从余杭向北行驶。':s.at===stop&&stop===0?'到达涿郡。五大水系已连成一个交通网络。':s.at===stop?'船在'+rivers[stop]+'水系停下。向北的'+canals[stop-1]+'没有接通。':stop?'先预测一下，船会停在哪一条水系？':'四段全通。想一想江南粮食如何沿运河北运。'
  msg+='图中将天然河道与城市支线简化为节点，通断是模拟条件，位置、速度和航程均不按比例。'
  return {svg,read:[['已通河段',s.links.filter(Boolean).length+' / 4'],['可达洛阳',stop<=1?'可达':'受阻'],['可达涿郡',stop?'受阻':'可达']],note:msg,controls:[act('start',s.running?'暂停':s.at<4&&s.at>stop?'继续航行':'余杭发船'),act('all','接通全线'),act('clear','全部断开')]}
 },
 action(s,k){if(k==='start'){if(s.at===block(s))s.at=4;s.running=!s.running&&block(s)<4;return}s.links.fill(k==='all');s.at=4;s.running=false},
 pointer(s,k,x,y,p){if(p==='down')dredge(s,+k[1])},
 tick(s,dt){s.at=Math.max(block(s),s.at-dt*.82);if(s.at===block(s))s.running=false}
})

const voices=[
 ['长者','走累时想有椅子歇脚，最好还能遮阳。',[0,1]],
 ['学生','想要一片能跳绳的场地，傍晚也能看清。',[2,3]],
 ['家长','希望有树荫，夜间回家时小路能亮一些。',[1,3]]
]
const plan=[['长椅',2],['树荫',3],['活动区',4],['路灯',2]]
function cost(s){return plan.reduce((t,p,i)=>t+(s.on[i]?p[1]:0),0)}
function hear(s,k){
 let i=+k[1];s.warn=''
 if(k[0]==='v'){s.listen=i;s.heard[i]=true;return}
 if(k[0]==='p'){
  s.listen=-1
  if(!s.on[i]&&cost(s)+plan[i][1]>s.cap){s.warn='预算不足。再加'+plan[i][0]+'将超出 '+(cost(s)+plan[i][1]-s.cap)+' 枚筹码。先取下一项，或换一个预算场景。';return}
  s.on[i]=!s.on[i];s.published=false
 }
}
const tree=(x,y)=>group(x,y,path('M0 0 V-40 M0 -20 L-13 -37 M0 -32 L14 -46',ink,'none',4)+path('M-10 -30 C-42 -24 -43 -59 -23 -59 C-28 -95 20 -95 20 -65 C54 -55 33 -20 10 -30 Z',teal,pale))
const gets=(s,i)=>voices[i][2].reduce((n,j)=>n+Number(s.on[j]),0)
Lab.add({
 id:'polmeet',sub:'pol',title:'社区小广场议事会',height:425,ask:'预算有限，如何让不同年龄的居民都能用上这片广场？',hint:'先点居民听意见，再在图中点设施添置或撤除。试着公示方案，读一读反馈，再改一次。',pattern:/民主参与|基层自治|民主与法治|民主管理|协商民主|公平与正义|集体与分工|协商议事|民主生活|民主当家作主|民主监督|责任与服务|全过程人民民主/,
 refs:[['重庆人大 · 切实提升居民议事会作用','https://www.cqrd.gov.cn/site/article/1217160950301167616/web/content_1217160950301167616.html']],
 init:()=>({cap:8,on:[false,false,false,false],heard:[false,false,false],listen:-1,published:false,warn:''}),
 draw(s){
  let [seat,shade,sport,lamp]=s.on,spent=cost(s),n=s.heard.filter(Boolean).length
  let svg=arr(voices,([name],i)=>btn('v'+i,17+i*192,8,182,52,name+(s.heard[i]?' · '+gets(s,i)+'/2':' · 听取'),i===s.listen,blue))
  svg+=txt(300,94,s.listen<0?(s.published?'公示中 · 数字代表每人两项愿望已满足几项':'点一位居民听想法，再添置下方设施'):voices[s.listen][1],ink,22,true)
  svg+=rect(18,115,564,217,faint,'#f7faf9',9)+path('M22 216 H578 M302 120 V327',faint,'none',15)
  svg+=seat?group(186,155,path('M-50 20 V41 M50 20 V41 M-59 0 V26 H59 V0',ink,'none',4)+rect(-60,0,120,12,ink,peach,0)+rect(-66,17,132,11,ink,peach,0)):''
  svg+=shade?tree(74,201)+tree(269,201):''
  svg+=sport?group(423,162,rect(-82,-35,164,70,teal,pale,2)+dot(0,0,23,teal,pale)+ln(0,-35,0,35,teal)+dot(46,3,10,red,peach)+ln(46,-6,46,12,red)):''
  svg+=lamp?seq(2,i=>group(83+i*425,303,path('M0 0 V-74 H24',ink,'none',4)+path('M12 -75 H36 L45 -63 H3 Z',ink,peach)+path('M9 -59 L0 -45 M24 -59 V-39 M39 -59 L48 -45',gold,'none',3))):''
  svg+=seq(4,i=>btn('p'+i,23+139*i,348,134,58,(s.on[i]?'−':'+')+plan[i][0]+' '+plan[i][1],s.on[i],teal,21))
  svg+=txt(300,271,'剩余筹码　'+(s.cap-spent)+' / '+s.cap,ink,22,true)+seq(12,i=>dot(170+i*24,303,9,i<s.cap?teal:faint,i>=s.cap?white:i<spent?teal:pale))
  let missing=voices.filter((_,i)=>!gets(s,i)).map(v=>v[0])
  let note=s.warn||(s.published?(missing.length?'反馈 · '+missing.join('、')+'的诉求还没有回应。可以怎样调整，或安排下一期？':'反馈 · 每人至少一项愿望得到回应。还应公开取舍的理由，跟进设施建成后的使用情况。'):n<3?'还差 '+(3-n)+' 位居民的意见。先听清各方需要，避免用自己的想法替大家做决定。':'再次点选居民，对照方案和诉求。图中的分数只统计愿望实现的项数，不能代表真实投票结果。')
  return {svg,read:[['已听取',n+' / 3'],['使用筹码',spent+' / '+s.cap],['方案状态',s.published?'已模拟公示':'草案']],note:note+' 预算和程序均为课堂情境假设。',controls:[['range','cap','总预算',6,12,1,' 枚'],act('vote','模拟公示',s.published),act('clear','清空设施')]}
 },
 pointer(s,k,x,y,p){if(p==='down')hear(s,k)},
 change(s,k,v){s.warn='';s.published=false;s.cap=v;if(cost(s)>v){s.on.fill(false);s.warn='原方案超出新预算，已清空设施。保留听取记录，请重新分配。'}},
 action(s,k){
  s.warn=''
  if(k==='clear'){s.on.fill(false);s.published=false;s.listen=-1;return}
  if(s.heard.includes(false)){s.warn='请先点开全部居民的意见，了解不同诉求。';return}
  if(!cost(s)){s.warn='请选择设施组成草案。';return}
  s.listen=-1;s.published=true
 }
})
const goods=(s,t)=>[[4*s.a-t*s.tea,2*(6-s.a)+t*s.cloth],[s.b+t*s.tea,2*(6-s.b)-t*s.cloth]]
const base=[[12,6],[3,6]]
const escDiff=d=>d<0?String(d):d===0?'±0':'+'+d
const ready=s=>4*s.a>=s.tea&&2*(6-s.b)>=s.cloth
function replan(s){s.sent=false;s.running=false;s.t=0}
Lab.add({
 id:'poltrade',sub:'pol',title:'两村分工与交换',height:422,ask:'同样有六个工日，两村分工后能不能各自多得茶和布？',hint:'点格子分配采茶工日，其余工日织布。调节交换数量，再发货。对照两村都用三天采茶时的库存。',pattern:/比较优势|国际分工|国际贸易|经济全球化|经济联系与文化差异|生产要素|经济全球化的机遇|机会成本|国际市场|分工与合作/,
 refs:[['圣路易斯联储 · 国际贸易的收益与风险','https://www.stlouisfed.org/open-vault/2024/mar/international-trade-benefits-risks']],
 manual:true,init:()=>({a:3,b:3,tea:6,cloth:5,sent:false,t:0,running:false}),
 draw(s){
  let g=goods(s,+s.sent),ok=ready(s),both=g.every(([tea,cloth],i)=>tea>base[i][0]&&cloth>base[i][1])
  let svg=txt(30,32,'每村 6 个工日',ink,22,true,'start')+txt(569,32,'单位 · 茶 / 份，布 / 匹',gray,20,false,'end')
  svg+=seq(2,i=>{
   let n=i?s.b:s.a,y=56+i*80
   return txt(20,y+26,i?'乙村':'甲村',ink,22,true,'start')+txt(20,y+55,'1 天产 '+(i?1:4)+' 茶或 2 布',gray,19,false,'start')+
     btn('d'+i+'0',185,y,47,58,'0',n===0,teal,20)+seq(6,j=>btn('d'+i+(j+1),239+j*58,y,52,58,j<n?'茶':'布',j<n,j<n?teal:blue,21))
  })
  svg+=ln(26,208,574,208,faint)
  svg+=seq(2,i=>{
   let x=19+i*358
   return rect(x,229,204,149,faint,i?soft:pale)+txt(x+102,260,(i?'乙村':'甲村')+(s.sent?' · 交换后':' · 自产'),ink,22,true)+seq(2,j=>txt(x+23,307+j*46,(j?'布　':'茶　')+g[i][j],j?blue:teal,24,true,'start')+txt(x+180,307+j*46,escDiff(g[i][j]-base[i][j]),g[i][j]<base[i][j]?red:teal,22,true,'end'))
  })
  svg+=path('M235 288 H363 l-12 -10 M363 288 l-12 10',teal,'none',3)+path('M363 355 H235 l12 -10 M235 355 l12 10',blue,'none',3)+txt(300,263,s.tea+' 茶',teal,23,true)+txt(300,333,s.cloth+' 布',blue,23,true)
  if(s.running)svg+=rect(228+s.t*125,278,19,19,ink,gold,2)+rect(352-s.t*125,345,19,19,ink,soft,2)
  svg+=txt(300,411,'增减基准　甲村 12 茶 6 布，乙村 3 茶 6 布',gray,20)
  let msg=!ok?'发货量超出库存，请多安排甲村采茶或乙村织布，或调低交换量。':s.running?'交换只改变分配，茶与布的总量保持不变。':s.sent?(both?'两村的两种物品都比原来多。试着改变交换比例，看看增益如何分配。':'至少有一项没有增加。先看两村合计能否超过 15 茶和 12 布，再谈如何分配。'):'甲村采 1 份茶放弃 0.5 匹布，乙村则放弃 2 匹布。谁采茶的机会成本更低？'
  return {svg,read:[['合计产茶',4*s.a+s.b+' 份'],['合计织布',(12-s.a-s.b)*2+' 匹'],['交换',s.sent?both?'四项均增加':'检查增减':ok?'可发货':'库存不足']],note:msg+' 假设每天产出固定、无运输损耗。',controls:[['range','tea','甲给乙的茶',1,12,1,' 份'],['range','cloth','乙给甲的布',1,10,1,' 匹'],act('ship',s.sent?'退回货物':'按方案发货',!ok||s.running),act('eg','试一试分工'),act('base','各做三天')]}
 },
 pointer(s,k,x,y,p){if(p==='down'||p==='move'){replan(s);s[k[1]==='0'?'a':'b']=p==='down'?+k[2]:cap(1+Math.round((x-265)/58),0,6)}},
 change(s,k,v){replan(s);s[k]=v},
 action(s,k){
  if(k==='ship'){if(s.sent)replan(s);else if(ready(s))s.running=true;return}
  replan(s);Object.assign(s,{a:k==='eg'?5:3,b:k==='eg'?0:3,tea:6,cloth:5})
 },
 tick(s,dt){s.t=Math.min(1,s.t+dt*.7);if(s.t>=1){s.sent=true;s.running=false}}
})
})()

