const Loop={atAtlas(c,n){
 const more=Object.entries(LINKS[c].q||{}).filter(([k,q])=>recipes7[k]&&LINKS[c].nodes[q[2]]?.[3]?.includes(n))
 const link=more.length?'<details class="diagram"><summary>相关真题探究 · '+more.length+' 个小问</summary>'+more.map(([u,q])=>'<a class="wlabentry" href="index.html?lab&q='+u+'&back='+encodeURIComponent('atlas.html#'+c+'/'+n)+'#'+recipes7[u][0]+'"><b>'+u.slice(2,6)+' 年 · '+q[0]+'　'+(direct8[u]||q[1])+'</b><span>›</span></a>').join('')+'</details>':''
 return link+(window.Motion?.place(c,'a'+n)||'')
}}