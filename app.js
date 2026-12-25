const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const portfolio=[
['Cybersecurity','Protect endpoints, email and sensitive files across your organization.','M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9',{'PRE Security':'SIEM for central log collection and security monitoring.',ESET:'Endpoint protection and detection and response for workstations and servers.',Safetica:'Data loss prevention for sensitive files moving between devices and applications.',Hornetsecurity:'Email security for Microsoft 365.',Sangfor:'Firewalls, endpoint protection, Zero Trust Data Protection and managed detection and response.'}],
['Cloud infrastructure','Plan a virtual environment for servers, storage and desktops.','M3 3H21V10H3ZM3 14H21V21H3ZM6 6.5H8M6 17.5H8',{Sangfor:'Discuss aSV for server virtualization, HCI for integrated compute and storage, aStor for storage or VDI for virtual desktops.'}],
['Networking','Connect offices, campuses and branches with wired and wireless networks.','M9 2H15V8H9ZM2 16H8V22H2ZM16 16H22V22H16ZM12 8V12M5 16V12H19V16',{Sundray:'Plan Wi-Fi access points, switches and network access control based on floor plans and device counts.',Sangfor:'Discuss secure remote access and branch connectivity with SASE.'}],
['Backup & recovery','Prepare for outages with backups and a tested recovery plan.','M5 18A9 9 0 1 0 3 9M3 3V9H9M12 7V12L15 15',{Vinchin:'Plan virtual machine backups and recovery around your workloads and recovery objectives.',Hornetsecurity:'Discuss Microsoft 365 backup for business email and collaboration data.'}]]
const products={
 Sangfor:['HCI','aSV virtualization','aStor storage','VDI','Next-generation firewall','SWG','NDR','SASE','ZTDP','EPP','XDR','MDR'],
 ESET:['Endpoint Security','Endpoint Detection and Response (EDR)'],
 Sundray:['Wi-Fi access points','Network switches','Network Access Control (NAC)'],
 Safetica:['Data Loss Prevention (DLP)'],
 'PRE Security':['SIEM and log monitoring'],
 Vinchin:['Backup & Recovery'],
 Hornetsecurity:['Email security','Microsoft 365 backup']
}
const productLinks={"Sangfor":{"HCI":"/products/sangfor-hci/","aSV virtualization":"/products/sangfor-asv/","aStor storage":"/products/sangfor-astor/","VDI":"/products/sangfor-vdi/","Next-generation firewall":"/products/sangfor-ngfw/","SWG":"/products/sangfor-swg/","NDR":"/products/sangfor-ndr/","SASE":"/products/sangfor-sase/","ZTDP":"/products/sangfor-ztdp/","EPP":"/products/sangfor-epp/","XDR":"/products/sangfor-xdr/","MDR":"/products/sangfor-mdr/"},"ESET":{"Endpoint Security":"/products/eset-endpoint-security/","Endpoint Detection and Response (EDR)":"/products/eset-edr/"},"Sundray":{"Wi-Fi access points":"/products/sundray-wifi/","Network switches":"/products/sundray-switches/","Network Access Control (NAC)":"/products/sundray-nac/"},"Safetica":{"Data Loss Prevention (DLP)":"/products/safetica-dlp/"},"PRE Security":{"SIEM and log monitoring":"/products/pre-security-siem/"},"Vinchin":{"Backup & Recovery":"/products/vinchin-backup-recovery/"},"Hornetsecurity":{"Email security":"/products/hornetsecurity-email-security/","Microsoft 365 backup":"/products/hornetsecurity-microsoft-365-backup/"}}
function links(n,labels=products[n]){
 return '<div class="items">'+labels.map(p=>'<a href="'+productLinks[n][p]+'">'+p.replaceAll('&','&amp;')+'</a>').join('')+'</div>'
}
function logo(n){
 const file=n==='PRE Security'?'pre':n.toLowerCase()
 return '<img class="mark '+file+'" src="/logos/'+file+(n==='Sangfor'?'.jpg':'.png')+'" alt="'+n+'">'
}
if($("#logos"))$('#logos').innerHTML=Object.keys(products).map(n=>'<button data-brand="'+n+'">'+logo(n)+'</button>').join('')
const productKeywords={
 HCI:'hyperconverged infrastructure cloud virtualization servers storage',
 'aSV virtualization':'virtual machines hypervisor server',
 'aStor storage':'distributed storage capacity',
 VDI:'virtual desktop infrastructure',
 'Next-generation firewall':'ngfw network firewall',
 SWG:'secure web gateway browsing',
 NDR:'network detection response',
 SASE:'secure access service edge remote access',
 ZTDP:'zero trust data protection ZNDP',
 EPP:'endpoint protection platform',
 XDR:'extended detection response',
 MDR:'managed detection response',
 'Endpoint Security':'antivirus endpoint protection',
 'Endpoint Detection and Response (EDR)':'ESET Inspect endpoint investigation',
 'Wi-Fi access points':'wireless wifi networking',
 'Network switches':'wired networking switching',
 'Network Access Control (NAC)':'network admission authentication',
 'Data Loss Prevention (DLP)':'sensitive data protection',
 'SIEM and log monitoring':'security information event management',
 'Backup & Recovery':'restore disaster recovery virtual machines',
 'Email security':'mail phishing Microsoft 365',
 'Microsoft 365 backup':'office 365 m365 restore mail'
}
function normalizeSearch(value){
 return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
function matchesProduct(vendor,product,query){
 const terms=normalizeSearch(query).split(/\s+/).filter(Boolean)
 const text=normalizeSearch([vendor,product,productKeywords[product]||''].join(' '))
 return terms.every(term=>text.includes(term))
}
function render(){
 const q=$('#search').value.trim().toLowerCase()
 $('#results').innerHTML=Object.entries(products).map(([n,list])=>{
 const hits=list.filter(p=>matchesProduct(n,p,q))
 return hits.length?'<article><button data-brand="'+n+'">'+logo(n)+'</button>'+links(n,hits)+'</article>':''
 }).join('')||'<p>No matching products. Try a different name or <a href="/contact/">contact Elitech</a>.</p>'
}
if($("#search")){$("#search").oninput=render;render()}
const modal=$('#modal')
function openPanel(html){$('#content').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0;$('.close').focus()}
$('.close').onclick=()=>modal.close()
function show(key){
 const vendor=typeof key==='string'
 const name=vendor?key:portfolio[key][0]
 const entries=vendor?portfolio.filter(p=>p[3][key]).map(p=>[p[0],p[3][key]]):Object.entries(portfolio[key][3])
 const solutionLinks=(n)=>{
 const list=products[n].filter(p=>{
  if(n==='Sangfor')return (key===1?products[n].indexOf(p)<4:key===2?p==='SASE':products[n].indexOf(p)>=4)
  if(n==='Hornetsecurity')return key===3?p.includes('backup'):!p.includes('backup')
  return true
 })
 return links(n,list)
}
openPanel((vendor?logo(name):'')+'<div class="tag">'+(vendor?'Technology vendor':'Solution')+'</div><h2 id="heading">'+name+'</h2>'+entries.map(([n,d])=>(vendor?'':logo(n))+'<p><strong>'+n+'</strong><br>'+d+'</p>'+(vendor?'':solutionLinks(n))).join('')+(vendor?links(name):'')+'<button class="btn" data-topic="'+name+' inquiry">Request Information</button>')
}
if($("#cards"))$('#cards').innerHTML=portfolio.map(([name,desc,path],i)=>'<article class="card"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg><h3>'+name+'</h3><p>'+desc+'</p><button aria-label="View products for '+name+'" data-card="'+i+'">View products</button></article>').join('')

all('[data-card]').forEach(b=>b.onclick=()=>show(Number(b.dataset.card)))
document.addEventListener('click',e=>{
 const topic=e.target.closest('[data-topic]')?.dataset.topic
 if(topic){
 openPanel('<h2 id="heading">'+topic+'</h2><form><label>Your name<input name="person" autocomplete="name" required maxlength="90"></label><label>Company<input name="company" autocomplete="organization" required maxlength="100"></label><label>Message<textarea name="message" maxlength="900" required placeholder="Tell us what you need and your preferred timeline."></textarea></label><p>Review and send your draft in your email app, or call <a href="tel:+855888888218">+855 88 888 8218</a>.</p><button class="btn">Open Email Draft</button></form>')
 $('form').onsubmit=event=>{event.preventDefault();const f=new FormData(event.target);location.href='mailto:sales@elitech-dist.com?subject='+encodeURIComponent(topic+' - '+f.get('company'))+'&body='+encodeURIComponent('Hello Elitech,\n\n'+f.get('message')+'\n\n'+f.get('person')+'\n'+f.get('company'))}
 }
 const vendor=e.target.closest('[data-brand]')
 if(vendor)show(vendor.dataset.brand)
 const drop=e.target.closest('#toggle') && $('#eventlinks').hidden
 $('#eventlinks').hidden=!drop
 $('#toggle').setAttribute('aria-expanded',!!drop)
 if(!e.target.closest('#toggle')){
 const menu=e.target.closest('#menu')&&!$('#nav').classList.contains('open')
 $('#nav').classList.toggle('open',!!menu);$('#menu').setAttribute('aria-expanded',!!menu)
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 $('#eventlinks').hidden=true;$('#toggle').setAttribute('aria-expanded',false)
 $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)
 }
})
const previous={products:'products',vendors:'products',partners:'partners',solutions:'solutions',about:'about',contact:'contact',news:'news-and-events',webinar:'webinar',events:'events'}
function redirectLegacy(){
const fragment=location.hash.slice(1)
if(location.pathname==='/' && Object.hasOwn(previous,fragment))location.replace('/'+previous[fragment]+'/')

}
window.addEventListener('hashchange',redirectLegacy)
redirectLegacy()
