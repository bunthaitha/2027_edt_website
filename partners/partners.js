(()=>{
const jobs={
 join:['Become a Partner','Your business model','Reseller, integrator or service provider','Which customers do you serve? Include your location and products of interest.'],
 deal:['Register a Deal','Project reference','Use a project alias','Tell us the industry, product, project stage and expected decision date.'],
 quote:['Request a Quotation','Product or solution','Product family or model','Include quantities, license term, delivery location and quote deadline.'],
 demo:['Request Demo / POC','Product or solution','What would you like to test?','Include your preferred date, audience, test environment and success criteria.'],
 train:['Request Training','Learning path','Team or product','Include attendee count, preferred dates, language and delivery format.'],
 renew:['Review a Renewal','Product','Vendor and product','Include the license count, renewal date and any changes in scope.'],
 market:['Plan a Joint Campaign','Campaign topic','Product or customer need','Describe your audience, preferred language, event format and timing.'],
 help:['Partner Support','Subject','How can we help?','Include the product, version, issue and business impact where relevant.'],
 design:['Request Presales Support','Solution','Product or business need','Describe the existing setup, user and site counts, and what you want to change.']
}
const paths=['M5 3H19V21H5ZM8 8H16M8 12H12M11 17L13 19L17 15','M6 2H15L20 7V22H4V2ZM14 3V8H19M14 12H10Q7 14 10 15H13Q16 17 13 18H9M12 10V20','M2 4H22V17H2ZM12 17V21M8 21H16M10 8L15 11L10 14Z','M4 20V11H20V20ZM8 11V7A4 4 0 0116 7V11M12 15V17','M12 2L22 7L12 12L2 7ZM5 10V16Q12 21 19 16V10M22 7V15','M3 9H8L21 4V19L8 14H3ZM7 14L9 21H12L10 15','M3 4H21V20H3ZM7 16V12M12 16V7M17 16V10','M3 14V11A9 9 0 0121 11V17Q21 21 15 21H12M3 11H7V17H3ZM21 11H17V17H21','M3 11A9 9 0 0119 6L21 9M21 4V9H16M21 13A9 9 0 015 18L3 15M3 20V15H8']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
const action=(key,title,subject='')=>'<button data-ask="'+key+'" data-subject="'+subject+'">'+title+'</button>'
$('#quick').innerHTML=['deal','quote','demo'].map((k,i)=>action(k,icon(i)+'<span>'+jobs[k][0]+'<small>'+['Submit a project for review','Get pricing for a specific scope','Test a solution with our team'][i]+'</small></span>')).join('')
const models=[
['Value-added reseller','Turn a product enquiry into a proposal','Start with the customer’s device count, renewal date and support needs. Ask us to check license options and prepare a quote.','Explore the product catalog','/products/'],
['System integrator','Build a project around a tested design','Pick an industry architecture, map it to the customer’s sites and agree on a proof of concept before proposing equipment.','Browse reference designs','/solutions/?view=library'],
['Managed service provider','Plan ongoing customer support','Identify the workloads you can monitor, the service hours you can cover and the reports customers will receive.','Explore service ideas','#business'],
['Managed security provider','Define incident response responsibilities','Review log sources, alert handling, escalation contacts and the split of responsibilities between your team and a vendor.','Explore security monitoring','/products/pre-security-siem/'],
['IT consultant','Guide a technology decision','Use the discovery template to document requirements, then compare relevant examples with the customer’s constraints.','Browse customer stories','/solutions/?view=stories'],
['Regional reseller','Support customers in your province','Tell us where you operate and which services you deliver on site. Plan training, remote presales support and a customer event with Elitech.','Explore team training','#academy']]
function model(i){
 const [name,title,desc,link,url]=models[i]
 all('#choices button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 $('#modelInfo').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><a href="'+url+'">'+link+' →</a><button class="btn" data-ask="join" data-subject="'+name+'">Become a Partner</button>'
}
$('#choices').innerHTML=models.map(m=>'<button>'+m[0]+'</button>').join('')
all('#choices button').forEach((el,i)=>el.onclick=()=>model(i));model(0)
$('#benefits').innerHTML=[
['Deal registration','Share a project reference and timeline for vendor eligibility review.','deal','Start a request',0],
['Presales support','Review architecture, sizing and a bill of quantities with our team.','design','Discuss a design',1],
['Demo & proof of concept','Agree on a test environment and measurable success criteria.','demo','Plan a test',2],
['Partner Academy','Arrange role-based training for your sales or technical team.','train','Request training',4],
['Joint marketing','Plan a customer workshop or request campaign materials.','market','Plan a campaign',5],
['Sales resources','Prepare a proposal using discovery questions and a presentation outline.','','Get templates',6],
['After-sales support','Share an issue with local engineers for troubleshooting and vendor coordination.','help','Ask for support',7],
['Renewal planning','Review expiry dates, license quantities and changes in scope.','renew','Review licenses',8]
].map(([title,d,k,a,i])=>'<div>'+icon(i)+'<h3>'+title+'</h3><p>'+d+'</p>'+(k?action(k,a+' →'):'<a href="#resources"><b>'+a+' →</b></a>')+'</div>').join('')
const offers=[
['Managed endpoint security','Review device coverage and report unresolved alerts.','ESET Endpoint Security|eset-endpoint-security,Sangfor EPP|sangfor-epp',1],
['SOC as a service','Collect agreed logs and define who investigates each alert.','PRE Security SIEM|pre-security-siem',1],
['Managed detection & response','Set escalation contacts and agree on incident reporting.','Sangfor MDR|sangfor-mdr',1],
['Data protection','Map sensitive files, pilot policies and review exceptions.','Safetica DLP|safetica-dlp,Sangfor ZTDP|sangfor-ztdp',2],
['Managed Wi-Fi','Survey a site, install access points and monitor coverage.','Sundray Wi-Fi|sundray-wifi',2],
['Virtualization modernization','Inventory servers, test migration and plan support after cutover.','Sangfor HCI|sangfor-hci,Sangfor aSV|sangfor-asv',2],
['Backup as a service','Check backup jobs and document sample restores.','Vinchin Backup & Recovery|vinchin-backup-recovery',1],
['Disaster recovery','Plan a recovery site and schedule failover exercises.','Sangfor HCI|sangfor-hci,Vinchin|vinchin-backup-recovery',2],
['Microsoft 365 protection','Review mail threats and test mailbox recovery.','Hornetsecurity Email|hornetsecurity-email-security,Microsoft 365 Backup|hornetsecurity-microsoft-365-backup',1],
['Secure remote access','Pilot access for a remote team and review policies regularly.','Sangfor SASE|sangfor-sase',2]]
const labels=['All services','Recurring','Project + support']
$('#filters').innerHTML=labels.map(x=>'<button>'+x+'</button>').join('')
function filterServices(n){
 all('#filters button').forEach((el,j)=>el.setAttribute('aria-pressed',n===j))
 $('#offers').innerHTML=offers.filter(row=>!n||row[3]===n).map(([name,d,items,type])=>'<div><div><b>'+name+'</b><p>'+d+'</p></div><div>'+items.split(',').map(a=>{const [x,y]=a.split('|');return '<a href="/products/'+y+'/">'+x+'</a>'}).join('<br>')+'</div><small>'+labels[type]+'</small>'+action('design','Discuss →',name)+'</div>').join('')
}
all('#filters button').forEach((el,i)=>el.onclick=()=>filterServices(i));filterServices(0)
$('#paths').innerHTML=[['Sales','Practice customer discovery, product positioning and a first proposal for a branch office.'],['Presales','Build an HCI migration plan with sizing assumptions, a bill of quantities and POC acceptance criteria.'],['Technical','Plan a hands-on lab for deployment, troubleshooting and a documented recovery test.'],['Management','Map renewal opportunities, service ownership and staffing for a recurring support offer.']].map(([name,d],i)=>'<details '+(i?'':'open')+'><summary>'+name+'</summary><p>'+d+'</p>'+action('train','Request this session →',name)+'</details>').join('')
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-ask]');if(!b)return
 const {ask,subject}=b.dataset,[title,label,hint,details]=jobs[ask]
 openPanel('<h2 id="heading">'+title+'</h2><form><label>Your name<input name="person" autocomplete="name" required maxlength="80"></label><label>Company<input name="company" autocomplete="organization" required maxlength="90"></label><label>'+label+'<input name="topic" required maxlength="100" placeholder="'+hint+'"></label><label>Details<textarea required name="details" maxlength="650" placeholder="'+details+'"></textarea></label><p>'+ (ask==='deal'?'Registration requires confirmation from Elitech. Omit confidential customer details. ':'')+'Review and send the draft in your email app, or copy the request to sales@elitech-dist.com.</p><div class="pa"><button class="btn">Open Email Draft</button><button type="button" id="copyBrief">Copy request</button></div><div role="status" id="copyStatus"></div></form>')
 const f=$('#modal form');f.elements.topic.value=subject||''
 const body=()=>[title,'',label+' — '+f.elements.topic.value,f.elements.details.value,'',f.elements.person.value,f.elements.company.value].join('\n')
 f.onsubmit=e=>{e.preventDefault();location.href='mailto:sales@elitech-dist.com?subject='+encodeURIComponent(title+' - '+f.elements.company.value)+'&body='+encodeURIComponent(body())}
 $('#copyBrief').onclick=async()=>{if(!f.reportValidity())return;try{await navigator.clipboard.writeText(body());$('#copyStatus').textContent='Copied. Send to sales@elitech-dist.com.'}catch{const t=document.createElement('textarea');t.value=body();$('#copyStatus').replaceChildren(t);t.select()}}
})
})()
$('#downloads').innerHTML=[['Customer discovery','discovery.txt'],['Bill of quantities','boq.csv'],['POC & acceptance checklist','pilot.csv'],['Proposal presentation outline','proposal.txt'],['Campaign invitation · English / Khmer','campaign.txt']].map(([n,f])=>'<a download href="templates/'+f+'">'+n+'<small>'+f.split('.')[1].toUpperCase()+' ↓</small></a>').join('')
{
 const request=new URLSearchParams(location.search).get('request')
 if(['deal','quote','demo'].includes(request)) $('#quick [data-ask="'+request+'"]').click()
}
