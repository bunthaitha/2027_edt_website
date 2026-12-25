let kh=new URL(location.href).searchParams.get('lang')==='km'
const L=(a,b)=>kh?b:a
const khSectors=['ធនាគារ និងហិរញ្ញវត្ថុ','សុខាភិបាល','ផលិតកម្ម','អប់រំ','លក់រាយ',...newSectors.map(x=>x[2])]
const khAreas=['បណ្ដាញ','ហេដ្ឋារចនាសម្ព័ន្ធ','សន្តិសុខសាយប័រ','ការពារទិន្នន័យ','បម្រុង និងស្ដារទិន្នន័យ']
const sector=i=>L(industries[i],khSectors[i]),area=j=>L(areas[j],khAreas[j])
const khTitles=`បណ្ដាញសាខាធនាគារ|កុំព្យូទ័រនិម្មិតសម្រាប់បេឡាករ|តាមដានសុវត្ថិភាពធនាគារ|ការពារឯកសារឥណទាន|ស្ដារសេវាសាខា
បែងចែកបណ្ដាញមន្ទីរពេទ្យ|កម្មវិធីពេទ្យ និងរូបភាពវេជ្ជសាស្ត្រ|តាមដានឧបករណ៍ពេទ្យ|ចែករំលែកទិន្នន័យអ្នកជំងឺ|ស្ដារប្រព័ន្ធមន្ទីរពេទ្យ
បំបែកបណ្ដាញរោងចក្រ|ប្រព័ន្ធគ្រប់គ្រងផលិតកម្ម|តាមដានខ្សែផលិតកម្ម|ការពារប្លង់វិស្វកម្ម|ស្ដារកម្មវិធីផលិតកម្ម
បណ្ដាញ Wi-Fi ក្នុងសាលា|បន្ទប់កុំព្យូទ័ររួម|ការពារគ្រូ និងសិស្ស|ការពារប្រវត្តិសិស្ស|ស្ដារមេរៀន និងកិច្ចការ
ភ្ជាប់ម៉ាស៊ីនគិតប្រាក់|ប្រព័ន្ធស្តុកទំនិញ|តាមដានហាងច្រើនសាខា|ការពារទិន្នន័យអតិថិជន|ស្ដារប្រព័ន្ធហាង
បណ្ដាញមន្ត្រីឥណទាន|កុំព្យូទ័ររួមនៅសាខា|តាមដានកុំព្យូទ័រចល័ត|ការពារឯកសារអ្នកខ្ចី|ស្ដារកំណត់ត្រាសងប្រាក់
ចូលប្រព័ន្ធសំណងពីចម្ងាយ|គ្រប់គ្រងបណ្ណធានា|ពិនិត្យឯកសារសំណង|ការពារទិន្នន័យសំណងក្នុង AI|ស្ដារឯកសារសំណង
បណ្ដាញទូទាត់ប្រាក់|ប្រព័ន្ធទូទាត់ប្រាក់|តាមដានសុវត្ថិភាពប្រតិបត្តិការ|ការពារទិន្នន័យអាជីវករ|ស្ដារកំណត់ត្រាទូទាត់
បណ្ដាញបម្រើប្រជាពលរដ្ឋ|ប្រព័ន្ធគ្រប់គ្រងសំណុំរឿង|តាមដានសុវត្ថិភាពតាមអង្គភាព|ការពារឯកសាររដ្ឋ|ស្ដារប្រព័ន្ធអាជ្ញាបណ្ណ
បណ្ដាញសេវាអតិថិជន|គ្រប់គ្រងអ្នកប្រើសេវា|តាមដានបណ្ដាញសេវា|ការពារទិន្នន័យអ្នកប្រើសេវា|ស្ដារប្រព័ន្ធបើកសេវា
Wi-Fi ភ្ញៀវ និងបុគ្គលិក|ប្រព័ន្ធកក់បន្ទប់|ការពារកុំព្យូទ័រទទួលភ្ញៀវ|ការពារលិខិតឆ្លងដែន|ស្ដារទិន្នន័យកក់បន្ទប់
Wi-Fi សម្រាប់ស្កេនទំនិញ|ប្រព័ន្ធតាមដានដឹកជញ្ជូន|តាមដានការជូនដំណឹងក្លែងក្លាយ|ការពារឯកសារគយ|ស្ដារប្រព័ន្ធឃ្លាំង
បណ្ដាញរាយការណ៍តាមតំបន់|របាយការណ៍កុងទ័រ|តាមដានបណ្ដាញប្រតិបត្តិការ|ការពារប្លង់ហេដ្ឋារចនាសម្ព័ន្ធ|ស្ដារទិន្នន័យកុងទ័រ
ការចូលប្រើប្រព័ន្ធពីការដ្ឋាន|ពិនិត្យប្លង់ពីចម្ងាយ|ពិនិត្យវិក្កយបត្រក្លែងក្លាយ|ការពារឯកសារដេញថ្លៃ|ស្ដារប្លង់ដែលបានអនុម័ត
បណ្ដាញការិយាល័យ|រួមបញ្ចូលម៉ាស៊ីនមេ|ការពារអ៊ីមែលបោកប្រាស់|ការពារព័ត៌មានប្រាក់ខែ|ស្ដារវិក្កយបត្រ`.split('\n').map(x=>x.split('|'))
const menu=[['design','Architecture','ប្លង់ប្រព័ន្ធ'],['challenges','Business challenges','បញ្ហាអាជីវកម្ម'],['library','All 75 designs','ប្លង់ទាំង ៧៥'],['stories','Customer stories (50)','បទពិសោធន៍'],['assessment','Request assessment','ស្នើវាយតម្លៃ']]
const problems=[
['Slow Wi-Fi','Wi-Fi យឺត',0,'ap sw','Check coverage, device density and uplink capacity.','ពិនិត្យសេវាគ្របដណ្ដប់ និងចំនួនឧបករណ៍។'],
['Unauthorized network access','ចូលបណ្ដាញគ្មានសិទ្ធិ',0,'nac fw','Separate guests and verify device admission.','បែងចែកបណ្ដាញភ្ញៀវ និងផ្ទៀងផ្ទាត់ឧបករណ៍។'],
['Secure remote work','ធ្វើការពីចម្ងាយ',0,'sase swg','Define access by user and approved application.','កំណត់សិទ្ធិអ្នកប្រើតាមកម្មវិធី។'],
['Virtualization costs','ថ្លៃប្រព័ន្ធនិម្មិត',1,'asv hci','Compare reusing compatible storage with a cluster refresh.','ប្រៀបធៀបការប្រើ Storage ចាស់ និង HCI ថ្មី។'],
['Storage growth','ទំហំផ្ទុកមិនគ្រប់',1,'stor','Measure used capacity, growth and read/write demand.','វាស់ទំហំផ្ទុក និងល្បឿនអានសរសេរ។'],
['Ransomware recovery','ស្ដារទិន្នន័យក្រោយ Ransomware',4,'eset vin','Pair endpoint prevention with a tested restore plan.','ការពារ Endpoint និងសាកល្បងស្ដារទិន្នន័យ។'],
['Limited security staff','ខ្វះក្រុមសន្តិសុខ',2,'mdr','Agree on monitoring hours and who can authorize response.','កំណត់ម៉ោងតាមដាន និងអ្នកអនុម័ត។'],
['Low threat visibility','មិនឃើញហានិភ័យទាន់ពេល',2,'ndr xdr siem','Prioritize sources and validate alert correlation.','ជ្រើសប្រភព Log និងសាកល្បងការជូនដំណឹង។'],
['Phishing emails','អ៊ីមែលបោកប្រាស់',2,'mail','Review suspicious messages and quarantine handling.','ពិនិត្យអ៊ីមែលសង្ស័យ និងការដាក់ដោយឡែក។'],
['Sensitive file leaks','បែកធ្លាយឯកសារ',3,'dlp ztdp','Define rules for local copies and cloud uploads.','កំណត់ច្បាប់ចម្លងឯកសារ និងផ្ទុកលើ Cloud។'],
['AI data exposure','បែកធ្លាយទិន្នន័យតាម AI',3,'ztdp','Test supported AI tools using fictional sensitive data.','សាកល្បងការពារទិន្នន័យគំរូក្នុង AI។'],
['Disaster recovery','ការស្ដារក្រោយគ្រោះមហន្តរាយ',4,'hci vin','Define acceptable downtime and data loss before sizing.','កំណត់រយៈពេលផ្អាក និងទិន្នន័យអាចបាត់បង់។']]
const title=(i,j)=>L(plans[i][j][0],khTitles[i][j])
const opts=(arr,selected)=>arr.map((v,i)=>'<option value="'+i+'" '+(i==selected?'selected':'')+'>'+v+'</option>').join('')
const prod=id=>'<a href="/products/'+catalog[id][0]+'/">'+catalog[id][1]+'</a>'
const productList=ids=>'<div class="tokens">'+ids.map(prod).join('')+'</div>'
const designURL=(i,j)=>'?industry='+industryKeys[i]+'&solution='+areaKeys[j]+(kh?'&lang=km':'')
const linkDesign=(i,j)=>'<a class="designLink" href="'+designURL(i,j)+'">'+title(i,j)+'</a>'
const khDesc={sw:'បែងចែកបណ្ដាញមានខ្សែតាម VLAN។',ap:'ផ្ដល់ Wi-Fi សម្រាប់អ្នកប្រើតាមទីតាំង។',nac:'ផ្ទៀងផ្ទាត់អ្នកប្រើ និងឧបករណ៍។',fw:'កំណត់ចរាចរណ៍ឆ្លងតំបន់បណ្ដាញ។',hci:'រួមបញ្ចូលធនធានគណនា និងទំហំផ្ទុក។',asv:'គ្រប់គ្រងម៉ាស៊ីនមេនិម្មិត។',stor:'ផ្ដល់ទំហំផ្ទុករួមសម្រាប់កម្មវិធី។',vdi:'ផ្ដល់កុំព្យូទ័រនិម្មិតពីមជ្ឈមណ្ឌល។',swg:'ត្រួតពិនិត្យការប្រើប្រាស់អ៊ីនធឺណិត។',ndr:'តាមដានចរាចរណ៍បណ្ដាញខុសប្រក្រតី។',xdr:'ភ្ជាប់ការជូនដំណឹងពីប្រភពផ្សេងៗ។',epp:'ទប់ស្កាត់មេរោគលើឧបករណ៍។',mdr:'តាមដាន និងជួយឆ្លើយតបតាមកិច្ចសន្យា។',sase:'គ្រប់គ្រងសិទ្ធិចូលពីចម្ងាយ។',ztdp:'ការពារទិន្នន័យលើកម្មវិធីដែលគាំទ្រ។',eset:'ការពារកុំព្យូទ័រពីមេរោគ។',edr:'ស៊ើបអង្កេតសកម្មភាពលើកុំព្យូទ័រ។',dlp:'គ្រប់គ្រងការចម្លងឯកសាររសើប។',siem:'ប្រមូល និងស្វែងរកកំណត់ហេតុសុវត្ថិភាព។',vin:'បម្រុង និងស្ដារម៉ាស៊ីននិម្មិត។',mail:'ច្រោះសារបោកប្រាស់ និងមេរោគ។',m365:'ស្ដារឯកសារ និងអ៊ីមែល Microsoft 365។'}
const txt=(s,en,km)=>$(s).textContent=L(en,km)
let zoom=1
function picture(id,kind){
 const src={ap:'equipment/ap.jpg',sw:'equipment/switch.jpg',hci:'/community/server.jpg'}[id]
 return src?'<img class="device" alt="" src="'+src+'">':icon(kind)
}
function enhance(i,j,nodes){
 $('#sector').value=i
 zoom=1;resizeMap()
 if(!kh)return
 $('#context').textContent=sector(i)+' / '+area(j)
 $('#planTitle').textContent=title(i,j)
 $('#purpose').textContent=['បែងចែកសិទ្ធិប្រើប្រាស់ និងគ្រប់គ្រងការតភ្ជាប់បណ្ដាញ។','រៀបចំធនធានសម្រាប់កម្មវិធី និងទិន្នន័យសំខាន់ៗ។','តាមដានហានិភ័យ និងកំណត់អ្នកទទួលខុសត្រូវឆ្លើយតប។','គ្រប់គ្រងការចម្លង និងចែករំលែកទិន្នន័យរសើប។','កំណត់ទិន្នន័យដែលត្រូវស្ដារមុន និងរយៈពេលដែលអាចផ្អាកសេវាបាន។'][j]
 $('#flow').textContent=nodes.filter(([id])=>catalog[id]).map(([id])=>catalog[id][1]+' '+khDesc[id]).join(' ')
 $('#test').textContent=['សាកល្បងដោយប្រើគណនីដែលមានសិទ្ធិ និងគណនីដែលគ្មានសិទ្ធិ។ ពិនិត្យលទ្ធផលក្នុងកំណត់ហេតុ។','សាកល្បងកម្មវិធីនៅពេលមានអ្នកប្រើច្រើន ហើយប្រៀបធៀបល្បឿននឹងគោលដៅ។','ប្រើការជូនដំណឹងគំរូ ហើយផ្ទៀងផ្ទាត់ប្រភព ពេលវេលា និងអ្នកទទួលខុសត្រូវ។','ប្រើឯកសារគំរូដើម្បីសាកល្បងការផ្ទេរដែលអនុញ្ញាត និងមិនអនុញ្ញាត។','ស្ដារទិន្នន័យសាកល្បងក្នុងបណ្ដាញដាច់ដោយឡែក រួចផ្ទៀងផ្ទាត់ពេលវេលា និងភាពត្រឹមត្រូវ។'][j]
 all('#components span').forEach((s,k)=>s.textContent=khDesc[nodes.filter(([id])=>catalog[id])[k][0]])
}
function resizeMap(){
 $('.map').style.width=zoom*100+'%'
 $('#minus').disabled=zoom<=1;$('#plus').disabled=zoom>=1.75
}
$('#minus').onclick=()=>{zoom-=.25;resizeMap()}
$('#plus').onclick=()=>{zoom+=.25;resizeMap()}
$('#motion').onclick=()=>{const on=$('figure').classList.toggle('flowing');$('#motion').setAttribute('aria-pressed',on);txt('#motion',on?'Pause flow':'Animate flow',on?'ផ្អាក':'បង្ហាញចលនា')}
$('#full').onclick=()=>{const open=$('figure').classList.toggle('expanded');document.body.classList.toggle('freeze',open);txt('#full',open?'Close':'Fullscreen',open?'បិទ':'ពេញអេក្រង់')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('figure.expanded'))$('#full').click()})
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const sectorOptions=()=>opts(industries.map((_,n)=>sector(n)),currentIndustry)
const problemOptions=()=>opts(problems.map(p=>L(p[0],p[1])),0)
function challenges(){
 return '<label>'+L('Industry','វិស័យ')+'<select id="challengeSector">'+sectorOptions()+'</select></label><div class="tileGrid">'+problems.map(([en,km,j,ids,a,b],k)=>'<article><h3>'+L(en,km)+'</h3><p>'+L(a,b)+'</p>'+productList(ids.split(' '))+'<button class="textAction" data-problem="'+k+'">'+L('Plan this project','រៀបចំគម្រោង')+'</button></article>').join('')+'</div>'
}
function browse(){
 return '<label>'+L('Search by industry, product or project','ស្វែងរកតាមវិស័យ ផលិតផល ឬគម្រោង')+'<input id="lookup" type="search" placeholder="Sangfor, Wi-Fi, HCI…"></label><div id="matches"></div>'
}
function filter(){
 const q=$('#lookup').value.toLowerCase().trim()
 $('#matches').innerHTML=plans.map((row,i)=>{
 const list=row.map((r,j)=>{
 const text=[industries[i],sector(i),area(j),areas[j],r[0],r[1],title(i,j),...r[2].split('|').map(n=>catalog[n.split(' ')[0]]?.[1])].join(' ')
 return text.toLowerCase().includes(q)?linkDesign(i,j):''
 }).join('')
 return list?'<div class="group"><strong>'+sector(i)+'</strong>'+list+'</div>':''
 }).join('')||L('No matching designs. Try another product or industry.','រកមិនឃើញ។ សូមសាកល្បងពាក្យផ្សេង។')
}
const field=(id,en,km,content)=>'<label for="'+id+'">'+L(en,km)+content+'</label>'
const number=(id,en,km,min)=>field(id,en,km,'<input id="'+id+'" required type="number" min="'+min+'" max="10000000" step="1">')
let draft='',modelReady=false
function finder(){
 return '<details class="advisor"><summary>'+L('Help me choose a challenge','ជួយខ្ញុំជ្រើសបញ្ហា')+'</summary><p id="aiNote">'+L('Describe your project without customer names or sensitive information. Suggestions run in this browser.','សូមពិពណ៌នាគម្រោងដោយមិនបញ្ចូលព័ត៌មានសម្ងាត់។ ការណែនាំដំណើរការក្នុងកម្មវិធីរុករក។')+'</p><textarea maxlength="500" id="need" aria-label="Project need" placeholder="'+L('Example: Our branches have slow wireless connections.','ឧទាហរណ៍៖ Wi-Fi នៅសាខាយឺត។')+'"></textarea><button id="suggest" class="secondary">'+L('Suggest a challenge','ណែនាំបញ្ហា')+'</button><p id="advice" role="status"></p></details>'+
 '<form id="questionnaire"><div class="formGrid">'+field('business','Industry','វិស័យ','<select id="business">'+sectorOptions()+'</select>')+field('issue','Main challenge','បញ្ហាចម្បង','<select id="issue">'+problemOptions()+'</select>')+number('staff','Employees','ចំនួនបុគ្គលិក',1)+number('sites','Sites including head office','ទីតាំងរួមទាំងការិយាល័យកណ្ដាល',1)+number('servers','Servers','ម៉ាស៊ីនមេ',0)+number('devices','Endpoints','ឧបករណ៍អ្នកប្រើ',0)+field('existing','Current technology','បច្ចេកវិទ្យាបច្ចុប្បន្ន','<input id="existing" maxlength="120" placeholder="Microsoft 365, VMware, ...">')+field('budget','Estimated budget (USD)','ថវិកាប៉ាន់ស្មាន (USD)','<select id="budget"><option>'+L('Undecided','មិនទាន់កំណត់')+'</option><option>Under $5,000</option><option>$5,000–$25,000</option><option>$25,000–$100,000</option><option>Over $100,000</option></select>')+'</div><button class="btn">'+L('Show my recommendation','បង្ហាញការណែនាំ')+'</button></form><div id="result"></div>'
}
async function advise(){
 const msg=$('#need').value.trim(),out=$('#advice')
 if(!msg){out.textContent=L('Enter a project need first.','សូមបញ្ចូលតម្រូវការជាមុន។');return}
 const words=[/wi-?fi|wireless|coverage|យឺត/i,/unauthor|guest|nac|សិទ្ធិ/i,/remote|vpn|ពីចម្ងាយ/i,/virtual|vmware|hypervisor|និម្មិត/i,/storage|capacity|ផ្ទុក/i,/ransom|malware|មេរោគ/i,/staff|analyst|mdr|បុគ្គលិក/i,/alert|siem|logs?|monitor|តាមដាន/i,/phish|spam|email|អ៊ីមែល/i,/leak|usb|dlp|បែកធ្លាយ/i,/\bai\b|chatgpt|prompt/i,/backup|restore|disaster|ស្ដារ|បម្រុង/i]
 let k=words.findIndex(x=>x.test(msg)),ai=false
 if(/\bai\b|chatgpt/i.test(msg))k=10
 const btn=$('#suggest');btn.disabled=true;out.textContent=L('Checking…','កំពុងពិនិត្យ…')
 try{
 if(!kh && window.LanguageModel && await LanguageModel.availability()==='available'){
 const model=await LanguageModel.create()
 try{
 const answer=await model.prompt('Classify the following request. Return only the number of the closest topic or 99 if unknown. '+problems.map((p,i)=>i+' '+p[0]).join(', ')+'. Request: '+msg)
 if(/^(\d|10|11)$/.test(answer.trim())){k=Number(answer);ai=true}
 }finally{model.destroy()}
 }
 }catch{}
 btn.disabled=false
 if(!out.isConnected)return
 if(k<0){out.textContent=L('Choose the closest challenge manually below.','សូមជ្រើសបញ្ហាដែលសមស្របខាងក្រោម។');return}
 $('#issue').value=k;$('#result').replaceChildren()
 out.textContent=(ai?'On-device AI · ':L('Keyword match · ','ពាក្យគន្លឹះ · '))+L(problems[k][0],problems[k][1])+' — '+L(problems[k][4],problems[k][5])
}
function recommend(e){
 e.preventDefault()
 const [i,k,people,sites,servers,devices]=['business','issue','staff','sites','servers','devices'].map(x=>Number($('#'+x).value))
 const tech=$('#existing').value.trim(),budget=$('#budget').value
 const [en,km,j,ids,why,whyKm]=problems[k]

 const products=new Set(ids.split(' '))
 if(k===3){products.delete(/san\b|nas\b|shared storage/i.test(tech)?'hci':'asv')}
 if(/365|m365/i.test(tech)&&j===4)products.add('m365')
 if(sites>1&&j===0)products.add('fw')
 if(!servers&&j===4&&products.has('m365')){products.delete('vin');products.delete('hci')}
 const scope=id=>({
 ap:L('Survey coverage and concurrent users at '+sites+' site(s).','វាស់សេវាគ្របដណ្ដប់នៅ '+sites+' ទីតាំង។'),
 sw:L('Count wired ports and PoE load per site.','រាប់ច្រក និងថាមពល PoE តាមទីតាំង។'),
 fw:L('Review '+sites+' site boundaries and any HA pairs.','ពិនិត្យព្រំដែនបណ្ដាញ '+sites+' ទីតាំង និង HA។'),
 vin:L('Inventory '+servers+' servers, VM count, retention and daily change.','ពិនិត្យម៉ាស៊ីនមេ '+servers+' និងចំនួន VM។'),
 hci:L('Size CPU, RAM and storage for '+servers+' existing servers and growth.','វាស់ CPU, RAM និង Storage សម្រាប់ម៉ាស៊ីនមេ '+servers+'។'),
 asv:L('Verify host and storage support for '+servers+' servers.','ពិនិត្យភាពត្រូវគ្នានៃម៉ាស៊ីនមេ '+servers+'។'),
 mail:L('Confirm mailbox count for '+people+' staff.','ពិនិត្យចំនួនអ៊ីមែលសម្រាប់បុគ្គលិក '+people+' នាក់។'),
 siem:L('Measure log volume and retention by source.','វាស់បរិមាណ និងរយៈពេលរក្សា Log។'),
 eset:L('Review '+devices+' endpoints for OS support.','ពិនិត្យប្រព័ន្ធលើឧបករណ៍ '+devices+'។'),
 dlp:L('Check policy coverage across '+devices+' endpoints.','ពិនិត្យគោលការណ៍លើឧបករណ៍ '+devices+'។')
 })[id]||L(catalog[id][3],khDesc[id])
 const selected=[...products]
 const url=designURL(i,j)
 draft=[industries[i]+' / '+en,people+' employees, '+sites+' sites, '+servers+' servers, '+devices+' endpoints','Existing technology: '+(tech||'Unspecified'),'Budget: '+budget,...selected.map(id=>catalog[id][1]+' — '+scope(id)),'Reference: '+new URL(url,location.href)].join('\n')
 $('#result').innerHTML='<h3>'+L(en,km)+'</h3><p>'+L(why,whyKm)+'</p><p>'+L('Confirm quantities and pricing with Elitech after a site review.','សូមផ្ទៀងផ្ទាត់ចំនួន និងតម្លៃជាមួយ Elitech ក្រោយពិនិត្យទីតាំង។')+'</p><h3>'+L('Preliminary equipment and licenses','ឧបករណ៍ និងអាជ្ញាបណ្ណបឋម')+'</h3>'+selected.map(id=>'<p>'+prod(id)+' · '+esc(scope(id))+'</p>').join('')+'<p>'+L('Related industry design','ប្លង់ពាក់ព័ន្ធ')+' · <a href="'+url+'" target="_blank" rel="noopener">'+title(i,j)+'</a></p><div class="actions">'+['Demo','POC','Quotation','Assessment'].map((x,n)=>'<button class="secondary" data-request="'+x+'">'+L('Request '+x,['ស្នើ Demo','ស្នើ POC','ស្នើតម្លៃ','ស្នើវាយតម្លៃ'][n])+'</button>').join('')+'</div>'
 $('#result').scrollIntoView({block:'nearest'})
}
function assessment(kind='Assessment',body=''){
 openPanel('<h2 id="heading">'+L('Request '+kind,'ស្នើ '+kind)+'</h2><form id="lead">'+field('who','Contact name','ឈ្មោះ','<input id="who" required maxlength="70" autocomplete="name">')+field('firm','Company','ក្រុមហ៊ុន','<input id="firm" required maxlength="90" autocomplete="organization">')+field('email','Work email','អ៊ីមែល','<input id="email" type="email" required maxlength="110" autocomplete="email">')+field('brief','Project details','ព័ត៌មានគម្រោង','<textarea required id="brief" maxlength="1300">'+esc(body)+'</textarea>')+'<p>'+L('Review and send in your email app. CSV is a local file for manual CRM import.','ពិនិត្យ ហើយផ្ញើតាមកម្មវិធីអ៊ីមែល។ CSV សម្រាប់នាំចូល CRM ដោយដៃ។')+'</p><div class="actions"><button class="btn">'+L('Open email draft','បើកអ៊ីមែល')+'</button><button class="secondary" value="csv">Odoo CSV</button></div></form>')
 $('#lead').onsubmit=e=>{
 e.preventDefault()
 const [name,company,email,description]=['who','firm','email','brief'].map(s=>$('#'+s).value.trim())
 const subject=kind+' request — '+company
 if(e.submitter?.value==='csv'){
 const quote=x=>'"'+(/^[=+@-]/.test(x)?"'":'')+x.replaceAll('"','""')+'"'
 const s='Opportunity,Contact Name,Company Name,Email,Notes\r\n'+[subject,name,company,email,description].map(quote).join(',')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',s],{type:'text/csv;charset=utf-8'}));a.download='Elitech-CRM-lead.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }else location.href='mailto:sales@elitech-dist.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent([name,company,email,'',description].join('\n'))
 }
}
function view(key){
 if(key==='assessment'){assessment();return}
 const url=new URL(location.href)
 if(key==='design')url.searchParams.delete('view');else url.searchParams.set('view',key)
 if(url.href!==location.href)history.pushState(null,'',url)
 route()
}
function route(){
 const url=new URL(location.href)
 if(kh!==(url.searchParams.get('lang')==='km')){location.reload();return}
 const key=url.searchParams.get('view')||'design',panel=$('#toolView')
 display()
 all('#tools button,#finder').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===key))
 const render={challenges,library:browse,stories,finder}
 panel.hidden=!Object.hasOwn(render,key);$('#library').hidden=!panel.hidden;panel.replaceChildren()
 if(panel.hidden)return
 const label=menu.find(m=>m[0]===key)
 const heading=label?L(label[1],label[2]):L('Solution Finder','ស្វែងរកដំណោះស្រាយ')
 document.title=heading+' | Elitech Cambodia'
 panel.innerHTML='<h2>'+heading+'</h2>'+render[key]()
 if(key==='stories')bindStories()
 if(key==='library'){$('#lookup').oninput=filter;filter()}
 if(key==='finder'){
 $('#questionnaire').onsubmit=recommend
 $('#questionnaire').oninput=()=>$('#result').replaceChildren()
 $('#suggest').onclick=advise
 }
}
$('#tools').innerHTML=menu.map(([id,en,km])=>'<button data-view="'+id+'">'+L(en,km)+'</button>').join('')
$('#finder').dataset.view='finder'
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.view)view(b.dataset.view)
 if(b.dataset.request)assessment(b.dataset.request,draft)
 if(b.dataset.problem!==undefined){
 const selected=$('#challengeSector').value
 view('finder');$('#business').value=selected;$('#issue').value=b.dataset.problem;$('#staff').focus()
 }
})
$('#locale').onclick=()=>{const u=new URL(location.href);if(kh)u.searchParams.delete('lang');else u.searchParams.set('lang','km');location.href=u.href}
$('#sector').innerHTML=opts(industries.map((_,i)=>sector(i)),0)
$('#sector').onchange=e=>choose(Number(e.target.value),currentArea)
makeButtons('.areas',kh?khAreas:areas)
all('.areas button').forEach((b,j)=>b.onclick=()=>choose(currentIndustry,j))
$('#ask').removeAttribute('data-topic')
$('#ask').addEventListener('click',e=>{e.stopPropagation();assessment('Assessment',title(currentIndustry,currentArea)+'\n'+location.href)})
txt('#headline','Explore IT solutions','ស្វែងរកដំណោះស្រាយ IT')
txt('#explain','Explore 75 designs across 15 industries, or answer a few questions to plan your project.','ជ្រើសរើសប្លង់ចំនួន ៧៥ សម្រាប់ ១៥ វិស័យ ឬឆ្លើយសំណួរដើម្បីរៀបចំគម្រោង។')
txt('#finder','Solution Finder','ស្វែងរកតាមតម្រូវការ')
txt('#locale','ខ្មែរ','English')
txt('#sectorLabel','Industry','វិស័យ')
txt('#mapTitle','Reference architecture','ប្លង់ប្រព័ន្ធគំរូ')
txt('#full','Fullscreen','ពេញអេក្រង់')
txt('#motion','Animate flow','បង្ហាញចលនា')
txt('#print','Print / Save PDF','បោះពុម្ព / PDF')
if(kh){
 document.documentElement.lang='km'
 txt('#copylink','','ចម្លងតំណ');txt('#ask','','ពិភាក្សាអំពីគម្រោង');txt('.pathlist summary','','មើលការតភ្ជាប់ជាអក្សរ')
 all('.design h3').forEach((x,i)=>x.textContent=['របៀបដំណើរការ','ការសាកល្បង','ផលិតផលក្នុងប្លង់នេះ'][i])
 all('figcaption span').forEach((s,i)=>s.lastChild.textContent=['ចរាចរណ៍ទិន្នន័យ','ការត្រួតពិនិត្យ','តំណផលិតផល'][i])
 txt('.scope p','','មុនដំឡើង សូមផ្ទៀងផ្ទាត់ម៉ូដែល អាជ្ញាបណ្ណ ភាពត្រូវគ្នា និងទំហំប្រព័ន្ធជាមួយ Elitech។')
}
route()
