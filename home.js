(()=>{
const {industryKeys,areaKeys,items}={"industryKeys":["banking","healthcare","manufacturing","education","retail","microfinance","insurance","fintech","government","telecom","hospitality","logistics","energy","property","sme"],"areaKeys":["networking","infrastructure","cybersecurity","data-protection","recovery"],"items":{"sw":["sundray-switches","Sundray Switch"],"ap":["sundray-wifi","Sundray Wi-Fi"],"nac":["sundray-nac","Sundray NAC"],"fw":["sangfor-ngfw","Sangfor NGFW"],"hci":["sangfor-hci","Sangfor HCI"],"asv":["sangfor-asv","Sangfor aSV"],"stor":["sangfor-astor","Sangfor aStor"],"vdi":["sangfor-vdi","Sangfor VDI"],"swg":["sangfor-swg","Sangfor SWG"],"ndr":["sangfor-ndr","Sangfor NDR"],"xdr":["sangfor-xdr","Sangfor XDR"],"epp":["sangfor-epp","Sangfor EPP"],"mdr":["sangfor-mdr","Sangfor MDR"],"sase":["sangfor-sase","Sangfor SASE"],"ztdp":["sangfor-ztdp","Sangfor ZTDP"],"eset":["eset-endpoint-security","ESET Endpoint Security"],"edr":["eset-edr","ESET Inspect"],"dlp":["safetica-dlp","Safetica DLP"],"siem":["pre-security-siem","PRE Security SIEM"],"vin":["vinchin-backup-recovery","Vinchin Backup & Recovery"],"mail":["hornetsecurity-email-security","Hornetsecurity Email"],"m365":["hornetsecurity-microsoft-365-backup","Hornetsecurity 365 Total Backup"]}}
const options=all('.options button'),industry=$('#industry'),order=[1,2,0,3,4]
industries.forEach((name,i)=>industry.add(new Option(name,i)))
let active=0
function choose(k){
 active=k
 const i=Number(industry.value),j=order[k]
 const [name,goal,nodes]=plans[i][j]
 const ids=[...new Set(nodes.split('|').map(x=>x.split(' ')[0]).filter(id=>items[id]))]
 options.forEach((b,n)=>b.setAttribute('aria-pressed',n===k))
 $('#context').textContent=industries[i]+' / '+areas[j]
 $('#solutionName').textContent=name
 $('#suggestion').textContent=goal
 $('#choices').replaceChildren(...ids.map(id=>{
   const link=document.createElement('a')
   link.href='/products/'+items[id][0]+'/'
   link.textContent=items[id][1]+' ↗'
   return link
 }))
 $('#design').href='/solutions/?industry='+industryKeys[i]+'&solution='+areaKeys[j]
}
options.forEach((b,i)=>b.onclick=()=>choose(i))
industry.onchange=()=>choose(active)
choose(0)
const scenes=[
 ['overview',$('#tag').textContent,$('#title').innerHTML,$('#intro').textContent,'Explore products','/products/','Become a partner','/partners/'],
 ['community','Cambodia Partner Conference · 2026','Elitech &amp; Sangfor<br>in Cambodia<span>.</span>','Our distribution partnership brings Sangfor cloud infrastructure and cybersecurity products to local IT partners.','Read the news','/news-and-events/','Explore Sangfor HCI','/products/sangfor-hci/'],
 ['training','Partner Academy · Proposed workshop','Sangfor HCI &amp; aSV<br>Bootcamp 2027<span>.</span>','Practice planning a virtualization project with our team, from the first customer meeting to the final handover.','Workshop details','#bootcamp','Partner Academy','/partners/#academy']
]
const switches=all('.switches button')
switches.forEach((b,i)=>b.onclick=()=>{
 const [scene,label,title,intro,a,url,c,path]=scenes[i]
 $('.hero').dataset.scene=scene
 $('#title').innerHTML=title
 $('#intro').textContent=intro
 $('#tag').textContent=label
 $('#explore').textContent=a
 $('#explore').href=url
 $('#second').textContent=c
 $('#second').href=path
 switches.forEach((s,n)=>s.setAttribute('aria-pressed',n===i))
})
})()
