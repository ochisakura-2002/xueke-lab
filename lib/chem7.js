;(function(){
'use strict'
const K='#1e3437',G='#5a7476',A='#076c60',O='#a64126',B='#285c90',W='#fff',L='#b6ccc9',E=1e-7
const {min,max,abs,pow,log10}=Math,cl=(t,a,b)=>max(a,min(t,b)),f=(t,n=2)=>+t.toFixed(n),copy=s=>JSON.parse(JSON.stringify(s)),sum=(a,fn)=>a.reduce((t,x)=>t+fn(x),0)
const kit=[],kitGroups=[],gear=[],stock=[],species={},rule=[],cases=[],bench={}
function group(t,n){kitGroups.push([t,Array.from({length:n},(_,i)=>kit.length+i)])}
function tools(t,...a){group(t,a.length);for(let i of a){
 let [name,k,c=0,h='']=i.split('/');kit.push(name);gear.push({name,k,c:+c,h})
}}
tools('常用器皿','烧杯/cup/100','试管/tube/25','锥形瓶/cone/150','量筒/cyl/50/只量体积，混合请转入烧杯','容量瓶/vol/100/选定容后补水到刻度','滴管/drop/5/只取澄清液','点滴板孔/well/5','表面皿/dish/20','蒸发皿/evap/60/可模拟食盐水蒸发结晶','玻璃棒/stir/0/搅拌并显示悬浊')
tools('分离与气路','漏斗滤纸/filter/0/装到接收端后转移，滤纸截留固体','分液漏斗/sep/100/水相在下，可放出下层','集气瓶/gas/250','洗气瓶/wash/100','气体注射器/piston/100','导气管/pipe/0/从气源接到接收端','止水夹/clamp/0/暂停传递，气体改计逸出','橡胶塞/plug/0/接管后气体才进入接收端','冷凝管/cool/0/连接蒸馏烧瓶与接收端','蒸馏烧瓶/dist/150')
tools('定量仪器','酸式滴定管/bur/50/每次可转出 0.1 mL','碱式滴定管/bur/50/每次可转出 0.1 mL','移液管/pip/10/只取澄清液','滴定架/stand/0/固定滴定管的位置','电子天平/bal/0/显示所选样品的总净质量估计','pH 计/probe/0/仅给出适用体系的估计值','pH 试纸/paper/0/显示估计的整数色阶','电导探头/cond/0/比较自由离子的总浓度','洗瓶/rinse/0/向器皿中添加蒸馏水','药匙/spoon/0/加入选中的固体')
tools('容器与辅助','平底烧瓶/flat/150','圆底烧瓶/round/150','试剂瓶/bottle/100','广口瓶/jar/100','试管架/rack/0/固定试管位置','铁架台/frame/0/固定器皿位置','镊子/tweezer/0/移除未反应的金属片','磁铁/magnet/0/移出未反应的铁','试管刷/brush/0/清空并洗净','手持放大镜/lens/0/查看微粒与固体组成')
const N=gear.length
function addS(c,name,tex,m=0,color='',solid=false){species[c]={name,tex,m,color,solid}}
function series(str,solid=false){for(let t of str.split(/\s+/)){let [id,name,tex,m,color]=t.split('/');addS(id,name,tex,+m,color?'#'+color:'',solid)}}
series('H/氢离子/H^+/1 OH/氢氧根/OH^-/17 Na/钠离子/Na^+/23 K/钾离子/K^+/39 Li/锂离子/Li^+/6.94 Cl/氯离子/Cl^-/35.45 Br/溴离子/Br^-/79.9 I/碘离子/I^-/126.9 S/硫酸根/SO_4^{2-}/96 N/硝酸根/NO_3^-/62 C/碳酸根/CO_3^{2-}/60 B/碳酸氢根/HCO_3^-/61 Ac/乙酸根/CH_3COO^-/59 HA/乙酸/CH_3COOH/60 Ca/钙离子/Ca^{2+}/40 Mg/镁离子/Mg^{2+}/24.3 Ba/钡离子/Ba^{2+}/137.3 Al/铝离子/Al^{3+}/27 Zn/锌离子/Zn^{2+}/65.4 Mn/锰离子/Mn^{2+}/54.9 Fe/亚铁离子/Fe^{2+}/55.85/91c7ac F/铁离子/Fe^{3+}/55.85/e9b548 Cu/铜离子/Cu^{2+}/63.55/56add9 Ag/银离子/Ag^+/107.87 NH/铵根/NH_4^+/18 SC/硫氰酸根/SCN^-/58 FC/硫氰合铁离子/[FeSCN]^{2+}/113.85/b51c20 AO/四羟基合铝酸根/[Al(OH)_4]^-/95 ZO/四羟基合锌酸根/[Zn(OH)_4]^{2-}/133.4 CO/溶解二氧化碳/CO_2/44 O2/氧气/O_2/32 NI/氮气/N_2/28 he/氦气/He/4')
series('cc/碳酸钙/CaCO_3/100.1/ffffff bc/碳酸钡/BaCO_3/197.3/ffffff bs/硫酸钡/BaSO_4/233.4/ffffff ac/氯化银/AgCl/143.32/ffffff ab/溴化银/AgBr/187.77/f4e4ae ai/碘化银/AgI/234.77/efcb38 as/碳酸银/Ag_2CO_3/275.74/f1ebbd ao/氧化银/Ag_2O/231.74/5f4637 at/硫氰酸银/AgSCN/165.87/ffffff ah/氢氧化铝/Al(OH)_3/78/ffffff zh/氢氧化锌/Zn(OH)_2/99.4/ffffff mh/氢氧化镁/Mg(OH)_2/58.3/ffffff ch/氢氧化铜/Cu(OH)_2/97.55/359bde fh/氢氧化亚铁/Fe(OH)_2/89.85/a2b8a6 th/氢氧化铁/Fe(OH)_3/106.85/b55729 mc/碳酸镁/MgCO_3/84.3/ffffff zc/碳酸锌/ZnCO_3/125.4/ffffff fe/铁/Fe/55.85/767d85 cu/铜/Cu/63.55/b76136 zn/锌/Zn/65.4/9aa6a6 mg/镁/Mg/24.3/bfc9c9 ag/银/Ag/107.87/bec4cc al/铝/Al/27/b8c6c4 co/氧化铜/CuO/79.55/252a2d fo/氧化铁/Fe_2O_3/159.7/a84d2b mo/氧化镁/MgO/40.3/ffffff xo/氧化铝/Al_2O_3/102/ffffff sand/砂/SiO_2/60.1/c8ad83 char/活性炭/C/12/353b41 graphite/石墨/C/12/5b6970 salt/食盐晶体/NaCl/58.45/ffffff soapCa/钙皂/CaR_2/606/ffffff soapMg/镁皂/MgR_2/590.3/ffffff',true)
series('R/硬脂酸根/R^-/283 dye/色素/D/10/765aac stain/淀粉/St/162 milk/蛋白质/Pr/100 ibu/碘/I_2/253.8/a85a1d glu/葡萄糖/C_6H_{12}O_6/180 sugar/蔗糖/C_{12}H_{22}O_{11}/342 alcohol/乙醇/C_2H_5OH/46 gly/甘油/C_3H_8O_3/92 oil/植物油/Oil/900/e6ca52 ink/石蕊/In/5 red/酚酞/Ph/5 ora/甲基橙/MO/5 bt/溴麝香草酚蓝/BTB/5 cab/甘蓝汁/Cab/5')
addS('aq','水','H_2O',18)
addS('bubble','二氧化碳','CO_2\\uparrow',44)
function parse(q){return Object.fromEntries(q.split(' ').filter(Boolean).map(token=>{let [,v,id]=token.match(/^(\d*)(\w+)$/);if(!species[id])throw Error(token);return [id,+v||1]}))}
function shelf(label,...rows){group(label,rows.length);for(let r of rows){
 let [name,q='',v=.1,phase='aq']=r.split('/');stock.push({name,q:parse(q),v:+v,phase});kit.push(name)
}}
shelf('水与酸碱','蒸馏水//0','稀盐酸/H Cl','稀硫酸/2H S/.05','乙酸/HA','NaOH/Na OH','KOH/K OH','石灰水/Ca 2OH/.01','碳酸水/CO/.02','食醋/HA/.05','硬水/Ca Mg 4Cl/.01')
shelf('钠钾盐','氯化钠/Na Cl','碳酸钠/2Na C','小苏打/Na B','硫酸钠/2Na S','硝酸钠/Na N','乙酸钠/Na Ac','氯化钾/K Cl','溴化钾/K Br','碘化钾/K I','硫酸钾/2K S','碳酸钾/2K C','硝酸钾/K N','硫氰酸钾/K SC','硫酸氢钠/Na H S','硫酸铝钾/K Al 2S')
shelf('检验与无机盐','氯化钙/Ca 2Cl','氯化镁/Mg 2Cl','硫酸镁/Mg S','氯化钡/Ba 2Cl','硝酸钡/Ba 2N','硝酸银/Ag N','氯化铝/Al 3Cl','硫酸铝/2Al 3S/.05','氯化铵/NH Cl','硫酸铵/2NH S','氯化锂/Li Cl','硝酸钙/Ca 2N','硝酸镁/Mg 2N')
shelf('金属盐溶液','硫酸铜/Cu S','氯化铜/Cu 2Cl','硝酸铜/Cu 2N','硫酸亚铁/Fe S','氯化亚铁/Fe 2Cl','氯化铁/F 3Cl','硫酸铁/2F 3S/.05','硝酸铁/F 3N','氯化锌/Zn 2Cl','硫酸锌/Zn S','硝酸锌/Zn 2N')
shelf('金属与氧化物','铁片/fe/.2/s','锌片/zn/.2/s','铜片/cu/.2/s','银片/ag/.2/s','镁片/mg/.2/s','铝片/al/.2/s','氧化铜/co/.2/s','氧化铁/fo/.2/s','氧化镁/mo/.2/s','氧化铝/xo/.2/s')
shelf('固体与气体','大理石/cc/.2/s','石英砂/sand/.2/s','活性炭/char/.2/s','石墨/graphite/.2/s','粗盐/salt sand/.2/s','食盐晶体/salt/.2/s','碳酸钙/cc/.2/s','二氧化碳/CO/.1/g','氧气/O2/.1/g','氮气/NI/.1/g','氦气/he/.1/g')
shelf('指示剂','石蕊/ink/.001','酚酞/red/.001','甲基橙/ora/.001','BTB/bt/.001','紫甘蓝汁/cab/.001','碘液/ibu/.001','紫色素/dye/.001')
shelf('有机与生活','淀粉液/stain/.01','蛋白质/milk/.01','葡萄糖/glu','蔗糖/sugar','乙醇溶液/alcohol','甘油溶液/gly','植物油/oil/1/o','肥皂水/Na R/.05')
const index=t=>stock.findIndex(a=>a.name===t)

function rx(inputs,outputs,note,opt=''){
 let left=parse(inputs),right=parse(outputs)
 const eqo=q=>Object.keys(q).map(k=>(q[k]===1?'':q[k])+species[k].tex+(q===right&&species[k].solid&&k!=='cu'&&k!=='ag'&&k!=='fe'?'\\downarrow':'')).join('+')
 let eq=eqo(left)+(opt==='eq'?'\\rightleftharpoons ':'\\to ')+eqo(right)
 rule.push({left,right,eq,note,opt})
}
rx('H OH','aq','酸碱中和')
rx('H Ac','HA','乙酸根结合氢离子')
rx('HA OH','Ac aq','乙酸被中和')
rx('C H','B','碳酸根转为碳酸氢根')
rx('C HA','B Ac','先转成碳酸氢根')
rx('H B','aq bubble','冒出气泡')
rx('HA B','Ac aq bubble','冒出气泡')
rx('2H cc','Ca aq bubble','碳酸钙溶解，产生气泡')
rx('2HA cc','Ca 2Ac aq bubble','碳酸钙溶解，产生气泡')
rx('2H bc','Ba aq bubble','碳酸钡遇酸溶解')
rx('2H mc','Mg aq bubble','碳酸镁遇酸溶解')
rx('2H zc','Zn aq bubble','碳酸锌遇酸溶解')
rx('2H as','2Ag aq bubble','碳酸银遇酸溶解')
rx('2H co','Cu aq','黑色固体溶解，溶液变蓝')
rx('6H fo','2F 3aq','铁锈主成分转为铁离子')
rx('2H mo','Mg aq','氧化镁溶解')
rx('6H xo','2Al 3aq','氧化铝溶解')
rx('2OH xo 3aq','2AO','氧化铝在强碱中溶解')
rx('CO 2OH','C aq','二氧化碳被碱吸收')
rx('CO OH','B','生成碳酸氢根')
rx('C CO aq','2B','继续通气，生成碳酸氢根')
rx('B OH','C aq','碳酸氢根转为碳酸根')
rx('CO cc aq','Ca 2B','过量二氧化碳使白色固体减少')
rx('CO bc aq','Ba 2B','过量二氧化碳使白色固体减少')
rx('Ag I','ai','黄色沉淀')
rx('Ag Br','ab','浅黄色沉淀')
rx('Ag Cl','ac','白色沉淀')
rx('Ag SC','at','白色沉淀')
rx('Ba S','bs','白色沉淀，不溶于稀盐酸')
rx('2Ag C','as','浅黄色沉淀')
rx('Ba C','bc','白色沉淀')
rx('Ca C','cc','白色沉淀')
rx('Mg C','mc','白色沉淀，简化为正盐')
rx('Zn C','zc','白色沉淀，简化为正盐')
rx('Ca 2R','soapCa','出现浮渣，R⁻ 表示硬脂酸根')
rx('Mg 2R','soapMg','出现浮渣，R⁻ 表示硬脂酸根')
for(const [ion,solid,color,n] of [['F','th','红褐色',3],['Fe','fh','灰绿色，初生时近白色',2],['Cu','ch','蓝色',2],['Al','ah','白色胶状',3],['Zn','zh','白色',2],['Mg','mh','白色',2]]){
 rx(ion+' '+n+'OH',solid,'析出'+color+'沉淀')
 rx(solid+' '+n+'H',ion+' '+n+'aq','氢氧化物遇酸溶解')
}
rx('2Ag 2OH','ao aq','棕黑色氧化银')
rx('ao 2H','2Ag aq','氧化银遇酸溶解')
rx('ah OH','AO','白色胶状沉淀溶于过量强碱')
rx('zh 2OH','ZO','白色沉淀溶于过量强碱')
rx('AO H','ah aq','出现白色胶状沉淀')
rx('ZO 2H','zh 2aq','出现白色沉淀')
rx('4fh O2 2aq','4th','亚铁沉淀氧化为红褐色')
rx('F SC','FC','显血红色，按一配位示意','eq')
rx('FC 3OH','th SC','血红色褪去，出现红褐色沉淀')
rx('2F fe','3Fe','铁离子被还原，黄色减弱')
rx('2F cu','2Fe Cu','铜被氧化，蚀刻发生')
rx('2F I','2Fe ibu','生成碘，显棕色')
for(let [metal,ion,name] of [['mg','Mg','镁'],['zn','Zn','锌'],['fe','Fe','铁'],['cu','Cu','铜']]){
 rx(metal+' 2Ag',ion+' 2ag',name+'表面析出银')
 if(ion!=='Cu')rx(metal+' Cu',ion+' cu',name+'表面析出红色铜')
 if(['Mg','Zn'].includes(ion))rx(metal+' Fe',ion+' fe',name+'表面析出铁')
 if(ion==='Mg')rx(metal+' Zn',ion+' zn','镁表面析出锌')
}
const empty=()=>({v:0,mass:0,q:{}})
const n=(u,k)=>u.q[k]||0
const inc=(u,k,t)=>{if(k==='aq')return;let a=n(u,k)+t;if(a>E)u.q[k]=a;else delete u.q[k]}
function plus(a,b,g=1){
 a.v+=b.v*g;a.mass+=b.mass*g
 if(abs(a.v)<E)a.v=0;if(abs(a.mass)<E)a.mass=0
 for(let k in b.q)inc(a,k,n(b,k)*g)
 return a
}
const solidMass=u=>sum(Object.keys(u.q),k=>species[k].solid?n(u,k)*species[k].m:0)
const ions='H OH Na K Li Cl Br I S N C B Ac Ca Mg Ba Al Zn Mn Fe F Cu Ag NH SC FC AO ZO R'.split(' ')
const has=(u,k)=>k.split(' ').some(i=>n(u,i)>0)
const liquid=u=>max(0,u.v-n(u,'oil'))
const ionTotal=u=>sum(ions,k=>n(u,k))
function ph(u){
 let v=liquid(u);if(!v)return null
 let x=n(u,'H')/v,y=n(u,'OH')/v
 if(x||y)return 7-Math.asinh((x-y)/2e-7)/Math.LN10
 if(has(u,'F FC Cu Mg Fe Al Zn Ag NH R cc bc th ch fh mh zh ah'))return null
 let a=n(u,'HA')/v,b=n(u,'Ac')/v,c=n(u,'C')/v,d=n(u,'B')/v,e=n(u,'CO')/v
 if(!(a+b+c+d+e))return 7
 let lo=-1,hi=15
 for(let i=0;i<55;i++){
  let mid=(lo+hi)/2,h=10**-mid,k=1.8e-5,k1=4.4e-7,k2=4.7e-11
  let z=h-1e-14/h+b+2*c+d-(a+b)*k/(k+h)-(c+d+e)*k1*(h+2*k2)/(h*h+k1*h+k1*k2)
  if(z>0)lo=mid;else hi=mid
 }
 return (lo+hi)/2
}
function tone(u){
 const t=ph(u),color=(c,z)=>[c,z]
 if(n(u,'ibu')&&n(u,'stain'))return color('#4048a7','淀粉遇碘显蓝')
 if(n(u,'milk')&&n(u,'ch')&&n(u,'OH'))return color('#9560ba','蛋白质在碱性铜试剂中显紫色')
 if(has(u,'glu gly')&&n(u,'ch')&&n(u,'OH'))return color('#2d5dba','多羟基配位显深蓝')
 if(n(u,'FC'))return color('#bb2d29','血红色')
 if(t!==null){
  if(n(u,'red')&&t>8.2)return color('#e1599d','酚酞显粉红')
  if(n(u,'ink'))return t<5?color('#d2515a','石蕊显红'):t>8?color('#3562b7','石蕊显蓝'):color('#985fa6','石蕊呈紫色')
  if(n(u,'ora'))return t<3.1?color('#d8533a','甲基橙显红'):t>4.4?color('#edc242','甲基橙显黄'):color('#e98131','甲基橙呈橙色')
  if(n(u,'cab'))return t<5?color('#d65177','甘蓝汁偏红'):t>10?color('#7fb866','甘蓝汁偏绿'):t>8?color('#4b85bb','甘蓝汁偏蓝'):color('#8a6db3','甘蓝汁偏紫')
  if(n(u,'bt'))return t<6?color('#f2d452','BTB 显黄'):t>7.6?color('#398dc9','BTB 显蓝'):color('#529f85','BTB 呈绿色')
 }
 if(n(u,'char')&&n(u,'dye'))return color('#deedf3','色素被吸附')
 for(let k of ['ibu','dye','F','Cu','Fe'])if(n(u,k))return [species[k].color,{ibu:'棕色',dye:'紫色',F:'黄色',Cu:'蓝色',Fe:'浅绿色'}[k]]
 if(n(u,'oil')&&liquid(u))return ['#d0e8f1','油水分层']
 return ['#cde6ee',n(u,'R')?'有泡沫':n(u,'red')?'酚酞无色':u.v?'无色':'']
}
function parcel(i,amount){
 let a=stock[i],u=empty()
 for(let k in a.q)inc(u,k,a.q[k]*a.v*amount)
 if(a.phase==='aq'||a.phase==='o'){u.v=amount;u.mass=amount*(a.phase==='o'?910:1000)}
 else u.mass=sum(Object.keys(u.q),k=>u.q[k]*species[k].m)
 return u
}
function addEq(s,t){if(t&&!s.eq.includes(t)){s.eq.push(t);if(s.eq.length>4)s.eq.shift()}}
function react(s,u,report){
 if(!liquid(u))return 0
 let gas=0
 for(let j=0;j<4;j++){
  let changed=false
  for(let r of rule){
   if(r.opt==='skip')continue
   let t=Infinity
   for(let k in r.left)if(k!=='aq'){t=min(t,n(u,k)/r.left[k]);if(!t)break}
   if(t<E)continue
   for(let k in r.left)inc(u,k,-t*r.left[k])
   for(let k in r.right)if(k==='bubble'){gas+=t*r.right[k];u.mass-=44*t*r.right[k]}else inc(u,k,t*r.right[k])
   if(!report.includes(r.note))report.push(r.note)
   addEq(s,r.eq);changed=true
  }
  if(!changed)break
 }
 if(has(u,'H HA')&&has(u,'fe mg zn al')||n(u,'NH')&&n(u,'OH')||has(u,'mg zn')&&n(u,'F')||n(u,'Cu')&&n(u,'C')||has(u,'F Al')&&n(u,'C')){u.limit=true;report.push('存在未覆盖的反应，读数仅示意')}
 return gas
}

// Each scenario is a starting arrangement of the same editable apparatus.
function scene(key,label,seed,drug,prompt,dose=5,kind='烧杯',cfg={}){cases.push([label,key,prompt]);bench[key]={seed,drug,dose,kind,cfg}}
scene('iron','铁与铜盐','硫酸铜','铁片','观察蓝色和金属表面。换成银片还会析出铜吗？')
scene('blank','空白自搭','','蒸馏水','上方选器皿，再选试剂点入。转移和接管均由源指向接收端。')
scene('neutral','酸碱中和','稀盐酸','NaOH','逐次加入等浓度碱，观察酚酞与 pH。变红与恰好中和是同一点吗？',5,'锥形瓶',{extra:'酚酞',meter:'pH 计'})
scene('gas','气体检验','大理石','稀盐酸','观察碳酸盐的气泡和接收瓶的浑浊。继续通入过量气体能使沉淀消失吗？',4,'锥形瓶',{size:5,second:'石灰水',line:1})
scene('filter','粗盐提纯','蒸馏水','粗盐','先加粗盐并搅拌，再把 1 号中的混合物转移到 2 号。哪些物质会留在滤纸上？',10,'烧杯',{second:'',filter:1,receiver:'蒸发皿'})
scene('alu','两性氢氧化物','氯化铝','NaOH','逐次加碱，记录沉淀出现和消失时的累计用量。再改加稀盐酸。',10,'烧杯',{size:10})
scene('ions','氯离子检验','氯化钠','硝酸银','比较氯化物与溴化物的沉淀颜色。遇见白色沉淀就能断定原液有氯离子吗？')
scene('starch','淀粉遇碘','淀粉液','碘液','观察颜色，另取蔗糖液作对照。只凭碘液能检出所有糖类吗？',1)
scene('fe3','铁离子显色','氯化铁','硫氰酸钾','观察微量显色。另取硫酸亚铁作对照，什么颜色才是检出依据？',1)
scene('fe2','铁离子的还原','氯化铁','铁片','铁离子变成亚铁离子。试比较变化前后加入硫氰酸钾的颜色。')
scene('rust','铁锈与酸','氧化铁','稀盐酸','观察固体和上层颜色。按三氧化二铁表示铁锈的主要成分。',6,'烧杯',{size:1})
scene('cuo','金属氧化物与酸','氧化铜','稀硫酸','观察黑色固体和溶液颜色，为什么没有金属铜析出？',4,'烧杯',{size:1})
scene('baseCu','氢氧化铜','硫酸铜','NaOH','比较前后固体量与溶液颜色。沉淀是否溶于稀酸？',5,'烧杯',{size:5})
scene('baseFe','氢氧化铁','氯化铁','NaOH','从颜色和离子方程式判断铁的价态。',5,'烧杯',{size:5})
scene('oxidize','亚铁沉淀氧化','硫酸亚铁','氧气','空气中的氧气可使新制氢氧化亚铁转为红褐色固体。比较通氧前后。',1,'烧杯',{size:4,extra:'NaOH',ex:8})
scene('circuitCu','铜与铁盐','氯化铁','铜片','电路板蚀刻中谁得到电子？观察铜片与铁离子。',2)
scene('zinc','锌与亚铁盐','硫酸亚铁','锌片','假如把锌片换成铜片，现象有什么不同？')
scene('silver','铜与银盐','硝酸银','铜片','银析出时溶液呈什么颜色？观察化学计量比。',2)
scene('ironAg','铁与银盐','硝酸银','铁片','以铁过量为前提，比较银与铁的物质的量。',10)
scene('metal','金属活动性','硫酸铜','锌片','换成铁片、银片再试，能否直接比较锌和铁的活泼性？')
scene('sulfate','硫酸根检验','硫酸钠','氯化钡','观察沉淀。再用稀盐酸检验其是否溶解，与碳酸钡比较。')
scene('ba','碳酸盐干扰','碳酸钠','氯化钡','同样生成白色沉淀，加酸后和硫酸钡有什么区别？')
scene('bromide','溴离子检验','溴化钾','硝酸银','比较卤化银的颜色，浅黄色与黄色能否区分？')
scene('iodide','碘离子检验','碘化钾','硝酸银','观察黄色沉淀，指出旁观离子。')
scene('iod','碘离子的氧化','碘化钾','氯化铁','用淀粉验证氧化产物。为什么溶液变蓝？',2,'烧杯',{extra:'淀粉液'})
scene('hard','软硬水','硬水','肥皂水','等量加入两杯。按浮渣与泡沫比较，不能只凭水是否澄清判断。',5,'烧杯',{second:'蒸馏水',compare:1})
scene('adsorb','吸附净水','紫色素','活性炭','观察上层颜色，再把混合物过滤。吸附能否等同于消毒？',1,'烧杯',{second:'',filter:1})
scene('scale','水垢与食醋','碳酸钙','食醋','比较固体余量和气泡。若改成相同体积的蒸馏水呢？',5,'锥形瓶',{size:2})
scene('lime','石灰水与 CO₂','石灰水','二氧化碳','逐份通入，比较白色沉淀先增后减时的微粒。',1,'洗气瓶',{size:30})
scene('soda','碳酸钠与酸','碳酸钠','稀盐酸','考虑分步反应，开始加酸时一定马上产生气泡吗？',5,'烧杯',{size:10})
scene('bicarb','小苏打与酸','小苏打','稀盐酸','与碳酸钠作对照，先出现气泡的是哪杯？',5,'烧杯',{second:'碳酸钠',compare:1})
scene('bub','气体收集','小苏打','乙酸','比较生成与收集。改变接收器，考虑气体在液体中的损失。',5,'锥形瓶',{second:'',receiver:'气体注射器',line:1})
scene('sodaWater','二氧化碳与水','蒸馏水','碳酸水','从石蕊的颜色推测溶液酸碱性，能证明所有非金属氧化物都一样吗？',5,'烧杯',{extra:'石蕊'})
scene('purifyCa','除钙离子','氯化钙','碳酸钠','让钙离子转成固体。加过量后，过滤能除去过量的碳酸根吗？',10,'烧杯',{second:'',filter:1})
scene('purifyMg','除镁离子','氯化镁','NaOH','观察氢氧化镁，再将混合液倒入装有滤纸的接收器。',10,'烧杯',{second:'',filter:1,size:10})
scene('purify','粗盐除杂离子','氯化钠','氯化钡','样品中另有硫酸根、镁和钙。依次选用沉淀剂，检查滤液中还剩哪些离子。',5,'烧杯',{extras:[['硫酸钠',2],['氯化镁',2],['氯化钙',2]],second:'',filter:1})
scene('titr','酸碱滴定','稀盐酸','NaOH','用转移把滴定管液体加入锥形瓶，接近变色点调小步长。观察终点前后的 pH。',5,'锥形瓶',{extra:'酚酞',second:'NaOH',receiver:'碱式滴定管',portion:30,from:2})
scene('weak','强弱酸比较','稀盐酸','蒸馏水','两杯酸的浓度相同，比较稀释前后的 pH 变化。',10,'烧杯',{second:'乙酸',compare:1})
scene('hydro','盐类水解','乙酸钠','蒸馏水','比较乙酸钠和氯化钠的 pH。两种盐为什么表现不同？',10,'烧杯',{second:'氯化钠',compare:1})
scene('vinegar','乙酸的酸性','乙酸','小苏打','从气泡判断酸性，和滴入石蕊所得证据有什么不同？')
scene('cab','自制酸碱指示剂','稀盐酸','紫甘蓝汁','同一指示剂遇到酸和碱时，色调如何变化？',1,'烧杯',{second:'NaOH',compare:1})
scene('btb','溶液酸碱性','蒸馏水','BTB','加入 BTB 后改选酸或碱，比较中性附近的变化。',1)
scene('dilute','容量瓶配液','氯化钠','蒸馏水','先看初始浓度，再按定容补水。定容时物质的量改变吗？',5,'容量瓶')
scene('evaporate','蒸发结晶','氯化钠','食盐晶体','先加晶体溶解，再点蒸发，观察剩余液量变化时晶体何时出现。',10,'蒸发皿')
scene('distil','蒸馏净水','氯化钠','蒸馏水','已接好冷凝管。点蒸馏，比较原液和馏出液中的离子。',5,'蒸馏烧瓶',{second:'',line:2,receiver:'锥形瓶'})
scene('separate','分液操作','蒸馏水','植物油','加入植物油，再转移下层水相。下层放完后，换接收器收上层。',10,'分液漏斗',{second:''})
scene('miscible','乙醇的溶解性','蒸馏水','乙醇溶液','比较乙醇溶液和植物油分别与水混合时的分层。',5,'试管')
scene('conduct','电解质辨别','蔗糖','蒸馏水','观察相同物质的量浓度下蔗糖和食盐的自由离子数。仅作定性电导比较。',5,'烧杯',{second:'氯化钠',meter:'电导探头',compare:1})
scene('protein','蛋白质显色','蛋白质','硫酸铜','样品已呈碱性，观察少量铜盐带来的颜色。避免把普通蓝色沉淀当作紫色。',1,'试管',{size:8,extra:'NaOH',ex:5})
scene('polyol','多羟基与铜','葡萄糖','硫酸铜','观察碱性条件下深蓝色现象。显深蓝能否作为还原糖专属证据？',1,'试管',{size:8,extra:'NaOH',ex:5})
scene('conserve','反应质量守恒','碳酸钠','氯化钙','记录初态质量。沉淀生成后，把加入试剂的质量也计算在内。',5,'烧杯',{meter:'电子天平'})

const byId=(s,id)=>s.ob.find(a=>a.id===+id),sel=s=>byId(s,s.sel),desc=o=>gear[o.g],kind=o=>desc(o).k,tag=o=>o.id+'号'+desc(o).name
const hasMod=(o,k)=>o.mod.some(i=>gear[i].k===k),isGas=o=>['gas','piston'].includes(kind(o)),clearOnly=o=>['pip','drop','bur'].includes(kind(o))
const volGas=o=>sum(Object.keys(o.gas),k=>o.gas[k])*24.465
function blank(){
 return {sel:0,serial:0,ob:[],mode:0,src:0,tool:-1,stock:0,dose:5,amount:0,phase:0,drag:null,new:0,eq:[],report:[],msg:'',history:[],running:false,t:0,route:null,hint:0,escaped:0,waste:0,input:0,plot:0,base:0,factor:1}
}
const modes=['移动','加样','转移','接管','拆除','读数']
const event=(s,a)=>{s.msg=a;s.report.unshift(a);s.report.length=min(s.report.length,12)}
function startEvent(s){s.eq=[];s.running=true;s.t=0;s.route=null;s.fx=[];s.msg=''}
function point(s,o){
 if(!o)return
 let last=o.series[o.series.length-1],q=[f(o.u.v,3),ph(o.u),f(solidMass(o.u),3),f(o.u.mass/1000,4),f(o.sent*24.465,3),f(volGas(o),3)]
 if(!last||JSON.stringify(last)!==JSON.stringify(q)){o.series.push(q);if(o.series.length>50)o.series.shift()}
}
function place(o,x,y){
 o.x=cl(Math.round(x),63,537);o.y=cl(Math.round(y),130,337)
}
function add(s,i,x,y){
 if(s.ob.length>=8){s.msg='画布最多同时放 8 个容器。先拆除空容器，或换一套布置。';return}
 let o={id:++s.serial,g:i,x,y,u:empty(),mod:[],sed:empty(),gas:{},sent:0,to:0,chilled:false,shut:false,series:[],locked:false}
 if(x===undefined){
  let positions=[145,322].flatMap(y=>[75,225,375,525].map(x=>[x,y]))
  const d=([x,y])=>min(999,...s.ob.map(a=>Math.hypot(x-a.x,y-a.y)))
  positions.sort((a,b)=>d(b)-d(a));[x,y]=positions[0]
 }
 place(o,x,y);s.ob.push(o);s.sel=s.new=o.id;point(s,o)
 return o
}
const mass=o=>o.u.mass+o.sed.mass+sum(Object.keys(o.gas),k=>species[k].m*o.gas[k])
function clear(s,o){
 s.waste+=mass(o);Object.assign(o,{u:empty(),sed:empty(),gas:{},sent:0,series:[]})
 s.eq=[];point(s,o);event(s,tag(o)+'已洗净。清空的内容物计入移出量。')
}
function connect(s,a,b,cold=false){
 if(!a||!b||a===b){s.msg='请选择另一只容器。';return}
 if(a.to===b.id&&a.chilled===cold){a.to=0;a.chilled=false;s.msg='导管已拆下。';return}
 if(isGas(a)){s.msg='气体接收器是本模型的末端。';return}
 if(cold&&(kind(a)!=='dist'||isGas(b))){s.msg='从蒸馏烧瓶向另一液体容器接冷凝管。';return}
 let o=b
 while(o){if(o.id===a.id){s.msg='这会形成闭合气路，未接入。';return}o=byId(s,o.to)}
 a.to=b.id;a.chilled=cold
 s.msg=(cold?'冷凝管':'导气管')+'已连接 '+a.id+' → '+b.id+'。点连线标签可断开。'
}
function pass(s,o,k,t,notes){
 if(t<E)return
 o.sent+=t
 let a=o
 while(t>E){
  let b=byId(s,a.to)
  if(!b||a.chilled||a.shut){s.escaped+=t*species[k].m;notes.push('逸出约 '+f(t*24.465,1)+' mL');return}
  s.fx.push([b.id,'air'])
  if(isGas(b)){
   let d=min(t,max(0,(desc(b).c-volGas(b))/24.465));b.gas[k]=(b.gas[k]||0)+d
   notes.push(b.id+'号收集 '+f(d*24.465,1)+' mL');point(s,b)
   t-=d
  }else if(liquid(b.u)){
   let keep=0
   if(k==='CO')keep=min(t,n(b.u,'OH')+n(b.u,'cc')+n(b.u,'bc')+n(b.u,'C'))
   if(k==='O2')keep=min(t,n(b.u,'fh')/4)
   if(keep>E){
    inc(b.u,k,keep);b.u.mass+=keep*species[k].m;t-=keep
    let precip=solidMass(b.u),oldEq=s.eq.slice(),lime=k==='CO'&&n(b.u,'Ca')>E&&n(b.u,'OH')>=2*keep-E
    t+=react(s,b.u,notes)
    if(lime&&solidMass(b.u)>precip+E){s.eq=oldEq;addEq(s,'CO_2+Ca(OH)_2\\to CaCO_3\\downarrow+H_2O')}
    if(solidMass(b.u)>precip+E)s.fx.push([b.id,'fall'])
    notes.push(b.id+'号吸收 '+f(keep,3)+' mmol');point(s,b)
   }else if(k==='CO'&&!b.to&&n(b.u,'ink')){
    let r=min(t,max(0,liquid(b.u)*.004-n(b.u,'CO')))
    inc(b.u,'CO',r);b.u.mass+=r*44;t-=r
    if(r>E){notes.push('石蕊变红');addEq(s,'CO_2+H_2O\\rightleftharpoons H^++HCO_3^-');point(s,b)}
   }
  }
  a=b
 }
}
function dissolve(u){
 if(!liquid(u))return
 let d=min(n(u,'salt'),max(0,liquid(u)*6.1-min(n(u,'Na'),n(u,'Cl'))))
 if(d){inc(u,'salt',-d);inc(u,'Na',d);inc(u,'Cl',d)}
}
function receive(s,o,a,notes){
 let u=o.u
 if(hasMod(o,'filter')){
  let weight=0
  for(let k in a.q)if(species[k].solid||k==='dye'&&n(a,'char')){
   weight+=n(a,k)*species[k].m;inc(o.sed,k,n(a,k));delete a.q[k]
  }
  if(weight>E){notes.push('滤纸截留 '+f(weight,1)+' mg');o.sed.mass+=weight;a.mass-=weight}
 }
 let old=tone(u)[1],before=solidMass(u),hasSalt=n(a,'salt')||n(u,'salt')
 plus(u,a);dissolve(u)
 if(hasSalt&&liquid(u))notes.push(n(u,'salt')?'仍有晶体':'食盐溶解')
 let t=react(s,u,notes),newTone=tone(u)[1]
 if(newTone&&old!==newTone&&!notes.some(l=>l.includes(newTone)))notes.push(newTone)
 if(t>E){s.fx.push([o.id,'air']);pass(s,o,'CO',t,notes)}
 if(solidMass(u)>before+E)s.fx.push([o.id,'fall'])
 if(!s.eq.length&&n(u,'CO')&&!has(u,'C B'))addEq(s,'CO_2+H_2O\\rightleftharpoons H^++HCO_3^-')
 if(!s.eq.length&&n(u,'Ac')&&!n(u,'HA'))addEq(s,'CH_3COO^-+H_2O\\rightleftharpoons CH_3COOH+OH^-')
 if(!s.eq.length&&n(u,'HA'))addEq(s,'CH_3COOH\\rightleftharpoons CH_3COO^-+H^+')
 point(s,o)
}
function unit(i){return {s:' 份',g:' 份',o:' mL',aq:' mL'}[stock[i].phase]}
function dose(s,o,i=s.stock,amount=s.dose,seed=false){
 if(!o){s.msg='先放置容器，再加样。';return}
 s.sel=o.id
 let r=stock[i],a=parcel(i,amount),li=r.phase==='aq'||r.phase==='o'
 if(isGas(o)&&r.phase!=='g'){s.msg='这里仅接收气体。';return}
 if(kind(o)==='cyl'&&o.u.mass&&r.name!=='蒸馏水'&&!seed){s.msg='量筒只量取液体。请转到烧杯混合。';return}
 if(clearOnly(o)&&!li){s.msg='细管只取澄清液体。';return}
 if(o.u.v+a.v>desc(o).c+E){s.msg=tag(o)+'容量不足，剩余 '+f(desc(o).c-o.u.v)+' mL。';return}
 if(!seed&&r.phase==='s'&&solidMass(o.u)>4000){s.msg='固体较多，先分离或更换容器。';return}
 startEvent(s);s.input+=a.mass
 let notes=[o.id+'号 + '+r.name+' '+f(amount)+unit(i)]
 if(r.phase==='g'){
  let k=Object.keys(a.q)[0],t=a.q[k]
  if(isGas(o)){
   if(t*24.465+volGas(o)>desc(o).c+E){s.input-=a.mass;s.msg='集气容量不足，减少气体份数。';return}
   o.gas[k]=(o.gas[k]||0)+t;point(s,o);notes.push('收集 '+f(t*24.465)+' mL')
  }else{
   let src={to:o.id,sent:0}
   pass(s,src,k,t,notes);o.sent+=max(0,t-(o.gas[k]||0))
  }
 }else{
  receive(s,o,a,notes)
  s.fx.push([o.id,r.phase==='s'?'fall':'drop'])
 }
 if(notes.length===1&&!seed)notes.push('未见所建模的明显变化')
 event(s,notes.join('，')+'。')
}
function transfer(s,a,b){
 if(!a||!b||a===b||isGas(a)||isGas(b)){s.msg='请选择两个不同的液体容器。';return}
 let u=a.u,v=b.u,limit=max(0,desc(b).c-v.v),vol=min(limit,u.v,s.amount?u.v:s.dose)
 if(!u.mass){s.msg='源容器内没有样品。';return}
 if(!vol&&u.v){s.msg='接收器已满。';return}
 let q=empty(),exclude=clearOnly(b)||clearOnly(a)||s.phase===1||kind(a)==='sep'
 let m=empty(),oil=n(u,'oil')
 if(kind(a)==='sep'&&liquid(u)>E&&oil>E){
  vol=min(vol,liquid(u));inc(m,'oil',oil);m.v=oil;m.mass=oil*910
 }
 for(let k in u.q)if(species[k].solid&&exclude){
  inc(m,k,n(u,k));m.mass+=n(u,k)*species[k].m
 }
 plus(q,u);plus(q,m,-1)
 let z=plus(empty(),q,q.v?vol/q.v:1)
 if(z.mass<E){s.msg='没有可以转出的液体。';return}
 startEvent(s);plus(u,z,-1);dissolve(u);point(s,a)
 s.route=[a.id,b.id];s.sel=b.id
 let notes=[a.id+' → '+b.id+'，转移 '+(z.v?f(z.v)+' mL':f(z.mass)+' mg')]
 receive(s,b,z,notes)
 event(s,notes.join('，')+'。')
}
function accessory(s,o,i){
 let a=gear[i],k=a.k
 if(!o)return
 s.sel=o.id
 if(k==='pipe'||k==='cool'){s.src=o.id;s.mode=3;s.msg='已选 '+o.id+' 号，请点接收端。';return}
 if(k==='brush')return clear(s,o)
 if(k==='rinse')return dose(s,o,0)
 if(k==='spoon'){if(stock[s.stock].phase!=='s'){s.msg='请先选择固体样品。';return}return dose(s,o)}
 if(k==='magnet'||k==='tweezer'){
  let keys=k==='magnet'?['fe']:['fe','zn','mg','al','ag','cu'],m=0
  for(let h of keys){m+=n(o.u,h)*species[h].m;delete o.u.q[h]}
  o.u.mass-=m;s.waste+=m;point(s,o);event(s,m?'移出金属 '+f(m)+' mg。':'没有可移出的对应金属。');return
 }
 if(k==='stir'){startEvent(s);s.fx.push([o.id,'fall']);s.msg='已搅拌。可转移混合物或选择只取澄清液。';return}
 if(k==='lens'){s.mode=5;s.msg=inventory(o);return}
 if(isGas(o)&&!['bal','frame'].includes(k)){s.msg='请装到液体容器上。';return}
 if(k==='rack'&&kind(o)!=='tube'||k==='stand'&&kind(o)!=='bur'){s.msg='支架不匹配。'+a.h;return}
 let j=o.mod.indexOf(i),on=j<0
 if(k==='filter'&&!on&&o.sed.mass){s.msg='滤纸留有固体。请先转移滤渣或洗净。';return}
 if(on){
  if(['probe','paper','cond','bal'].includes(k))o.mod=o.mod.filter(l=>!['probe','paper','cond','bal'].includes(gear[l].k))
  o.mod.push(i)
 }else o.mod.splice(j,1)
 if(k==='clamp')o.shut=on
 o.locked=o.mod.some(i=>['rack','stand','frame'].includes(gear[i].k))
 s.msg=tag(o)+(on?'已装上':'已取下')+a.name+'。'+(on?a.h:'')
}
function treat(s,o,dist){
 if(!o||kind(o)!==(dist?'dist':'evap'))return
 let u=o.u,b=byId(s,o.to)
 if(dist&&(!b||!o.chilled)){s.msg='先用冷凝管连接蒸馏烧瓶和接收端。';return}
 if(Object.keys(u.q).some(k=>!['Na','Cl','salt','sand'].includes(k))||abs(n(u,'Na')-n(u,'Cl'))>E){s.msg='此功能仅模拟水、食盐及砂的分离。';return}
 let salt=n(u,'Na')*58.45+solidMass(u),free=max(0,u.mass-salt)
 let target=dist?min(s.dose,free/1000,desc(b).c-b.u.v):s.amount?free/1000:min(s.dose,free/1000)
 if(target<E){s.msg='可分离的水已用尽，或接收端容量不足。';return}
 startEvent(s);u.mass-=target*1000;u.v=max(0,u.v-target)
 if(free-target*1000<E)u.v=0
 let d=max(0,n(u,'Na')-u.v*6.1)
 if(d>E){inc(u,'Na',-d);inc(u,'Cl',-d);inc(u,'salt',d)}
 point(s,o)
 if(dist){
  let notes=['模拟蒸馏，收集 '+f(target)+' mL 水']
  receive(s,b,parcel(0,target),notes);s.route=[o.id,b.id];event(s,notes.join('，')+'。')
 }else{
  s.escaped+=target*1000;s.fx.push([o.id,'air'])
  event(s,'水减少 '+f(target)+' g，食盐晶体 '+f(n(u,'salt')*58.45)+' mg。')
 }
}
function begin(key='iron'){
 let s=blank(),c=bench[key],cfg=c.cfg
 s._case=cases.findIndex(z=>z[1]===key)
 const newJar=(name,x)=>add(s,gear.findIndex(a=>a.name===name),x,235)
 if(key==='blank'){s.msg='选器皿放上实验台，再选试剂点入容器。';return s}
 const second=cfg.second!==undefined
 let o=newJar(c.kind,second?141:270)
 dose(s,o,index(c.seed),cfg.size||20,true)
 if(cfg.extra)dose(s,o,index(cfg.extra),cfg.ex||1,true)
 for(let [q,t] of cfg.extras||[])dose(s,o,index(q),t,true)
 if(cfg.meter)accessory(s,o,gear.findIndex(a=>a.name===cfg.meter))
 if(second){
  let b=newJar(cfg.receiver||'烧杯',455)
  if(cfg.second)dose(s,b,index(cfg.second),cfg.portion||20,true)
  if(cfg.filter)accessory(s,b,gear.findIndex(a=>a.k==='filter'))
  if(cfg.line)connect(s,o,b,cfg.line===2)
 }
 s.stock=index(c.drug);s.dose=c.dose;s.sel=cfg.from||o.id
 s.msg=cfg.from?'点转移后，从滴定管拖到锥形瓶。':key==='distil'?'点下方「蒸馏」收集馏出液。':'点下方试剂签给 1 号加入'+c.drug+'。'
 s.t=1;s.running=false;s.eq=[];s.report=[];s.fx=[];s.new=0
 if(cfg.from)s.mode=2
 for(let a of s.ob){a.series=[];point(s,a)}
 return s
}

function change(s,k,v){
 if(k==='stock'){s.stock=v;s.tool=N+v;s.mode=1;s.src=0;s.msg='点目标容器加入'+stock[v].name+'。';return}
 if(k==='mode'){s.mode=v;s.src=0;s.tool=-1;s.msg=['拖动器皿重新摆放。','点容器加入'+stock[s.stock].name+'。','从源拖到接收端，或按次序点两杯。','从气源拖到接收端。点导管标签断开。','点器皿移出，或点连线标签断开。','点器皿看成分。点下方曲线切换数据。'][v];return}
 if(k==='which'){s.sel=s.ob[v]?.id||0;return}
 if(k!=='tool'){s[k]=v;return}
 s.new=0;s.src=0;s.tool=v
 if(v>=N){change(s,'stock',v-N);return}
 s.mode=0
 let a=gear[v]
 if(a.c){
  let o=add(s,v);if(o)s.msg='已放置'+tag(o)+'。'+a.h
  s.tool=-1
 }else if(a.k==='pipe'||a.k==='cool'){s.mode=3;s.msg=a.h+'。'}
 else s.msg='点目标容器使用'+a.name+'。'+a.h
}
function target(s,x,y,skip=0){
 return s.ob.filter(a=>a.id!==skip&&abs(a.x-x)<76&&y-a.y>-108&&y-a.y<79).sort((a,b)=>Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0]
}
function drop(s,x,y){
 let o=byId(s,s.new)
 if(o){place(o,x,y);s.new=0;return}
 let b=target(s,x,y)
 if(!b){s.msg='未落在容器内，请点一下目标器皿。';return}
 if(s.tool>=N)dose(s,b)
 else if(s.tool>=0){accessory(s,b,s.tool);if(s.mode!==3)s.tool=-1}
}
function pointer(s,k,x,y,phase){
 let id=+k.slice(1),o=byId(s,id)
 if(phase==='down'){
  s.new=0;s.drag=null
  if(k==='add'){dose(s,sel(s));return}
  if(k==='all'){action(s,'both');return}
  if(k==='plot'){s.plot=(s.plot+1)%7;return}
  if(k[0]==='m'){change(s,'mode',id);return}
  if(k[0]==='l'&&o){o.to=0;o.chilled=false;s.msg='导管已断开。';return}
  if(!o)return
  s.sel=id
  if(s.mode===4){
   s.waste+=mass(o);s.ob=s.ob.filter(a=>a.id!==id);for(let a of s.ob)if(a.to===id)a.to=0
   s.sel=s.ob[0]?.id||0;s.mode=0;s.eq=[];event(s,'移出'+tag(o)+'。可撤销。');return
  }
  if(s.mode===5){s.msg=inventory(o);return}
  if(s.mode===1){dose(s,o);return}
  if(s.mode===0&&s.tool>=0&&s.tool<N){accessory(s,o,s.tool);s.tool=-1;return}
  if(s.mode===0)s.msg=tag(o)+'　'+inventory(o)
  else s.msg=s.src?'指定接收器。':'已选'+tag(o)+'，再点接收器。'
  s.drag={id,x,y,dx:o.x-x,dy:o.y-y,moved:false}
  return
 }
 let d=s.drag
 if(!d||!o)return
 if(Math.hypot(x-d.x,y-d.y)>9)d.moved=true
 d.tx=x;d.ty=y
 if(s.mode===0&&d.moved){
  if(o.locked)s.msg='支架已固定。再次选取同一支架点此器皿可解锁。'
  else place(o,x+d.dx,y+d.dy)
 }
 if(phase!=='up')return
 s.drag=null
 if(![2,3].includes(s.mode))return
 if(!d.moved&&!s.src){s.src=id;return}
 let a=d.moved?o:byId(s,s.src),b=d.moved?target(s,x,y,id):o
 s.src=0
 if(s.mode===3){connect(s,a,b,gear[s.tool]?.k==='cool');s.tool=-1}
 else transfer(s,a,b)
}
function action(s,k){
 if(bench[k]){Object.assign(s,begin(k));return}
 let o=sel(s)
 if(!o)return
 if(k==='dose')dose(s,o)
 if(k==='one')dose(s,o,s.stock,.1)
 if(k==='both'){
  let v=s.sel,notes=[],equations=[]
  for(let a of s.ob)if(!isGas(a)){
   dose(s,a);notes.push(s.msg);equations.push(...s.eq)
  }
  s.sel=v;s.eq=[...new Set(equations)].slice(0,2);s.msg=notes.length>2?'各杯操作结束，点器皿查看成分。':notes.join(' ')
 }
 if(k==='clean')clear(s,o)
 if(k==='fill'){
  let remaining=desc(o).c-o.u.v
  if(remaining>E)dose(s,o,0,remaining)
  else s.msg='已经到达刻度。'
 }
 if(k==='evap'||k==='dist')treat(s,o,k==='dist')
 if(k==='remove'){
  if(o.sed.mass){s.waste+=o.sed.mass;o.sed=empty();s.msg='滤渣已经移出。'}
  else s.msg='滤纸上没有固体。'
 }
 if(k==='unlock'){o.mod=o.mod.filter(i=>!['frame','rack','stand'].includes(gear[i].k));o.locked=false;s.msg='已取下支架。'}
 if(k==='savebase'){s.base=sum(s.ob,mass);s.msg='记下全台质量，后续加入的物质也要计入。'}
 if(k==='contents'){s.msg=inventory(o);s.mode=5}
 if(k==='swap'){
  let j=s.ob.indexOf(o)
  s.sel=s.ob[(j+1)%s.ob.length].id;s.msg=inventory(sel(s))
 }
}
function tick(s,dt){s.t=min(1,s.t+dt*1.5);if(s.t>=1)s.running=false}
function inventory(o){
 let parts=Object.keys(o.u.q).map(k=>species[k].name+f(n(o.u,k),3))
 let p=Object.keys(o.gas).map(k=>species[k].name+f(o.gas[k],3))
 if(!p.length&&!parts.length)return o.u.v?'水相 '+f(o.u.v)+' mL。':'空容器'
 return (parts.length?'样品 ':'气相 ')+[...parts,...p].slice(0,7).join('、')+' mmol'+(parts.length+p.length>7?' 等':'')+(o.sed.mass?'，滤渣 '+f(o.sed.mass)+' mg':'')
}
function pText(u){let p=ph(u);return p===null||u.limit?'—':f(p,2).toFixed(2)}
function data(s,o){
 if(!o)return [['容器','0 / 8'],['器材',N+' 种'],['材料',stock.length+' 种']]
 let u=o.u,v=liquid(u),t=ph(u),sol=solidMass(u)
 let q=Object.keys(u.q).find(k=>!species[k].solid&&k!=='oil')
 let p=[['液量',f(u.v)+' mL'],['估算 pH',pText(u)],['固体',f(sol,1)+' mg'],['样品净质量',f(u.mass/1000,3)+' g']]
 if(isGas(o))return [['气体',f(volGas(o),2)+' mL'],['物质的量',f(volGas(o)/24.465,3)+' mmol'],['容量',desc(o).c+' mL'],['样品质量',f(mass(o),2)+' mg']]
 if(hasMod(o,'filter'))p[3]=['滤渣',f(o.sed.mass)+' mg']
 if(hasMod(o,'bal'))p[3]=['净质量',f(mass(o)/1000,3)+' g']
 if(hasMod(o,'paper'))p[1]=['试纸色阶',t===null?'—':Math.round(t)]
 if(kind(o)==='vol'||kind(o)==='dist'||kind(o)==='evap')p[3]=[q?species[q].name+'浓度':'溶质浓度',q&&v?f(n(u,q)/v,3)+' mol/L':'—']
 if(o.to&&!o.chilled)p[3]=['累计气量',f(o.sent*24.465,2)+' mL']
 if(hasMod(o,'cond'))p[1]=['自由离子合计',v?f(ionTotal(u)/v,3)+' mol/L':'—']
 if(s.hint===2)return [['全台',f(sum(s.ob,mass)/1000,3)+' g'],['累计输入',f(s.input/1000,3)+' g'],['逸出',f(s.escaped/1000,3)+' g'],['移出',f(s.waste/1000,3)+' g']]
 return p
}
const kitReagents=stock.map(a=>a.name)
function controls(s,o){
 const b=(k,t,d=false)=>['button',k,t,d],r=(k,t,a,l,step,u)=>['range',k,t,a,l,step,u],c=(k,t,v)=>['choose',k,t,v]
 if(!o)return [c('tool','先放容器',gear.map(a=>a.name))]
 let a=[b('dose','加入'+stock[s.stock].name),b('one','滴加 0.1 mL',!['aq','o'].includes(stock[s.stock].phase)),b('both','各杯同加',s.ob.length<2)]
 if(kind(o)==='vol')a.push(b('fill','定容到刻度'))
 if(kind(o)==='evap')a.push(b('evap','蒸发'))
 if(kind(o)==='dist')a.push(b('dist','蒸馏'))
 if(o.locked)a.push(b('unlock','取下支架'))
 if(hasMod(o,'filter'))a.push(b('remove','移出滤渣'))
 let doseName=s.mode===2?'转移体积':'单次加入'
 a.push(r('dose',doseName,.1,25,.1,s.mode===2?' mL':unit(s.stock)),c('stock','试剂与样品',kitReagents),c('amount','转移或蒸发',['按刻度','尽量取完']),c('phase','转移方式',['混合液','澄清液']),b('contents','查看成分'),b('swap','下一杯',s.ob.length<2),b('clean','洗净此杯'),c('hint','观察角度',['模型提示','操作记录','质量核算','变式思考']),c('plot','数据曲线',['隐藏','液量','估算 pH','固体质量','样品净质量','气量','收集体积']))
 return a
}
function note(s,o){
 let msg='仅供屏幕推演。'
 if(s.hint===1)return s.report.slice(0,5).join(' ')||'暂无操作记录。'
 if(s.hint===2)return '计入留在滤纸上的固体与接收器内气体。输入质量约等于全台、移出、逸出三者之和。液体按约 1 g/mL 计，植物油按 0.91 g/mL 计。'
 if(s.hint===3)return cases[s._case]?.[2]||'可多放一杯作对照。'
 if(o)msg+=tag(o)+'　'+(desc(o).h||inventory(o))+'。'
 let r=stock[s.stock],unitHint=r.phase==='g'?'每份气体 0.1 mmol':r.phase==='s'?'每份含 '+Object.keys(r.q).map(k=>species[k].name+f(r.q[k]*r.v)+' mmol').join('、'):r.phase==='o'?'油相示意':r.name==='蒸馏水'?'忽略杂质':'每升名义浓度 '+Object.keys(r.q).map(k=>species[k].name+f(r.q[k]*r.v,3)+' mol').join('、')
 return msg+' 当前是'+r.name+'，'+unitHint+'。按离子计量、理想稀溶液和主反应优先，配位及颜色仅作定性示意。气体体积按 25 ℃、1 atm 估算。未覆盖的组合不代表真实可混合，模型未处理的 pH 用横线标示。'
}

const txt=(x,y,t,c=K,size=19,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+t+'</text>'
const path=(d,c=K,w=2,fill='none',style='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" fill="'+fill+'" '+style+'/>'
const ln=(x,y,a,b,c=K,w=2,style='')=>path('M'+x+' '+y+'L'+a+' '+b,c,w,'none',style)
const dot=(x,y,r,c=K,fill=W,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const box=(x,y,w,h,fill=W,c=L,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="1.5"/>'
const hit=(k,z)=>'<g data-hit="'+k+'">'+z+'</g>',trans=(x,y,z)=>'<g transform="translate('+x+' '+y+')">'+z+'</g>'
const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shape={
 cup:'M-44 -36L-36 -29V37Q-36 43 -30 43H30Q36 43 36 37V-36H44',
 bottle:'M-16 -50V-32Q-34 -29 -34 -16V42H34V-16Q34 -29 16 -32V-50',
 jar:'M-30 -42L-37 -32V42H37V-32L30 -42',
 tube:'M-16 -57V27A16 16 0 0 0 16 27V-57',
 cyl:'M-26 -59H-20V42H20V-59H26',
 cone:'M-15 -59V-31L-47 33Q-50 42 -40 42H40Q50 42 47 33L15 -31V-59',
 vol:'M-9 -66V-7Q-43 20 -30 42H30Q43 20 9 -7V-66',
 drop:'M-5 -52V40L0 48L5 40V-52',
 pip:'M-4 -64V-23Q-24 -4 -4 19V40L0 48L4 40V19Q24 -4 4 -23V-64',
 bur:'M-11 -66V22L-3 29V46H3V29L11 22V-66',
 well:'M-39 10V17Q-39 42 0 42Q39 42 39 17V10',
 dish:'M-47 18Q0 65 47 18',
 evap:'M-49 2Q-32 41 -16 41H16Q32 41 49 2',
 sep:'M-11 -56V-48C-76 -34 -21 12 -4 23V44H4V23C21 12 76 -34 11 -48V-56',
 flat:'M-12 -55V-29C-41 -16 -42 20 -23 42H23C42 20 41 -16 12 -29V-55',
 round:'M-13 -58V-29A37 37 0 1 0 13 -29V-58',
 gas:'M-27 -48V-39L-37 -30V42H37V-30L27 -39V-48',
 wash:'M-22 -49V-33Q-37 -27 -37 -10V41H37V-10Q37 -27 22 -33V-49',
 piston:'M-20 -54V28H-4V42H4V28H20V-54'
}
shape.dist=shape.round
function jar(s,o){
 const d=desc(o),k=d.k,z=o.u,t=ph(z),m=solidMass(z),gas=isGas(o),fill=cl((gas?volGas(o):z.v)/d.c,0,1)
 let y=42-(['dish','well','evap'].includes(k)?22:['cone','vol','flat','round','dist'].includes(k)?59:76)*Math.sqrt(fill),id='jar'+o.id
 let c=tone(z)[0],ink=o.id===s.sel?A:K
 let g=box(-60,-80,120,160,o.id===s.sel?'#f0f8f5':'transparent',o.id===s.src?O:o.id===s.sel?'#93bcb4':'transparent',10)
 if(o.locked)g+=path('M-58 45H-32 M-53 44V-64M-53 -30H-4',G,4)
 g+='<defs><clipPath id="'+id+'"><path d="'+shape[k]+'Z"/></clipPath></defs>'
 g+=path(shape[k],K,2.4,W)
 if(k==='drop')g+=box(-11,-63,22,23,'#c16b4e',K,10)
 if(k==='cyl')g+=ln(-32,43,32,43,K,3)
 if(k==='wash')g+=path('M-10 30V-56H-28 M12 -24V-56H28',K,3)
 if(k==='dist')g+=ln(13,-43,46,-58,K,4)
 if(k==='bur'||k==='sep')g+=ln(-13,31,13,31,K,4)+dot(0,31,3)
 if(k==='vol'){g+=ln(-14,-26,14,-26,O);if(fill===1)y=-26}
 if(k==='piston')g+=path('M-17 '+y+'H17M0 '+y+'V-63M-14 -63H14',K,4)
 g+='<g clip-path="url(#'+id+')">'
 if(fill>0){
  g+=box(-49,y,99,90,gas?'#dfeeee':c,'none',0)+ln(-47,y,47,y,ink,1.4)
  let r=n(z,'oil');if(r>0)g+=box(-48,y,97,cl((42-y)*r/z.v,4,80),'#e8c45b','none',0)
 }
 if(m>E){
  let solids=Object.keys(z.q).filter(h=>species[h].solid),mark=cl(Math.sqrt(m)*.85,5,24)
  g+=box(-47,42-mark,94,mark+5,species[solids[0]].color||'#a0afae',G,1)
  g+=loop(20,j=>dot(-34+(j*17)%69,40-mark+(j*7)%mark,1.7,G,species[solids[j%solids.length]].color||W,.6))
 }
 if(s.running)for(let [i,kd] of s.fx||[])if(i===o.id){
  let h=s.t
  if(kd==='air')g+=loop(15,j=>dot(-19+(j*29)%39,37-((h+j*.21)%1)*80,1.7+j%3,A,W,1.4))
  if(kd==='fall')g+=loop(23,j=>dot(-21+j*13%43,36-(1-h)*(j*17%44),2.4,G,'#fcf5e5',.8))
 }
 g+='</g>'
 if(['cup','cyl','bur','piston'].includes(k)){
  let x=({cup:-35,cyl:-20,bur:-11,piston:-20})[k]
  g+=loop(8,i=>ln(x,18-9*i,x+(i%2?5:10),18-9*i,G,1.5))
 }
 if(hasMod(o,'filter')){
  g+=path('M-7 -32V-57L-31 -85H31L7 -57V-32',K,2,'#f7f2dd')+path('M-19 -77L0 -57L19 -77',O,2)
  if(o.sed.mass)g+=path('M-14 -73H14L0 -58Z',G,1,'#bfa689')
 }
 if(hasMod(o,'plug'))g+=box(-17,-53,34,11,K,K)
 if(hasMod(o,'clamp'))g+=txt(32,-49,'×',O,24)
 if(hasMod(o,'bal'))g+=box(-48,42,96,10,G,K)
 if(hasMod(o,'probe')||hasMod(o,'cond')){
  let x=['tube','pip','drop','bur','vol'].includes(k)?5:17
  g+=ln(x,-61,x,28,G,6)+box(x-28,-69,56,23,W,A)+txt(x,-52,hasMod(o,'cond')?'离子':pText(z),A,16)
 }
 if(hasMod(o,'paper'))g+=box(-12,-48,19,47,t===null?'#ddd':t>9?'#3361a9':t<4?'#dc6058':'#9ab964',G,2)
 if(s.running&&s.fx?.some(a=>a[0]===o.id&&a[1]==='drop'))g+=dot(0,-85+100*(s.t*3%1),4,B,'#b7d6e7',1)
 let v=gas?f(volGas(o),1)+' mL':z.v?f(z.v,1)+' mL':m>0?f(m,1)+' mg':'空'
 if(!hasMod(o,'probe')&&!hasMod(o,'cond')&&!hasMod(o,'filter'))g+=box(-42,-83,84,26,W,L)+txt(0,-64,v,ink,18)
 else g+=box(-43,12,86,24,'#ffffffd9','none')+txt(0,30,v,ink,17)
 g+=txt(0,71,o.id+' '+d.name,ink,d.name.length>4?16:18)
 return hit('o'+o.id,trans(o.x,o.y,g))
}
function diagram(s,o){
 let names=['液量 / mL','pH 估计','固体 / mg','样品 / g','气量 / mL','收集 / mL'],i=s.plot-1
 let rows=o.series,a=rows.map(r=>r[i]),m=max(.01,...a.filter(x=>x!==null)),X=j=>69+495*j/max(1,a.length-1),Y=x=>116-x/m*79
 let z=txt(20,23,tag(o)+'　'+names[i],K,19,'start')+txt(565,23,'按操作先后',G,17,'end')+ln(65,35,65,116,G)+ln(65,116,566,116,G)+txt(57,44,f(m),G,14,'end')+txt(55,117,0,G,16,'end')
 z+=loop(a.length,j=>a[j]===null?'':(j&&a[j-1]!==null?ln(X(j-1),Y(a[j-1]),X(j),Y(a[j]),A,2.5):'')+dot(X(j),Y(a[j]),3,A,j===a.length-1?O:W))
 return trans(0,462,z)
}
function route(a,b,cold,s){
 let y=max(52,min(a.y,b.y)-113),x=a.x+27,v=b.x-24
 let p='M'+x+' '+(a.y-36)+'V'+y+'H'+v+'V'+(b.y-31)
 let z=path(p,G,5)+path(p,W,2.2)
 if(s.running&&s.fx?.some(q=>q[1]==='air'))z+=dot(x+(v-x)*s.t,y,4,A)
 let m=(x+v)/2
 return z+hit('l'+a.id,box(m-39,y-14,78,29,W,A)+txt(m,y+6,(cold?'冷凝 ':a.shut?'夹闭 ':'')+a.id+'→'+b.id,A,16))
}
function drawScene(s){
 let o=sel(s),z=''
 z+=loop(modes.length,i=>hit('m'+i,box(i*99+6,3,92,43,s.mode===i?A:W,s.mode===i?A:L)+txt(52+i*99,32,modes[i],s.mode===i?W:K,21)))
 for(let a of s.ob){let b=byId(s,a.to);if(b)z+=route(a,b,a.chilled,s)}
 for(let a of [...s.ob.filter(x=>x!==o),o].filter(Boolean))z+=jar(s,a)
 if(s.drag?.moved&&s.mode>1)z+=ln(o.x,o.y,s.drag.tx,s.drag.ty,O,3,'stroke-dasharray="7 4"')
 if(s.running&&s.route){
  let [a,b]=s.route.map(i=>byId(s,i))
  if(a&&b){let t=s.t,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t-100*4*t*(1-t)
   z+=dot(x,y,5,A,'#a6d8dd')}
 }
 if(!o)z+=txt(300,194,'先从上方选一只烧杯或试管。',G,23)+txt(300,238,'切换到试剂分组，把样品拖进容器。',G,20)
 let t=stock[s.stock].name+' '+s.dose+unit(s.stock)
 z+=hit('add',box(10,417,387,40,'#e6f2ee','#bad6cc')+txt(203,444,'加入 '+t+(o?' → '+o.id+'号':''),A,20))
 z+=hit('all',box(405,417,185,40,W,L)+txt(498,444,'各杯同加',A,20))
 if(s.plot&&o)z+=diagram(s,o)
 return z
}
const aliases=Array(N).fill('').concat(('H2O 蒸馏水|HCl 盐酸|H2SO4 硫酸|CH3COOH 醋酸|氢氧化钠 烧碱 火碱 苛性钠|氢氧化钾|Ca(OH)2 氢氧化钙 熟石灰|CO2|醋酸|硬水|NaCl 食盐|Na2CO3 纯碱 苏打|NaHCO3 碳酸氢钠|Na2SO4|NaNO3|CH3COONa|KCl|KBr|KI|K2SO4|K2CO3|KNO3|KSCN|NaHSO4|KAl(SO4)2 明矾|CaCl2|MgCl2|MgSO4|BaCl2|Ba(NO3)2|AgNO3|AlCl3|Al2(SO4)3|NH4Cl|(NH4)2SO4|LiCl|Ca(NO3)2|Mg(NO3)2|CuSO4 胆矾|CuCl2|Cu(NO3)2|FeSO4|FeCl2|FeCl3|Fe2(SO4)3|Fe(NO3)3|ZnCl2|ZnSO4|Zn(NO3)2|Fe 铁粉|Zn 锌粒|Cu 铜丝|Ag|Mg 镁条|Al 铝箔|CuO|Fe2O3 铁锈|MgO|Al2O3|CaCO3 石灰石|SiO2 二氧化硅|C|C|NaCl|NaCl|CaCO3|CO2|O2|N2|He|紫色石蕊|无色酚酞|甲基橙|溴麝香草酚蓝|甘蓝汁|碘水 I2|紫色素|淀粉|鸡蛋清|C6H12O6|C12H22O11|C2H5OH 酒精|甘油 丙三醇|油脂|肥皂').split('|'))
const refs=[
 ['人教社 · 九年级化学上册实验与常用仪器','https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250821.shtml'],
 ['人教社 · 九年级化学下册实验活动','https://www.pep.com.cn/products/jc/jks/201510/t20151026_1250892.shtml'],
 ['人教社 · 高中必修实验活动说明','https://www.pep.com.cn/xw/zt/px/2019/huaxue/jiangyi/201906/P020190617393723606850.pdf'],
 ['英国皇家化学会 · 阴阳离子检验','https://edu.rsc.org/experiments/testing-salts-for-anions-and-cations/464.article'],
 ['英国皇家化学会 · 卤化银沉淀颜色','https://edu.rsc.org/experiments/silver-and-lead-halides/1770.article']
]
Lab.add({id:'chemstudio',sub:'chem',editor:true,manual:true,title:'教材化学搭建台',ask:'自选仪器和试剂，观察反应与分离',height:462,
 hint:'点试剂后点容器，或直接拖入。转移和接管时，从源拖向接收端。点底部「加入」可重复加样。点「读数」再点器皿看成分。原有精细碳酸平衡在自由化学实验台。',
 pattern:/离子|铁|氧化|还原|金属|盐|溶液|酸碱|中和|滴定|碳酸|二氧化碳|水解|化学实验|过滤|分离|提纯|净化|有机|淀粉|蛋白质|硬水|质量守恒|焰色|电解质|沉淀|配制|除杂|蒸馏|指示剂|铝|铜|溶解性|溶解度|化学式|蒸发|混合物|化学方程式|化学变化/,
 cases,refs,init:()=>begin(),pointer,draw(s){
 let o=sel(s),eq=s.eq.slice(-2)
 return {kit,kitGroups,aliases,svg:drawScene(s),height:s.plot&&o?608:462,read:data(s,o),note:note(s,o),controls:controls(s,o),status:s.msg,
 formula:eq.length?'\\small\\begin{gathered}'+eq.map(t=>'\\mathrm{'+t+'}').join('\\\\')+'\\end{gathered}':''}
 },tick,drop,action,change})
})()

