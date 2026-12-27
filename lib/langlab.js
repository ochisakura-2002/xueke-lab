;(()=>{
'use strict'
const ink='#133c37',green='#17695b',blue='#375e91',rust='#b66228',mint='#e5f3ed',sky='#e6f2f8',sand='#faead6',pale='#f5faf8'
const txt=(x,y,s,size=13,c=ink,w=500,anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}">${s}</text>`
const box=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,X,Y,c=green,w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d?'stroke-dasharray="'+d+'"':''}/>`
const path=(d,c,stroke='none',width=1.5)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const group=(x,y,sh,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${sh}</g>`
const tag=(x,y,w,label,fg=green,bg=mint,fs=13)=>box(x,y,w,25,bg,7)+txt(x+w/2,y+17,label,fs,fg,650)
const select=(label,options,def=0)=>[label,0,options.length-1,1,def,'',options]
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const arrow=(x,y,x2,c=green)=>line(x,y,x2-2,y,c,2)+path(`M${x2-7} ${y-5}l6 5-6 5`,'none',c,2)
const cat=()=>path('M14 0 Q32 -6 20 -19','none','#d37632',6)+path('M-12 0 Q-15 -25 0 -26 Q16 -25 14 0 Z','#e79446',rust)+path('M-15 -25 L-14 -42 L-6 -36 Q0 -38 6 -36 L15 -42 L16 -24 Q10 -15 0 -15 Q-12 -15 -15 -25Z','#ffc471',rust)+dot(-6,-27,1.9,ink)+dot(6,-27,1.9,ink)+path('M-2 -23h4l-2 2z',rust)+path('M-7 -1v-6M6 -1v-6','none',rust)+path('M1 -36v4M-4 -36v3M6 -36v2','none',rust)
const ball=()=>dot(0,-17,17,blue)+path('M-16 -22 Q3 -29 12 -5 L7 -1 Q0 -17 -16 -14Z','#97c6de')+dot(-6,-27,3,'#fff')
const cup=()=>path('M11 -23Q31 -26 22 -11Q19 -7 12 -7','none',green,4)+path('M-15 -29 H15L13 -5Q12 0 6 0H-6Q-13 0 -13 -5Z','#6cb8a3',green)+line(-10,-22,-9,-11,'#dcffea',3)
Motion.add({
 id:'enWhere',subject:'en',title:'小猫在桌子的哪一边？',levels:['p','j'],
 pattern:/物品在哪里|房间与社区|方向与交通|方位|地点介词|空间|摆放|地理位置|方向与|Where.s my schoolbag|post office|位置/i,
 task:'看桌腿挡住了什么。换一个物品后，说明位置的短语需要跟着改吗？',
 vars:[select('找一找',['小猫','皮球','杯子']),select('位置',['上面','下面','旁边','前面','后面'])],
 draw([a,b]){
  const nouns=['cat','ball','cup'],prep=['on','under','next to','in front of','behind'][b]
  const [x,y]=[[177,78],[176,167],[292,153],[92,158],[116,90]][b]
  const obj=group(x,y,[cat,ball,cup][a](),b===4 ? .97 : 1)
  const table=box(95,82,12,55,'#bd925d',3)+box(231,82,12,55,'#bd925d',3)+path('M90 71H248L268 92H70Z','#f2d5a9',rust)+box(71,91,196,10,'#c59252',2)+box(83,101,14,53,'#d7a96d',2)+box(241,101,14,53,'#d7a96d',2)+box(97,101,144,25,'#e4b778',1)+line(100,106,237,106,'#f6d5a5')
  let scene=box(4,3,332,199,pale,12)+box(4,119,332,83,'#e4efe8',10)+line(12,120,328,120,'#b2d6c6')
  scene+=tag(14,11,140,'Where is the '+nouns[a]+'?',blue,sky)
  scene+=`<ellipse cx="${x}" cy="${y}" rx="22" ry="4" fill="#163d3920"/>`
  scene+=b===4?obj+table:table+obj
  scene+=tag(98,172,144,prep+' the table',green,'white',14)
  return [scene,`The ${nouns[a]} is ${prep} the table.`,
   ['注意桌面对物品的支撑。on 表示在表面上，和桌面有接触。','物品在桌面下方、两条桌腿之间。用 under 表示在下方。','物品靠近桌子的一侧。next to 后面直接接参照物。','桌子的一部分被物品挡住，物品离你更近。in front of 的三个词要一起用。','物品的一部分被桌子挡住，从你的视角看它在桌子后面。'][b]]
 }
})
Motion.add({
 id:'enTense',subject:'en',title:'把刷漆的动作放上时间轴',pattern:/时态|进行时|过去时|完成时|正在做什么|正在发生|过去的背景|经历、持续|昨天与上周末|作息、星期|计划、预测|主谓一致|will people|watching TV|did you do|school trip|already|现在时|第三人称/i,
 task:'同样是给围栏刷漆，怎样说“当时正在刷”和“已经刷好了”？再换主语检查动词。',
 vars:[select('主语',['Lily','I','They']),select('观察时刻',['过去进行','一般过去','现在完成','现在进行','一般将来'])],
 draw([a,b]){
  const subj=['Lily','I','They'][a], forms=[a===2?'were painting':'was painting','painted',a===0?'has painted':'have painted',['is painting','am painting','are painting'][a],'will paint']
  const time=['at four yesterday','yesterday','already','now','tomorrow'][b], form=forms[b]
  const [start,end,at,count]=[[30,130,80,4],[37,104,104,8],[92,169,169,8],[119,219,169,4],[236,302,236,0]][b]
  let scene=box(4,4,332,197,pale,12)+tag(12,11,141,form,green,mint,15)+tag(168,11,160,time,blue,sky)
  scene+=line(57,71,278,71,'#cba580',8)+line(55,96,278,96,'#cba580',8)
  scene+=times(8,i=>group(61+i*28,107,path('M0 0V-48L10 -58L20 -48V0Z',i<count?'#429883':'#efdcc0',i<count?green:'#c9a776')+dot(10,-36,1.4,i<count?'#d4f7ef':'#af885b')))
  let brush=box(-11,-9,22,17,'#89cdb8',1)+box(-12,4,24,7,blue,1)+box(-4,11,8,18,rust,3)
  scene+=`<g transform="translate(${[177,292,292,177,43][b]},75) rotate(20)">${brush}</g>`+line(30,109,309,109,'#c6ddcf')
  scene+=arrow(20,148,319,blue)+line(169,121,169,159,blue,1.7,'3 3')+line(start,148,end,148,green,7,b===4?'7 6':'')
  scene+=dot(at,148,7,rust)+dot(at,148,3,'white')
  scene+=txt(58,174,'过去',13,blue)+txt(169,174,'现在',13,blue,700)+txt(278,174,'将来',13,blue)
  scene+=txt(170,194,['那时正在做','昨天发生的事','现在看得到结果','此刻正在做','尚未开始'][b],13,rust,650)
  const sentence=subj+' '+(b===2?form.split(' ')[0]+' already painted':form)+' the fence'+(b===2?'':' '+time)+'.'
  return [scene,sentence,[
    '把观察点放在昨天四点，看到动作还在进行。I 和 Lily 搭配 was，They 搭配 were。',
    'yesterday 把事情放在明确的过去时间。直接用过去式 painted，三个主语都一样。',
    '关心现在的结果。Lily 用 has，I 和 They 用 have，后接过去分词。这里 already 放在助动词后。',
    '从现在这个点往现场看，油漆还没刷完。主语决定 am、is、are，动作部分都用 painting。',
    '虚线表示尚未发生的动作。will 后跟动词原形，换主语也不用添 s。'
  ][b]]
 }
})
Motion.add({
 id:'enVoice',subject:'en',title:'同一次投递，谁来做主语？',levels:['j','s'],
 pattern:/语态|被动|主动与|被动不定式|主谓一致|shirts made|was it invented|现在时被动|过去时被动|allowed to/i,
 task:'交换句首的送件人和包裹。试着把包裹从一个改为两个，观察哪一种语态要改动词。',
 vars:[select('包裹',['一个','两个']),select('时间',['每天','昨天','明天']),select('叙述重点',['送件人','包裹'])],
 draw([a,t,p]){
  const time=['every day','yesterday','tomorrow'][t],be=[[ 'is','are'],['was','were'],['will be','will be']][t][a]
  const active=['delivers','delivered','will deliver'][t],name=a?'two parcels':'a parcel',subject=a?'Two parcels':'A parcel'
  let scene=box(4,4,332,197,pale,12)+tag(118,9,104,time,blue,sky)
  let courier=dot(0,-25,12,'#f2c99c')+path('M-12 -27Q-12 -45 12 -35L14 -28Z',blue)+line(7,-28,19,-28,blue,3)+dot(7,-24,1.6,ink)+path('M-18 15V-3Q0 -25 18 -3V15Z',green)+line(0,-10,0,8,'#91cdbb')
  let pack=path('M-17 -17L-9 -25H18L14 -17Z','#f8dab1',rust)+path('M14 -17L18 -25V1L14 9Z','#ce894f',rust)+box(-17,-17,31,26,'#e6b57c',1)+box(-5,-17,7,16,'#fff1d9',1)
  scene+=group(58,69,courier)+group(a?265:282,73,pack)+(a?group(303,73,pack):'')
  scene+=arrow(94,65,232)+txt(162,56,'投递',13,green,650)+txt(58,101,'Leo',14,green,700)+txt(281,101,name,14,blue,700)
  const l=p?blue:green,r=p?green:blue
  scene+=path('M58 108Q58 124 '+(p?'287':'53')+' 134','none',green,2)+path('M282 108Q282 127 '+(p?'53':'287')+' 134','none',blue,2)
  scene+=tag(8,135,92,p?subject:'Leo',l,p?sky:mint)+tag(103,135,134,p?be+' delivered':active,rust,sand)+tag(240,135,92,p?'by Leo':name,r,p?mint:sky)
  scene+=txt(54,183,'主语',13,l,650)+txt(170,183,'谓语',13,rust,650)+txt(286,183,p?'动作发出者':'宾语',13,r,650)
  return [scene,(p?subject+' '+be+' delivered by Leo':'Leo '+active+' '+name)+' '+time+'.',
    (p?'包裹移到句首，用 be 加过去分词，原来的送件人放在 by 后。':'主动句先说送件人 Leo，包裹数量不影响谓语。')+
    (t===2?'将来时用 will 加原形，被动句写 will be delivered。':p?'此处新主语'+(a?'为复数':'为单数')+'，所以用 '+be+'。':'当前用 '+active+' 表示送件动作。')]
 }
})
Motion.add({
 id:'cnLens',subject:'cn',title:'古诗里的远近与动静',pattern:/意象|抒情|写景|诗词|诗歌|唐诗|古诗|使至塞上|炼字|意境|画面与声音|感官|描写景物|五感|对比写声|写一处熟悉/,
 task:'只读框里的景物，再把视线放宽。前后两句怎样合成一个画面？',
 vars:[select('诗句',['王维 · 使至塞上','王维 · 山居秋暝','杜甫 · 绝句']),select('取景',['上句','下句','合看'])],
 draw([a,k]){
  const [s,t,x,y,w,h,u,v,j,m,notes]=[
    ['大漠孤烟直','长河落日圆',28,46,110,101,155,45,159,113,['看烟柱的方向和四周的空白。一个“孤”字，让空旷的大漠有了尺度。','落日轮廓完整，河道却伸向远方。“圆”把视线凝在地平线附近。','纵向的烟、横向铺展的河与圆形落日并置。用几笔简单线条写出边塞的辽阔。']],
    ['明月松间照','清泉石上流',29,44,153,91,161,105,159,56,['看月光从哪里透出来。松枝遮挡一部分月光，让“间”字有了层次。','从石头之间找水流的路线。这里既能想见水的运动，也能想象水声。','由高处的月光移向脚下的泉水。静景和动景相映，山林更显清幽。']],
    ['两个黄鹂鸣翠柳','一行白鹭上青天',19,61,128,89,148,44,170,77,['近处寻找两只小鸟，联系“鸣”字想象声音。黄与翠的色彩互相衬托。','沿白鹭的队列向上看。“上”字让视线从柳枝边伸向天空。','近处有鸟鸣，远处有群鸟飞升。数量、颜色与动词的对举把空间打开。']]
  ][a]
  const tree=path('M0 0V-38','none','#865737',4)+path('M-18 -12L-7 -23L-14 -23L0 -44L14 -23L7 -23L18 -12Z','#256958')
  let g=box(4,38,332,127,['#ffe3b8','#204166','#bfe1ee'][a],10)
  if(a===0){
   g+=dot(249,84,25,'#de7438')+path('M5 109Q66 89 144 108T335 105V159H5Z','#e9b87a')+path('M5 143Q55 107 147 127T335 121V164H5Z','#d9a067')+path('M187 163Q235 133 298 125Q262 118 158 117Q263 112 324 127Q247 146 268 163Z','#8caeb8')
   g+=path('M85 126Q88 83 84 54L91 46Q89 92 91 126Z','#807164')+path('M78 131L81 122H95L100 131Z','#985b32')
  }else if(a===1){
   g+=dot(103,76,22,'#fff4c7')+path('M5 121L47 98L105 120L196 78L288 99L335 80V164H5Z','#376077')+path('M5 143L86 116L178 124L256 101L335 135V164H5Z','#28575c')
   g+=group(61,141,tree,2)+group(143,140,tree,1.6)+group(303,137,tree,1.8)+path('M239 114Q277 130 199 141L177 164H318L242 143Q275 122 239 114Z','#95d5d7')+path('M240 120Q261 129 221 139L195 158M233 144L278 159','none','#ecfbf0',2)+dot(210,135,8,'#4b6875')+dot(264,145,10,'#4b6875')
  }else{
   g+=path('M5 149Q69 117 118 136T226 127T335 134V165H5Z','#7bb79d')+path('M25 160Q45 126 35 73M37 113Q78 131 137 102M35 87Q74 46 140 74','none','#976440',5)
   g+=times(7,i=>path('M'+(39+i*16)+' '+(82-16*Math.sin(i*.45))+'q-9 20 -3 '+(24+i%3*8),'none','#458453',3))
   g+=times(2,i=>group(66+40*i,110-i*4,dot(0,0,9,'#ffbf2f')+dot(7,-8,6,'#f3a400')+dot(9,-9,1.4,ink)+path('M12 -9l6 2-6 2Z',rust)+path('M2 -3Q0 5 -16 7L-6 -3Z',rust)))
   g+=times(5,i=>group(170+32*i,106-i*12,path('M-12 -5Q-2 -6 0 1Q4 -8 13 -8Q1 -4 0 6Q-3 0 -12 -5Z','white',blue,1)))
  }
  const [A,B,C,D]=k?[u,v,j,m]:[x,y,w,h]
  if(k!==2)g+=`<rect x="${A}" y="${B}" width="${C}" height="${D}" fill="none" stroke="${a===1?'#fff':green}" stroke-dasharray="6 4" stroke-width="2" rx="7"/>`
  g+=tag(8,7,158,s,k===1?blue:'white',k===1?sky:green,15)+tag(174,7,158,t,k===0?blue:'white',k===0?sky:green,15)
  g+=txt(170,190,['沿视线找线条和形状','月光从高处落下，水从石间流过','从柳树近景转向天空远景'][a],14,green,600)
  return [g,['王维《使至塞上》','王维《山居秋暝》','杜甫《绝句》'][a]+'  ·  '+[s,t,s+'，'+t][k]+'。',notes[k]]
 }
})
Motion.add({
 id:'cnStory',subject:'cn',title:'同一件事，换个顺序讲',pattern:/顺序、起因|线索|视角|叙事|叙述|插叙|故事|结构与详略|照应|游记|布局谋篇|复述|人物关系|小说|记事|顺序与/,
 task:'上排固定为事情发生的先后。换一种讲法，读到第二段时，你知道纸船是谁折的吗？',
 vars:[select('讲法',['顺叙','倒叙','插叙']),select('读到',['第一段','第二段','第三段','第四段'])],
 draw([a,b]){
  const order=[[0,1,2,3],[3,0,1,2],[1,2,0,3]][a],p=order[b]
  const events=['爷爷折船','搬家丢船','翻箱寻找','书中找回'],col=[green,blue,rust,'#735177']
  const stories=['七岁生日，爷爷用旧报纸给我折了一只小船。','搬家那天，我发现心爱的纸船不见了。','我拆开纸箱，一本一本翻看旧书。','翻到相册末页，小船正夹在爷爷的照片旁。']
  let g=box(4,4,332,198,pale,10)+txt(13,21,'事情发生的顺序',13,green,600,'start')
  g+=group(302,19,path('M-19 -5L-7 3H9L19 -5Z',green)+path('M-9 -6L0 -15V-6Z',rust)+path('M2 -13V-6H10Z',blue))
  const X=i=>49+i*81
  g+=times(4,i=>{
   let from=X(order[i]),to=X(i),active=i===b
   return path('M'+from+' 55 C'+from+' 86 '+to+' 93 '+to+' 125','none',active?col[p]:'#bbd4ce',active?4:1.7)
  })
  g+=times(4,i=>tag(X(i)-38,29,76,events[i],p===i?'white':col[i],p===i?col[i]:'#fff')+
    tag(X(i)-38,126,76,events[order[i]],i===b?'white':col[order[i]],i===b?col[p]:'#fff')+txt(X(i),169,'第'+(i+1)+'段',12,i===b?col[p]:ink))
  g+=txt(170,192,['按时间推进','先亮出结局，再回头讲','寻找中回忆，从回忆回到现场'][a],14,green,650)
  return [g,'第'+(b+1)+'段　'+(a===1&&b===1?'事情要从那年说起。':a===2&&b===2?'我忽然想起，':a===2&&b===3?'回过神，继续找。':'')+stories[p],
    ['顺叙中，读者先知道纸船的来历，再跟着“我”着急。','倒叙先给出结果，读者关心的问题转为“它为什么重要，怎样找到的”。','插叙在寻找途中暂时离开现场，补充爷爷折船的往事，再回到找船的主线。'][a]+(order.indexOf(0)<=b?'此时已经交代折船人。':'此时还没交代折船人。')]
 }
})
Motion.add({
 id:'cnMatch',subject:'cn',title:'拆开长句，检查动宾搭配',pattern:/动宾|病句|语病|主干与搭配|词语、数量与搭配|句式调整|词义的辨析|搭配|修改润色|文从字顺|完整句与标点|语句修改/,
 task:'先只读有颜色的两个词，再把修饰成分放回去。哪一对搭配能让句子读通？',
 vars:[select('宾语',['难题','效率','基础']),select('动词',['攻克','提高','夯实'])],
 draw([a,b]){
  const obj=['难题','效率','基础'][a],v=['攻克','提高','夯实'][b],ok=a===b
  const mod=['这道技术','生产','后续研究的理论'][a],why=['难题需要设法解决，可以说“攻克”。','效率有高低之分，可以说“提高”。','基础可以打牢，“夯实”有使它牢固的意思。'][a]
  const c=ok?green:rust
  let g=box(4,4,332,197,pale,12)+tag(9,10,70,'团队',blue,sky,15)+tag(85,10,71,v,'white',green,15)+tag(162,10,99,mod,ink,'white')+tag(267,10,65,obj,'white',blue,15)
  g+=line(44,39,44,65,blue)+line(120,39,120,65,green)+line(300,39,300,65,blue)+line(212,39,212,58,'#aabdb9',2,'3 4')
  g+=txt(44,80,'谁',13,blue)+txt(120,80,'做什么',13,green)+txt(212,80,'修饰语',13,'#577270')+txt(300,80,'对象',13,blue)
  g+=path('M120 88V98H299V88','none',c,2)+line(209,98,209,110,c)
  g+=tag(51,113,103,v,green,mint,17)+tag(186,113,103,obj,blue,sky,17)+line(158,125,182,125,c,2,ok?'':'3 4')
  g+=txt(170,164,ok?'搭配成立':'再试一个动词',15,c,700)+txt(170,188,'主干　团队'+v+obj,14,ink)
  return [g,(ok?'通顺　':'待修改　')+'团队'+v+mod+obj+'。',why+'先检查动词能不能带这个宾语，再恢复修饰语，核对原意。']
 }
})
Motion.add({
 id:'cnEvidence',subject:'cn',title:'调查数据能证明什么？',pattern:/证据|论据|论点|论证|推理|统计图|逻辑|图表|调查报告|资料与查找|多材料|理由、倡议|材料因果|信息核实|数据|材料辨析|观点明确/,
 task:'全校有 600 人，只调查了读书社的 20 人。支持延长图书馆开放时间的人越多，能把结论推到全校吗？',
 vars:[select('要检验的结论',['受访者过半支持','全校过半支持','延时能提高成绩']),['支持人数',0,20,1,13,' 人']],
 draw([a,n]){
  const claim=['受访者中过半数支持','全校学生中过半数支持','延长开放时间能提高成绩'][a]
  const g=box(4,4,332,197,pale,12)+txt(15,23,'读书社问卷',14,ink,700,'start')+txt(322,23,'全校 600 人',13,blue,500,'end')+
   times(20,i=>group(32+i%10*31,47+Math.floor(i/10)*33,dot(0,-2,6,i<n?green:'#abbfbd')+path('M-9 12Q-9 3 0 3T9 12Z',i<n?green:'#abbfbd')))+
   box(19,105,302,11,'#d9e6e4',3)+(n?box(19,105,302*n/20,11,green,3):'')+line(170,100,170,122,rust,2)+
   txt(18,138,'支持 '+n+' 人',13,green,700,'start')+txt(170,138,'一半',12,rust)+txt(322,138,'其余 '+(20-n)+' 人',13,blue,500,'end')+
   tag(25,155,290,claim,a===0&&n>10?green:rust,a===0&&n>10?mint:sand,15)
  const yes=a===0&&n>10
  return [g,'受访支持率 '+n+' ÷ 20 = '+n*5+'%　'+(yes?'证据支持':a===0?'与数据不符':'证据不足'),
    [n===10?'10 人刚好占一半。“过半”要求严格超过一半。':'受访者共 20 人，过半至少要有 11 人支持。支持率的分母只能用受访总人数。','只调查了读书社，其他 580 人没有接受调查。即使 20 人全支持，也推不出全校的支持比例。','问卷记录了大家的意愿，没有测量实际成绩，也没有排除学习时间等因素。改变支持人数无法检验因果。'][a]]
 }
})
})();

