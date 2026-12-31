'use strict';
window.Practice9=(()=>{
 const key=(id)=>(window.PUBLIC8?'xueke-lab:':'guide:')+'practice9:'+id
 const volatile={}
 const load=id=>{
  try{
   if(volatile[id])return volatile[id]
   let p=JSON.parse(localStorage.getItem(key(id))||'[]')
   if(!Array.isArray(p))return []
   return p.slice(0,2).map(r=>r&&[0,1,2].includes(r.v)&&typeof r.correct==='boolean'?r:null)
  }catch{return []}
 }
 const stats=id=>{
  const p=load(id).filter(Boolean),pass=p.filter(r=>r.correct).length
  return {total:p.length,pass,first:p.filter(r=>r.initial===true).length,wrong:p.length-pass}
 }
 function save(id,i,v,correct){
  const p=load(id)
  p[i]={v,correct,initial:p[i]?.initial??correct}
  try{localStorage.setItem(key(id),JSON.stringify(p));return true}
  catch{volatile[id]=p;return false}
 }
 return {load,stats,save}
})()

