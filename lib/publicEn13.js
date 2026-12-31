(function(){
 'use strict';
 function normalise(t){
  return String(t||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'")
   .replace(/\b([ap])\.\s*m\./g,'$1m').replace(/\b(won't|can't|cannot)\b/g,w=>w==="won't"?'will not':'can not')
   .replace(/n't\b/g,' not').replace(/\blet's\b/g,'let us').replace(/'ll\b/g,' will')
   .replace(/'m\b/g,' am').replace(/'d\b/g,' would').replace(/'re\b/g,' are').replace(/'ve\b/g,' have')
   .replace(/\b(there|what|who|where|that|here|he|she|it|name|season|this|today|how)'s\b/g,'$1 is')
   .replace(/\bfavourite\b/g,'favorite')
   .replace(/\b(?:(?:mom|mum)(?:my)?|mummy)\b/g,'mother').replace(/\bsoccer\b/g,'football')
   .replace(/\b(?:school ?bag|backpack)\b/g,'bag').replace(/\bfall\b(?= (?:is my|best|because))/g,'autumn')
   .replace(/\b(?:at )?(7|8):00\b/g,'at $1').replace(/\b7\b/g,'seven').replace(/\b8\b/g,'eight')
   .replace(/\b2\b/g,'two').replace(/\b6\b/g,'six')
   .replace(/\bforty\b/g,'40').replace(/\bthirty\b/g,'30')
   .replace(/\btwenty[- ]five\b/g,'25').replace(/\btwenty\b/g,'20')
   .replace(/([a-z])['’]s\b/g,'$1 s');
 }
 const simple=t=>t.replace(/[^a-z0-9\u4e00-\u9fff]+/g,' ').trim();
 function match(p,text){
  if(!p.e13)return null;
  const t=normalise(text),flat=simple(t),clauses=t.split(/[.?!。！？;\n]+/).map(simple).filter(Boolean);
  const rule=p.e13;
  if(rule==='rhymes'||rule==='rime'){
   const r=t.replace(/([bfrhmpsv])[\s_([*【]+at\b/g,'$1at');
   const words=new Set(r.match(/\b(?:bat|flat|fat|hat|mat|pat|rat|sat|chat|that|vat|spat|splat|brat|gnat|scat|slat|tat)\b/g)||[]);
   return rule==='rhymes'?words.size>=2:words.size>=1&&/\bat\b|[(_*【]at[)_*】]/.test(t);
  }
  if(rule==='three')return clauses.filter(x=>(x.match(/\b[a-z]+\b/g)||[]).length>=2).length>=3;
  if(rule==='core')return /主干|主谓|主语|谓语|subject|verb|core/.test(t)&&/birds sing|birds.{0,20}sing/.test(flat);
  const test=(s,x)=>new RegExp('(?:^|[^a-z0-9])(?:'+x+')(?:$|[^a-z0-9])').test(s);
  return rule.split('~').every(group=>{
   const parts=group.replace(/^[+@]/,'').split('&');
   return (group.startsWith('@')?[flat]:clauses).some(s=>
    (!group.startsWith('+')||!/\b(?:not|never|neither|incorrect|wrong)\b/.test(s))&&
    parts.every(pattern=>pattern.startsWith('!')?!test(s,pattern.slice(1)):test(s,pattern)));
  });
 }
 window.PublicEn13={match};
})();
