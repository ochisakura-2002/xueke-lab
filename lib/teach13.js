/* English. Standalone, no network or stored student answers. */
(function(){
'use strict';
const bank={}, titles={};
function scene(names,aim,diagram,rows){
 const id=Object.keys(bank).length;
 bank[id]={aim,diagram,rows:rows.split(';').map(s=>s.split('/'))};
 names.split('|').forEach(t=>titles[t]=id);
}
scene('字母与拼读','换掉中间的元音，跟读短音','',
'帽子/h|a|t/hat 的 a 发短音 [æ]，嘴张大。;击打/h|i|t/hit 的 i 发短音 [ɪ]，听中间的变化。;热的/h|o|t/hot 中的 o 在常见英式读音里读 [ɒ]。');
scene('问好与介绍|问好与自我介绍','刚认识同桌，换一换说话人','',
'我/I |am| Mei./说自己的名字，I 和 am 搭档。;你/You |are| Lin./对着同桌说，you 和 are 搭档。;我们/We |are| friends./换成我们，we 也用 are。');
scene('家人和朋友|家人与代词|代词与所属','照片里的人是谁？','',
'姐姐/|She| is my sister./用 she 指代前面说过的姐姐。;哥哥/|His| name is Leo./his 修饰 name，表示他的名字。;姐弟俩/These bags are |theirs|./theirs 表示他们的书包，后面不再接 bags。');
scene('外貌、职业和性格','向朋友介绍同一位家人','',
'外貌/She |has| long hair./说有长发，主语是 she，用 has。;职业/She |is a| doctor./表示一位医生，单数职业前加 a。;性格/She |is| kind./表示善良，is 后直接接形容词。');
scene('颜色与动物特征|颜色与特征','鱼身变了什么颜色？','fish',
'红色/The fish is |red|./读 red，把颜色放在 is 后。;蓝色/The fish is |blue|./blue 说的是鱼的颜色。;绿色/I see a |green| fish./和 fish 一起说时，颜色放在它前面。');
scene('数字、单复数与日期|数一数与买东西','数一数买了几个苹果','count',
'一个/One apple |is| on the table./一个苹果，单数用 is。;两个/Two apple|s are| on the table./超过一个，apple 加 s，配 are。;第三个/The |third| apple is small./说排列顺序用 third，主语仍是一个苹果。');
scene('喜好与选择|喜好与点餐|购物、点餐与比较','在餐厅挑选午饭','',
'平常喜好/I |like| rice./平常喜欢米饭。;这次点餐/I |would like| some rice, please./现在想点一份米饭，would like 表达意愿。;问价格/|How much| is the rice?/询问米饭的价格。');
scene('时间与日常|作息、星期与课表','拨动时钟，看看一天做了什么','clock',
'起床/I get up |at seven|./七点整，短针指向 7。;上课/Class starts |at nine|./九点整，主语 class 是单数，动词用 starts。;午饭/I have lunch |at twelve|./十二点整，两根指针重合。');
scene('本领与兴趣|能力与规则|请求与规则|能力、许可与义务','同一件事，谁在说？','',
'我会/I |can| swim./自己说会游泳，表示能力。;能不能/|Can| I swim here?/问这里是否允许游泳，把 can 放在句首。;禁止/You |must not| swim here./警告牌明确禁止游泳，must not 后接动词原形。');
scene('物品在哪里|房间与位置|房间与社区','移动小球，再看介词','box',
'上面/The ball is |on| the box./球接触盒子的顶面，用 on。;里面/The ball is |in| the box./球在透明盒子内部，用 in。;旁边/The ball is |next to| the box./球紧挨着盒子，用 next to。');
scene('天气与季节|天气、季节与自然','看窗外，天气怎么样？','weather',
'晴天/It is |sunny| today./sun 加上后缀时双写 n。;下雨/It is |rainy| today./rain 是雨，rainy 描写天气。;下雪/It is |snowing| now./正在下雪，用 is 加 snowing。');
scene('问路与方向|方向与交通','从下方出发，在路口选方向','road',
'左转/Turn |left| at the corner./沿着行走的方向判断左右。;直行/Go |straight| ahead./经过路口继续直走。;右转/Turn |right| at the corner./在转角向右转。');
scene('此刻正在做什么|正在做什么|习惯与眼前动作|习惯与正在发生','同样是读书，动作发生在什么时候？','time',
'昨天/She |read| yesterday./这里 read 是过去式，读作 red。;现在/She |is reading| now./眼前正在进行的动作，用 is 加 reading。;每天/She |reads| every day./反复发生的习惯，she 后动词一般加 s。');
scene('计划与相约|相约与旅行计划|计划与条件|计划、预测与条件','周末出门前，先看看天气','',
'原计划/We |are going to| hike./表示已有的徒步计划。;问同伴/|Would you like to| join us?/邀请同伴一起去。;下雨时/If it |rains|, we will stay home./假设将来下雨，if 条件从句用一般现在时。');
scene('昨天与上周末|过去的周末|过去的背景与事件|过去的事件与背景','先看背景，再加入一个动作','',
'长动作/I |was reading| at eight./八点时我正在读书，动作尚在进行。;短事件/The bell |rang| at eight./八点铃响了，ring 的过去式是 rang。;拼起来/I was reading |when| the bell rang./when 引出突然发生的事，背景用过去进行时。');
scene('读卡片和短消息|读通知与提取条件','读通知，谁能参加？','',
'地点/Meet |at the school gate|./集合地点是学校门口。;时间/Arrive |before nine|./必须早于九点，九点整到已迟。;条件/Bring a hat |and| water./and 表示两样都要带，带水还不够。');
scene('我的小短文|读写综合与回信|语篇推断与回信','把给笔友的短信写具体','',
'回应/|Thanks for| your letter./开头回应来信。;介绍/I |play tennis| on Sundays./用活动和时间描述日常。;互动/|What about| you?/问问对方，给回信留个话题。');
scene('主语与谓语|句子骨架与指代|主谓一致与核心成分|句子主干与修饰','遮住介词短语，找到真正的主语','',
'单数/The key |is| missing./核心词是单数 key。;加修饰/The key to the rooms |is| missing./to the rooms 修饰 key，谓语仍用 is。;换核心/The keys to the room |are| missing./核心词换成 keys，谓语变成 are。');
scene('名词数量与限定|数量、冠词与量词','水能像杯子一样直接数吗？','',
'说水/There |is some water|./water 表示水时不可数。;说一杯/There |is a glass of| water./数量落在可数的 glass 上。;说两杯/There |are two glasses of| water./数两杯，glass 加 es，谓语也跟着变。');
scene('规则与建议|请求、建议与回应','调整说话的语气','',
'建议/You |should| rest./should 表示建议。;必须/You |must| rest./must 表示必须，比建议更强。;不必/You |need not| rest./need not 表示没有必要，仍可以休息。');
scene('比较与范围|比较与程度','先选比较对象，再选形容词','bars',
'两人/Lin is |taller than| May./Lin 比 May 高，比较级后接 than。;差距/Lin is |5 cm taller than| May./用 160 减去 155，差值放在比较级前。;三人/Tom is |the tallest| of the three./三人中 Tom 最高，范围为三人。');
scene('经历、持续与现在|经历与持续|时间与语态|时态与观察点','从时间轴选一个观察点','since',
'过去/I |moved| here in 2020./2020 年发生了搬家这个动作。;至今/I |have lived| here since 2020./居住从过去延续至今，since 引出起点。;惯常/I |walk| to school every day./日常上学的方式用一般现在时。');
scene('主动与被动|动作与被动语态|语态与信息重心|含情态动词的被动','切换话题，谁修理了自行车？','',
'强调谁/Li |fixed| the bike./Li 是动作发出者，fixed 表示过去的动作。;强调车/The bike |was fixed| by Li./车承受动作，过去时的被动结构是 was 加过去分词。;强调要求/The bike |must be fixed|./情态动词后用 be 原形，再接过去分词。');
scene('问题与转述|宾语从句与语序|名词性从句与观点|名词性从句与陈述语序','把一个直接问题放进句子里','',
'直接问/Where |is the bus|?/直接提问时 is 在主语前。;作宾语/I wonder where |the bus is|./从句用陈述语序，主语在 is 前。;作主语/Where |the bus is| remains unclear./整段 where 从句作主语，仍用陈述语序。');
scene('限定与人物描写|定语从句与先行词|关系代词填补成分|定语从句与信息层次','把两条信息连起来','',
'指人/The girl |who| won is my friend./先行词是人，who 在从句中作主语。;指物/The book |that| I bought is useful./先行词是物，that 在从句中作 bought 的宾语。;补充信息/Li, |who won|, is my friend./逗号隔开补充信息，不能在这里用 that。');
scene('关系副词与介词结构','先行词都是公园，为什么关系词不同？','',
'缺地点/This is the park |where| we met./相遇发生在那里，从句需要地点状语。;换介词/This is the park |in which| we met./在公园里相遇，in which 可以替换 where。;缺宾语/This is the park |which| we visited./visit 是及物动词，缺少的是宾语。');
scene('条件与让步|条件、让步与省略|时间、因果与让步','改变前后两件事的关系','',
'条件/|If| it rains, we will stay in./下雨是留在室内的条件。;因果/|Because| it rained, we stayed in./下雨是留在室内的原因。;让步/|Although| it rained, we went out./下雨却出门，结果和预期相反。');
scene('短文填空与词形|构词与词块|构词、语块与搭配','词根 care 放进不同的位置','',
'动词/We |care| about others./主语后需要谓语，care about 表示关心。;形容词/She is a |careful| reader./修饰名词 reader，用形容词。;副词/She reads |carefully|./修饰动词 reads，用副词。');
scene('不定式与动词搭配|动名词与活动名称|不定式与目的','比较同一个动词的不同形式','',
'作主语/|Swimming| helps me relax./把游泳看作一项活动，动名词作主语。;表目的/I went there |to swim|./回答为什么去，不定式表示目的。;作宾语/I enjoy |swimming|./enjoy 后接动名词。');
scene('分词作定语|分词状语与逻辑主语|非谓语与逻辑主语','找到动作的发出者','',
'主动/The girl |holding| a map is Li./女孩拿着地图，主动关系用现在分词。;被动/The map |held| by Li is old./地图被拿着，被动关系用过去分词。;作状语/|Holding a map|, Li led us home./拿地图和带路的人都是 Li，分词短语的逻辑主语与主句主语一致。');
scene('七选五与段落衔接|衔接与选句','同一句开头，选不同方向的下文','',
'举例/We save water. |For example|, we reuse it./第二句给出了一个节水的例子。;转折/We save water. |However|, our bills are still high./节水后账单却很高，反预期。;结果/We save water. |As a result|, our bills are lower./账单降低是前文行为带来的结果。');
scene('完形线索与故事推断|完形与情感转折|叙事与读后续写|读后续写与伏笔','用前文物件推动情节','',
'伏笔/Mia put a |spare key| in her bag./留意备用钥匙与书包，后文可以再次出现。;冲突/She |froze| outside the locked door./门锁了，用停住的动作写出紧张。;照应/She felt the key in her bag and |smiled|./让原来的物件解决困难，微笑暗示放松。');
scene('细节定位与同义替换|细节推断与概括|主旨、态度与证据强度|立场与证据写作|观点、证据与限定','班上 30 人中有 18 人步行上学，判断结论','evidence',
'原始数据/|18 of the 30| students walk to school./对象只限这个班，比例为 60%。;合理改写/|Most| students in this class walk to school./超过一半，可以概括为多数。;越界说法/|All| students in this school walk to school./这句话不成立。把多数换成全部，班级还扩大到了全校。');
scene('邀请与建议邮件|邮件目的与行动请求|建议信与可行性','把一封邀请信补充完整','',
'目的/I am writing |to invite you| to our club./开门见山，用不定式点明写信目的。;建议/You |could| bring a photo to share./建议具体可做，could 语气委婉。;回复/Please let me know |by Friday| if you can come./请求确认是否参加，by Friday 包含周五。');

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const green='#176654',rust='#a0441d',glow='#e2f4ed',pale='#d5e4df';
function picture(type,i){
 let g='';
 const path=(d,col=green,w=2,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const line=(x,y,X,Y,c,w)=>path('M'+x+' '+y+' L'+X+' '+Y,c,w);
 const text=(x,y,t,c=green,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="13" text-anchor="'+a+'">'+esc(t)+'</text>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const bar=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>';
 switch(type){
 case 'clock':{
  const a=[7,9,12][i]*Math.PI/6;
  g=dot(150,50,48,pale)+dot(150,50,46,'#fff');
  for(let h=0;h<12;h++){const b=h*Math.PI/6;g+=text(150+37*Math.sin(b),54-37*Math.cos(b),h||12)}
  g+=line(150,50,150,23,green,2)+line(150,50,150+19*Math.sin(a),50-19*Math.cos(a),rust,4)+dot(150,50,3,green);
  break;
 }
 case 'box':
  g=path('M103 35H197V88H103Z',green,2,glow)+dot(i===2?217:150,i===0?19:i===1?63:73,15,rust)+line(46,89,254,89,'#7a9b91');
  break;
 case 'count':
  g=line(30,75,270,75);
  for(let j=0;j<=i;j++){const x=150+(2*j-i)*35,r=j===2?15:22,y=74-r;
   g+=dot(x,y,r,j===i?rust:green)+text(x,y+5,j+1,'#fff')+path('M'+x+' '+(y-r)+'q2 -12 11 -10q-2 10 -11 10',green,2,glow);}
  break;
 case 'fish':
  g=path('M25 80 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0','#789fba')+path('M80 22L115 45L80 67Z M105 45 Q150 -10 212 45 Q150 100 105 45Z','#344336',1.5,['#c74030','#376bae','#15815f'][i])+dot(180,37,6,'white')+dot(181,37,3,'#232328');
  break;
 case 'road':{
  g=bar(17,35,266,30,pale)+bar(135,3,30,95,pale);
  const x=[51,150,249][i],y=i===1?11:50;
  g+=path('M150 90V50L'+x+' '+y,green,4)+path(['M64 39L51 50L64 61','M139 24L150 11L161 24','M236 39L249 50L236 61'][i],green,4)+dot(150,90,6,rust);break;
 }
 case 'weather':
  if(!i){
   g=dot(150,50,25,'#ecab26');
   for(let j=0;j<12;j++){const a=j*Math.PI/6;g+=line(150+33*Math.sin(a),50+33*Math.cos(a),150+44*Math.sin(a),50+44*Math.cos(a),'#bc5e1f',3)}
  }else{
   g=path('M105 47C70 50 75 15 113 20C123 -4 165 0 170 16C208 2 236 45 193 47Z','#67919e',2,'#deedf1');
   for(let j=0;j<7;j++){const x=96+j*18,y=60+18*(j%2);g+=i===1?line(x,y,x-5,y+11,'#2e759e',3):path('M'+x+' '+(y-6)+'v12m-5 -9l10 6m-10 0l10 -6','#34769d')}
  }break;
 case 'bars':
  ['May','Lin','Tom'].forEach((s,j)=>{
   const y=7+j*31,col=i===2?j===2?rust:green:j===2?'#899891':green;
   g+=text(43,y+15,s,col,'end')+bar(53,y,140+j*5,19,col)+text(210,y+15,(155+5*j)+' cm',col,'start');
  });
  break;
 case 'evidence':
  for(let j=0;j<30;j++){g+=dot(38+25*(j%10),21+28*Math.floor(j/10),8,j<18?green:pale)}
  if(i===2)g+=path('M29 8L271 91M29 91L271 8',rust,3);
  break;
 case 'time':
 case 'since':
  g=path('M20 50H277M266 44l11 6l-11 6')+text(67,80,'过去')+text(152,80,'现在')+text(240,80,'将来');
  if(i===2){for(let x=32;x<270;x+=30)g+=dot(x,50,4,rust);g+=text(150,29,'反复发生',rust)}
  else if(i===1&&type==='since'){g+=line(67,50,152,50,rust,5)+dot(67,50,5,rust)+dot(152,50,5,rust)+text(67,27,'2020',rust)}
  else g+=dot(i===1?152:67,50,8,rust)+text(i===1?152:67,27,i===1?'此刻':type==='since'?'2020':'昨天',rust);
  break;
 }
 return g?'<svg viewBox="0 0 300 100" aria-hidden="true">'+g+'</svg>':'';
}
function focusCard(data,i){
 const row=data.rows[i],chunks=row[1].split('|');
 return picture(data.diagram,i)+'<div lang="en" style="font-size:1.22em;line-height:1.85;text-align:center;padding:10px 0" data-e13-line>'+esc(chunks[0])+'<strong style="color:'+rust+';border-bottom:2px solid #cc8264;background:#fff3e9">'+esc(chunks[1])+'</strong>'+esc(chunks[2])+'</div>';
}
function draw(id){
 const data=bank[id];
 const opts=data.rows.map((r,i)=>'<button type="button" data-e13-step="'+i+'" aria-pressed="'+(!i)+'">'+esc(r[0])+'</button>').join('');
 return '<div class="diagram13" data-e13-card="'+id+'"><b>'+esc(data.aim)+'</b><div data-e13-view aria-live="polite">'+focusCard(data,0)+'</div><div class="options13">'+opts+'</div><div class="result13" aria-live="polite">'+esc(data.rows[0][2])+'</div></div>';
}
function animate(node){
 if(node.animate && !(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches))
   node.animate([{opacity:.64, transform:'translateY(2px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});
}
function splitLine(s){
 const a=s.split(/\s+/),n=a.length;
 if(n<2||n>45)return [];
 // Longer examples start with phrases. Keep the board small on mobile.
 const chunks=[],size=Math.ceil(n/8);
 for(let j=0;j<n;){
  let k=Math.min(j+size,n);
  if(size>1&&n-k===1)k=n;
  chunks.push(a.slice(j,k).join(' '));j=k;
 }
 return chunks;
}
function jigsaw(n){
 const ex=n.ex||[],line=typeof ex[0]==='string'?ex[0].trim():'';
 if(!/^[A-Za-z]/.test(line)||/[\u3400-\u9fff]/.test(line))return '';
 const words=splitLine(line);
 if(!words.length)return '';
 const prompt=String(ex[1]||'').split(/\s{2,}/)[0];
 const order=words.map((s,i)=>i);
 for(let j=order.length-1;j>0;j--){
  let k=(j*7+words[j].charCodeAt(0)+line.length)%j;
  [order[k],order[j]]=[order[j],order[k]];
 }
 const options=order.map(j=>'<button type="button" lang="en" data-e13-word="'+j+'">'+esc(words[j])+'</button>').join('');
 const slots=words.map(()=>'<span style="height:6px;background:#dce8e0;border-radius:9px;flex:1"></span>').join('');
 return '<div class="diagram13" data-e13-board data-e13-seq=""><b>按意思拼回例句</b><div>'+esc(prompt)+'</div>'+
 '<div lang="en" style="min-height:48px;padding:10px 0;font-size:1.12em;line-height:1.6" aria-live="polite" data-e13-spoken></div>'+
 '<div style="display:flex;gap:4px;margin-bottom:12px" aria-hidden="true" data-e13-slots>'+slots+'</div>'+
 '<div class="options13">'+options+'</div>'+
 '<div class="result13" data-e13-tip aria-live="polite">点选上方词块，按例句顺序拼起来。绿色表示位置一致。</div>'+
 '<div class="options13" style="margin-top:10px"><button type="button" data-e13-action="undo" disabled>退一步</button><button type="button" data-e13-action="clear">重拼</button><button type="button" data-e13-action="help">提示</button></div>'+
 '<div hidden data-e13-rule>'+esc(n.info||'')+'</div></div>';
}
function play(b,button){
 const q=s=>b.querySelector(s),btns=Array.from(b.querySelectorAll('[data-e13-word]')).sort((a,c)=>Number(a.dataset.e13Word)-Number(c.dataset.e13Word)),words=btns.map(x=>x.textContent);
 let seq=b.dataset.e13Seq?b.dataset.e13Seq.split(',').map(Number):[];
 const op=button.dataset.e13Action;
 if(op==='clear')seq=[];
 else if(op==='undo')seq.pop();
 else if(!op&&!button.disabled)seq.push(+button.dataset.e13Word);
 b.dataset.e13Seq=seq.join(',');
 let first=-1;
 const slots=q('[data-e13-slots]').children;
 btns.forEach((btn,i)=>{
  btn.disabled=seq.includes(i);
  btn.style.opacity=btn.disabled?'.48':'1';
  const used=i<seq.length,ok=used&&words[seq[i]]===words[i];
  if(used&&!ok&&first<0)first=i;
  slots[i].style.backgroundColor=ok?green:used?rust:'#dce8e0';
 });
 const spoken=q('[data-e13-spoken]'),complete=seq.length===words.length;
 spoken.textContent=seq.map(i=>words[i]).join(' ');animate(spoken);
 q('[data-e13-action=undo]').disabled=!seq.length;
 const tip=q('[data-e13-tip]'),rule=q('[data-e13-rule]').textContent;
 if(complete&&first<0)tip.textContent='拼好了。'+rule;
 else if(op==='help')tip.textContent='对照例句，第 '+((first<0?seq.length:first)+1)+' 块是 “'+words[first<0?seq.length:first]+'”。'+rule;
 else if(first>=0)tip.textContent='第 '+(first+1)+' 块起和例句顺序不同。退回去再拼，或点提示。其他语序也可能正确。';
 else if(seq.length)tip.textContent='已拼对 '+seq.length+' / '+words.length+' 块。试试看，下面接什么？';
 else tip.textContent='点选上方词块，按例句顺序拼起来。绿色表示位置一致。';
}
document.addEventListener('click',ev=>{
 const btn=ev.target.closest&&ev.target.closest('button[data-e13-step],button[data-e13-word],button[data-e13-action]');
 if(!btn)return;
 const card=btn.closest('[data-e13-card]');
 if(card){
  const i=Number(btn.dataset.e13Step),data=bank[card.dataset.e13Card],view=card.querySelector('[data-e13-view]');
  card.querySelectorAll('[data-e13-step]').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
  view.innerHTML=focusCard(data,i);animate(view);
  card.querySelector('.result13').textContent=data.rows[i][2];
 }else{
  const board=btn.closest('[data-e13-board]');
  if(board)play(board,btn);
 }
});
window.EnVisual13={make(c,z,n,A){
 if(!n||! /^(p|j|s)-en$/.test(c))return '';
 const id=titles[n.t];
 if(bank[id])return draw(id);
 return jigsaw(n);
}};
})();

;
'use strict'
window.Teach13=(()=>{
 const e=x=>String(x??'').replace(/[<>&"']/g,v=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[v]))
 const fmt=x=>String(x??'').split('$').map((s,j)=>j%2&&window.katex?katex.renderToString(s,{trust:false,strict:'ignore',throwOnError:false,output:'html'}):e(s).replace(/\n/g,'<br>')).join('')
 const vocab={math:['读条件','找关系','验算','列出已知量、未知量和单位，选定关系式。求出结果后代回题设，检验范围和边界。'],phy:['选对象','列规律','查单位','先画简图，标对象和正方向。说明过程和适用条件，再列式、代量、检查单位与极限。'],chem:['看现象','找微粒','核守恒','先写观察事实，再解释发生的变化。写方程式后检查原子种类、个数和电荷。'],bio:['看材料','找结构','说功能','先说明研究对象与条件，指出发生变化的结构或过程，再解释它怎样影响功能。'],cn:['抓细节','读语境','说作用','摘出能支撑判断的词句，解释它在这段话中具体写出了什么，再联系人物、情感或主旨。'],en:['读语境','找搭配','放回原句','先确定说话人、时间和动作。找出句子的主干，再核对词形、语序和上下文。'],geo:['读图例','找分布','讲原因','看比例尺、指向和图例，先用方位或数据描述空间差异，再用自然与人文因素解释。'],his:['定时空','读史料','下结论','交代时间与范围，从材料提取事实，再说明它支持哪一判断。不能只凭先后顺序推断因果。'],pol:['辨主体','找依据','落到行动','先圈出主体、行为与结果，选对应原理，再用材料中的一个具体行动说明原理怎样起作用。']}
 const examples=[
 ['math',/集合与|集合的|集合及/, '校队有小齐和小文，合唱团有小齐和小雨。谁每周要去两个地方？','由一些确定的对象组成的整体叫作集合。交集由同时属于两个集合的元素组成，并集由属于其中至少一个集合的元素组成。','“同时”指两个条件都要满足，“至少一个”包括两个都满足。先画圈，再判断边界上的数取不取。','set'],
 ['math',/导数的定义|导数与切线|一元函数的导数/, '测一辆车现在有多快，可以把观察时间缩得越来越短。平均速度若趋近同一个数，就得到了这一刻的速度。','若 $\\frac{f(x_0+h)-f(x_0)}{h}$ 在 $h\\to 0$ 时有有限极限，就称这个极限为函数在该点的导数。','先作差，再除以非零增量，最后取极限。不能一开始就令增量为零。','slope'],
 ['math',/函数与对应|函数的概念|函数的定义|函数概念|函数的表示/,'一次输入像报一个学号。两人同分很正常，但同一张成绩表里，一个学号不能同时有两个不同的总分。','设 A、B 为非空数集。按确定的对应关系，A 中任意一个数 x 在 B 中都有唯一确定的数 y 与它对应，就称这一对应为从 A 到 B 的函数。A 是定义域，实际取到的函数值组成值域。','按输入逐个查。任意意味着不能漏掉，唯一意味着不能分叉，在 B 中意味着不能越界。不同输入的输出可以相同。','fun'],
 ['math',/二次函数|抛物线与|顶点式/, '把碗口向上或翻过来，再让它向左或向右平移。最低或最高的位置改变了，左右对称的特点仍在。','二次函数可写成 $y=a(x-h)^2+k$，其中 $a\\ne 0$。对称轴为 $x=h$，顶点为 $(h,k)$。','配方后先读出横、纵坐标，再判断开口。如果自变量有限制，先检查顶点是否在范围内。','parabola'],
 ['math',/分数的意义|分数的初步认识|分数的基本性质|分数与小数|认识分数/,'同一张纸涂一半。把每一格再平分，格子变多，涂色的地方却没变。','把单位“1”平均分成若干份，表示这样一份或几份的数叫作分数。分母表示平均分成的份数，分子表示取的份数。','确认单位“1”相同且每份一样大。数涂了几份前，先数一共有几份。','fraction'],
 ['math',/三角形的面积|多边形的面积|平行四边形的面积/,'把同样大的两个三角形拼起来，可以得到一个平行四边形。底和高都没有变。','平行四边形的面积等于底乘对应的高。三角形的面积等于底乘对应的高再除以 2。','先选底，再找与底垂直的高。斜边的长度不一定是高。','area'],
 ['math',/平均数|数据的分析|抽样与统计/,'把几堆积木移多补少，最后每堆一样多，这个数就是平均数。','一组数据的和除以这组数据的个数，所得的商叫作这组数据的算术平均数。','先分清总量和份数。组与组的人数不同时，不能直接把两个组的平均数再平均。','mean'],
 ['phy',/牛顿运动|牛顿第.?二|力与运动|运动和力|运动与力/,'推同一辆车，合力越大，速度变化得越快。装满书后再用同样的力推，速度改变得慢了。','在惯性参考系内，质量一定的物体的加速度与所受合外力成正比，方向与合外力方向相同。合外力一定时，加速度与质量成反比。','先画研究对象的受力图，同一方向带符号相加。加速度和合力同向，不一定和速度同向。','force'],
 ['phy',/欧姆定律|电流与电阻/, '同一只定值电阻上，电压变大，通过它的电流也变大。换成阻值更大的电阻，再比较同一电压下的电流。','在温度等条件不变时，通过导体的电流与导体两端的电压成正比，与导体的电阻成反比，$I=U/R$。','电流、电压、电阻必须对应同一段导体和同一时刻。先看电表接在哪一段。','ohm'],
 ['phy',/质量与密度|测量密度/,'把一块均匀的材料切成两块，每块的质量、体积都小了，质量与体积的比值却没变。','某种物质组成的物体的质量与它的体积之比叫作这种物质的密度，$\\rho=m/V$。','排水量只对应浸入液体的体积。先做两次读数的差，再统一单位。','density'],
 ['chem',/物质的量与浓度|物质的量浓度|溶液的浓度|溶液浓度/,'一杯糖水加水，糖的量没有增加，每一小口里分到的糖却少了。','','先辨认浓度的定义。质量分数的分母是溶液质量，物质的量浓度的分母是溶液体积。','dilute'],
 ['bio',/食物链|了解生物圈|生态系统|能量流动/,'鱼吃水里的小虾，小虾又吃藻类。顺着食物的去向画箭头，能量从哪一级传给哪一级就清楚了。','在生态系统中，不同生物之间由于吃与被吃的关系而形成的链状结构叫食物链。能量沿食物链逐级传递、逐级递减。','从生产者出发，箭头指向取食者。分解者和非生物成分是生态系统的组成部分，不写入这条捕食链。','chain'],
 ['pol',/唯物辩证法的发展|联系发展|量变|发展的观点|把握世界的规律/,'桥板一块块铺上去，九块时仍差一步，十块才贯通两岸。第十块能起作用，离不开前面的积累。','量变是质变的必要准备，质变是量变的必然结果。量变达到一定程度才会引起质变，事物在新质的基础上开始新的量变。','指出什么量在积累、在什么条件下达到什么程度、整体哪种性质发生了变化。只写“坚持就会成功”缺少条件。','bridge'],
 ['geo',/时区|地方时|地球运动|地球的运动|昼夜交替/,'同一时刻，东边的城市可能已经晒到太阳，西边的城市还没天亮。','地球自西向东自转。同一时刻，不同经度具有不同地方时。经度每相差 15°，地方时相差 1 小时。','辨清题目求地方时还是区时。算地方时先取经度差，再按东加西减计算，跨过午夜要改日期。','clock'],
 ['cn',/拼音与声调|音节与四声|汉语拼音|声母与韵母/,'妈、麻、马、骂，声母和韵母一样。把音高的走向换一下，听到的意思就变了。','普通话的四个基本声调是阴平、阳平、上声、去声。声调有区别词义的作用。','先读准音节，再用手势比画单字调。把字放回词语里核对字义。','tone'],
 ['cn',/济南的冬天/,'想象小城躺在一圈低山中。把“摇篮”换成“围墙”，哪幅画更温暖？','比喻利用两种事物的相似点，把一个事物比作另一个事物。这里既有环抱的形态相似，又有温暖、受呵护的情感联想。','写出本体和喻体，再从相似点说到情感。只答“生动形象”没有说明具体效果。','winter'],
 ['his',/古代希腊罗马/,'同在一座城里生活，谁能走进公民大会投票？换一个身份，看看门是否还开着。','古代雅典的民主政治有特定的参与范围。成年男性公民可以直接参与城邦政治，妇女、外邦人和奴隶等被排除在外。古罗马的《十二铜表法》是罗马成文法发展中的重要标志。','先判断材料问的是谁能参与，还是依据什么裁决。前者看公民身份和参与制度，后者看法律条文及其适用范围。','athens'],
 ['his',/秦朝|秦汉|秦统一|统一多民族国家的建立/,'各地买卖若各用一把不同的尺，同一卷布的长度就很难说清。度量衡统一，交易和政令执行就方便了。','秦统一后在全国推行郡县制，统一文字、货币和度量衡等措施，有助于巩固统一、加强各地的联系。','区别“完成统一”和“巩固统一”。回答影响时，把措施、它解决的问题和结果连起来。','qin'],
 ['en',/主谓一致|句子骨架|主谓搭配/,'先遮住 with 后面的短语。一个盒子里哪怕装了很多球，句子说的还是那一个盒子。','英语一般现在时中，谓语动词的形式与主语的人称和数相一致。with 引出的修饰成分不改变这里中心名词的数。','先圈出主语中心词，再核对时态。不要让最靠近动词的名词干扰判断。','verb']
 ]
 function title(c,z){return z[0]==='l'?'课本讲解':z[0]==='a'?'知识图':'学科脉络'}
 const tips=[
 [/文言|古文|劝学|师说/,'把句子按停顿分开，补出省略的主语。实词结合上下文选义，翻译后检查人物关系有没有颠倒。'],
 [/诗|词曲|静夜思|望庐山|宋词|唐诗/,'圈出意象和动词，想象它们组成的画面。用一处用词或景物特点支持你的情感判断。'],
 [/人物|小说|肖像|动作描写/,'先指出人物做了什么，再结合当时的处境解释动作，最后概括性格。别直接堆形容词。'],
 [/论证|议论|观点/,'区分作者的观点和用来证明它的材料。解释这条材料为什么能支持观点，补上推理的一步。'],
 [/物态|汽化|熔化/,'写出变化前后的物态，再区分吸热与放热。温度不变不等于没有能量交换。'],
 [/浮力|压强/,'画液面和浸入部分。求液体压强看竖直深度，求浮力看排开液体的体积。'],
 [/机械能|功与|能量守恒/,'先圈定系统和始末状态，列出变化的能量形式，再判断系统与外界是否有能量交换。'],
 [/化学方程式|质量守恒/,'先写正确的化学式，再用系数配平。不能改化学式中的下标。最后补齐条件与必要的符号。'],
 [/离子反应|复分解/,'先判断反应能否发生，再按物质在水中的存在形式书写。约去两边相同离子后还要查电荷。'],
 [/遗传与变异|孟德尔/,'区分表现型与基因型，从已知亲子性状入手。枚举可能组合后再算概率。'],
 [/光合作用|呼吸作用/,'分清光合总量与净积累量。先注明时间和测量对象，再判断哪一项还要加回呼吸消耗。'],
 [/比例|比与|正反比/,'先写清两个量各指什么。检查是比值不变还是乘积不变，再决定用正比例还是反比例。'],
 [/相似|全等/,'先按对应顺序写顶点。角相等、边相等、边成比例要分清，不能凭图上看着像就下结论。'],
 [/圆周|圆的|扇形/,'把已知长度标在图上，先识别半径、直径和弧长。长度与面积的单位要分开。'],
 [/排列|组合|计数/,'先判是否分步，再判是否计顺序。同一组人换位置算不同结果才需要区分顺序。'],
 [/等差|数列/,'写出前三项检验下标。由通项求和时别漏首项，由前 n 项和求通项时单独核对第一项。'],
 [/气候|降水/,'先看坐标与单位。从气温曲线找季节，从降水分布看雨季，再把水热条件放到同一时段比较。'],
 [/区域|区位|产业/,'按原料、市场、交通、技术等逐项筛选。题目问“变化”时，列条件之外还要说明哪项发生了变化。'],
 [/法治|宪法|法律|民事/,'分清权利主体、行为和法律后果。指出行为触及的权利或义务，最后提出恰当的解决途径。'],
 [/时态|过去|将来/,'先找时间标记，再看动作已经结束、正在发生还是计划进行。最后核对助动词和动词形式。']
 ]


 const accent='#126d60',ink='#1e393a',blue='#3d7191',warm='#aa4c28',light='#dcece5'
 const T=(x,y,t,z=14,c=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'" text-anchor="middle">'+e(t)+'</text>'
 const R=(x,y,w,h,c,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>'
 const P=(d,c=accent,w=2,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-linejoin="round" stroke-linecap="round"/>'
 const D=(x,y,r,c=accent)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const times=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const axes=P('M15 90H325M170 8V167','#a4bcb7',1)
 const svg=s=>'<svg viewBox="0 0 340 178" role="img" aria-label="随下方控件变化的示意图">'+s+'</svg>'
 const chart={
  set:['看哪些同学符合条件',['参加两项','至少一项','仅校队'],i=>[
   D(122,86,74,i===1||i===2?'#a4d6c9':'#e1eeea')+D(218,86,74,i===1?'#a5d9e7':'#e0edf4')+P('M170 29.679 A74 74 0 0 1 170 142.321 A74 74 0 0 1 170 29.679Z','none',0,i===2?'#e0edf4':'#f8d290')+T(103,56,'校队')+T(236,56,'合唱团')+T(108,95,'小文',17)+T(170,95,'小齐',17)+T(232,95,'小雨',17),
   ['交集只有小齐，两个条件都满足。','并集共三人。小齐只计一次。','只参加校队的是小文，要排除交集。'][i]]],
  fun:['换一种对应规则',['平方','漏掉 0','多连一条','超出范围'],i=>{
   let vals=[1,0,1],ys=[46,91,136]
   const line=(y,z,c)=>P('M96 '+y+' L245 '+z+'m-10 -5l10 5 -10 5',c,2.3)
   return [T(74,20,'输入集 A')+T(266,20,'目标集 B')+times(3,j=>D(74,ys[j],17,light)+T(74,ys[j]+5,j-1)+D(266,ys[j],17,'#dcebf4')+T(266,ys[j]+5,j)+(j===1&&(i===1||i===3)?'':line(ys[j],ys[vals[j]],accent)))+(i===2?line(91,136,warm):i===3?line(91,166,warm)+T(279,171,'3 ∉ B',13,warm):''),
   ['是函数。−1 和 1 都对应 1，并不影响唯一性。','0 没有对应值，违背“任意输入都有输出”。','0 同时连到两个数，违背“唯一确定”。','3 不在目标数集中，输出越界。'][i]]
  }],
  slope:['拖动另一点，观察割线',[0,1.5,.05,.9,'间隔 h'],h=>{
    const m=2+h,line=x=>[113+x*62,154-(m*(x-1)+1)*20].join(' ')
    return [P('M14 154H326 M113 10V169','#a4bcb7',1)+P('M'+times(100,j=>{let x=j*.04-1.45;return (j?'L':'')+(113+x*62)+' '+(154-x*x*20)}))+P('M'+line(.38)+' L'+line(2.6),warm,2.4)+D(175,134,5,accent)+D(175+62*h,154-20*(1+h)**2,4,warm)+T(62,30,'y = x²',18),h?'横坐标从 1 到 '+ +(1+h).toFixed(2)+'。割线斜率为 2 + h = '+ +m.toFixed(2)+'。':'这里显示极限位置的切线，斜率为 2。原差商在 h = 0 时没有定义。']
  }],
  parabola:['改变水平平移量',[-3,3,1,1,'顶点横坐标 h'],h=>[axes+P('M'+times(61,j=>{let x=j/10-3;return (j?'L':'')+(170+25*(h+x))+' '+(122-12*x*x)}))+P('M'+(170+h*25)+' 11v149',blue,1)+D(170+h*25,122,5,warm)+T(170+h*25,144,'('+h+', −1)',14,warm),'顶点为 ('+h+', −1)，对称轴是 x = '+h+'。竖直方向没有平移变化。']],
  fraction:['把每份再平均分',[1,6,1,2,'每份再分'],n=>[times(2,j=>{const m=j?n:1;return times(m*2,i=>R(26+i*144/m,24+j*72,144/m-2,41,i<m?accent:light,2))+T(170,84+72*j,m+' / '+2*m,16)}),'涂色长度相同。分子和分母都乘 '+n+'，分数大小不变。']],
  area:['拖动顶点，底和高保持不变',[-45,45,1,25,'水平偏移'],a=>[P('M60 132L'+(60+a)+' 38H'+(278+a)+'L278 132Z',accent,2,light)+P('M60 132L'+(278+a)+' 38H'+(60+a)+'Z',accent,1.8,'#91cdbd')+P('M170 38v94h12v-12h-12',warm)+T(204,95,'高 4')+T(170,156,'底 8'),'高仍为 4。整个平行四边形面积是 32，深色三角形是 16。']],
  mean:['只改变最后一个数',[0,10,1,8,'最后一个数'],k=>{const m=(12+k)/4;return [[2,4,6,k].map((v,i)=>R(33+63*i,150-12*v,38,v*12,i===3?warm:accent)+T(52+63*i,165,v)).join('')+P('M20 '+(150-12*m)+'h267',blue,2)+T(307,155-12*m,m,14,blue),'蓝线表示平均数。总量 '+(12+k)+' 除以 4 得 '+m+'。每增加 1，平均数增加 0.25。']}],
  force:['质量 2 kg，从静止出发，忽略阻力',[0,6,1,3,'水平合力 / N'],F=>{let x=32+F*22;return [P('M15 132H325',ink)+R(x,74,87,40,accent)+D(x+18,122,10,ink)+D(x+69,122,10,ink)+T(x+43,99,'2 kg',16,'white')+(F?P('M'+(x+87)+' 94h'+12*F+'l-7 -5m7 5l-7 5',warm,3):'')+T(166,38,'2 秒后的位置',15)+P('M32 149h'+22*F,blue,3),'加速度 '+F/2+' m/s²，经过 2 秒，速度为 '+F+' m/s，位移为 '+F+' m。']}],
  ohm:['电阻保持 10 Ω',[0,12,1,5,'电压 / V'],u=>[P('M147 40H50V134H128M212 134H290V40H185M157 18V62M174 27V53M147 40H157M174 40H185',ink,2.5)+R(128,119,84,30,'#e3efe8')+T(170,139,'10 Ω',15)+T(170,89,(u/10).toFixed(1)+' A',26,accent)+R(65,102,u*17.5,6,accent),'电压 '+u+' V 除以 10 Ω，电流是 '+u/10+' A。电压加倍，电流也加倍。']],
  density:['完全浸没，石块质量始终为 54 g',[5,30,1,20,'石块体积 / cm³'],v=>[times(2,i=>{let x=61+i*145,y=145-1.5*(40+i*v);return R(x,y,68,145-y,'#b6dbea',1)+P('M'+x+' 18V145h68V18',ink)+(i?D(x+34,119,Math.sqrt(v)*4,accent):'')+T(x+34,y-7,40+i*v+' mL')+T(x+34,167,i?'浸没后':'浸没前')}),'排水 '+v+' mL，对应 '+v+' cm³。密度约为 '+ +(54/v).toFixed(3)+' g/cm³。']],
  dilute:['保持 10 g 溶质完全溶解',[40,190,10,90,'水的质量 / g'],m=>{let y=154-(m+10)*.65;return [R(92,y,156,154-y,'#c7e7ec',1)+P('M92 15V154H248V15',ink,2)+times(10,i=>D(111+i%5*29,y+(154-y)*(i<5?.28:.7),4,accent))+T(170,172,'圆点代表相同质量的溶质',12),'质量分数 = 10 ÷ '+(m+10)+' × 100% ≈ '+ +(1000/(m+10)).toFixed(2)+'%。']}],
  chain:['以 1,000 kJ 起算，两级传递效率取相同示意值',[10,20,1,15,'传递效率 / %'],v=>[times(3,i=>{let k=1000*(v/100)**i,x=60+110*i;return R(x-39,50,78,68,i?'#e2eef5':light)+T(x,76,['藻类','小虾','鱼'][i])+T(x,102,+k.toFixed(2)+' kJ',13,accent)+(i<2?T(x+55,90,'→',24):'')})+T(170,145,'箭头表示能量传递方向',13),'每次只有一部分能量传给下一级。这里鱼得到 '+ +(v*v*.1).toFixed(2)+' kJ，比例是举例设定值。']],
  bridge:['在桥墩完好、桥板等长的前提下',[0,10,1,9,'铺好的桥板 / 段'],n=>[R(0,94,340,61,'#d4e8f1')+R(0,74,30,81,'#b7c8a4')+R(310,74,30,81,'#b7c8a4')+times(10,i=>R(30+i*28,64,27,17,i<n?accent:'#d1dcda',2))+T(170,37,n===10?'两岸贯通':'还差 '+(10-n)+' 段',19)+T(170,131,'连续铺满 10 段可通行'),n<10?'已铺 '+n+' 段，还没改变整体不通的状态。':'达到给定条件，整体由断到通。前九段的积累同样不可少。']],
  clock:['以 0° 经线地方时 12 时为参照',[-12,11,1,8,'向东为正，每格 15°'],v=>{let a=v*Math.PI/12;return [D(170,86,73,light)+P('M170 13A73 73 0 0 0 170 159Z',blue,1,blue)+P('M170 13V159',ink,1)+D(170+61*Math.cos(a),86+61*Math.sin(a),7,warm)+T(46,92,'夜',17)+T(288,92,'昼',17),'经度 '+(v<0?'西经':v>0?'东经':'')+Math.abs(v*15)+'°，地方时 '+(12+v)+' 时。图示为两分日的理想俯视示意。']}],
  tone:['换个声调，读一个字',['妈 mā','麻 má','马 mǎ','骂 mà'],i=>[times(5,j=>P('M48 '+(34+22*j)+'h239','#d6e6de',1))+P(['M64 34H270','M64 78L270 34','M64 100Q141 158 270 56','M64 34L270 122'][i],accent,5)+T(170,157,['妈 mā','麻 má','马 mǎ','骂 mà'][i],23),['第一声，高而平。','第二声，往上扬。','第三声，先降后升。','第四声，从高处落下来。'][i]]],
  winter:['比较同一圈山的两个喻体',['摇篮','围墙'],i=>[P('M16 102L58 26L88 74L125 46L160 86L205 53L232 72L274 27L324 105V138H16Z','#adc9bf',1,'#dfece7')+times(4,j=>R(95+j*39,93,29,29,'#fff')+P('M'+(91+j*39)+' 94l18 -16 18 16',warm,3))+P(i?'M59 67V139H282V67':'M50 83Q170 242 290 83',accent,5)+T(170,47,'小山围城'),i?'围墙突出了阻隔。虽然也写出了围合的形态，却少了温柔的联想。':'摇篮环抱小城。地形的相似，让安稳、温暖也有了具体的样子。']],
  athens:['身份改变，能否参加雅典公民大会？',['成年男性公民','外邦人','妇女','奴隶'],i=>{
   const x=i?78:224
   return [P('M160 58L240 21L320 58Z',accent,2,light)+times(4,j=>R(171+j*40,63,14,57,light))+P('M157 122H324',accent,3)+T(240,48,'公民大会',13)+D(x,79,9,i?warm:blue)+P('M'+x+' 91v15m-10 -10h20m-10 10l-7 13m7 -13l7 13',i?warm:blue,4)+P('M18 132H145l-7 -6m7 6l-7 6',ink)+P('M149 69V122',i?warm:'#98c1ae',i?5:1)+T(168,158,i?'没有参会资格':'有参会资格',16,i?warm:accent),i?'居住在雅典并不等于具有参会资格。当时的民主有明显的身份限制。':'成年男性公民有权直接参加公民大会。图示只比较身份，不代表各群体人数比例。']
  }],
  qin:['同一段布，换一把尺',['尺度不同','尺度统一'],i=>[times(2,j=>{let n=i||!j?6:8;return R(44,32+j*72,252,30,j?'#efdfbd':light)+times(n+1,k=>P('M'+(44+k*252/n)+' '+(42+j*72)+'v20',ink,1))+T(170,80+j*72,(j?'乙':'甲')+'地 · '+n+' 个单位')}),i?'尺度统一后，同样长度的布读数相同，跨地区交易更便利。':'同样长度读出不同数字。图中单位只作示意，不是历史实测值。']],
  verb:['改变盒子数量',['一个盒子','两个盒子'],i=>[times(i+1,j=>{let x=i?47+142*j:118;return R(x,40,103,67,light)+times(3,k=>D(x+23+k*28,75,11,accent))})+T(170,139,'The '+(i?'boxes':'box')+' with balls '+(i?'are':'is')+' here.',16),i?'中心词 boxes 是复数，用 are。':'中心词 box 是单数，用 is。balls 不决定谓语形式。']]
 }

 function model(k){
  const [name,options,fn]=chart[k],slider=typeof options[0]==='number'
  const state=slider?options[3]:0, [svg0,cap]=fn(state)
  return '<div class="diagram13" data-m13="'+k+'"><b>'+e(name)+'</b><div class="pane13">'+svg(svg0)+'</div>'+
   (slider?'<label>'+e(options[4])+'<output>'+state+'</output><input aria-label="'+e(options[4])+'" min="'+options[0]+'" max="'+options[1]+'" value="'+state+'" step="'+options[2]+'" type="range"></label>':
   '<div class="options13">'+options.map((v,i)=>'<button type="button" data-v13="'+i+'" aria-pressed="'+(!i)+'">'+e(v)+'</button>').join('')+'</div>')+
   '<div class="result13" aria-live="polite">'+e(cap)+'</div></div>'
 }
 function shift(el,x){
  let q=el.closest('[data-m13]'),k=q.dataset.m13
  const [s,t]=chart[k][2](x)
  q.querySelector('.pane13').innerHTML=svg(s)
  q.querySelector('.result13').textContent=t
  if(q.querySelector('output'))q.querySelector('output').textContent=x
  q.querySelectorAll('[data-v13]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v13===x)))
 }
 // An evidence trail for every unit. Labels and evidence belong to the current example.
 function trace(course,lines,rich){
  const labels=course==='en'?['读句子','看用法','记规则']:course==='cn'?['读题','分析','归纳']:['审题','看思路','归纳']
  return '<div class="trace13"><div class="traceBar13"><i></i>'+labels.slice(0,3).map((t,i)=>'<button type="button" data-trace13="'+i+'" aria-pressed="'+(!i)+'"><span>'+(i+1)+'</span>'+t+'</button>').join('')+'</div>'+lines.map((s,i)=>'<div class="traceItem13" '+(i?'hidden':'')+'>'+rich(s)+'</div>').join('')+'</div>'
 }
 function make(c,z,n,rich=fmt,A={},figure='',equation='',portal=''){
  const sub=c.slice(2),skill=vocab[sub]||vocab.cn,name=n.t||'',anchor=z[0],guide=anchor==='n'
  const unit=examples.find(([s,rx])=>s===sub&&rx.test(name))
  const primary=c[0]==='p',method=unit?.[4]||tips.find(([re])=>re.test(name))?.[1]||A.ext?.method||skill[3]
  const plain=unit?.[2]||n.why||n.link||n.ex?.[0]||n.info
  const formal=unit?.[3]||n.info
  const ex=n.ex||A.example,deep=A.deep||'',ask=n.mem?.[0]||A.mem?.[0]
  const more=unit?.[3]&&unit[3]!==n.info?n.info:deep
  const apply=ex?.[1]||deep||formal
  const head=(number,name)=>'<h3><i>'+number+'</i>'+name+'</h3>'
  const fold=(a,b)=>'<details class="more13"><summary>'+a+'</summary>'+b+'</details>'
  const term=ask&&(!guide||String(ask[1]).split(/[，。；、]/).some(v=>v.length>=2&&formal.includes(v)))&&ask[0]!==formal&&ask[1]?fold('用教材用语回答','<p>'+rich(ask[0])+'</p><button type="button" class="reveal13">核对关键词</button><div class="key13" hidden>'+rich(ask[1])+'</div>'):''
  const bridge=unit?.[5]==='fun'?'fun12':unit?.[5]==='bridge'?'change12':''
  const anim=window.Motion&&typeof labEntry==='function'?Motion.place(c,z,name,unit?'':'open'):''
  const read=anchor==='l'&&sub==='cn'
  const check=guide?'从这一步过渡到下一步时，用到了哪条定义？':primary?'合上答案，你能把它说给同学听吗？':'先试着复述条件和结论，再核对其中的关键词。'
  const word=(x)=>rich===fmt||!String(x).includes('$')?rich(x):fmt(x)
  const visual=unit?model(unit[5]):sub==='en'&&window.EnVisual13?EnVisual13.make(c,z,n,A):''
  const steps=trace(sub,[ex[0],apply,formal],word)
  const link=bridge?'<a class="jump13" href="index.html?lab&lev=s#'+bridge+'">进入配套实验与分步自测 ›</a>':''
  const source=c.endsWith('cn')?'课文与表达':c.endsWith('en')?'语言规则':'教材式归纳'
  const focus=unit?'在图上试着改变条件，先观察结果。':guide&&A.why&&A.why!==plain&&A.why!==formal?A.why:''
  return '<div class="teach13" data-unit13="'+e(c+'/'+z)+'"><div class="tNav13" role="navigation" aria-label="'+title(c,z)+'">'+['理解','图解','教材','例题'].map((x,i)=>'<button type="button" data-go13="'+i+'">'+x+'</button>').join('')+'</div>'+
   '<div class="unit13 plain13">'+head('01',read?'从一处细节读起':'通俗理解')+'<p>'+word(plain)+'</p>'+(focus?'<small>'+word(focus)+'</small>':'')+'</div>'+
   '<div class="unit13 viz13">'+head('02','动手看图')+visual+(anim||'')+link+figure+(!visual&&!anim&&!figure?trace(sub,[plain,apply,formal],word):'')+'</div>'+
   '<div class="unit13 formal13">'+head('03','回到课本')+
   '<div class="rule13"><div class="rHead13"><b>'+source+'</b><button type="button" class="hide13">遮住试说</button></div><div class="phrase13"><p>'+word(formal)+'</p>'+equation+'</div><p class="try13" hidden>'+e(check)+'</p></div>'+
   (more&&more!==formal&&more!==method?'<p class="moreRule13">'+word(more)+'</p>':'')+term+'</div>'+
   '<div class="unit13 worked13">'+head('04',read?'课文细读与答题':'例题与解题技巧')+
   '<div class="skill13"><b>解题技巧</b><p>'+word(method)+'</p></div><small>点击下方各步，依次看题、分析和归纳。</small>'+steps+
   (A.example&&A.example[0]!==ex[0]?fold('再练一题 · 换个情境','<p>'+word(A.example[0])+'</p>'+fold('看解析','<p>'+word(A.example[1])+'</p>')):'')+
   (n.big?.length&&anchor==='l'?fold('独立试一试','<p>'+word(n.big[0])+'</p>'+fold('看解法','<p>'+word(n.big[1])+'</p>')):'')+'</div>'+portal+'</div>'
 }
 document.addEventListener('input',ev=>{
  const t=ev.target
  if(t.matches?.('[data-m13] input[type=range]'))shift(t,+t.value)
 })
 document.addEventListener('click',ev=>{
  const b=ev.target.closest?.('button'),box=b?.closest('.teach13')
  if(!box)return
  if(b.hasAttribute('data-v13'))shift(b,+b.dataset.v13)
  if(b.hasAttribute('data-go13'))box.querySelectorAll('.unit13')[+b.dataset.go13].scrollIntoView({block:'start'})
  if(b.matches('.hide13')){
   const rule=b.closest('.rule13'),ph=rule.querySelector('.phrase13')
   ph.hidden=!ph.hidden;for(const q of rule.parentElement.querySelectorAll('.moreRule13,.more13'))q.hidden=ph.hidden;rule.querySelector('.try13').hidden=!ph.hidden;b.textContent=ph.hidden?'显示原句':'遮住试说'
  }
  if(b.matches('.reveal13')){
   const ans=b.nextElementSibling;ans.hidden=!ans.hidden;b.textContent=ans.hidden?'核对关键词':'再试一次'
  }
  if(b.hasAttribute('data-trace13')){
   const g=b.closest('.trace13'),idx=+b.dataset.trace13
   g.querySelectorAll('[data-trace13]').forEach((v,j)=>v.setAttribute('aria-pressed',String(j===idx)))
   g.querySelectorAll('.traceItem13').forEach((v,j)=>v.hidden=j!==idx)
   g.style.setProperty('--pos13',idx*50+'%')
  }
 })
 return {make,chart,fmt}
})()
