;(() => {
'use strict'
const green='#17695b', navy='#375e91', rust='#b66228', dark='#193e38', soft='#bbd5cc', pale='#e3f3ed', ice='#e2ebf8', sand='#ffebd3'
const rad=Math.PI/180, f=(v,n=1)=>String(+v.toFixed(n)), sv=v=>(v>0?'+':'')+f(v)
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>'
const path=(d,c=green,w=1.5,fill='none',dash='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+(dash||'none')+'"/>'
const seg=(x,y,a,b,c=soft,w=1.5,dash='')=>path('M'+x+' '+y+'L'+a+' '+b,c,w,'none',dash)
const text=(x,y,v,c=dark,a='middle',n=13,b=500)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="'+a+'" font-weight="'+b+'" fill="'+c+'">'+v+'</text>'
const circle=(x,y,r,c=green,stroke='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const arrow=(x1,y1,x2,y2,c,w=2.5)=>{const a=Math.atan2(y2-y1,x2-x1),d=7;return seg(x1,y1,x2,y2,c,w)+path('M'+(x2-d*Math.cos(a-.52))+' '+(y2-d*Math.sin(a-.52))+'L'+x2+' '+y2+'L'+(x2-d*Math.cos(a+.52))+' '+(y2-d*Math.sin(a+.52)),c,w)}
const pill=(x,y,w,s,c=green,bg=pale)=>rect(x,y,w,23,bg,6)+text(x+w/2,y+16,s,c,'middle',13,650)
Motion.add({
 id:'humanSun',subject:'geo',title:'正午太阳与白昼长度',
 pattern:/自转|公转|昼夜|昼长|日出|正午|太阳(方位|直射|高度|光照)|地球的?运动|二分二至|黄赤交角/,
 task:'把地点设在赤道，再移到北纬40°。直射点北移时，正午太阳和昼长各怎样变？',
 vars:[['地点纬度',-60,60,1,24,'°'],['太阳直射纬度',-23.4,23.4,.1,0,'°']],
 draw([lat,decl]){
  const diff=lat-decl,h=90-Math.abs(diff),ang=diff*rad,sx=170-115*Math.sin(ang),sy=145-115*Math.cos(ang),len=24*Math.acos(-Math.tan(lat*rad)*Math.tan(decl*rad))/Math.PI,dir=diff>0?'正南':diff<0?'正北':'头顶'
  let g=path('M55 145 A115 115 0 0 1 285 145Z',soft,1.3,'#e8f4fa')
  g+=seg(170,145,170,25,navy,1,'4 5')+text(170,16,'天顶',navy)+seg(34,145,306,145,green,2)
  g+=path('M170 145L'+(diff>=0?131:209)+' 145 A39 39 0 0 '+(diff>=0?1:0)+' '+(170-39*Math.sin(ang))+' '+(145-39*Math.cos(ang))+'Z',rust,1,'#fed9a7')
  g+=seg(sx,sy,170,145,rust,2.3)+circle(170,145,4,dark)
  for(let i=0;i<8;i++){const a=i*Math.PI/4;g+=seg(sx+10*Math.cos(a),sy+10*Math.sin(a),sx+13*Math.cos(a),sy+13*Math.sin(a),rust,1.4)}
  g+=circle(sx,sy,8,'#ffc050',rust,1.3)+text(24,148,'南')+text(316,148,'北')
  g+=pill(7,8,84,f(h)+'°',rust,sand)+pill(249,8,84,dir,navy,ice)
  const cut=14+312*len/24
  g+=text(14,170,'白昼 '+f(len)+' 小时',green,'start')+text(326,170,'黑夜 '+f(24-len)+' 小时',navy,'end')
  g+=rect(14,178,312,11,navy)+rect(14,178,cut-14,11,'#e9ac4b')+seg(170,176,170,192,dark,1.5)
  return [g,'正午太阳高度 '+f(h)+'°，太阳在'+dir+'。白昼约 '+f(len)+' 小时。','北纬取正，南纬取负。正午太阳高度等于90°减去两纬度差的绝对值。昼长按理想地平线计算，短竖线表示12小时。忽略地形、太阳视半径和大气折射。']
 }
})
Motion.add({
 id:'humanContours',subject:'geo',title:'读等高线，画山体剖面',
 pattern:/等高线|相对高度|地形剖面|海底坡度|坡度|山体部位|铁路选线|山地地形|地形类型|山脊|山谷/,
 task:'让山顶向东移动，找出剖面上变陡的一侧。俯视图里同一侧的线距怎么变？',
 vars:[['山顶海拔',400,900,100,600,'米'],['山顶距西端',1,5,.2,2,'千米']],
 draw([h,d]){
  const p=26+d*48,Y=177-H(h),west=h/(10*d),east=h/(10*(6-d))
  function H(z){return z*.077}
  let g=text(14,16,'俯视',green,'start')+text(326,16,'等高距 100 米',navy,'end')
  for(let z=0;z<h;z+=100){
   const k=z/h,x=170+(p-170)*k
   g+='<ellipse cx="'+x+'" cy="60" rx="'+(144*(1-k))+'" ry="'+(40*(1-k))+'" fill="'+(k<.25?'#e3f4ee':k<.55?'#c3e6d9':'#9fd0b9')+'" stroke="'+green+'" stroke-width="1.2"/>'
  }
  g+=seg(20,60,320,60,navy,1.4,'4 4')+circle(p,60,4.2,rust)+text(12,64,'西',navy)+text(328,64,'东',navy)
  g+=path('M26 177L'+p+' '+Y+'L314 177Z',green,2,'#d2ebe0')
  g+=seg(p,64,p,Y, rust,1.4,'3 4')+circle(p,Y,4,rust)
  for(let z=100;z<h;z+=100){const k=z/h;g+=seg(26+(p-26)*k,177-H(z),314-(314-p)*k,177-H(z),green,1,'3 4')}
  g+=text(14,119,'剖面',green,'start')+text(326,103,'垂直放大',navy,'end')
  g+=text(26,197,'西坡 '+f(west)+'%',green,'start')+text(170,197,'共 6 千米',dark)+text(314,197,'东坡 '+f(east)+'%',green,'end')
  const side=d<3?'西坡较陡':d>3?'东坡较陡':'两坡一样陡'
  return [g,side+'。西坡水平距离 '+f(d)+' 千米，东坡 '+f(6-d)+' 千米。','沿虚线从西向东切开一座两侧均匀倾斜的山。坡度百分比＝高差÷水平距离×100%，计算时要统一单位。等高距相同，线越密坡越陡。两端海拔均为零。']
 }
})
// 教学近似值参见《大气运动和天气系统》 https://oss0.changxianggu.com/book/chapter/269_9787040228762.pdf
Motion.add({
 id:'humanWind',subject:'geo',title:'翻山的空气为何变暖',
 keys:['s-2026-geo_2'],pattern:/焚风|山脉与降水|山地降水|地形雨|纬度、海陆与地形|地形对气候|风带、季风与水汽|地形与气候|背风|迎风/,
 task:'让同一团空气翻过不同高度的山。对比两侧海拔相同的山脚，哪一侧更暖？',
 vars:[['迎风山脚气温',15,32,1,23,'℃'],['凝结高度',400,1400,100,1000,'米'],['山高',1600,3600,100,2500,'米']],
 draw([start,base,m]){
  const y=167-m*.031,cy=167-base*.031,cx=30+140*base/m,sat=start-base*.01,top=sat-(m-base)*.006,end=top+m*.01
  let g=pill(9,7,91,'迎风坡',navy,ice)+pill(240,7,91,'背风坡',rust,sand)
  g+=path('M30 167L170 '+y+'L310 167Z',green,1.7,'#d4eade')+path('M170 '+y+' L310 167H170Z','none',0,'#f6e7cc')
  g+=seg(15,167,325,167,green,1.5)+seg(30,cy,cx,cy,navy,1,'3 3')+seg(170,y,170,167,green,1,'4 4')
  const mid=(cx+170)/2-23,my=(cy+y)/2-20
  g+=arrow(23,157,158,y-5,navy)+arrow(182,y-5,317,157,rust)
  g+=circle(mid-13,my,8,'#96bbd7')+circle(mid,my-4,12,'#96bbd7')+circle(mid+13,my,8,'#96bbd7')+rect(mid-13,my,26,8,'#96bbd7')
  for(let i=-1;i<=1;i++)g+=seg(mid+i*8,my+11,mid+i*8-3,my+17,navy,1.6)
  g+=text(170,y-17,'山顶 '+f(top)+'℃',dark)+circle(cx,cy,3.5,navy)
  g+=text(18,60,'降温',navy,'start')+text(322,60,'增温',rust,'end')
  g+=text(20,191,'山脚 '+start+'℃',navy,'start')+text(320,191,'山脚 '+f(end)+'℃',rust,'end')
  return [g,'空气在 '+base+' 米处降至 '+f(sat)+'℃，越岭后山脚比起点暖 '+f(end-start)+'℃。','简化模型中，空气每上升100米，凝结前降温1℃，凝结放热后约降0.6℃。假设凝结的水已降落，背风坡空气每下降100米增温1℃。实际温度还受湿度、混合等因素影响。']
 }
})

// 史事按统编九年级世界历史上下册附录及中国近代史分期核对。
// https://www.nopss.gov.cn/n/2014/0717/c230169-25294701.html
// https://www.gdjr.gov.cn/ztlm/dsxx/xxjyyw/content/post_15323.html
const cn=[
 [1840,'鸦片战争爆发','英国发动侵华战争，清政府战败后于1842年签订《南京条约》。'],
 [1856,'第二次鸦片战争爆发','英法发动新的侵华战争，列强进一步扩大在华权益。'],
 [1894,'甲午中日战争爆发','次年清政府被迫签订《马关条约》，民族危机加深。'],
 [1911,'武昌起义','各省相继响应，次年中华民国成立，清帝退位。'],
 [1919,'五四运动爆发','巴黎和会上的中国外交受挫引发爱国运动，工人阶级发挥重要作用。'],
 [1921,'中国共产党成立','中共一大召开，中国革命有了新的领导力量。']
]
const world=[
 [1848,'《共产党宣言》发表','这部著作的发表标志着马克思主义的诞生。'],
 [1861,'俄国农奴制改革','农奴获得人身自由，俄国资本主义发展条件发生变化。'],
 [1868,'日本明治维新开始','日本在政治、经济与社会生活等领域推进改革。'],
 [1871,'巴黎公社成立','巴黎工人阶级进行建立政权的尝试。'],
 [1914,'第一次世界大战爆发','萨拉热窝事件成为导火线，欧洲多国相继参战。'],
 [1917,'俄国十月革命','俄国建立苏维埃政权，社会主义由理论走向现实。']
]
Motion.add({
 id:'humanEra',subject:'his',title:'对读近代中外大事年表',
 pattern:/鸦片战争|晚清|甲午|清末|洋务|辛亥|民国初|五四|建党|明治维新|近代制度变革|俄国农奴|十月革命|一战|第一次世界大战|巴黎公社|共产党宣言|近代化的早期探索|资本主义制度的扩展|工业革命与马克思主义/,
 task:'先选一件中国史事，再沿世界史时间轴找一件更早的事。除了年代，建立因果联系还需要哪些证据？',
 vars:[['中国史',0,5,1,4,'',cn.map(x=>x[0]+'年')],['世界史',0,5,1,2,'',world.map(x=>x[0]+'年')]],
 draw([i,j]){
  let a=cn[i],b=world[j],X=y=>20+3*(y-1835),A=X(a[0]),B=X(b[0]),delta=a[0]-b[0]
  let g=rect(Math.min(A,B),56,Math.abs(B-A),90,'#fff0d7')
  for(let t=1840;t<=1920;t+=20)g+=seg(X(t),46,X(t),151,soft,1,'3 4')+rect(X(t)-17,89,34,21,'#fff',4)+text(X(t),104,t,dark,'middle',12)
  for(let [data,selected,y,c,label,top,bg] of [[cn,i,56,green,'中国',8,pale],[world,j,146,navy,'世界',166,ice]]){
   g+=seg(16,y,323,y,c,2)+rect(11,top,318,32,bg,7)+rect(12,top,52,32,c,7)+text(38,top+21,label,'#fff')
   const [yr,event]=data[selected]
   g+=text(75,top+21,yr+' 年 · '+event,c,'start',13,650)
   data.forEach(([yr])=>{g+=circle(X(yr),y,3,c)})
   g+=seg(X(yr),y,X(yr),top+(y===56?32:0),c,1.7)+circle(X(yr),y,6,'#fff',c,3)
  }
  g+=text(170,78,'年份相差 '+Math.abs(delta)+' 年',rust,'middle',13,650)
  return [g,(delta<0?a[1]:b[1])+'在前，'+(delta<0?b[1]:a[1])+'在后。按年份相差 '+Math.abs(delta)+' 年。',a[0]+'年，'+a[2]+b[0]+'年，'+b[2]+'时间顺序只能说明先后，判断影响还需要当时的传播、交往或决策记录。']
 }
})
Motion.add({
 id:'humanLoom',subject:'his',title:'耗纱量增加，占比也会下降吗',
 keys:['j-2022-his_13'],pattern:/近代棉纺|棉纺织|纺织业|民族工业|洋务事业与近代产业|近代经济、社会|工业革命|早期工业|工厂制|机器生产|生产工具与劳作|近代产业/,
 task:'固定手织机耗纱量，逐渐增加力织机用量。手织机的实际用量和占比还会同向变化吗？',
 vars:[['模拟手织用量',350,850,1,756,'百万磅'],['模拟力织用量',5,340,1,207,'百万磅']],
 draw([manual,machine]){
  const p=100*manual/(manual+machine),old=100*543/558
  let g=text(12,17,'耗纱量 · 百万磅',dark,'start',13,650)+circle(214,13,5,green)+text(224,17,'手织',green,'start')+circle(278,13,5,navy)+text(288,17,'力织',navy,'start')
  function bar(y,label,a,b,ratio){
   const k=ratio?253/(a+b):253/1200
   let v=text(13,y+15,label,dark,'start')+rect(72,y,253,16,'#e1edeb',3)+rect(72,y,a*k,16,green)+rect(72+a*k,y,b*k,16,navy)
   if(ratio)return v+text(80,y+13,'手织 '+f(100*a/(a+b))+'%','#fff','start',12,650)
   return v+text(73,y+33,'手织 '+a,green,'start',12)+text(168,y+33,'力织 '+b,navy,'start',12)+text(325,y+33,'共 '+(a+b),dark,'end',12)
  }
  g+=bar(27,'1913年',543,15,false)+bar(70,'模拟期',manual,machine,false)+seg(12,112,328,112)
  g+=text(12,131,'占当期总耗纱量的比例',dark,'start',13,650)+bar(141,'1913年',543,15,true)+bar(172,'模拟期',manual,machine,true)
  return [g,'与1913年比，手织耗纱量变化 '+sv(manual-543)+' 百万磅，份额变化 '+sv(p-old)+' 个百分点。','上图按相同的用量标尺绘制，下图把各期总量都当作100%。手织份额＝手织耗纱量÷两类耗纱总量。数据取自2022年广东中考历史第14题，默认值约为1930年用量，调节后为模拟数据。']
 }
})
Motion.add({
 id:'humanTrade',subject:'pol',title:'供给、需求与市场均衡',
 keys:['s-2025-pol_3'],pattern:/市场配置|市场调节|市场机制|经济体制|供需|供求|市场价格|价格机制|价格传导|供给侧|低效竞争|消费需求|需求曲线/,
 task:'先保持供给成本不变，观察需求增加时交点怎样移动。再把需求固定，单独提高成本。',
 vars:[['供给起始价格',0,20,1,10,'元'],['零价时需求量',60,140,2,90,'件']],
 draw([cost,cap]){
  const qty=cap/2-cost,pr=qty/2+cost,X=q=>39+q*2,Y=p=>164-p*1.9
  let g=text(10,17,'单价（元）',dark,'start')+seg(162,13,180,13,green,2.8)+text(186,17,'供给',green,'start')+seg(251,13,269,13,navy,2.8)+text(275,17,'需求',navy,'start')
  for(let n=20;n<=60;n+=20)g+=seg(39,Y(n),319,Y(n),'#d4e6df',1)+text(30,Y(n)+4,n,dark,'end',12)
  for(let q=0;q<=120;q+=40)g+=seg(X(q),164,X(q),168,dark,1)+text(X(q),181,q,dark,'middle',12)
  g+=arrow(39,164,328,164,dark,1.5)+arrow(39,164,39,25,dark,1.5)+text(328,199,'数量（件）',dark,'end')
  g+=seg(X(0),Y(cost),X(140-cost*2),Y(70),green,2.7)+seg(X(0),Y(cap/2),X(cap),Y(0),navy,2.7)
  g+=seg(39,Y(pr),X(qty),Y(pr),rust,1.4,'4 4')+seg(X(qty),164,X(qty),Y(pr),rust,1.4,'4 4')+circle(X(qty),Y(pr),5,rust,'white',1.6)
  g+=pill(53,181,173,'均衡 '+f(pr)+' 元 · '+qty+' 件','#89471c',sand)
  return [g,'均衡价 '+f(pr)+' 元，成交 '+qty+' 件。此时供给量与需求量相等。','示意市场中，单价每涨1元，需求量少2件，供给量多2件。供给从起始价格开始增加。调高需求上限或供给起始价格，比较交点横坐标怎样改变。其他条件保持不变。']
 }
})
Motion.add({
 id:'humanCoupon',subject:'pol',title:'消费券门槛与实付金额',
 keys:['s-2022-pol_2'],pattern:/消费门槛|消费券|消费(能力|需求|支出|行为)|市场配置|市场机制|价格机制|价格传导|供需调整|扩大内需|促消费|需求弹性/,
 task:'把购物金额移到门槛前后各看一次。为了用券多买一件，最后会更省钱吗？',
 vars:[['用券门槛',80,200,10,100,'元'],['减免金额',10,40,5,20,'元'],['商品总价',40,260,1,90,'元']],
 draw([lim,sale,v]){
  const on=v>=lim,pay=v-(on?sale:0),X=q=>36+q*1.1,Y=p=>163-p*.51
  let g=text(11,16,'实付（元）',dark,'start')+pill(208,2,121,'满 '+lim+' 减 '+sale,'#89471c',sand)
  for(const y of [100,200])g+=seg(36,Y(y),325,Y(y),'#d2e3df',1)+text(29,Y(y)+4,y,dark,'end',12)
  g+=arrow(36,163,330,163,dark,1.5)+arrow(36,163,36,24,dark,1.5)
  g+=seg(X(lim),162,X(lim),29,rust,1.3,'3 4')+text(X(lim),180,lim+'元门槛',rust,'middle',12)
  g+=seg(X(0),Y(0),X(lim),Y(lim),navy,2.6)+seg(X(lim),Y(lim-sale),X(260),Y(260-sale),green,2.6)
  g+=circle(X(lim),Y(lim),3.4,'white',navy,1.5)+circle(X(lim),Y(lim-sale),3.4,green)
  g+=seg(X(v),Y(pay),X(v),163,green,1,'3 4')+circle(X(v),Y(pay),5,rust,'white',1.3)
  g+=text(326,198,'商品总价（元）',dark,'end')+text(42,42,'实付 '+pay+' 元',dark,'start',15,650)+text(42,60,on?'已达到门槛':'还差 '+(lim-v)+' 元',on?green:navy,'start')
  return [g,'总价 '+v+' 元，实付 '+pay+' 元，实际优惠率 '+f(100*(v-pay)/v)+'%。','一张券只能抵扣一次，满额即可减免。门槛处空心点表示未享受优惠的假想金额，实心点才是到达门槛的实付额。凑单前应比较新增花费和减免额，并判断商品是否需要。']
 }
})
})()
