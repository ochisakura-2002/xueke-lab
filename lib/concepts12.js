;(function(){
 const ink='#1c393e',teal='#0d7263',orange='#b04c27',pale='#e2f2ea'
 const t=(x,y,v,z=23,c=ink)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'">'+v+'</text>'
 const r=(x,y,w,h,c,rad=9)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'" fill="'+c+'"/>'
 const range=(k,n,a,b,u)=>['range',k,n,a,b,1,u]
 const choose=(k,n,v)=>['choose',k,n,v]
 Lab.add({id:'fun12',lv:'s',sub:'math',title:'从对应关系到函数定义',ask:'两个输入指向同一个数，还是函数吗？',hint:'点左侧的数追踪箭头。试着漏连、多连，或把箭头指到集合 B 外。',pattern:/函数的概念|函数的定义|对应关系|定义域与值域/,height:356,
 init:()=>({mode:0,x:1}),pointer(s,k){if(k[0]==='p')s.x=+k[1]-1},
 draw(s){
  const a=[-1,0,1],b=[0,1,2],ys=[90,173,256],links=[[1],[[0],[],[0,2],[3]][s.mode],[1]]
  let svg=t(118,39,'输入集 A',24,teal)+t(488,39,'目标集 B',24,teal)+r(52,54,132,239,pale,53)+r(420,54,132,239,pale,53)
  const X=s.x+1
  for(const i of [0,1,2]){
   svg+='<g data-hit="p'+i+'" style="cursor:pointer;touch-action:none">'+r(82,ys[i]-31,70,62,i===X?teal:'#fff',30)+t(117,ys[i]+9,a[i],28,i===X?'#fff':ink)+'</g>'
   svg+=r(450,ys[i]-30,70,60,links[X].includes(i)?'#f9d697':'white',30)+t(485,ys[i]+9,b[i],28)
  }
  if(s.mode===3)svg+=t(485,337,'3 ∉ B',25,orange)
  for(let i of [0,2,1])for(let j of links[i]){
    const y=ys[i],z=ys[j]||328,c=i===1&&s.mode?orange:X===i?teal:'#86a8a4'
    svg+='<path d="M157 '+y+' C265 '+y+' 319 '+z+' 431 '+z+'" fill="none" stroke="'+c+'" stroke-width="'+(i===X?5:2.5)+'"/><path d="M423 '+(z-8)+'l20 8 -20 8Z" fill="'+c+'"/>'
  }
  svg+=t(204,337,['每个输入都有唯一的输出','漏掉了输入 0','输入 0 有两个输出','输出 3 越界'][s.mode],22,s.mode?orange:teal)
  return {svg,status:s.mode?'检查 x = 0 的对应情况':'平方规则成立。2 可以没有原像。',read:[['当前输入',s.x],['发出箭头',links[X].length+' 条'],['当前输出',links[X].join('、')||'无'],['是 A 到 B 的函数',s.mode?'否':'是']],controls:[choose('mode','对应规则',['平方','漏连','多连','越界']),range('x','检查输入',-1,1,'')],note:'依次查每个输入，再查输出是否落在 B 中。值域只收集实际取得的值。',formula:'A=\\{-1,0,1\\},\\quad B=\\{0,1,2\\}'}
 }})
 Lab.add({id:'change12',lv:'s',sub:'pol',title:'从量的积累到质的变化',ask:'最后一块桥板有那么特殊吗？',hint:'推动进度，观察临界点前后整体状态。更换情境，想一想哪些条件必须保持不变。',pattern:/量变|质变|辩证发展|事物发展状态/,height:341,
 init:()=>({m:0,n:8}),draw(s){
   const m=s.m,n=s.n=Math.min(m?12:10,s.n),N=[10,8,12][m],ok=n>=N,c=ok?teal:orange
   let svg=t(300,40,['跨河便桥 · 连续铺满 10 段','班级提案 · 12 人中至少 8 票同意','一道串联回路 · 补齐 12 处连接'][m],24)
   if(!m){
    svg+=r(0,194,600,62,'#d5e8f2')+r(0,147,75,109,'#c8d5b1')+r(525,147,75,109,'#c8d5b1')
    for(let j=0;j<10;j++)svg+=r(75+j*45,127,43,24,j<n?teal:'#e4e9e9',3)+r(76+j*45,151,6,64,'#90afad',2)
    svg+=t(52,101,'此岸',20)+t(540,101,'彼岸',20)+t(300,237,'剩余缺口 '+Math.max(0,10-n)+' 段',20)
   }else if(m===1){
    for(let j=0;j<12;j++){
     const x=78+j%6*76,y=72+Math.floor(j/6)*79
     svg+=r(x,y,62,62,j<n?teal:'#eef1ef',31)+t(x+31,y+40,j<n?'✓':'·',27,j<n?'white':ink)
    }
    svg+=t(300,252,'同意 '+n+' 票　还差 '+Math.max(0,8-n)+' 票',23)
   }else{
    svg+='<path d="M72 94V218H270M330 218H528V94M72 94H287M313 94H528M287 68V120M313 80V108" fill="none" stroke="'+ink+'" stroke-width="4"/>'
    svg+=t(287,65,'+',18)+t(313,76,'−',18)+r(265,183,70,70,ok?'#f4c768':'#eaefef',35)+t(300,229,'×',36)
    for(let j=0;j<12;j++){const x=79+34*(j%6)+(j>=6?45:0);svg+=r(x,82,28,24,j<n?teal:'#e4e9e9',3)}
   }
   const state=[ok?'两岸连通':'尚未贯通',ok?'提案通过':'未达票数',ok?'回路接通':'回路断开'][m]
   svg+=r(80,284,440,8,'#e4e9e9',4)+r(80,284,440*n/(m?12:10),8,c,4)+t(300,325,state,26,c)
   return {svg,status:ok?'达到规定条件，整体状态改变。':'量在积累，整体状态仍未改变。',read:[['当前数量',n],['本例临界量',N],['状态',state]],controls:[choose('m','情境',['便桥','表决','电路']),range('n',['已铺桥板','同意票数','接好位置'][m],0,m?12:10,[' 段',' 票',' 处'][m])],note:['假设桥板依次安装、每段等长，桥墩与承载条件均已满足。','仅按这次班会约定的票数规则判断。换规则，临界量也会变化。','假设电源和灯完好，其余接线均正确。绿色为已接位置。'][m]+' 现实中的量变与质变未必有这样清晰的数字界线。'}
 }})
})()
