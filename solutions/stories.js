const customerCases=[
["BYD",2,["hci"],"BYD chose a hyperconverged cluster to run the manufacturing execution system that coordinates production at an overseas industrial park.","https://www.sangfor.com/success-stories/byd-global-manufacturing-operation-sangfor-hci"],
["Adamson University",3,["ap"],"More than 300 access points brought Wi-Fi across campus, giving students a connection as they move between buildings.","https://www.sundray.com/case/c8a4cd63c0dc4c799ed7d5f011c8b62b"],
["Unibank S.A.",0,["vin"],"Administrators now manage VMware and XenServer backups in one console, reducing the work of checking two separate environments.","https://www.vinchin.com/customer-stories/unibank-sa.html"],
["Telekom Malaysia",9,["dlp"],"The tender evaluation team paired workstation controls with encrypted flash drives to protect confidential bids inside a restricted office.","https://safetica.com/resources/customer-stories/telekom-malaysia-has-a-leak-proof-office"],
["Kohlpharma",1,["eset"],"The pharmaceutical distributor rolled out endpoint and server protection in six weeks, giving IT one place to manage both.","https://www.eset.com/us/business/resource-center/customer-stories/a-healthy-cybersecurity-framework-for-kohlpharma/"],
["LPKF Laser & Electronics",2,["m365","mail"],"The laser manufacturer added a second cloud copy of Microsoft 365 data. Its IT team can switch between email and backup administration in one console.","https://go.hornetsecurity.com/downloads/case-studies/Case_Studies_LPKF_EN.pdf"],
["Nawadata",7,["sase"],"The Indonesian fintech provider replaced its legacy VPN with identity-based access, simplifying how distributed teams connect to business applications.","https://www.sangfor.com/success-stories/sangfor-athena-sase-nawadata-zero-trust"],
["Multimedia University",3,["vin"],"The university copied virtual machine backups between Cyberjaya and Melaka so each campus could support recovery at the other.","https://www.vinchin.com/customer-stories/multimedia-university.html"],
["Meiyijia",4,["mdr"],"Analysts verified alerts for the retailer and helped block threats. Sangfor reports that average response time fell from hours to about ten minutes in 2024.","https://www.sangfor.com/success-stories/meiyijia-cybersecurity-case-study-sangfor-athena-mdr"],
["BMW Invelt",4,["dlp"],"An audit showed where customer records could leave the dealership. The team introduced restrictions and guidance for staff handling CRM data.","https://safetica.com/resources/customer-stories/bmw-invelt-protects-its-crm-database"],
["Raicam Group",2,["edr","eset"],"The automotive supplier brought endpoint protection and incident investigation into a single management console with ESET Inspect.","https://www.eset.com/fileadmin/ESET/PH/B2B_Resource_centrum/Customer_stories/Raicam_Adopts_MDR_Solution/ESET_Raicam_Customer_story.pdf"],
["Zhongshan Hospital",1,["mdr"],"The hospital added managed detection and response to connect threat monitoring with incident handling as more clinical services went digital.","https://www.sangfor.com/success-stories/zhongshan-hospital"],
["Denipol Hospital",1,["vin"],"Instant recovery lets staff restart virtual machines from backups. Email alerts flag backup jobs that need attention.","https://www.vinchin.com/customer-stories/denipol-hospital.html"],
["Batam International University",3,["ap"],"The campus wireless design combined Wi-Fi coverage with a built-in firewall and tools for reviewing network use.","https://www.sundray.com/case/1c966aa8574c4e6b865bd9c09453b8c6"],
["Jordan Ahli Bank",0,["dlp"],"The bank replaced its previous data protection system. Multiple departments now use the same view of data activity to review daily processes.","https://safetica.com/resources/customer-stories/from-compliance-to-excellence-jordan-ahli-bank-achieved-more-than-just-gdpr-compliance-with-safetica"],
["ITMS Ireland",15,["mail"],"The managed service provider integrated Microsoft 365 email protection into the services it delivers to small and midsize customers.","https://go.hornetsecurity.com/downloads/case-studies/Case-Study-ITMS-Ireland.pdf"],
["AmWire",2,["vdi","hci"],"AmWire reused capacity originally intended for ERP and production systems to host virtual desktops, reducing the need for new hardware.","https://www.sangfor.com/videos/customer-success-sangfor-amwires-journey-industry-40"],
["Enbi Group",2,["vin"],"The manufacturer extended disaster recovery across national borders to protect data from its growing network of production sites.","https://www.vinchin.com/customer-stories/enbi-group.html"],
["Municipality of Guatemala",8,["dlp"],"Municipal IT gained visibility into information leaving through email and social networks and could control how staff shared it.","https://safetica.com/resources/customer-stories/the-municipality-of-guatemala-controls-data-sent-over-email-and-social-networks"],
["Clarkston School District",3,["eset"],"The district chose centrally managed protection for more than 1,000 devices so staff could oversee security across the school system.","https://web-assets.eset.com/fileadmin/ESET/US/B2B_Resource_centre/customer-stories/Customer_Case_Study_-_Clarkston_School_District_01.pdf"],
["Samart Infonet",9,["hci"],"The Thai provider centralized cloud infrastructure management and gave customers a self-service portal for managing cloud resources.","https://www.sangfor.com/success-stories/samart-infonet-sangfor-hci-thailand"],
["Samutprakarn Hospital",1,["vin"],"The hospital switched to incremental VMware backups and added job notifications so staff could spot failures sooner.","https://www.vinchin.com/customer-stories/samutprakarn-hospital.html"],
["Voltamp Transformers",2,["dlp"],"The manufacturer replaced its previous controls to protect both client lists and sensitive manufacturing information.","https://safetica.com/resources/customer-stories/safetica-prevents-data-leaks-for-voltamp-transformers?hs_amp=true"],
["Uhamka University",3,["ap"],"The campus Wi-Fi design covered teaching rooms, the library and outdoor spaces, with a target of 4,000 simultaneous users.","https://sundray.com/case/c3f46777b9104ec58d3f50e71e05b15c"],
["Global Care Hospital",1,["hci","vdi"],"The hospital’s IT director explains how virtual desktops and shared infrastructure helped simplify operations alongside new endpoint and internet controls.","https://www.sangfor.com/videos/global-care-hospital-customer-sharing-deepak-cheraparambil-it-director-global-care-hospital"],
["INVEX Controladora",0,["vin"],"The finance team scheduled backup jobs that move data outside the production LAN, leaving more network capacity for business applications.","https://www.vinchin.com/customer-stories/invex-controladora.html"],
["DPD Czech Republic",11,["dlp"],"The parcel carrier set separate sharing rules for websites and cloud services while keeping routine work moving.","https://safetica.com/resources/customer-stories/dpd-knows-there-is-no-threat-to-their-sensitive-data"],
["Capital City Club",10,["eset"],"The club selected ESET PROTECT Entry so its IT team could administer endpoint protection centrally.","https://web-assets.eset.com/fileadmin/ESET/US/B2B_Resource_centre/customer-stories/Customer_Case_Study_-Capital_City_Club.pdf"],
["PT Agro Boga Utama",11,["hci"],"The food distributor combined infrastructure across sites with continuous virtual machine backups and replication for disaster recovery.","https://www.sangfor.com/success-stories/pt-agro-boga-utama-transforms-it-operations-sangfor-hci"],
["Helpdesq",15,["mail","m365"],"The UK reseller moved customers to a combined email security and backup service to tackle fraud and give staff direct access to support.","https://go.hornetsecurity.com/downloads/case-studies/helpdesq-case-study.pdf"],
["National University of Mongolia",3,["vin"],"The university reduced backup administration by saving only changed data and using instant recovery to bring virtual machines back online.","https://www.vinchin.com/customer-stories/national-university-of-mongolia.html"],
["Krakowski Bank Spółdzielczy",0,["dlp"],"The cooperative bank combined data loss prevention with employee education so staff could recognize risky ways of handling customer information.","https://safetica.com/resources/customer-stories/krakowski-bank-spoldzielczy-mitigates-insider-risk-through-employee-awareness-and-education?hsLang=es"],
["Malaysian Rubber Council",8,["mdr"],"Managed analysts gave the council investigated alerts and recommended actions without the lead time of building its own security operations center.","https://www.sangfor.com/success-stories/malaysian-rubber-council-cybersecurity-case-study-athena-mdr"],
["Hyundai Motor R&D Center China",2,["vin"],"As research data grew, the center added VMware backup and rapid recovery to address the limits of its tape-based recovery process.","https://www.vinchin.com/customer-stories/hyundai-motor-r-d-center-china-co-ltd.html"],
["Bakrie University",3,["ap","sw"],"As the university expanded across three more floors, it adopted a shared management approach for wired and wireless networks.","https://www.sundray.com/case/cc21eb449df04b50a9894a96c2eea84c"],
["Grenzebach",2,["eset"],"The engineering group connected endpoint security to the ESET PROTECT console so administrators could manage protection across the organization.","https://www.eset.com/gr/business/resource-center/customer-stories/centrally-managed-it-security-for-grenzebach/"],
["Šiauliai State University of Applied Sciences",3,["dlp"],"The university gained a clearer view of how staff handle sensitive files, helping its IT center identify potential leaks and support GDPR reviews.","https://safetica.com/resources/customer-stories/siaulai-state-university-enhances-data-security-and-gdpr-compliance-with-safetica"],
["China Unicom",9,["vin"],"For a hospital customer, the telecom provider unified backup and disaster recovery across a mix of computing environments.","https://www.vinchin.com/customer-stories/china-unicom.html"],
["Ramsay Sime Darby Healthcare",1,["hci","swg"],"The group paired hyperconverged infrastructure with internet access controls to support clinical users at its Indonesian hospitals.","https://www.sangfor.com/videos/ramsay-sime-darby-healthcare-success-story"],
["La Equitativa",6,["vin"],"The insurer moved high-volume backup traffic off the local network to speed up copies and recovery.","https://www.vinchin.com/customer-stories/la-equitativa.html"],
["TAS United",15,["dlp"],"The contact center switched from Forcepoint to Safetica to protect personal and medical information handled by its operators.","https://safetica.com/resources/customer-stories/tas-united-success-story-a-smooth-switch"],
["PetroChina",12,["vin"],"The energy company adopted a VMware backup system designed to grow with the number of virtual workloads supporting its operations.","https://www.vinchin.com/customer-stories/petrochina.html"],
["PP&C Auditores",15,["dlp"],"The audit firm introduced controls on outbound communications to protect client files shared outside the firm and support privacy reviews.","https://safetica.com/resources/customer-stories/pp-c-auditores-independentes-cost-effectively-solved-their-gdpr-compliance-and-data-security-with-safetica"],
["Sahadharawat",2,["vin"],"The Thai packaging producer integrated backup into its existing VMware environment, simplifying protection as it digitized operations.","https://www.vinchin.com/customer-stories/sahadharawat-co-ltd.html"],
["NAFFCO",2,["dlp"],"The fire safety equipment manufacturer used security audits and controls on outgoing data to keep sensitive company information inside the business.","https://safetica.com/resources/customer-stories/naffco-prevents-sensitive-data-from-leaving-the-company-with-safetica"],
["Yatırım Finansman",0,["vin"],"The investment firm centralized VMware backups so its team could recover business systems faster after an interruption.","https://www.vinchin.com/customer-stories/yatirim-finansman.html"],
["Tien Tuan Pharmaceutical Machinery",2,["dlp"],"The machinery maker introduced controls for sensitive information across its equipment design, manufacturing and delivery work.","https://safetica.com/resources/customer-stories/tien-tuan-pharmaceutical-machinery-a-client-success-story-in-data-protection-and-dlp-solutions"],
["COFAT",2,["vin"],"The manufacturer monitors XenServer backup jobs in one interface and uses storage network transfers and change tracking to reduce backup work.","https://www.vinchin.com/customer-stories/cofat.html"],
["Utility provider",12,["edr","eset"],"Moving management to the cloud let the utility add ESET Inspect and mail security to its existing endpoint protection.","https://web-assets.eset.com/fileadmin/ESET/US/B2B_Resource_centre/customer-stories/Customer_Case_Study_-_Emerald_Coast_Utilities_Authority_-_ANON_new.pdf"],
["Mariano Marcos Memorial Hospital",1,["hci"],"A healthcare webinar traces the Philippine hospital’s move toward digital records and the infrastructure behind its hospital information system.","https://www.sangfor.com/download/Sangfor%20HCI%20Healthcare%20Webinar%2020200331.pdf#page=24"]
]
const caseKh=`BYD ជ្រើសរើស HCI សម្រាប់ប្រព័ន្ធគ្រប់គ្រងផលិតកម្មនៅរោងចក្រក្រៅប្រទេស។
សាកលវិទ្យាល័យប្រើ Access Point ជាង ៣០០ ដើម្បីផ្តល់ Wi-Fi ពេញបរិវេណ។
ក្រុម IT គ្រប់គ្រងការបម្រុងទុក VMware និង XenServer ពីផ្ទាំងតែមួយ។
បន្ទប់វាយតម្លៃសំណើដេញថ្លៃប្រើការគ្រប់គ្រងកុំព្យូទ័រ និង USB អ៊ិនគ្រីបដើម្បីរក្សាការសម្ងាត់។
ក្រុមហ៊ុនចែកចាយឱសថដាក់ឱ្យប្រើការការពារកុំព្យូទ័រ និងម៉ាស៊ីនមេក្នុងរយៈពេលប្រាំមួយសប្តាហ៍។
ក្រុមហ៊ុនរក្សាច្បាប់ចម្លង Microsoft 365 បន្ថែមលើ Cloud និងគ្រប់គ្រងអ៊ីមែល និងការបម្រុងទុកពីកន្លែងតែមួយ។
ក្រុមហ៊ុន FinTech ប្តូរពី VPN ទៅការផ្តល់សិទ្ធិផ្អែកលើអត្តសញ្ញាណសម្រាប់បុគ្គលិកនៅទីតាំងផ្សេងៗ។
សាកលវិទ្យាល័យចម្លងទិន្នន័យបម្រុង VM រវាងទីតាំង Cyberjaya និង Melaka ដើម្បីស្ដារប្រព័ន្ធពេលមានបញ្ហា។
Sangfor រាយការណ៍ថាពេលឆ្លើយតបជាមធ្យមក្នុងឆ្នាំ ២០២៤ ថយពីច្រើនម៉ោងមកប្រហែល ១០ នាទី។
ក្រោយសវនកម្ម ក្រុមហ៊ុនដាក់កំហិត និងណែនាំបុគ្គលិកអំពីការប្រើទិន្នន័យអតិថិជនក្នុង CRM។
ក្រុមហ៊ុនគ្រឿងបន្លាស់រថយន្តគ្រប់គ្រងការការពារឧបករណ៍ និងស៊ើបអង្កេតហេតុការណ៍ពីផ្ទាំងតែមួយ។
មន្ទីរពេទ្យប្រើ MDR ដើម្បីតាមដានការគំរាមកំហែង និងឆ្លើយតបពេលមានហេតុការណ៍។
ក្រុម IT អាចដំណើរការ VM ពីទិន្នន័យបម្រុង និងទទួលការជូនដំណឹងតាមអ៊ីមែល។
សាកលវិទ្យាល័យប្រើ Wi-Fi ជាមួយ Firewall និងឧបករណ៍ពិនិត្យការប្រើប្រាស់បណ្ដាញ។
ផ្នែកផ្សេងៗរបស់ធនាគារប្រើប្រព័ន្ធរួមសម្រាប់ពិនិត្យសកម្មភាពទិន្នន័យប្រចាំថ្ងៃ។
ក្រុមហ៊ុនបញ្ចូលការការពារអ៊ីមែល Microsoft 365 ក្នុងសេវាសម្រាប់សហគ្រាសធុនតូច និងមធ្យម។
ក្រុមហ៊ុនប្រើធនធាន ERP និងប្រព័ន្ធផលិតកម្មសម្រាប់ VDI ដើម្បីកាត់បន្ថយការទិញឧបករណ៍ថ្មី។
ក្រុមហ៊ុនពង្រីកការស្ដារប្រព័ន្ធឆ្លងប្រទេសសម្រាប់ទីតាំងផលិតកម្មជាច្រើន។
រដ្ឋបាលក្រុងអាចតាមដាន និងគ្រប់គ្រងការផ្ញើព័ត៌មានតាមអ៊ីមែល និងបណ្ដាញសង្គម។
ក្រុម IT គ្រប់គ្រងការការពារឧបករណ៍ជាង ១,០០០ គ្រឿងនៅតាមសាលារៀន។
ក្រុមហ៊ុនថៃគ្រប់គ្រង Cloud ពីមជ្ឈមណ្ឌលរួម និងផ្ដល់ប្រព័ន្ធឱ្យអតិថិជនគ្រប់គ្រងធនធានដោយខ្លួនឯង។
មន្ទីរពេទ្យបម្រុងទុកតែទិន្នន័យ VMware ដែលបានផ្លាស់ប្ដូរ និងទទួលការជូនដំណឹងពេលមានបញ្ហា។
រោងចក្រប្តូរប្រព័ន្ធការពារបញ្ជីអតិថិជន និងព័ត៌មានសម្ងាត់នៃការផលិត។
ប្លង់ Wi-Fi គ្របដណ្ដប់ថ្នាក់រៀន បណ្ណាល័យ និងទីធ្លា ដោយកំណត់គោលដៅអ្នកប្រើ ៤,០០០ នាក់ក្នុងពេលតែមួយ។
ប្រធាន IT បង្ហាញពីការប្រើ VDI និង HCI ដើម្បីសម្រួលការងារក្នុងមន្ទីរពេទ្យ។
ក្រុម IT កំណត់ពេលបម្រុងទុកដោយមិនប្រើ LAN ផលិតកម្ម ដើម្បីទុកបណ្ដាញសម្រាប់កម្មវិធីអាជីវកម្ម។
ក្រុមហ៊ុនដឹកជញ្ជូនកំណត់គោលការណ៍ចែករំលែកដោយឡែកសម្រាប់គេហទំព័រ និង Cloud។
ក្លឹបជ្រើសរើស ESET PROTECT Entry ដើម្បីគ្រប់គ្រងការការពារកុំព្យូទ័រពីកន្លែងតែមួយ។
ក្រុមហ៊ុនចែកចាយអាហារប្រើ HCI ជាមួយការបម្រុងទុក VM និងការចម្លងទិន្នន័យសម្រាប់ស្ដារប្រព័ន្ធ។
ក្រុមហ៊ុនអង់គ្លេសប្រើសេវារួមសម្រាប់ការពារអ៊ីមែលពីការឆបោក និងបម្រុងទុកទិន្នន័យ។
សាកលវិទ្យាល័យបម្រុងទុកតែទិន្នន័យដែលផ្លាស់ប្តូរ និងអាចស្ដារ VM បានរហ័ស។
ធនាគារប្រើ DLP រួមនឹងការបណ្ដុះបណ្ដាលបុគ្គលិកអំពីហានិភ័យលើទិន្នន័យអតិថិជន។
ក្រុមអ្នកវិភាគ MDR ពិនិត្យការជូនដំណឹង និងណែនាំវិធានការឆ្លើយតបដល់ក្រុមប្រឹក្សា។
មជ្ឈមណ្ឌលស្រាវជ្រាវបន្ថែមការបម្រុងទុក VMware និងការស្ដាររហ័សលើសពីសមត្ថភាពរបស់ Tape។
សាកលវិទ្យាល័យពង្រីកបីជាន់បន្ថែម និងគ្រប់គ្រងបណ្ដាញខ្សែ និង Wi-Fi រួមគ្នា។
ក្រុមវិស្វកម្មប្រើផ្ទាំង ESET PROTECT ដើម្បីគ្រប់គ្រងការការពារកុំព្យូទ័រទូទាំងក្រុមហ៊ុន។
សាកលវិទ្យាល័យតាមដានការប្រើឯកសារសម្ងាត់ដើម្បីរកហានិភ័យបែកធ្លាយ និងពិនិត្យតាម GDPR។
ក្រុមហ៊ុនទូរគមនាគមន៍រួមបញ្ចូលការបម្រុងទុក និងស្ដារប្រព័ន្ធចម្រុះសម្រាប់មន្ទីរពេទ្យ។
ក្រុមមន្ទីរពេទ្យនៅឥណ្ឌូណេស៊ីប្រើ HCI និងការគ្រប់គ្រងការចូលអ៊ីនធឺណិតសម្រាប់បុគ្គលិកពេទ្យ។
ក្រុមហ៊ុនធានារ៉ាប់រងផ្ទេរទិន្នន័យបម្រុងធំៗក្រៅបណ្ដាញ LAN ដើម្បីបង្កើនល្បឿន។
មជ្ឈមណ្ឌលទំនាក់ទំនងប្ដូរពី Forcepoint ទៅ Safetica ដើម្បីការពារទិន្នន័យផ្ទាល់ខ្លួន និងសុខភាព។
ក្រុមហ៊ុនថាមពលប្រើប្រព័ន្ធបម្រុងទុក VMware ដែលអាចពង្រីកតាមចំនួន VM។
ក្រុមហ៊ុនសវនកម្មគ្រប់គ្រងការផ្ញើឯកសារអតិថិជនទៅខាងក្រៅ។
រោងចក្រវេចខ្ចប់ថៃបញ្ចូលការបម្រុងទុកក្នុងប្រព័ន្ធ VMware ដែលមានស្រាប់។
ក្រុមហ៊ុនឧបករណ៍ពន្លត់អគ្គិភ័យប្រើសវនកម្ម និងការត្រួតពិនិត្យការផ្ទេរទិន្នន័យចេញ។
ក្រុមហ៊ុនវិនិយោគគ្រប់គ្រងការបម្រុងទុក VMware រួមដើម្បីស្ដារប្រព័ន្ធបានលឿន។
រោងចក្រការពារព័ត៌មានសម្ងាត់ក្នុងការរចនា ផលិត និងប្រគល់ម៉ាស៊ីន។
រោងចក្រតាមដានការបម្រុងទុក XenServer ពីផ្ទាំងតែមួយ និងកត់ត្រាទិន្នន័យដែលផ្លាស់ប្ដូរ។
ក្រុមហ៊ុនប្រើ Cloud ដើម្បីបន្ថែម ESET Inspect និងការការពារអ៊ីមែល។
សិក្ខាសាលាបង្ហាញពីការផ្លាស់ប្ដូរទៅប្រព័ន្ធព័ត៌មានឌីជីថលនៅមន្ទីរពេទ្យហ្វីលីពីន។`.split('\n')
const storyBrand=id=>catalog[id][1].split(' ')[0]
const storySector=i=>i===15?L('Business services','សេវាអាជីវកម្ម'):i===10?L('Hospitality','បដិសណ្ឋារកិច្ច'):sector(i)
function stories(){
 const options=(id,label,items,format)=>'<label>'+label+'<select id="'+id+'"><option value="">'+L('All','ទាំងអស់')+'</option>'+[...new Set(items)].sort((a,b)=>format(a).localeCompare(format(b))).map(v=>'<option value="'+v+'">'+esc(format(v))+'</option>').join('')+'</select></label>'
 return '<p>'+L('Explore projects reported by technology vendors worldwide. The product links and sample designs are Elitech suggestions.','ករណីទាំងនេះផ្សាយដោយក្រុមហ៊ុនផលិតជុំវិញពិភពលោក។ ផលិតផល និងប្លង់គំរូជាការណែនាំរបស់ Elitech។')+'</p><div class="storyFilters"><label>'+L('Search','ស្វែងរក')+'<input type="search" id="caseSearch" placeholder="'+L('Customer or keyword','អតិថិជន ឬពាក្យគន្លឹះ')+'"></label>'+
 options('caseBrand',L('Brand','ម៉ាក'),customerCases.map(c=>storyBrand(c[2][0])),v=>v)+options('caseIndustry',L('Industry','វិស័យ'),customerCases.map(c=>c[1]),storySector)+options('caseProduct',L('Product','ផលិតផល'),customerCases.flatMap(c=>c[2]),v=>catalog[v][1])+'</div><div class="caseBar"><strong role="status" id="caseTotal"></strong><button class="textAction" id="caseClear">'+L('Clear filters','សម្អាតតម្រង')+'</button></div><div class="tileGrid" id="caseList"></div>'
}
function bindStories(){
 const inputs=all('.storyFilters input,.storyFilters select')
 function update(){
 const [q,b,s,p]=inputs.map(el=>el.value.trim().toLowerCase())
 let n=0
 $('#caseList').innerHTML=customerCases.map(([name,i,ids,en,url],index)=>{
 const brand=storyBrand(ids[0]).toLowerCase(),type=storySector(i)
 if(b&&brand!==b||s&&String(i)!==s||p&&!ids.includes(p)||![name,type,en,caseKh[index],...ids.map(id=>catalog[id][1])].join(' ').toLowerCase().includes(q))return ''
 n++
 const j=({ap:0,hci:1,vdi:1,dlp:3,vin:4,m365:4})[ids[0]]??2
 return '<article><div class="caseHead"><img alt="'+storyBrand(ids[0])+'" src="/logos/'+brand+(brand==='sangfor'?'.jpg':'.png')+'"><span>'+type+'</span></div><h3>'+esc(name)+'</h3><p>'+esc(L(en,caseKh[index]))+'</p>'+productList(ids)+'<a class="caseSource" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+L('Read vendor story','អានប្រភពដើម')+(url.includes('.pdf')?' (PDF)':'')+' ↗</a>'+(i===15?'':'<details><summary>'+L('Related Elitech design','ប្លង់គំរូ Elitech')+'</summary>'+linkDesign(i,j)+'</details>')+'</article>'
 }).join('')||'<p>'+L('No matching stories. Try clearing a filter.','គ្មានលទ្ធផល។ សូមសម្អាតតម្រង។')+'</p>'
 $('#caseTotal').textContent=L(n+' of 50 stories',n+' ក្នុងចំណោម 50 ករណី')
 }
 inputs.forEach(el=>el.oninput=update)
 $('#caseClear').onclick=()=>{inputs.forEach(el=>el.value='');update()}
 update()
}
