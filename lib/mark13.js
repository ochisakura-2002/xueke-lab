'use strict'
// Local, deterministic evidence matching. No requests or persistence.
window.Arts13=(()=>{
 const base=x=>String(x||'').normalize('NFKC').toLowerCase()
 const clean=x=>base(x).replace(/[\s\[\]<>。.,、:;!?·“”‘’"'()《》「」『』——/|]/g,'')
 const classes=[
  '不能|没法|不可以|不得|不允许|无法','未达成|没达成|没签订|未签订|没签|未签|没有签订|没有达成','二选一|只能选一种|只能选择一种|只能选一个|选其中之一|任选其一|只能主张其一|只能选其一','违约|违反合同|违反了合同|没履行合同|不履行合同|未按约定履行',
  '依赖|依靠|过于倚赖|倚赖|全靠|只靠|全指望','独立思考|自己动脑筋|独自思考|独立动脑|自己动脑|自己想一想|先自己想|自行思考|自己思考|自主思考','核实|交叉验证|核验|核查|查验|查证|辨别真伪|查资料确认|核对','生动|直观|看得懂|一目了然|看得明白','共享|分享|共同使用|一起用|都能用','教育公平|平等受教育|教育机会均等|教育机会更均等|缩小教育差距|缩小城乡教育差距','平台|网站|网络课堂','科技|技术手段|人工智能|ai工具','影响|妨碍|阻碍|阻挡','削弱|变弱|弱化|减弱|退化|下降了','思考|动脑|动脑筋',
  '诚实|老实|诚信|诚实守信','如实|实话实说|说实话|讲清楚|说清楚','损失|受损|吃亏','使用过|用过','七天|七日|7日|7天','完好|没有破损|没破损|没有损坏|无损坏|无损','经营者|店家|商家|卖家|店主','权利|合法权利','提高|提升|增强了|变高|增进','保护|守护|保障','遵守|遵循|恪守','法律|法律规定','维护|捍卫','协商|商量|商谈','制定|制订','宣传|宣讲','权利和义务|权利与义务','人民群众|老百姓|民众','宪法|国家根本大法','最高法律效力|法律效力最高|法律效力最大','根本法|根本大法','国家主席|中华人民共和国主席','人大|全国人民代表大会|人民代表大会','相统一|统一起来|一致的',
  '水汽|水蒸气|水蒸汽','裂隙|缝隙|裂缝|岩缝|石缝|裂口','上升|向上运动|往上走|向上走|向上流动|往上升|向上升|往上冒|向上冒|升上来|上移','地下|地底下|地底|地下深处|地层深处','遇冷|变冷|冷却|受冷|碰到冷空气|遇到冷空气','凝结|液化|凝成|凝聚|凝为|凝集','雾|白雾|雾气','降水|雨水|下雨','补给|补充|补水|提供水分|水分来源','气温|空气温度','太阳辐射|太阳光照射|日照辐射','人口稠密|人多地少|人口密集','交通便利|交通便捷|交通方便|交通条件好|交通发达','干旱|缺水干燥','水土流失|水土流失严重','较少|偏少|很少','增多|增加|变多','减少|减小|变少','加快|加速','发展|进步发展','促进|推动|推进|带动','由于|因为|缘于','导致|造成|引起','另外|此外','体现|反映|表现|展现|说明了','象征|寓意','对比|形成对照|反差','拟人|人格化|当作人来写','形象|活灵活现','感情|情感','喜爱|热爱|喜欢','思念|思乡之情|怀念|想念','赞美|赞扬|赞颂|歌颂','表现出|表达了|表明了','说明|表明','有利于|利于|有助于','加强|强化|增强','人民|百姓','统一|一统','对外开放|向外开放','引进|引入','交流|交往','自己|自身','评价|评判','认识|认清|了解','收获|获得','增加收入|增收|收入增加','资源|学习资源','教育|教学教育','国家|我国'
 ]
 const map=Object.create(null)
 for(const group of classes){const a=group.split('|');for(const s of a)map[s]=a[0]}
 const re=new RegExp(Object.keys(map).sort((a,b)=>b.length-a.length).join('|'),'g')
 const norm=s=>clean(s).replace(re,m=>map[m])
 const neg=/^(?:不|没|未|无|禁止|拒绝|缺少|非|勿|防止|避免|反对|切忌|错误|否认)/
 const before=/(?:不应当|不应该|不可能|没有|完全不|不该|并非|不是|不必|不许|不能|无须|无需|不须|不|没|未|无|否认|反对|禁止|拒绝)(?:太|再|会|应当|应该|应|需|要|去|是|有|能|可以|进行|建议|需要|值得|愿意|用|想|让|直接|继续|主张)?$/
 function affirmed(s,t,allow){
  if(!t)return false
  for(let i=s.indexOf(t);i>=0;i=s.indexOf(t,i+1)){
   const pre=s.slice(Math.max(i-8,0),i),tail=s.slice(i+t.length,i+t.length+9)
   if(/^(?:是错误的|是错的|是错误观点|说法错误|这一说法错误|这个说法不对)/.test(tail))continue
   if(allow||neg.test(t)||!before.test(pre)||/(?:不能不|不得不|并非不|并不是不)$/.test(pre))return true
  }
  return false
 }
 function listOnly(text){
  const a=base(text).trim().split(/[\s、,/;。|+]+/).filter(Boolean)
  return a.length>=3&&a.every(s=>s.length<=6)&&!/(因为|所以|通过|引起|影响了|造成|促进了|导致|从而|有利于|为了|是|应当|需要|必须|可以|使得|才能|进而|应把|得以|使其|寓意|同音|谐音)/.test(text)
 }
 function semantic(p,text){
  const s=clean(text).replace(/[→➡⇒\-]/g,''), n=norm(text)
  const asserted=text.replace(/(?:不能从材料推断|不得把|不得直接断言|删除“)[^。；！？\n”]*/g,'')
  if((p.reject||[]).some(t=>affirmed(clean(asserted),clean(t))||affirmed(norm(asserted),norm(t))))return false
  if(p.label==='倾听他人评价'&&/(?:不该|不应当|不应该|不必|不用|不需要|拒绝|没必要|不要|不能|不应|不)(?:去|再)?(?:听取|听从|听|在意|看|接受|考虑|相信|理会|理睬)(?:任何)?(?:别人|朋友|同学|家人|老师|他人)/.test(s))return false
  if(p.label==='客观分析、合理采纳'&&/(?:全部|全盘|一概|盲目)(?:采纳|接受|听从)|照单全收/.test(s)&&!/(?:不能|不可|不要|不应|不能够|不要去|避免)(?:全盘|全部|一概|盲目|照单全收)/.test(s))return false
  if(p.label==='明确违约方'&&/甲(?:方)?(?:并)?(?:不|没|未)(?:有|构成)?违约/.test(n))return false
  if(p.label==='资源共享与公平'&&/(?:破坏|损害|削弱|妨碍|不利于|阻碍)教育公平/.test(s))return false
  if(p.label==='热力上升过程'&&/下沉|下降|向下运动/.test(s)&&!/上升|向上|上移/.test(s))return false
  const dump=listOnly(text)
  return p.groups13.some(path=>{
   if(path.length>=2&&dump)return false
   const hasNeg=path.some(group=>group.some(a=>neg.test(a)&&s.includes(clean(a))))
   // Keep multi-part evidence near one another on long answers.
   function applies(raw,normalized){
    return path.every(group=>group.some(a=>affirmed(raw,clean(a),hasNeg)||affirmed(normalized,norm(a),hasNeg)))
   }
   if(s.length<185||path.length===1)return applies(s,n)
   for(let i=0;i<s.length;i+=68){let part=s.slice(i,i+185);if(applies(part,norm(part)))return true}
   return false
  })
 }
 function similar(p,text){
  const t=p.any[0],raw=clean(text),a=clean(t)
  if(raw===a||base(text).split(/[。！？;\n]/).some(s=>clean(s)===a||clean(s).startsWith(a)))return true
  const n=norm(text),b=norm(t)
  if(raw.includes(a)||n.includes(b))return affirmed(raw,a)||affirmed(n,b)
  if(b.length<4||n.length<3||listOnly(text))return false
  if((b.includes('半坡')&&b.includes('黄河')&&/半坡.{0,5}长江/.test(n))||(b.includes('河姆渡')&&b.includes('长江')&&/河姆渡.{0,5}黄河/.test(n)))return false
  const digits=b.match(/\d+(?:\.\d+)?/g)||[]
  if(digits.some(d=>!n.includes(d)))return false
  const grams=new Set()
  for(let i=1;i<b.length;i++)grams.add(b.slice(i-1,i+1))
  let hits=0,denied=0
  for(const g of grams){
   if(affirmed(n,g))hits++
   else if(n.includes(g))denied++
  }
  if(denied&&!/不|没|未|无|拒绝|反对|禁止|否认/.test(b))return false
  if(/不|没|未|无|禁止|拒绝/.test(b)&&!(/不|没|未|无|禁止|拒绝|避免|勿|杜绝|切忌|防止/.test(n)))return false
  return hits>=Math.max(3,Math.ceil(grams.size*(b.length<7?.7:b.length<14?.51:.43)))
 }
 function exact(p,text){
  const line=base(text.split('\n每空')[0].replace(/[①-⑳]/g,' ')).replace(/\(\d+\)|(?:^|[\s，,;；])\d+[.、]/g,' ')
  const whole=clean(line),goal=p.lines13.map(clean)
  if(whole===goal.join('')||(p.alt13||[]).some(s=>clean(s)===whole))return true
  const parts=line.split(/[\s,。?!、;/|]+/).map(clean).filter(Boolean)
  if(parts.length===goal.length)return parts[p.order13]===goal[p.order13]
  if(goal.length===1)return clean(line.split('。')[0])===goal[0]
  if(whole.length===goal.join('').length){let k=goal.slice(0,p.order13).join('').length;return whole.slice(k,k+goal[p.order13].length)===goal[p.order13]}
  return parts.length<goal.length&&parts[p.order13]===goal[p.order13]
 }
 function pause(p,text){
  const items=base(text.split('。')[0]).split(/[/|。;，,、\s]+/).map(clean).filter(Boolean)
  const left=clean(p.left13.join('')),right=clean(p.right13.join(''))
  if(items.length>p.left13.length+p.right13.length||items.join('')!==left+right)return false
  return items.some((_,i)=>items.slice(0,i+1).join('')===left)
 }
 function essay(p,text){
  const s=clean(text),n=s.length
  if(n<30||new Set(s).size<Math.min(84,n*.27)||listOnly(text))return false
  const varied=new Set(text.split(/[，,。；;！!\n]+/).map(clean).filter(a=>a.length>=6))
  switch(p.art13){
   case 'theme': return p.any.some(t=>s.includes(clean(t)))
   case 'evidence':return varied.size>=4&&/那天|曾经|一回|一天|当时|例如|比如|[一二三四五六七八九十百0-9]+(?:次|岁|年|月|日|天|米|小时|分钟)|[“「]|记得|那时|那一年|那一刻|看见|听见|说道|拿起|伸手|走进|老师|同学|父亲|母亲/.test(text)
   case 'turn':return varied.size>=4&&/于是|所以|因为|可是|却|后来|接着|首先|最后|开始|终于|原来|直到|从此|然而|但是|因而|由此|既然|因此|因此|正因|不仅|才明白|不仅|从而|只有|倘若|与其|反观|可见/.test(s)
   case 'structure':return text.split(/\n+/).filter(s=>clean(s).length>18).length>=3&&varied.size>=8&&/[。！？!?]([”」])?$/.test(text.trim())
   case 'size':return n>=p.min13&&varied.size>=12
   default:return null
  }
 }
 function match(p,text,rubric){
  if(!p.art13)return null
  if(!clean(text))return false
  switch(p.art13){
   case 'exact':return exact(p,text)
   case 'break':return pause(p,text)
   case 'semantic':return semantic(p,text)
   case 'similar':return similar(p,text)
   default:return essay(p,text)
  }
 }
 return {match}
})()


;
'use strict'
window.Stem13=(()=>{
 // Keep uppercase/lowercase distinctions, exponents and inequality signs intact.
 const aliases=[
  [/二氧化碳气体|二氧化碳/g,'CO2'],[/氧气/g,'O2'],[/氮气/g,'N2'],[/氢气/g,'H2'],
  [/氯化钠/g,'NaCl'],[/氢氧化钠/g,'NaOH'],[/碳酸钠|纯碱/g,'Na2CO3'],[/碳酸钙/g,'CaCO3'],[/二氧化硫/g,'SO2'],[/氢氧化钙/g,'Ca(OH)2'],[/氯化银/g,'AgCl'],
  [/根毛区/g,'成熟区'],[/有氧呼吸作用/g,'有氧呼吸'],[/共同进化/g,'协同进化'],[/神经元/g,'神经细胞'],
  [/非特异性免疫|先天性免疫/g,'非特异免疫'],[/特异性免疫|适应性免疫/g,'特异免疫'],
  [/非条件反射|简单反射/g,'非条件反射'],[/复杂反射/g,'条件反射'],
  [/植物种类|物种种类/g,'物种'],[/遗传多样性/g,'基因多样性'],[/土著|本土|本地|当地/g,'乡土'],
  [/环境的影响/g,'环境影响'],
  [/蒸腾作用/g,'蒸腾'],[/分泌出/g,'分泌'],[/对照组/g,'对照'],
  [/静止不动/g,'静止'],[/保持不变|维持不变|无变化|没有变化|没变化|未改变|不改变|不发生改变|无改变/g,'不变'],
  [/不可能|不可以|没法|无法|不能够/g,'不能'],[/有可能/g,'可能'],[/能够/g,'能'],[/不可行/g,'不可行'],
  [/并不是|并非|并不属于/g,'不是'],[/不相等|不一样|不同于/g,'不等'],[/没有|不存在/g,'无'],
  [/无关条件|无关因素|无关变量/g,'无关变量'],
  [/光照的强弱|光照的强度|光的强度|光强度|光的强弱|光照强弱/g,'光照强度'],
  [/偶然因素的影响|偶然因素影响/g,'偶然性'],[/随机误差/g,'偶然误差'],[/运动得越来越快|运动变快/g,'运动加快'],
  [/增多|增加|变多|增大|升高|上升|提高|变大|变高/g,'增大'],[/降低|变低|下降|减小|变小|缩小|减少|变少|减低/g,'减小'],
  [/高于|超过|多于|大于/g,'>'],[/小于|低于|少于|低过/g,'<'],[/等于|相等/g,'='],
  [/获得的/g,'获得'],[/因此|从而|因而|使得|导致|所以|从而使/g,'使'],
  [/促进了|促进/g,'促进'],[/阻碍|抑制/g,'抑制'],[/减慢速度/g,'减慢'],
  [/影响到/g,'影响'],[/适当的/g,'适当'],[/个体数量|个体数目/g,'个体数'],[/速率加快/g,'速率增大'],
  [/溶液由澄清变为浑浊|变混浊|变得浑浊/g,'变浑浊'],[/有气泡生成|有气泡产生|产生气泡|有气泡冒出|冒气泡|产生了气泡/g,'有气泡'],
  [/互相/g,'相互'],[/总计|共计/g,'共'],
  [/朝着/g,'向'],[/有利于/g,'利于'],[/有助于/g,'利于']
 ]
 const terms={
  '不能':['不','否','不行','不可以','不可能','不能','错误','无法判断','不能确定','不能据此判断'],
  '能':['是','可以','可','能','能做到','能确定'],'可以':['能','是','可','可以'],
  '是':['对','正确','是的','是','是这样'],'否':['不是','否','不正确','不对','错误'],'不是':['否','不是','不属于'],
  '无':['没有','无','无此现象'],'有':['存在','有'],'无影响':['没有影响','无影响','不受影响','不影响','没有变化'],
  '正确':['是','对','正确'],'错误':['不对','错','否','错误','不正确'],
  '反射':['光的反射','反射现象'],'折射':['光的折射','折射现象'],'虚':['虚像'],'实':['实像'],'倒':['倒立'],
  '串':['串联'],'并':['并联'],'凸':['凸透镜'],'正':['正电'],'负':['负电'],
  '上':['向上','上方'],'下':['向下','下方'],'左':['向左','左边','左侧','左移'],'右':['向右','右边','右侧','右移'],
  '内':['内能'],'电':['电能'],'热':['热能'],'化学':['化学能','化学变化'],'物理':['物理变化'],
  '被子':['被子植物'],'脊椎':['脊椎动物'],'生态因素':['生态因子'],'基因':['遗传','基因多样性'],
  '物种':['物种多样性'],'卵细胞':['卵子'],'辅助性T细胞':['辅助T细胞'],'非特异':['非特异性','非特异性免疫'],
  '特异性':['特异免疫','特异性免疫'],'神经':['神经调节'],'激素':['激素调节'],'人工选择':['人工选育'],
  '传出':['传出神经'],'就地保护':['原地保护'],'自由扩散':['简单扩散'],'微量':['微量元素'],'膈':['膈肌'],
  '叶绿体':['叶绿体'],'增大':['变大','增加','增多','升高','提高'],'减小':['变小','降低','减少'],'变大':['增大'],
  '顺时针':['顺时针方向'],'逆时针':['逆时针方向'],'大':['较大','更大'],'小':['较小','更小'],'同':['相同','同种'],
  '空集':['∅','φ','{}'],'Aa':['aA'],'不重不漏':['不漏不重','没有遗漏和重复','不重复不遗漏'],
  '平行':['∥','平行'],'垂直':['⊥','垂直'],'相等':['等于','一样','相同'],'聚变':['核聚变'],
  'NaCl':['氯化钠'],'Fe':['铁'],'Ag':['银'],'Cu':['铜'],'铁':['Fe'],'铜':['Cu'],'氧':['氧元素'],
  '稳定':['稳定性强','稳定性好'],'受精卵':['合子'],'金属':['金属材料'],'二力平衡':['二力平衡条件'],
  'B':['选B'],'C':['选C'],'A':['选A'],'D':['选D']
 }
 const sup=/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g
 const strip=s=>String(s??'').replace(/\u00a0/g,' ').replace(/\r/g,'').trim()
 function notation(s,chem=false){
  s=strip(s)
  if(!chem)s=s.replace(sup,t=>'^'+t.normalize('NFKC'))
  else s=s.replace(/10([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_,t)=>'10^'+t.normalize('NFKC'))
  s=s.replace(/(\d{1,3})\s*分[）)]/g,'$1分)').replace(/\$|\\(?:left|right|displaystyle)\b|\\(?:quad|quad|,|;|!| )/g,'').normalize('NFKC').replace(/\s+/g,'')
   .replace(/[−–﹣]/g,'-').replace(/[×·⋅]/g,'*').replace(/[÷∕⁄]/g,'/').replace(/[∶：]/g,':').replace(/[﹤＜]/g,'<').replace(/[﹥＞]/g,'>')
   .replace(/(?:\\times|\\cdot)/g,'*').replace(/\\div/g,'/').replace(/\\geq?|>=/g,'≥').replace(/\\leq?|<=/g,'≤').replace(/\\ne(?:q)?|!=/g,'≠')
   .replace(/\\pm/g,'±').replace(/\\pi|pi\b/g,'π').replace(/\\mu/g,'μ').replace(/\\tau/g,'τ').replace(/\\theta/g,'θ').replace(/\\alpha/g,'α').replace(/\\beta/g,'β').replace(/\\Delta/g,'Δ').replace(/\\rho/g,'ρ').replace(/\\omega/g,'ω')
   .replace(/\\angle/g,'∠').replace(/\\triangle/g,'△').replace(/\\perp/g,'⊥').replace(/\\parallel/g,'∥').replace(/\\cong/g,'≌').replace(/\\sim/g,'∽').replace(/\\cup/g,'∪').replace(/\\infty/g,'∞')
   .replace(/\\%/g,'%').replace(/\\sqrt\[3\]/g,'∛').replace(/\\sqrt|sqrt|根号/g,'√').replace(/\^?\\circ/g,'°')
   .replace(/\\(?:dfrac|tfrac)/g,'\\frac').replace(/\\(sin|cos|tan|ln|log)/g,'$1').replace(/\\(mathrm|text)\{([^{}]*)\}/g,'$2')
  for(let i=0;i<7&&s.includes('\\frac');i++){
   const a=s
   s=s.replace(/\\frac(?:\{([^{}]+)\}|(√?[\dA-Za-zπ]))(?:\{([^{}]+)\}|(√?[\dA-Za-zπ]))/g,(_,a,b,c,d)=>'(('+ (a||b) +')/('+(c||d)+'))')
   if(a===s)break
  }
  return s.replace(/_\{?([A-Za-z0-9]+)\}?/g,'$1').replace(/\^\{?([+\-]?\d+)\}(?!\d)/g,'^$1').replace(/\{/g,'(').replace(/\}/g,')')
   .replace(/(\d)×10\^/g,'$1*10^').replace(/\\rightarrow|\\to|->/g,'→').replace(/\\cdot/g,'*').replace(/\\approx/g,'≈')
 }
 const phrase=v=>{let s=v;for(const [k,w]of aliases)s=s.replace(k,w);return s}
 const tiny=x=>x.replace(/[，。、；\s,;:：!?？!]/g,'')
 const neg=s=>/无|不|非|没|未|否|错误|无法/.test(s.replace(/不变|不同物|不断/g,''))
 const opposed=[['增加','减小'],['增大','减小'],['<','>'],['正向','反向'],['氧化','还原'],['负极','正极'],['抑制','促进'],['向左','向右'],['向上','向下'],['吸热','放热'],['隐性','显性'],['加快','减慢'],['高于','低于'],['父本','母本'],['断开','闭合'],['吸收','释放'],['减弱','增强'],['成立','错误']]
 function contradiction(a,b){
  if(neg(a)!==neg(b))return true
  for(const [x,y]of opposed)if(a.includes(x)&&!a.includes(y)&&b.includes(y)||a.includes(y)&&!a.includes(x)&&b.includes(x))return true
  return false
 }
 function overlap(a,b){
  if(a.length<5||b.length<4||contradiction(a,b))return false
  const grams=x=>{let t=new Set();for(let i=1;i<x.length;i++)t.add(x.slice(i-1,i+1));return t}
  const x=grams(a),y=grams(b)
  let common=0
  for(const v of x)if(y.has(v))common++
  return common>=3&&common/x.size>=.65&&common/y.size>=.42
 }
 // Parse a small school algebra grammar locally, with no evaluation of JavaScript.
 // Numeric probes are only a heuristic for equivalent forms in questions flagged for review.
 function evaluate(s,seed){
  const a=s.match(/(?:\d+(?:\.\d+)?|\.\d+)(?:[Ee][-+]?\d+)?|sin|cos|tan|ln|log|[a-zA-Zα-ωΑ-Ω]\d*|./g)||[]
  if(a.length>130||!a.length)return NaN
  let j=0
  const eat=k=>a[j]===k&&(j++,true)
  function atom(){
   const x=a[j++]
   if(x==='('||x==='['){
    let v=add()
    return eat(x==='('?')':']')?v:NaN
   }
   if(x==='√'||x==='∛'){let v=atom();return x==='√'?Math.sqrt(v):Math.cbrt(v)}
   if(x==='π')return Math.PI
   if(x==='ln'||x==='log')return (x==='ln'?Math.log:Math.log10)(atom())
   if(['sin','cos','tan'].includes(x))return Math[x](atom())
   if(/^[a-zA-Zα-ωΑ-Ω]\d*$/.test(x||'')){
    if(seed==null)return NaN
    let v=seed*131+17
    for(const c of x)v=(v*73+c.charCodeAt(0))%9967
    return (x==='n'||x==='m'?2+v%5:0.25+v%823/297)+(seed%3)*.012
   }
   if(!x||!/[0-9]/.test(x))return NaN
   return +x
  }
  function power(){
   if(eat('-'))return -power()
   if(eat('+'))return power()
   let v=atom()
   while(eat('%')||eat('°'))v*=a[j-1]==='%'?.01:Math.PI/180
   if(eat('^')){
    const e=power()
    if(!Number.isFinite(v)||!Number.isFinite(e)||Math.abs(e)>308||v===0&&e<=0)return NaN
    v=v**e
   }
   return Number.isFinite(v)?v:NaN
  }
  function product(){
   let v=power()
   while(j<a.length){
    const x=a[j]
    if(x==='*'||x==='/'||x===':')j++
    else if(!/^[a-zA-Zα-ωΑ-Ω√∛(\[]/.test(x))break
    const y=power()
    if(!Number.isFinite(y))return NaN
    v=x==='/'||x===':'?v/y:v*y
   }
   return v
  }
  function add(){let v=product();while(eat('+')||eat('-')){const sign=a[j-1]==='-'?-1:1;v+=sign*product()}return v}
  const v=add()
  return j===a.length&&Number.isFinite(v)?v:NaN
 }
 // Normalize common physical dimensions. A stated incompatible unit fails the mark.
 const units=new Map()
 function group(d,s){
  for(let [names,scale] of Object.entries(s))for(const n of names.split('|'))units.set(n,[d,scale])
 }
 group('length',{'米|m|公尺':1,'千米|km|公里':1000,'分米|dm':.1,'厘米|cm':.01,'毫米|mm':.001,'微米|μm':1e-6,'纳米|nm':1e-9})
 group('area',{'平方米|m^2|m2':1,'平方分米|dm^2|dm2':.01,'平方厘米|cm^2|cm2':1e-4,'平方毫米|mm^2|mm2':1e-6,'公顷|ha':1e4,'平方千米|km^2|km2':1e6})
 group('volume',{'立方米|m^3|m3':1,'立方分米|dm^3|dm3|升|L':.001,'立方厘米|cm^3|cm3|毫升|mL':1e-6,'立方毫米|mm^3|mm3':1e-9})
 group('mass',{'千克|kg|公斤':1,'克|g':.001,'毫克|mg':1e-6,'吨|t':1000,'万吨':1e7})
 group('time',{'秒|s':1,'分|分钟|min':60,'小时|h|时':3600,'毫秒|ms':.001,'天|日':86400})
 group('speed',{'m/s|米每秒|米/秒':1,'km/h|千米每小时|千米/小时':1/3.6,'cm/s|厘米每秒':.01})
 group('accel',{'m/s^2|米每二次方秒|米每平方秒|m/s2':1,'cm/s^2':.01})
 group('energy',{'焦|焦耳|J|N*m':1,'千焦|千焦耳|kJ':1000,'MJ':1e6,'千瓦时|度电|kWh|kW*h':3600000})
 group('pressure',{'帕|帕斯卡|Pa|N/m^2':1,'千帕|kPa':1000,'MPa|兆帕':1e6})
 group('force',{'牛顿|牛|N':1,'kN|千牛':1000})
 group('momentum',{'牛秒|N*s|Ns|kg*m/s':1})
 group('density',{'kg/m^3|kg/m3|千克每立方米':1,'g/cm^3|g/cm3|克每立方厘米|g/mL':1000})
 group('power',{'W|瓦|瓦特':1,'kW|千瓦':1000,'MW|兆瓦':1e6})
 group('charge',{'C|库仑|库':1,'毫库|mC':.001})
 group('current',{'安培|安|A':1,'mA|毫安':.001,'μA|微安':1e-6})
 group('voltage',{'V|伏|伏特':1,'mV|毫伏':.001,'kV|千伏':1000})
 group('resistance',{'Ω|欧姆|欧':1,'kΩ|千欧':1000,'MΩ|兆欧':1e6})
 group('amt',{'mol|摩尔':1,'mmol|毫摩尔':.001})
 group('conc',{'mol/L|摩尔每升':1,'mmol/L|毫摩尔每升':.001})
 group('money',{'元':1,'万元':1e4,'角':.1})
 group('temperature',{'摄氏度|°C':1})
 group('frequency',{'Hz|赫兹':1,'kHz|千赫':1000})
 for(const s of '人 个 次 块 只 种 份 组 台 套 株 根 项 本 天数 层 圈 米/分 步 分钟数 美元 %点 斤 场 支 颗 粒 包 倍 箱 折'.split(' '))units.set(s,[s,1])
 const suffix=[...units.keys()].sort((a,b)=>b.length-a.length)
 function quantity(s){
  s=s.replace(/^(?:约为|约等于|约|等于|为|≈|=|答案|结果|选择|解为|得|可得|所以|则)+/,'')
  s=s.replace(/度$/,'°').replace(/^负(?=[\d.])/,'-')
  if(/^[=]/.test(s))s=s.slice(1)
  if(!s||s.length>160)return null
  const n=evaluate(s)
  if(Number.isFinite(n))return {v:n,d:'',factor:1,raw:n}
  for(const u of suffix)if(s.endsWith(u)){
   const v=evaluate(s.slice(0,-u.length))
   if(Number.isFinite(v)){
    const [d,factor]=units.get(u)
    return {v:v*factor,d,factor,raw:v}
   }
  }
  return null
 }
 const close=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=Math.max(1e-10*Math.max(Math.abs(x),Math.abs(y)),1e-35)
 function sameQuantity(a,b){
  const x=quantity(a),y=quantity(b)
  if(!x||!y)return false
  if(x.d&&y.d)return x.d===y.d&&close(x.v,y.v)
  if(!x.d&&y.d&&!['个','人','次','份','种','倍','块','本','组','只','项','台','层','分'].includes(y.d))return false
  return close(x.raw,y.raw)
 }

 function algebra(a,b){
  if(!a||!b||a.length>140||b.length>140)return false
  if(a===b||sameQuantity(a,b))return true
  if(/[^\sa-zA-Zα-ωΑ-Ω0-9π.√∛()+^*/\[\]:%°−-]/.test(a+b))return false
  if(quantity(a)||quantity(b))return false
  const vars=s=>[...new Set((s.replace(/sin|cos|ln|log/g,'').match(/[a-zA-Zα-ωΑ-Ω]\d*/g)||[]).filter(x=>x!=='π'))].sort().join(':')
  const v=vars(a)
  if(!v||v!==vars(b))return false
  for(let i=3;i<10;i++)if(!close(evaluate(a,i),evaluate(b,i)))return false
  return true
 }
 function equation(a,b){
  if(a===b)return true
  const aa=a.split('='),bb=b.split('=')
  if(aa.some(x=>!x)||bb.some(x=>!x))return false
  if(aa.length===1&&bb.length===1)return algebra(a,b)
  const val1=aa.at(-1), val2=bb.at(-1)
  if(bb.length>1&&bb.slice(0,-1).some(t=>{
   const x=quantity(t),y=quantity(val2)
   return x&&y&&!(x.d&&y.d?sameQuantity(t,val2):close(x.raw,y.raw))
  }))return false
  if(aa.length>1&&bb.length>1){
   if(aa[0]===bb[0]&&algebra(val1,val2))return true
   if(algebra(aa[0],val2)&&algebra(val1,bb[0]))return true
   if(aa.length===2&&bb.length===2&&/[a-zA-Z]/.test(aa[0]+val1)&&/[a-zA-Z]/.test(bb[0]+val2)){
    const f='('+aa[0]+')-('+val1+')',g='('+bb[0]+')-('+val2+')'
    if(algebra(f,g)||algebra(f,'-('+g+')'))return true
   }
   if(!quantity(aa[0])&&/^[A-Za-z][a-zA-Z0-9]*$/.test(aa[0])&&/^[A-Za-z][a-zA-Z0-9]*$/.test(bb[0]))return false
  }
  if(/[<>≥≤≠]/.test(a+b))return false
  return algebra(val1,val2)
 }
 function formula(a,b){
  const sides=s=>s.replace(/\(\(([a-zA-Zαρ])\)\/\(([a-zA-Zαρ])\)\)/g,'$1/$2').split('=')
  const diff=s=>{
   const t=sides(s)
   if(t.length!==2||!t.every(x=>/^[A-Za-zαρ]+\*?[A-Za-zαρ]*(?:\/[A-Za-zαρ]+)?$/.test(x)))return ''
   const [n,d]=t[0].split('/'),[m,e]=t[1].split('/')
   return n+(e?'*'+e:'')+'-'+m+(d?'*'+d:'')
  }
  const f=diff(a),g=diff(b)
  return b.includes('=')&&(equation(a,b)||!!f&&!!g&&(algebra(f,g)||algebra(f,'-('+g+')')))
 }
 function interval(s){
  let m=s.match(/^([[(])([^,]+),([^,]+)([)\]])$/)
  if(m)return [m[2],m[1]==='('?'<' :'≤',m[4]===')'?'<':'≤',m[3]]
  m=s.match(/^([^<≤]+)([<≤])[A-Za-z]([<≤])(.+)$/)
  if(m)return m.slice(1)
  m=s.match(/^([^>≥]+)([>≥])[A-Za-z]([>≥])(.+)$/)
  if(m)return [m[4],m[3]==='>'?'<':'≤',m[2]==='>'?'<':'≤',m[1]]
  return null
 }
 function mathMatch(a,b){
  if(a===b)return true
  if(!a||!b)return false
  if((a.match(/[,]/g)||[]).length===1&&(b.match(/[,]/g)||[]).length===1&&a.startsWith('(')&&b.startsWith('(')&&a.endsWith(')')&&b.endsWith(')')){
   const x=a.slice(1,-1).split(','),y=b.slice(1,-1).split(',')
   return x.every((v,i)=>algebra(v,y[i]))
  }
  const i=interval(a),j=interval(b)
  if(i&&j)return i[1]===j[1]&&i[2]===j[2]&&algebra(i[0],j[0])&&algebra(i[3],j[3])
  let l=a.match(/^(.+?)([≤≥<>])(.+)$/),r=b.match(/^(.+?)([≤≥<>])(.+)$/)
  if(l&&r){
   if(l[2]===r[2])return algebra(l[1],r[1])&&algebra(l[3],r[3])
   return {'≤':'≥','≥':'≤','>':'<','<':'>'}[l[2]]===r[2]&&algebra(l[1],r[3])&&algebra(l[3],r[1])
  }
  return equation(a,b)
 }
 function normalizeReaction(s){
  // Do not fold ion signs into the separator before splitting reactants.
  if(!/[→=⇌]/.test(s))return ''
  const arrow=s.includes('⇌')?'⇌':'→'
  const v=s.replace(/（[^）]*）|\([^()]*[\u4e00-\u9fa5]+[^()]*\)/g,'').replace(/^(?:探究[一二三]|反应式为|方程式为|化学方程式为|化学反应式为|离子方程式为)/,'').replace(/==+/g,'=').split(/[→=⇌]/)
  if(v.length!==2||v.some(q=>!q||!/^[a-zA-Z\d+\-.*()\[\]↑↓]+$/.test(q)))return ''
  // Keep physical state markers. A different coefficient is a different result.
  return v.map(t=>t.replace(/\+\+/g,'+;').replace(/\+(?!;|$)/g,';').split(';').sort().join('|')).join(arrow)
 }
 function simplify(s){
  return s.replace(/^(?:[①②③④⑤⑥⑦⑧⑨⑩]|[一二三四五六七八九十]、|第[一二三四五六七八九十\d]+[小题问]+[:：]?|解[:：]|答[:：]|答案[:：]|所以|因此|则|故|解得|可得|约为|约等于|约|最后|为|选|例如|比如|即)+/,'').replace(/[。;；.?？]$/,'')
 }
 function segments(raw,chem){
  // Remove item numbers only at clause boundaries. Never discard a coordinate or interval.
  const src=strip(raw).replace(/([ⅠⅡ])(?=[（(]\d+)/g,'')
   .replace(/,\s*\\\s*(?=[a-zA-Z]=)/g,';')
   .replace(/([\d$])\s*或\s*(?=\$?[xy]\s*[-+=])/g,'$1;')
   .replace(/^\s*向上(?=\d)/,'向上;').replace(/拓展选/,'选')
   .replace(/第([一二三四五六])问与第([一二三四五六])问均为\s*(\$[^$]+\$)/,'第$1问$3;第$2问$3')
   .replace(/依次为\s*\$([\d/.,]+)\$/g,(_,s)=>s.replace(/,/g,';'))
   .replace(/\$(\([\d.]+,[\d.]+\)(?:,\([\d.]+,[\d.]+\))+)\$/g,(_,s)=>s.replace(/\),\(/g,');('))
   .replace(/[（(](?:各|每(?:项|空|点|类|步|个))?\s*(\d+(?:\.\d+)?)\s*分[)）]/g,'').replace(/\\,/g,'')
   .replace(/(^|[\s,，。；;、])(?:[(（]\d{1,2}[)）]|[①-⑩])(?=[^，、。;；,\n])/g,'$1').replace(/([①-⑩])(?=[^，。；、,;\n①-⑩])/g,';')
  let result=[],chunk='',depth=0,tex=false
  const flush=()=>{if(chunk.trim()){let v=simplify(notation(chunk,chem));if(v)result.push(v)}chunk=''}
  for(const c of src.slice(0,9000)){
   if(c==='$')tex=!tex
   if('（([{'.includes(c))depth++
   if('）)]}'.includes(c))depth=Math.max(0,depth-1)
   if('。；;\n'.includes(c)||!depth&&!tex&&'，、,'.includes(c)){flush();depth=0}
   else chunk+=c
  }
  flush()
  return result.slice(0,120)
 }
 function textual(a,b,sub){
  if(!a||!b)return false
  if(a===b)return true
  if((terms[a]||[]).some(x=>notation(x,sub==='chem')===b))return true
  if(sub==='chem'){
   const x=normalizeReaction(a)
   if(x&&x===normalizeReaction(b)){
    const cond=a.match(/\(([^()]*[\u4e00-\u9fa5]+[^()]*)\)/g)||[]
    return cond.every(t=>b.includes(t.slice(1,-1))||b.includes(t.slice(1,-1).replace(/催化/g,'')))
   }
   if(/^[a-zA-Z0-9()+\[\]⇌=→↓↑.-]+$/.test(a)&&/[A-Z]/.test(a)&&!/[=→⇌]/.test(a))return false
  }
  if(/^[A-Za-z]{1,6}$/.test(a)&&/^[A-Za-z]+$/.test(b))return false
  if(/[A-Za-z]{2,}/.test(a)&&sub==='bio'&&/[a-zA-Z]{2,}/.test(b)&&!a.match(/[a-zA-Z]{2,}/g).every(k=>b.includes(k)))return false
  const x=phrase(a),y=phrase(b)
  if(x===y)return true
  if(/[\d=→<>≤≥∥⊥√]/.test(x+y))return false
  const v=x.replace(/(?:成|产生|提供|发生|构成|存在|形成)了/g,k=>k.slice(0,-1)).replace(/[的了]/g,'')
  const w=y.replace(/[的了]/g,'')
  if(v===w&&v)return true
  if(v.length<=2)return /^(?:是|为|选|选择|属于|保持|应填|答案是|方向|向)$/.test(w.slice(0,-v.length))&&w.endsWith(v)&&!neg(w.slice(0,-v.length))
  if(contradiction(v,w))return false
  if(w.includes(v)&&w.length<=v.length*3+1)return true
  return overlap(v,w)
 }
 function peel(s){
  const x=s.replace(/^(?:最后|可设|设|又|求得|得|解得|可取|可定为|答案是|答案为|即|为|所以|则|故|约|≈|结论是|是|共|应为|得到)+/,'')
  const y=x.match(/^(.*?)([+\-±√∛π(.\d][^，]*)$/)
  if(y&&(!y[1]||(/^[\u4e00-\u9fa5]+$/.test(y[1])&&!neg(y[1]))))return y[2]
  return x
 }
 function supports(x,y,sub,alone=false){
  const a=simplify(x),b=simplify(y)
  if(!a||!b)return false
  if(a===b)return true
  if(a.length>=4&&/[\u4e00-\u9fa5]/.test(a)&&b.includes(a)&&!contradiction(a,b))return true
  if(textual(a,b,sub))return true
  if(sub==='chem'&&(/[→⇌]/.test(a)||/^[a-zA-Z\d()+\-]+$/.test(a)&&/[A-Z]/.test(a)&&!/[0-9](?:g|J|L|Pa|K|N|mol|mL|kg)$/.test(a)))return false
  if(sub==='bio'&&/^[A-Za-z]+$/.test(a))return false
  if(/[\d√π=<>≤≥±∥⊥∽]/.test(a)){
   if(mathMatch(a,b))return true
   const x=peel(a),y=peel(b)
   if((x!==a||y!==b)&&!/[先从到后若在则第内外向比]|高于|低于|大于|小于/.test(a.slice(0,Math.max(0,a.length-x.length)))&&mathMatch(x,y))return true
   if(/^[^=\d]+.*=/.test(a)&&!/[<>≤≥]/.test(a)&&mathMatch(a.split('=').at(-1),y)&&!b.includes('='))return true
  }
  return false
 }
 function need(text,p){
  const src=notation(text).replace(/(?:\(\(([^\(\)]+)\)\/\(([^\(\)]+)\)\))/g,'$1/$2')
  const c=src.replace(/\*/g,'').replace(/[\s{}]/g,'')
  return p.need.some(group=>group.split('&').every(item=>{
   const norm=notation(item).replace(/\*/g,'').replace(/[\s{}]/g,'')
   let from=0
   while(from<c.length){
    const j=c.indexOf(norm,from)
    if(j<0)return false
    if(!/(?:并非|不|没有|错误|否定|不是|不能用)$/.test(c.slice(Math.max(0,j-4),j))&&!( /^\d/.test(norm)&&/[\d.]/.test(c[j-1]||''))&&!( /\d$/.test(norm)&&/[\d.]/.test(c[j+norm.length]||'')))return true
    from=j+1
   }
   return false
  }))
 }
 function hasTerm(text,term){
  const j=text.indexOf(term)
  return j>=0&&!/(?:并非|不是|不含有?|不能|没有|否定|缺少|不具备|不具有|不存在|未发生|未|无)$/.test(text.slice(Math.max(0,j-5),j))
 }
 const cache=new WeakMap()
 function process(r,text){
  const chem=r.subject==='chem',list=segments(text,chem),n=r.points.length
  let answers=new Map(),reserved=new Set()
  const complete=notation(text,chem)
  const pointRequests=r.points.filter(p=>!p.need)
  const ordered=r.ordered&&pointRequests.length===list.length&&list.length>1
  let next=0
  for(const p of r.points){
   if(p.need){answers.set(p,need(text,p));continue}
   let ok=false
   const target=notation(p.stem,chem)
   const exclusive=n===1&&quantity(target)&&list.length>1&&list.every(v=>quantity(v))&&list.some(v=>!sameQuantity(target,v))
   const matchAt=k=>{
    if(exclusive||!list[k]||reserved.has(k))return false
    if(p.formula)return formula(target,list[k])
    if(p.factor&&!/\)\*?\(/.test(list[k]))return false
    if(p.requireUnit&&!quantity(peel(list[k].split('=').at(-1)))?.d)return false
    if(supports(target,list[k],r.subject,n===1))return true
    if(list[k].startsWith('得到')&&supports(target,list[k].slice(2),r.subject))return true
    if(n===1&&list[k].includes('得到')&&supports(target,list[k].split('得到').at(-1),r.subject))return true
    if(p.alt?.some(s=>s.split('&').every(w=>s.includes('&')?hasTerm(list[k],notation(w,chem)):supports(notation(w,chem),list[k],r.subject))))return true
    return false
   }
   const options=ordered?[next]:list.map((v,j)=>j)
   next++
   for(let j of options)if(matchAt(j)){reserved.add(j);ok=true;break}
   if(!ok&&p.alt?.some(a=>a.includes('&')&&a.split('&').every(w=>hasTerm(complete,notation(w,chem))))&&!contradiction(phrase(target),phrase(complete)))ok=true
   if(!ok&&r.subject==='bio'&&p.alt?.some(a=>a.length>=3&&!a.includes('&')&&list.some(t=>hasTerm(t,a)&&!contradiction(phrase(a),phrase(t)))))ok=true
   answers.set(p,ok)
  }
  return answers
 }
 function match(point,text,rubric){
  if(!point?.stem)return null
  if(!text||!syntactic(text))return false
  if(!rubric?.points)return false
  const prev=cache.get(rubric)
  if(prev?.text===text&&prev.results.has(point))return prev.results.get(point)
  const results=process(rubric,text)
  cache.set(rubric,{text,results})
  return results.get(point)??false
 }
 const syntactic=text=>/[\u4e00-\u9fffA-Za-z0-9０-９①-⑩Ⅰ-Ⅻ∅∞φπ⊥∥√]/.test(text)
 return {match,evaluate,algebra}
})()


;
'use strict'
window.English13=(()=>{
 const raw=t=>String(t??'').normalize('NFKC').toLowerCase().replace(/[’‘ʼ]/g,"'").replace(/[^\S\n]+/g,' ').trim()
 const spell=t=>raw(t).replace(/\bcolour(s|ed|ful)?\b/g,'color$1').replace(/\bfavourite(s)?\b/g,'favorite$1').replace(/\bcentres?\b/g,w=>w.endsWith('s')?'centers':'center').replace(/\bmetres?\b/g,w=>w.endsWith('s')?'meters':'meter').replace(/\bkilometre(s)?\b/g,'kilometer$1').replace(/\bmaths\b/g,'math').replace(/\btheatre\b/g,'theater').replace(/\btravell(ing|er|ed)\b/g,'travel$1').replace(/\b(recogn|organ|real|special|apolog)is(e|ed|ing)\b/g,'$1iz$2').replace(/\bpractis(e|ed|ing)\b/g,'practic$1')
 const expand=t=>spell(t).replace(/\b(let)'s\b/g,'let us').replace(/\bwon't\b/g,'will not').replace(/\bcan't\b/g,'can not').replace(/\bcannot\b/g,'can not').replace(/\bshan't\b/g,'shall not').replace(/\baren't\b/g,'are not').replace(/n't\b/g,' not').replace(/\b(there|that|here|it|what|how|when|where|who|he|she)'s\b/g,'$1 is').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/'d\b/g,' would')
 const clean=t=>expand(t).replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/[^a-z0-9%]+/g,' ').trim()
 const same=t=>clean(t).replace(/\b(?:school bag|backpack|schoolbag)\b/g,'bag').replace(/\bbook ?store\b/g,'bookshop').replace(/\b(?:mom|mum|mommy|mummy)\b/g,'mother').replace(/\bdad(?:dy)?\b/g,'father').replace(/\b(?:can|may|could) i\b/g,'may i').replace(/\bplease\b/g,'').replace(/\bfall\b/g,'autumn').replace(/\bbicycle\b/g,'bike').replace(/\bsoccer\b/g,'football').replace(/\bnearby\b/g,'near here').replace(/\bthanks for\b/g,'thank you for').replace(/\b(?:i|they|we|you) have got\b/g,t=>t.replace(' got','')).replace(/\b(?:he|she|it) has got\b/g,t=>t.replace(' got','')).replace(/\bcomes from\b/g,'is from').replace(/\bbook shop\b/g,'bookshop').replace(/\b(?:first 1st|second 2nd|third 3rd)\b/g,t=>t.split(' ')[1]).replace(/\b(?:first|second|third)\b/g,t=>({first:'1st',second:'2nd',third:'3rd'}[t])).replace(/\byears old\b/g,'').replace(/\s+/g,' ').trim()
 const exact=t=>spell(t).replace(/[.?!。！？”“"；;]+$/g,'').trim().replace(/\s+/g,' ')
 const has=(text,pattern)=>!!pattern&&new RegExp('(?:^|\\b)(?:'+pattern+')(?:\\b|$)','i').test(text)
 const sentence=(text,target,multi)=>{
  const a=same(text), b=same(target)
  if(!b||!a)return false
  if(a===b)return true
  if(multi)return (' '+a+' ').includes(' '+b+' ')
  return text.split(/[\n;；\u4e00-\u9fff]+/).some(x=>same(x)===b)||
    raw(text).split(/\s*(?:[.?!]\s+|[。！？]+)\s*/).some(x=>same(x)===b)||
    ((' '+a+' ').startsWith(' '+b+' ')&&/[.!?。？！]/.test(text)&&a.split(' ').length>=b.split(' ').length+2)
 }
 const canonZh=t=>raw(t).replace(/[^\u4e00-\u9fff\d]/g,'').replace(/另一张(?:卡片|卡)?(?:说的是|意思是)?|的|了|这张卡|请|我们|一起|一只|一条|一支|一个|一头|一对|一张|一位|两只|它|子|个|吧|吗|呢|我的|自己/g,'').replace(/爸爸/g,'爸').replace(/妈妈/g,'妈').replace(/课桌/g,'桌').replace(/手套/g,'手套').replace(/母亲/g,'妈').replace(/父亲/g,'爸').replace(/西红柿/g,'番茄').replace(/放风筝/g,'放风筝').replace(/哪儿/g,'哪里').replace(/高兴/g,'开心').replace(/可以|能不能/g,'能')
 const deny=t=>/\b(?:never|not|no|neither|nor|without|false|wrong|incorrect|untrue|anything but|opposite)\b/.test(t)
 function variant(text,target,example){
  const orig=same(target)
  if(!sentence(text,target,false))return false
  if(sentence(text,example,true))return true
  const chunks=raw(text).split(/[\n;；]/).flatMap(s=>[s,...s.split(/[?!。.!？]+/)])
  return chunks.some(line=>{
   const a=same(line).split(' '), b=orig.split(' ')
   const differences=a.filter((x,j)=>x!==b[j])
   if(a.length!==b.length||differences.length!==1||a.length<2)return false
   const x=differences[0]
   return /^[a-z]{2,}|^\d+$/.test(x)&&!/(?:xxx|asdf|^not$|^no$|^never$|^is$|^was$|^the$|^are$|^do$|^does$|^did$|^an$|^at$|^of$|^and$|^on$|^to$|^in$)/.test(x)&&!b.includes(x)
  })
 }
 function explain(text,ref,clues,target,isCompare){
  const cleanReason=s=>raw(s).replace(/[\s，。？；、！？.,:;！]/g,'')
  const s=cleanReason(text),r=cleanReason(ref)
  if(!r||!s||s===cleanReason(target))return false
  if(s.includes(r))return true
  if(!/[\u4e00-\u9fff]{2}|because |since |means |form |plural|singular|tense|infinitive/.test(s+' '+raw(text)))return false
  if(isCompare&&!/(?:对比|课本|原句|例句|都|一样|相同|两句|对应|不同|换成|改成|而|区别|同样|类似|教材|比较|都是|也用|compare|both|unlike|same as)/.test(s))return false
  if(clues.some(c=>s.includes(cleanReason(c))&&!s.includes('不是'+cleanReason(c))&&!s.includes('不用'+cleanReason(c))&&!s.includes('不能用'+cleanReason(c))))return true
  const fragments=ref.match(/[\u4e00-\u9fff]{3,}/g)||[]
  return fragments.some(f=>{for(let j=0;j+3<=f.length;j++)if(s.includes(f.slice(j,j+3)))return true;return false})
 }
 const countWords=t=>(raw(t).match(/[a-z]+(?:['-][a-z]+)*|\d+/g)||[]).length
 function essayState(text,rub){
  let body=raw(text)
  for(const lead of rub.enLead||[])body=body.replace(raw(lead),' ')
  const s=clean(body), words=countWords(body),goal=rub.enLength
  const parts=body.split(/[.?!。！？\n]+/).filter(x=>countWords(x)>=3)
  const unique=new Set(s.split(' ')).size
  const verb=/\b(?:am|is|are|be|been|being|was|were|do|does|did|would|should|will|shall|must|could|can|may|might|have|had|has|got|said|saw|made|take|let|want|wish|hope|look|enjoy|like|think|need|thank|wrote|met|went|took|rode|felt|came|bought|played|ran|ate|sat|sang|read|swam|told|ask|give|go|find|learn|invite|help|join|chose|choose|prefer|vote|sleep|love|come|know|share|work|tell|become|[a-z]{3,}ed)\b/
  const clauses=parts.filter(x=>verb.test(clean(x))).length
  const valid=words>=Math.max(5,Math.round(goal*.12))&&unique>=Math.min(9,Math.round(goal*.22))&&clauses>0
  const contents=rub.points.filter(p=>p.en[0]==='content').map(p=>p.en[1])
  const checks=contents.filter(pat=>pat.split('~').every(group=>has(s,group)))
  return {s,words,goal,parts,valid,clauses,unique,checks,body}
 }
 function match(p,text,rub){
  if(!p.en)return null
  const [kind,x,y,z]=p.en,s=clean(text),t=raw(text)
  if(!t)return false
  switch(kind){
   case 'word':return p.en.slice(1).some(v=>exact(text)===exact(v))
   case 'fact':{
    const scrub=s.replace(/\b(?:could not (?:go|enter|visit)|not open|no entry|without danger|not at night)\b/g,'')
    if(deny(scrub)||has(s,y)||/(?:并非|不是|错误|不对|不正确)/.test(t)||s.split(' ').length>45)return false
    return has(s,x)
   }
   case 'part':return !deny(s)&&has(s,x)
   case 'map':return /^(?:the )?bank (?:the )?(?:cinema|movie theater) (?:and )?(?:the )?library$/.test(s)||/^(?:从左到右依次是)?银行(?:电影院|影院)图书馆$/.test(t.replace(/[^\u4e00-\u9fff]/g,''))
   case 'order':{
    const a=t.toUpperCase().replace(/[^A-Z]/g,'')
    return a.length===3&&new Set(a).size===3&&a[y]===x[y]
   }
   case 'card':return new RegExp('^(?:我选|选|答案是|第)?\\s*'+x+'(?:[^a-z]|$)','i').test(t)
   case 'zh':{
    const goal=canonZh(x),response=canonZh(text)
    if(!response||(/[不没无]/.test(goal)!==/[不没无]/.test(response)))return false
    if(response.includes(goal))return true
    const numbers=t=>t.replace(/[^\d一二三四五六七八九十]/g,'')
    if(numbers(goal)!==numbers(response)||goal.length<5)return false
    let hit=0
    for(let i=0;i+1<goal.length;i++)if(response.includes(goal.slice(i,i+2)))hit++
    return hit/(goal.length-1)>=.8
   }
   case 'fill':return text.split(/[，。!?；\n\u4e00-\u9fff]/).some(v=>exact(v)===exact(x))||sentence(text,y,false)
   case 'edit':return sentence(text,z,false)||exact(text)===exact(y)||t.includes('换成 '+raw(y)+'。')||new RegExp('^'+raw(x)+'\\s*(?:→|->|改成|改为|换成)\\s*'+raw(y)+'[。.]?$').test(t)
   case 'sentence':return sentence(text,x,y)
   case 'variant':return variant(text,x,y)
   case 'reason':case 'compare':return explain(text,x,y,z,kind==='compare')
   case 'content':case 'flow':case 'length':{
    const a=essayState(text,rub)
    if(!a.valid)return false
    if(kind==='content')return a.checks.includes(x)
    if(a.checks.length<2||a.clauses<2)return false
    if(kind==='length')return a.goal===24?a.parts.length>=3&&a.words>=10:a.words>=a.goal*.67&&a.words<=a.goal*1.45&&a.parts.length>=3&&a.unique>=a.goal*.24
    if(a.goal===150)return a.body.split(/\n+/).filter(t=>countWords(t)>=12).length>=2&&a.parts.length>=5&&a.clauses>=3
    return a.parts.length>=3&&/\b(?:first|second|also|next|then|finally|because|however|so|after|before|if|when|since|during|for example|for instance|besides|as|but|and|that|who|which|with|by|moreover|therefore|although)\b/.test(a.s)
   }
   default:return null
  }
 }
 return {match}
})()


;
'use strict'
window.Mark13=(()=>{
 const html=x=>String(x??'').replace(/[<>&"']/g,v=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[v]))
 const rich=s=>String(s||'').split('$').map((x,j)=>j%2&&window.katex?katex.renderToString(x,{throwOnError:false,strict:'ignore',trust:false,output:'html'}):html(x)).join('')
 function clean(s){return String(s??'').normalize('NFKC').toLowerCase().replace(/[\s。．，,、:：；;！!？?「」『』“”‘’()（）《》"·]/g,'')}
 function fallback(p,x){
  const s=clean(x)
  let hits=t=>{
   let a=clean(t),i=-1
   if(!a)return false
   while((i=s.indexOf(a,i+1))>=0){
    if(/^(?:不|没|未|非|无|禁止|反对)/.test(a)||!/(?:无需|不应|不该|不能|不可以|不必|没有|并非|并不|未曾|不是|没|未|不|否认|反对)(?:再|要|能|会|去|愿意|有|是|可以)?$/.test(s.slice(Math.max(0,i-5),i)))return true
   }
   return false
  }
  return !(p.reject||[]).some(t=>s.includes(clean(t)))&&(p.any||[]).some(t=>Array.isArray(t)?t.every(hits):hits(t))
 }
 const get=(uid)=>window.Rubrics13?.[uid]
 function score(uid,value,max,question='',manual){
  const rb=get(uid),subject=uid.split('_')[0].split('-').pop()
  if(!rb?.points?.length)return null
  const text=String(value??'').trim(),limit=text.length>9000,phrase=clean(text),source=clean(question)
  const copied=phrase.length>=12&&source.length>0&&(source===phrase||(phrase.length>=24&&phrase.length>=source.length*.65&&source.includes(phrase)))
  const matcher=subject==='en'?(window.PublicEn13||window.English13):/^(math|phy|chem|bio|sci)$/.test(subject)?window.Stem13:window.Arts13
  const weights=rb.points.map(t=>t.weight>0?+t.weight:1)
  let sum=0,n=0,error=false,units=weights.reduce((a,b)=>a+b,0)
  let outOf=max>0?+max:units
  const rows=rb.points.map((p,i)=>{
   let ok=false
   if(text&&!copied)try{
    const t=limit?text.slice(0,9000):text
    const v=matcher?.match?.(p,t,rb)
    ok=v==null?fallback(p,t):v===true
   }catch(e){error=true}
   const found=ok,touched=typeof manual?.[i]==='boolean'
   if(touched)ok=manual[i]
   if(ok){sum+=weights[i];n++}
   return {ok,found,touched,label:p.label,weight:weights[i],advice:!ok&&(p.hint||p.feedback||p.tip)||''}
  })
  if(error)return null
  const pass=n===rows.length&&!!text, approx=Math.round(2*outOf*sum/units)/2
  const earned=pass?outOf:Math.min(Math.max(0,outOf-.5),approx)
  const outline=!!text&&!n&&rb.points.some(p=>p.art13==='size')
  return {uid,outline,units,earned,max:outOf,pass,rows,count:n,copied,limit,empty:!text,review:!!rb.review||limit,note:rb.note||'',basis:max>0?'分':'分（练习）'}
 }
 function panel(uid,value,max,question='',onPaper=false,changed=false,manual){
  const g=score(uid,value,max,question,manual)
  if(!g||onPaper&&!String(value||'').trim())return '<section class="mark13"><b>需要人工核对</b><p>'+(onPaper?'仅在纸上、口述或作图的部分，请对照下方解析复核。':html(get(uid)?.note||'暂无可靠判据，请按参考要点复核。'))+'</p></section>'
  const badge=(r,i)=>{
   const status=r.touched?(r.ok?'✓ 补计':'已扣除'):(r.ok?'✓ 已识别':'待核对')
   if(!manual||!g.rows.length||g.empty)return '<span>'+status+'</span>'
   return '<button type="button" aria-label="复核第 '+(i+1)+' 项，当前'+status+'" aria-pressed="'+r.ok+'" data-point13="'+i+'" data-uid13="'+html(uid)+'">'+status+'</button>'
  }
  const note=g.outline?'目前只看到了零散线索，无法据此判断文章质量。补充具体事例、论证和结尾后再核对，或请老师复核。':g.copied?'这段作答和题干重合。试着补充自己的判断与依据。':g.empty?'没有录入文字。若已在纸上作答，可自行复核。':g.limit?'本次只检查前 9,000 个字符，请复核全文。':g.review?'开放表达请结合原材料复核。未识别的合理表述也可以得分。':'未识别的步骤可对照解析复核。'
  return '<section class="mark13"><div class="mkTop13"><b>离线估分</b><strong>'+(g.outline?'请复核全文':g.earned+' / '+g.max+' '+g.basis)+'</strong></div>'+
   '<div class="mkBar13"><i style="width:'+(100*g.earned/g.max)+'%"></i></div>'+
   '<div class="mkCount13">识别到 '+g.count+' / '+g.rows.length+' 个要点'+(changed?'　·　已手动复核':'')+'</div>'+(manual&&!g.empty?'<div class="mkSmall13">对照解析后，点左侧标记可补计或扣除该项，再点可还原。</div>':'')+
   g.rows.map((r,i)=>'<div class="mkPoint13 '+(r.ok?'got13':'missed13')+'">'+badge(r,i)+'<div>'+rich(r.label)+(g.rows.length>1&&g.units!==g.rows.length?'<div class="mkSmall13">权重 '+r.weight+' / '+g.units+'</div>':'')+(r.advice?'<div class="mkSmall13">'+rich(r.advice)+'</div>':'')+'</div></div>').join('')+
   '<div class="mkSmall13">'+html(note)+(g.note?' '+rich(g.note):'')+(max?'':' 分值按练习要点折算，不计作官方卷面分。')+'</div></section>'
 }
 function check(uid,value,onPaper=false,manual){
  if(onPaper&&!String(value||'').trim())return null
  const g=score(uid,value,0,'',manual)
  return g&&!g.outline?{score:g.earned,max:g.max,pass:g.pass,review:g.review,lost17:g.rows.filter(r=>!r.ok).map(r=>r.label)}:null
 }
 function report(arr){
  const list=arr.filter(Boolean)
  if(!list.length)return ''
  let sum=0,total=0,review=0
  for(const q of list){sum+=q.score;total+=q.max;if(q.review)review++}
  return '<section class="mark13"><div class="mkTop13"><b>书面作答 · 训练估分</b><strong>'+Number(sum.toFixed(2))+' / '+Number(total.toFixed(2))+'</strong></div><div class="mkSmall13">已估 '+list.length+' 项'+(review?'，其中 '+review+' 项建议人工复核':'')+'。按得分点折算，非官方分值。掌握标记单独保存。</div></section>'
 }
 function listen(fn){
  document.addEventListener('click',event=>{
   const button=event.target.closest?.('button[data-point13]')
   if(!button)return
   fn(button.dataset.uid13,(overrides,reply)=>{
    const num=+button.dataset.point13,copy={...overrides}
    if(typeof copy[num]==='boolean')delete copy[num]
    else copy[num]=button.getAttribute('aria-pressed')!=='true'
    reply(copy)
   })
  })
 }
 return {score,panel,report,check,get,listen}
})()
