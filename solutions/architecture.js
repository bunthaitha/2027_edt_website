const industryKeys=['banking','healthcare','manufacturing','education','retail']
industryKeys.push(...newSectors.map(s=>s[0]))
const areaKeys=['networking','infrastructure','cybersecurity','data-protection','recovery']
const icons={
 bank:'M2 9L12 3L22 9ZM5 12V18M12 12V18M19 12V18M2 21H22',
 health:'M9 3H15V9H21V15H15V21H9V15H3V9H9Z',
 plant:'M3 21V4H7L8 12L15 8V12L21 8V21ZM7 17H8M12 17H13M17 17H18',
 school:'M2 9L12 4L22 9L12 14ZM6 12V17Q12 22 18 17V12M22 9V16',
 shop:'M4 11V21H20V11M2 10L5 3H19L22 10Q19 15 15 10Q12 15 9 10Q5 15 2 10M10 21V16H14V21',
 pc:'M2 4H22V17H2ZM12 17V21M7 21H17',
 sw:'M3 6H21V18H3ZM7 10V13M12 10V13M17 10V13',
 shield:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9',
 ap:'M2 8Q12 -1 22 8M5 12Q12 5 19 12M8 16Q12 12 16 16M12 20H12.1',
 app:'M3 4H21V20H3ZM3 9H21M8 9V20',
 db:'M3 6C3 1 21 1 21 6S3 11 3 6V18C3 23 21 23 21 18V6M3 12C3 17 21 17 21 12',
 cloud:'M6 19A5 5 0 0 1 5 9A7 7 0 0 1 19 10A4.5 4.5 0 0 1 18 19Z',
 admin:'M8 7A4 4 0 1 0 16 7A4 4 0 1 0 8 7M4 21V18Q4 14 12 14Q20 14 20 18V21Z',
 lab:'M8 3H16M10 3V10L3 21H21L14 10V3M7 15H17',
 mail:'M2 5H22V19H2ZM2 5L12 13L22 5',
 server:'M3 3H21V10H3ZM3 14H21V21H3ZM6 6.5H8M6 17.5H8'
}
const icon=key=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>'
const catalog={
 sw:['sundray-switches','Sundray Switch','sw','Connect wired devices and separate traffic using VLANs on managed models.'],
 ap:['sundray-wifi','Sundray Wi-Fi','ap','Provide wireless access by location and user group.'],
 nac:['sundray-nac','Sundray NAC','shield','Apply authentication and admission policies to compatible access equipment.'],
 fw:['sangfor-ngfw','Sangfor NGFW','shield','Enforce application and network rules between security zones.'],
 hci:['sangfor-hci','Sangfor HCI','server','Pool compute and storage for virtual workloads.'],
 asv:['sangfor-asv','Sangfor aSV','server','Run and manage virtual servers on compatible hosts.'],
 stor:['sangfor-astor','Sangfor aStor','db','Provide shared storage for compatible applications and hosts.'],
 vdi:['sangfor-vdi','Sangfor VDI','pc','Deliver centrally managed desktops to authorized users.'],
 swg:['sangfor-swg','Sangfor SWG','shield','Apply browsing and application policies.'],
 ndr:['sangfor-ndr','Sangfor NDR','shield','Review observed network traffic for suspicious behavior.'],
 xdr:['sangfor-xdr','Sangfor XDR','shield','Correlate alerts from supported sources. Confirm connector and license requirements.'],
 epp:['sangfor-epp','Sangfor EPP','pc','Protect compatible endpoints and report detections.'],
 mdr:['sangfor-mdr','Sangfor MDR','admin','Provide analyst review and escalation within the contracted service scope.'],
 sase:['sangfor-sase','Sangfor SASE','cloud','Apply identity and access policies for distributed users.'],
 ztdp:['sangfor-ztdp','Sangfor ZTDP','shield','Apply data protection rules to supported channels within Athena SASE.'],
 eset:['eset-endpoint-security','ESET Endpoint Security','pc','Protect supported computers with centrally managed policies.'],
 edr:['eset-edr','ESET Inspect','shield','Investigate activity from enrolled endpoints.'],
 dlp:['safetica-dlp','Safetica DLP','shield','Control sensitive file transfers on managed devices.'],
 siem:['pre-security-siem','PRE Security SIEM','db','Collect and search events after validating source formats, parsing and volume.'],
 vin:['vinchin-backup-recovery','Vinchin Backup & Recovery','db','Protect supported VM workloads and manage restore points.'],
 mail:['hornetsecurity-email-security','Hornetsecurity Email','mail','Filter incoming spam, phishing and malicious email.'],
 m365:['hornetsecurity-microsoft-365-backup','Hornetsecurity 365 Total Backup','cloud','Recover supported Microsoft 365 mailboxes, files and collaboration data.']
}
const basic={pc:['pc','User devices'],app:['app','Application'],admin:['admin','Operations'],db:['db','Data service'],plant:['plant','Plant systems'],cloud:['cloud','External service'],disk:['db','Storage'],vault:['shield','Protected backup'],lab:['lab','Recovery environment']}
const makeButtons=(selector,names,keys)=>$(selector).innerHTML=names.map((x,i)=>'<button type="button">'+(keys?icon(keys[i]):'')+x+'</button>').join('')


