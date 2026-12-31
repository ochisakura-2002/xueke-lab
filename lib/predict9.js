'use strict';
/* Compare only independent clones of the starting model. Never mutate the student's board. */
window.probe9=function(m){
 const fresh=()=>JSON.parse(JSON.stringify(typeof m.defaults==='function'?m.defaults():m.defaults||{}))
 const start=fresh(),base=m.draw(start)
 const ctrl=(s,d)=>d.controls||(typeof m.controls==='function'?m.controls(s):m.controls)||[]
 const defs=ctrl(start,base),number=v=>String(v).replace(/(\d)e([+\-]?\d+)/gi,(_,d,a)=>d+' × 10'+String(+a).replace(/[-0-9]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]))
 const val=x=>String(x).replace(/−/g,'-').trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*([a-zA-Z°℃%²³Ωμ·/]*|[分个万米克次年天小时秒套人株只条度牛瓦倍升粒份组根海里吨千焦平方公里]{1,6})$/i)
 let spare=null
 for(const [kind,k,label,lo,hi,step,unit] of defs){
  if(!['range','choose'].includes(kind)||/横轴|纵轴|读数选择|显示|探针|暂停|视角|显隐|分项实验/.test(label))continue
  let a=start[k],b
  if(kind==='range'){
   if(!(step>0&&hi>lo&&typeof a==='number'&&a>=lo&&a<=hi))continue
   let span=Math.max(1,Math.round((hi-lo)/step/6))
   b=+(lo+step*(Math.round((a-lo)/step)+(hi-a>=a-lo?span:-span))).toPrecision(10)
   if(!(b>=lo&&b<=hi)||Math.abs(a-b)<step*.5)continue
  }else{
   if(!Number.isInteger(a)||lo.length<2||a<0||a>=lo.length)continue
   b=(a+1)%lo.length
  }
  const s=fresh()
  if(m.change)m.change(s,k,b);else s[k]=b
  const alt=m.draw(s),after=ctrl(s,alt)
  if(s[k]!==b||defs.some(([type,n])=>['range','choose'].includes(type)&&k!==n&&s[n]!==start[n]))continue
  if(!after.some(([type,n,t])=>type===kind&&n===k&&t===label))continue
  const show=x=>kind==='range'?number(x)+(unit||''):lo[x]
  const changed='把「'+label+'」从 '+show(a)+' 改为 '+show(b)
  for(const [name,v] of base.read||[]){
   if(!name||!v&&v!==0||name===label||name.length>30)continue
   const matches=alt.read.filter(r=>r[0]===name)
   if(matches.length!==1)continue
   const z=matches[0][1]
   if(z==null||String(v)===String(z)||!String(z).trim()||/undefined|Infinity|NaN(?!O)|无效|超出|无法计算/.test(String(v)+z))continue
   const x=val(v),y=val(z)
   if(x&&y&&x[2]===y[2]&&Number.isFinite(+x[1])&&Number.isFinite(+y[1])&&+x[1]!==+y[1]){
    if(kind==='range'&&+x[1]===a&&+y[1]===b)continue
    const ans=+y[1]>+x[1]?0:1
    return {prompt:changed+'，模型显示的「'+name+'」会怎样变化？',opts:['增大','减小','不变'],ans,why:name+'由 '+number(v)+' 变为 '+number(z)+'。',k,b,name,z}
   }
   if(!spare&&kind==='choose'&&String(z).length<32&&String(v).length<32&&!lo.includes(z)&&!lo.includes(v)){
    const ix=(label.length+name.length)%2
    spare={prompt:changed+'，模型显示的「'+name+'」会是什么？',opts:ix?[number(v),number(z)]:[number(z),number(v)],ans:ix,why:'对照两次显示，原来是「'+number(v)+'」，改变条件后是「'+number(z)+'」。',k,b,name,z}
   }
  }
 }
 return spare
}
