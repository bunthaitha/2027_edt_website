const newSectors=[
['microfinance','Microfinance','មីក្រូហិរញ្ញវត្ថុ'],
['insurance','Insurance','ធានារ៉ាប់រង'],
['fintech','FinTech','បច្ចេកវិទ្យាហិរញ្ញវត្ថុ'],
['government','Government','ស្ថាប័នរដ្ឋ'],
['telecom','Telecom & ISP','ទូរគមនាគមន៍ និង ISP'],
['hospitality','Hotels & resorts','សណ្ឋាគារ និងរមណីយដ្ឋាន'],
['logistics','Logistics','ដឹកជញ្ជូន និងឃ្លាំង'],
['energy','Energy & utilities','ថាមពល និងសេវាសាធារណៈ'],
['property','Construction & property','សំណង់ និងអចលនទ្រព្យ'],
['sme','Small business','អាជីវកម្មខ្នាតតូច']
]
const patterns={
 branch:['pc @|sw Access VLANs|fw Branch firewall|ap Visitor Wi-Fi|nac Admission policy|app %','01 12 25 31 41: 43:','Keep visitors on an internet-only segment. Allow managed devices to reach the application through approved firewall rules.'],
 campus:['pc @|ap Managed Wi-Fi|sw PoE switches|nac Device policy|fw Network zones|app %','01 12 31: 24 45','Separate employee and guest networks. Size access points for peak occupancy, then check switch power and uplink capacity.'],
 remote:['pc @|sase Private access|app %|admin Identity team|swg Office web policy|cloud Internet','01 12 31: 04 45','Give remote users access to named applications through SASE. Apply web filtering to the separate office browsing path.'],
 core:['sw @|fw HA firewall pair|app %|sw Secondary uplink|admin Network team|siem Event history','01 12 31 41: 25: 54:','Plan redundant uplinks and two compatible firewalls. Verify failover licensing and send supported service logs to a separate monitoring system.'],
 virt:['pc @|app %|db Service data|admin IT operations|asv Virtual servers|stor Shared storage','01 12 34: 41: 42: 45','Separate application and database VMs. Confirm shared storage support and test redundant paths before moving production data.'],
 cluster:['pc @|app %|hci Primary cluster|admin Service owner|lab DR site|vin Backup jobs','01 12 25 54 43:','Size the cluster for peak load and a node outage. Copy protected workloads to a separate recovery location and validate application dependencies.'],
 desktop:['pc @|vdi Staff workspace|app %|admin Image owner|hci Desktop hosts|stor Shared files','01 12 34: 41: 15','Maintain a common desktop image on central hosts. Place persistent work in an approved file service and size for simultaneous logins.'],
 soc:['epp @|xdr Event correlation|mdr Managed review|ndr Network sensor|siem %|admin Local response','01: 31: 12: 25: 34: 45:','Correlate supported endpoint and network alerts. Verify NDR connectors, required licenses and log parsing. Agree on escalation and containment authority.'],
 agents:['mail Mail filtering|eset @|edr Endpoint analysis|fw Site boundary|siem %|admin IT desk','01 12: 25: 34: 45:','Filter inbound messages and investigate endpoint activity with ESET. Check gateway log formats before onboarding them to PRE.'],
 passive:['plant @|sw Mirror port|ndr Passive sensor|admin %|siem Event history|admin IT analyst','01 12: 25: 14: 45: 43:','Use an approved traffic mirror for passive monitoring. Collect supported switch logs separately and coordinate any response with operations.'],
 files:['pc @|dlp Endpoint rules|disk Approved media|sase Remote users|ztdp Upload policy|cloud %','01 12 34 45 03','Restrict local copies on managed devices. Use separate cloud rules for remote uploads and document any exceptions to avoid duplicate prompts.'],
 ai:['app @|pc Authorized staff|dlp Export controls|mail Email protection|ztdp AI input policy|cloud %','01 21: 31 14 45','Classify local exports and apply ZTDP rules within Athena SASE for supported AI services. Filter incoming email separately for malicious attachments.'],
 local:['hci @|vin VM backups|disk Separate repository|admin %|lab Restore test|vault Offline copy','01 12 25 24 43:','Keep an independently protected backup outside the production failure domain. Restore to an isolated network and compare data age and elapsed time against recovery targets.'],
 mixed:['hci @|vin Server backups|lab Recovery site|cloud %|m365 Cloud backups|admin Service owner','01 12 25: 34 45:','Recover server workloads and Microsoft 365 data through separate jobs. Record the dependencies, retention policy and person responsible for approving each recovery.']
}
const scenarioRows=`branch|Loan officer workstations|Loan origination|Keep borrower transactions separate from lobby internet access.|Compare a sandbox loan submission from an enrolled terminal with a visitor access attempt.
desktop|Shared branch PCs|Loan processing|Give rotating officers the same workspace at every branch.|Sign in at two branches and check access to a sample loan record after a desktop reset.
agents|Field laptops|Branch firewall logs|Investigate suspicious loan attachments received in the field.|Use a vendor test message and confirm the assigned officer and device appear in the review.
files|Borrower records team|Loan portal|Control exports of identity scans and repayment schedules.|Try a fictional borrower file on the approved portal and a restricted USB device.
local|Repayment system|Branch supervisor|Recover payment records after a branch outage.|Reconcile a restored test ledger with the last simulated repayment batch.
remote|Claims adjusters|Claims portal|Allow field adjusters to open claims without exposing unrelated systems.|Use an adjuster test account to verify claims access and denial of underwriting records.
virt|Underwriters|Policy administration|Separate quote processing from actuarial reporting.|Run a sample premium calculation during a reporting job and measure response time.
agents|Claims computers|Claims gateway logs|Review suspicious attachments before they delay claim handling.|Verify a safe test alert reaches the claims support queue with the correct mailbox.
ai|Claims evidence|AI writing tools|Keep policy numbers and medical details out of unapproved summaries.|Use a fictional claim to compare a redacted summary with an unredacted prompt.
mixed|Policy database VMs|Claims documents|Restore claim metadata and supporting documents together.|Match an isolated claim record to a recovered SharePoint attachment.
core|Payment API uplink|Payment services|Keep payment traffic available during planned gateway maintenance.|Use a sandbox transaction during controlled failover and check for duplicate processing.
cluster|Merchant dashboard|Settlement service|Separate payment settlement from merchant reporting at peak volume.|Replay synthetic transactions and verify settlement totals after an isolated recovery.
soc|Operations terminals|Payment zone logs|Connect suspicious endpoint activity to network events around payment systems.|Run a benign sample incident and record the time to notify the payment duty officer.
ai|Merchant exports|AI support tools|Prevent sensitive transaction data from entering support prompts.|Compare a masked transaction with a synthetic full identifier in a test prompt.
local|Settlement VMs|Finance controller|Recover settlement services without duplicating completed transactions.|Restore a synthetic settlement batch and reconcile identifiers and totals.
branch|Service counters|Citizen services|Separate public waiting-area Wi-Fi from case processing.|Confirm a guest cannot open the training case system while an authorized clerk can.
desktop|District offices|Case management|Provide a consistent desktop for officers in different districts.|Check that a transferred officer can reach assigned cases only.
soc|Agency endpoints|Department logs|Route high-priority detections to the right departmental contact.|Trace a sample device event to a named reviewer and verify escalation records.
files|Records office|Document exchange|Control how permit applications leave a department.|Check a sample permit against external upload and removable media policies.
mixed|Permit service VMs|Department libraries|Recover online applications and their supporting public forms.|Restore an example permit and compare the linked form revision.
core|Primary carrier link|Subscriber portal|Maintain access to subscriber services during an uplink interruption.|In staging, disconnect one test path and measure portal availability on the other.
virt|Support agents|Subscriber management|Run provisioning tools separately from reporting workloads.|Use a test account to measure provisioning time during a busy reporting cycle.
passive|Service segment|Network operations|Observe service traffic without installing software on core equipment.|Confirm mirrored test flows reach the sensor and cannot affect forwarding.
ai|Subscriber records|AI service desk|Restrict sharing of subscriber details with external assistants.|Test a fictional support transcript with and without identifying fields.
local|Provisioning VMs|Operations lead|Restore subscriber provisioning after an application failure.|Validate a synthetic subscription change in an isolated restore.
campus|Guest and staff devices|Property management|Provide guest internet across rooms while protecting reception systems.|Walk between floors with a test phone and confirm no guest route to reception.
cluster|Front desk|Reservation system|Keep room availability and check-in services running during peak arrivals.|Test concurrent check-ins and restore a sandbox booking at the recovery site.
agents|Reception desktops|Hotel gateway logs|Review risky booking emails and protect shared front-desk devices.|Check a harmless test attachment and confirm the duty manager receives an alert.
files|Front desk team|Booking portal|Protect passport scans and guest lists during check-in.|Use a synthetic passport file to verify approved transfer and blocked copying.
mixed|Reservation VMs|Event contracts|Recover hotel bookings and group event documents independently.|Retrieve a test booking and a previous banquet contract version.
campus|Barcode scanners|Warehouse system|Maintain inventory visibility between aisles and dispatch bays.|Scan sample pallets during a roaming test and check for missing confirmations.
cluster|Dispatch terminals|Shipment tracking|Keep dispatch and warehouse updates synchronized during busy shifts.|Run a staging import of shipping events and compare timestamps after recovery.
agents|Dispatch laptops|Depot access logs|Investigate suspicious delivery notices across several depots.|Verify a safe sample alert includes the correct depot and device.
files|Customs clerks|Forwarder portal|Limit exposure of manifests and customer addresses.|Compare an approved manifest transfer with an unauthorized cloud upload.
local|Warehouse VMs|Dispatch manager|Restart picking and dispatch in the correct order after an outage.|Match restored pick lists to a sample dispatch register before releasing jobs.
core|Regional sites|Reporting gateway|Separate telemetry reporting from operational control networks.|Validate failover only in an isolated replica with engineering approval.
virt|Planning team|Meter reporting|Separate meter reporting from live control workloads.|Check a simulated month-end report without connecting to operational equipment.
passive|Telemetry zone|Plant operations|Observe approved telemetry flows without inline changes to control networks.|Use recorded test traffic to confirm alert ownership with the operations team.
files|Engineering staff|Contractor portal|Restrict distribution of infrastructure plans to approved recipients.|Test a fictional site plan through approved and unapproved transfer channels.
local|Reporting VMs|Engineering lead|Recover reporting services independently of control systems.|Restore historical readings in isolation and check the last sample timestamp.
remote|Site supervisors|Project portal|Give contractors project-specific access from temporary offices.|Verify a test subcontractor cannot open another project and revoke access after handover.
desktop|Site terminals|Drawing review|Keep drawing revisions consistent between site offices and headquarters.|Open a test model over the site link and measure latency before sizing graphics resources.
agents|Site laptops|Site firewall logs|Investigate fraudulent supplier communications at remote offices.|Route a simulated invoice alert to the purchasing team and confirm the site ID.
files|Design team|Tender workspace|Control the release of tender documents and building plans.|Test a restricted bid file against an approved tender portal and removable drive.
mixed|Project server VMs|Project libraries|Recover approved plans after accidental replacement.|Match the recovered drawing number and signed approval document.
branch|Office computers|Accounting system|Offer visitor Wi-Fi while keeping company accounts private.|Confirm the accounting demo is reachable only from the staff network.
virt|Office staff|Business software|Consolidate small application servers when supported hardware is already available.|Measure a sample invoice run before and after a planned VM move.
agents|Staff computers|Office gateway logs|Give a small IT team a way to investigate phishing alerts.|Check that a test mail alert reaches the designated support contact.
ai|Payroll exports|Online assistants|Keep salary data out of public AI tools while allowing general writing tasks.|Compare a fictional salary list with a generic job description in an approved test.
mixed|Accounting VMs|Microsoft 365 files|Restore invoices and shared documents without replacing every file.|Recover one deleted invoice and validate the backup date with the owner.`.split('\n')
for(let n=0;n<10;n++){
 industries.push(newSectors[n][1])
 plans.push(scenarioRows.slice(n*5,n*5+5).map((s,j)=>{
 const [type,a,b,goal,test]=s.split('|'),[nodes,edges,flow]=patterns[type]
 return [[b+' access',b+' hosting',a+' monitoring',a+' protection',a+' recovery'][j],goal,nodes.replace('@',a).replace('%',b),edges,flow,test]
 }))
}