let currentIndustry,currentArea,edges
function draw(){
 const svg=$('.wires'),g=svg.getBoundingClientRect()
 const boxes=all('#nodes > *').map(el=>{const b=el.getBoundingClientRect();return {x:b.left-g.left+b.width/2,y:b.top-g.top+b.height/2,w:b.width/2,h:b.height/2}})
 if(!g.width)return
 const colors=['#1764b4','#ae4c18']
 svg.innerHTML='<defs>'+colors.map((c,i)=>'<marker id="tip'+i+'" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7Z" fill="'+c+'"/></marker>').join('')+'</defs>'+edges.map(line=>{
 const a=boxes[line[0]],b=boxes[line[1]],k=Number(line.endsWith(':'))
 const dx=Math.sign(Math.round(b.x-a.x)),dy=Math.sign(Math.round(b.y-a.y))
 let d
 if(!dx)d='M'+a.x+' '+(a.y+dy*a.h)+' V'+(b.y-dy*(b.h+2))
 else if(!dy)d='M'+(a.x+dx*a.w)+' '+a.y+' H'+(b.x-dx*(b.w+2))
 else {
 const vertical=Math.abs(boxes[1].x-boxes[0].x)<1
 if(vertical){const x=(a.x+b.x)/2;d='M'+(a.x+dx*a.w)+' '+(a.y+dy*24)+' H'+x+' V'+(b.y-dy*24)+' H'+(b.x-dx*(b.w+2))}
 else {const y=(a.y+b.y)/2;d='M'+(a.x+dx*32)+' '+(a.y+dy*a.h)+' V'+y+' H'+(b.x-dx*32)+' V'+(b.y-dy*(b.h+2))}
 }
 return '<path d="'+d+'" fill="none" stroke="'+colors[k]+'" stroke-width="2" '+(k?'stroke-dasharray="5 4"':'')+' marker-end="url(#tip'+k+')"/>'
 }).join('')
}
function display(){
 const url=new URL(location.href)
 const i=currentIndustry=Math.max(0,industryKeys.indexOf(url.searchParams.get('industry')))
 const j=currentArea=Math.max(0,areaKeys.indexOf(url.searchParams.get('solution')))
 const [title,purpose,group,relations,flow,test]=plans[i][j]
 for(const [selector,selected] of [['.industries',i],['.areas',j]])all(selector+' button').forEach((b,n)=>b.setAttribute('aria-pressed',n===selected))
 document.title=title+' | Elitech Solutions'
 $('#context').textContent=industries[i]+' / '+areas[j]
 $('#planTitle').textContent=title
 $('#purpose').textContent=purpose
 $('#flow').textContent=flow
 $('#test').textContent=test
 $('#share').textContent=''

 edges=relations.split(' ')
 const nodes=group.split('|').map(s=>[s.split(' ')[0],s.slice(s.indexOf(' ')+1)])
 $('#nodes').innerHTML=nodes.map(([id,label])=>{
 const p=catalog[id],kind=p?p[2]:basic[id][0]
 const content=picture(id,kind)+'<span><strong>'+label+'</strong><small>'+(p?p[1]:basic[id][1])+'</small></span>'
 return p?'<a href="/products/'+p[0]+'/">'+content+'</a>':'<div>'+content+'</div>'
 }).join('')
 $('#paths').innerHTML=edges.map(e=>'<li>'+nodes[e[0]][1]+' to '+nodes[e[1]][1]+(e.endsWith(':')?' (policy, monitoring or review)':' (data or service)')+'</li>').join('')
 $('#components').innerHTML=nodes.filter(([id])=>catalog[id]).map(([id])=>{
 const [path,name,,desc]=catalog[id]
 return '<a href="/products/'+path+'/"><strong>'+name+'</strong><span>'+desc+'</span></a>'
 }).join('')
 enhance(i,j,nodes)
 draw()
}
function choose(i,j){
 const url=new URL(location.href)
 url.searchParams.delete('view');url.searchParams.set('industry',industryKeys[i]);url.searchParams.set('solution',areaKeys[j])
 if(url.href!==location.href)history.pushState(null,'',url)
 display()
}


window.addEventListener('popstate',route)
$('#print').onclick=()=>window.print()
$('#copylink').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('#share').textContent=L('Design link copied. Site access is required.','បានចម្លងតំណ។ អ្នកទទួលត្រូវមានសិទ្ធិចូលគេហទំព័រ។')}
 catch{$('#share').innerHTML='<label>Copy this design link<input readonly></label>';const field=$('#share input');field.value=location.href;field.select()}
}
new ResizeObserver(draw).observe($('#nodes'))
window.addEventListener('beforeprint',draw)
window.addEventListener('afterprint',draw)
