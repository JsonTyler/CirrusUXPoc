const modules=["Payroll","Accounts Payable","Accounts Receivable","Bank Reconciliation","Building Permits","Business Tax","Cash Receipts","Clearing House","Code and Contact Management","Extended Budgeting","Fixed Assets","General Ledger"];
const beforeNav=["Home","Recent","Jobs Viewer","Support","Demo","PR Home","Classic Mode","Employee Search","1099Rs","Accrual Adjustments","Admin","Bulk Deductions","COLA","Computer Checks","Direct Deposits","Illinois IMRF Deposit","Illinois Unemployment","IL Unemployment Monthly","Maintenance","Manual Checks","Multiple Worksites","Pay Adjustments","Reports","Retro Pay","State Reports","Timesheets","Timesheet Administration","Timesheets Approval","Timesheets Reports","Utilities","Void Checks","W 2s","W 2 Adjustments","Washington Industrial Insurance","Washington Retirement","California Retirement v2","California Wage and Withholding","Michigan Retirement","Minnesota Retirement","Mississippi Retirement","Colorado Unemployment","Texas Retirement","Iowa Retirement","Oregon Retirement","Idaho PERSI v2","Utah Retirement","Alabama Retirement","South Carolina Retirement","South Dakota Retirement","Kentucky Retirement","Arkansas Retirement","NC Orbit Retirement","NC 401k Retirement","Ohio Police and Fire Pension","Ohio Retirement","FL Retirement","FL Unemployment","WI Retirement","Arizona Retirement","New York Retirement","MA Teacher Retirement","MA Town Retirement","Kansas Retirement","Affordable Care Act","WI myETF","Biweekly PR Reports","Published Reports"];
const afterNav=["PR Home","Recent","Employee Search","Processing","Batches","Timesheets","Maintenance","Reports","State and Compliance","Utilities","Admin"];
const parentRows=new Set(["Support","Demo","Admin","Maintenance","Reports","Utilities","Batches"]);
const workCards=[['Timesheets awaiting approval','12','Approval queue'],['Payroll runs in progress','2','Current cycle'],['Manual checks pending','5','Needs review'],['Direct deposits needing review','3','Bank validation']];
const shortcuts=["Employee Search","Payroll Runs","Manual Checks","Direct Deposits","State and Compliance","Published Reports"];
const recent=["Washington Retirement","W 2 Adjustments","Employee Search","Direct Deposits"];
const commonReports=["Payroll Register","Timesheets Reports","State Reports","Biweekly PR Reports","Published Reports"];
const moduleLaunchers=[["COLA","Annual increase workflow","Admin"],["Computer Checks","Print and post checks","Batches"],["Manual Checks","Off-cycle batch entry","Batches"],["Direct Deposits","ACH review and commit","Batches"],["Employee Search","Find employee records","People"],["W 2 Adjustments","Year-end corrections","Compliance"]];
const priorityItems=["Timesheets Approval - 12 awaiting approval","Manual Checks - 5 pending review","Direct Deposits - 3 need review"];
const hubItems={"Reports":["Payroll Register","Timesheets Reports","State Reports","Biweekly PR Reports","Published Reports","Check Register","Labor Distribution"],"Maintenance":["Employee Defaults","Manual Checks","Multiple Worksites","Pay Adjustments","Accrual Adjustments","Deductions","Direct Deposits"],"Utilities":["Void Checks","W 2 Adjustments","Bulk Updates","Import Tools","Export Tools"],"Admin":["Bulk Deductions","COLA","Computer Checks","Security Setup","Payroll Configuration"],"Processing":["Payroll Runs","Payroll Calculation","Pre-Check Review","Post Payroll","Retro Pay","Accrual Adjustments"],"Batches":["Open Payroll Batch","Biweekly Payroll 05/24","Manual Checks Batch","Direct Deposit Batch","Retro Pay Batch","Void Checks Batch","ACH Prenote Batch"],"Timesheets":["Timesheets","Timesheet Administration","Timesheets Approval","Timesheets Reports"],"Favorites":["Employee Search","Timesheets Approval","Washington Retirement","Published Reports"],"Recent":["Washington Retirement","W 2 Adjustments","Employee Search","Direct Deposits"]};
const compliance={"Pinned":["Washington Retirement","California Retirement v2","Oregon Retirement"],"Retirement":["Washington Retirement","California Retirement v2","Michigan Retirement","Minnesota Retirement","Texas Retirement","Oregon Retirement","Idaho PERSI v2","Ohio Retirement","New York Retirement"],"Unemployment":["Illinois Unemployment","IL Unemployment Monthly","Colorado Unemployment","FL Unemployment"],"Tax and Wage Reporting":["W 2s","W 2 Adjustments","California Wage and Withholding","Affordable Care Act"]};
const employees=[['Avery Johnson','Payroll Specialist','Active','PR-1042'],['Morgan Lee','Fire Captain','Active','PR-1138'],['Casey Patel','Utilities Clerk','Active','PR-1194'],['Jordan Smith','Parks Supervisor','Leave','PR-1280'],['Taylor Rivera','Police Officer','Active','PR-1307']];
let state={mode:'Before',selected:'PR Home',destination:null,activeTab:'General',search:'',employeeConcept:'preview',employeeInteraction:'preview',employeeModalTab:'overview',splitWidth:40,density:'M'};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function iconFor(item){const cls=item==='PR Home'||item==='Home'?'fa-house':item==='Jobs Viewer'?'fa-rectangle-list':item==='Support'?'fa-question':item==='Favorites'?'fa-star':item==='Demo'?'fa-face-smile':item==='Employee Search'?'fa-magnifying-glass':item==='Batches'?'fa-layer-group':item.includes('Report')?'fa-file-lines':item==='Maintenance'?'fa-wrench':item==='Utilities'?'fa-screwdriver-wrench':item==='Admin'?'fa-briefcase':item==='Recent'?'fa-clock-rotate-left':item.includes('Timesheet')?'fa-table-list':item.includes('Check')?'fa-money-check':item.includes('Deposit')?'fa-building-columns':item.includes('Retirement')?'fa-landmark':item.includes('Unemployment')?'fa-gear':'fa-desktop';return `<i class="fa ${cls}"></i>`}
function initModules(){ $('moduleMenu').innerHTML=modules.map(m=>`<button class="module-choice ${m==='Payroll'?'is-selected':''}" type="button">${esc(m)}</button>`).join('');$('moduleToggle').onclick=()=>$('moduleMenu').classList.toggle('is-open');$('moduleMenu').onclick=e=>{if(e.target.tagName==='BUTTON')$('moduleMenu').classList.toggle('is-open')}}
function renderNav(){const nav=state.mode==='Before'?beforeNav:afterNav;$('sideNav').className=`side-nav ${state.mode==='Before'?'is-before':'is-after'}`;$('sideNav').innerHTML=nav.map(item=>`<button class="nav-item ${state.selected===item?'is-active':''}" title="${esc(item)}" data-nav="${esc(item)}"><span class="nav-icon">${iconFor(item)}</span><span class="nav-label">${esc(item)}</span><span class="nav-caret">${state.mode==='Before'&&parentRows.has(item)?'v':''}</span></button>`).join('');document.querySelectorAll('[data-nav]').forEach(btn=>btn.onclick=()=>selectNav(btn.dataset.nav))}
function selectNav(item){state.selected=item;state.destination=state.mode==='Before'&&item!=='PR Home'?item:null;state.activeTab='General';state.employeeConcept='preview';state.employeeInteraction='preview';render()}
function setMode(mode){const previous=state.selected;const targetNav=mode==='Before'?beforeNav:afterNav;const selected=targetNav.includes(previous)?previous:(mode==='Before'?'Home':'PR Home');const selectedEmployee=state.selectedEmployee;const compactLeft=state.compactLeft;state={mode,selected,destination:null,activeTab:'General',search:'',employeeConcept:selected==='Employee Search'?'split':'preview',employeeInteraction:selected==='Employee Search'?(mode==='Before'?'preview':'grid'):'preview',employeeModalTab:'overview',splitWidth:40,density:'M',selectedEmployee,compactLeft};$('moduleMenu').classList.remove('is-open');render()}
function render(){renderNav();$('beforeBtn').classList.toggle('is-selected',state.mode==='Before');$('afterBtn').classList.toggle('is-selected',state.mode==='After');mainView.innerHTML=state.mode==='Before'?beforeView():afterView();document.documentElement.setAttribute('data-ui-density',state.density); syncDensityButtons();wireContent()}
function beforeView(){if(state.selected==='Employee Search')return beforeEmployeeSearchView();return `<section class="page-heading"><div><p class="eyebrow">Current pattern</p><h2>Home and Payroll Home are separate starts</h2><p>Dashboard signals, module cards, and search-heavy pages are split across too many places. The result feels click-heavy and low density.</p></div><span class="count-pill">Two home concepts</span></section><section class="grid two"><article class="card app-home-card"><div class="section-header"><h3>Application Home dashboard</h3><span>Separate from Payroll</span></div><div class="mini-dashboard"><div><strong>2</strong><span>Approvals</span></div><div><strong>0</strong><span>Tasks</span></div></div><div class="flow-strip compressed"><span>App Home</span><span>Module Switch</span><span>Payroll</span></div><p>Useful signals exist, but the next Payroll action is not obvious.</p></article><article class="card app-home-card"><div class="section-header"><h3>Payroll module home</h3><span>Predetermined cards</span></div><div class="legacy-card-row"><button data-open="COLA"><span class="module-badge">PR</span>COLA</button><button data-open="Computer Checks"><span class="module-badge">PR</span>Computer Checks</button><button data-open="Manual Checks"><span class="module-badge">PR</span>Manual Checks</button></div><p>Launch cards help, but they are isolated from work queues and recent activity.</p></article></section><section class="grid two"><article class="card"><h3>Pain Points</h3><ul class="check-list warning"><li>Users choose between application Home and module Home</li><li>Dashboard insight is separated from Payroll action</li><li>Module Home cards are useful but too limited</li><li>State specific pages dominate the nav</li><li>Users must scroll to find common work</li><li>Tabs and modals inside pages add more perceived depth</li></ul></article><article class="card muted-card"><h3>Current Flow</h3><div class="flow-strip"><span>App Home</span><span>Payroll Home</span><span>Side Nav</span><span>Page</span></div><p>Goal: combine dashboard awareness, launch cards, and high-value actions.</p></article></section><section class="card"><div class="section-header"><h3>What leadership should notice</h3><span>Polished view of the problem, not a broken mockup</span></div><div class="before-metrics"><div><strong>2</strong><span>Separate home surfaces</span></div><div><strong>67</strong><span>Payroll nav destinations</span></div><div><strong>3</strong><span>Disconnected launch patterns</span></div></div></section>`}

function beforeEmployeeSearchView(){const modal=state.employeeInteraction==='maintenance';const searched=state.employeeInteraction==='results'||modal;const rows=searched?['CASAV|Cooper|PubWks|Active|***-**-3698','CASTA|Smith|PubWks|Active|***-**-3190','CASTJ|Jones|FireDept|Active|***-**-9848','CERVT|Jenkins|RecDept|Active|***-**-6119','EBELI|Burgundy|Bldg/Saf|Active|***-**-5032','EDMOL|Michaels|CityCncl|Active|***-**-0928']:[];return `<section class="employee-page-surface"><div class="employee-filter-grid"><label><span>Status</span><button>Active <i class="fa fa-caret-down"></i></button></label><label><span>Employee Number</span><input></label><label><span>Social Security Number</span><input value="___-__-____"></label><label><span>Department</span><button><i class="fa fa-magnifying-glass"></i></button></label><label><span>Last Name</span><input></label><label class="check-row"><input type="checkbox"> Include Employee Salary Information</label></div><div class="filter-actions"><button><i class="fa fa-filter"></i> Advanced Search</button><button>Hide Filters</button><button>Reset</button><button class="primary-outline" data-employee-mode="results">Search</button></div><article class="card before-grid-card"><div class="grid-toolbar"><div><button><i class="fa fa-plus"></i> Add</button><button><i class="fa fa-pen-to-square"></i> Edit</button><button><i class="fa fa-trash"></i> Delete</button></div><div><button>Columns</button><button><i class="fa fa-ellipsis-vertical"></i></button></div></div><table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>SSN</th></tr></thead><tbody>${rows.length?rows.map(x=>{const r=x.split('|');return `<tr class="${r[0]==='CASTA'?'is-selected':''}" data-employee-mode="results" data-employee-dbl="maintenance"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`}).join(''):'<tr><td colspan="5" class="empty-grid">No records to display</td></tr>'}</tbody></table><div class="grid-footer" data-total="${rows.length?6:0}"><span>1 of ${rows.length?'1':'0'} pages</span><span>100 items per page</span><span>${rows.length?'6':'0'} items total</span></div></article>${modal?beforeMaintenancePane():''}</section>`}function maintenanceRail(){const tabs=[['overview','fa-circle-user','Overview','rail-overview'],['general','fa-binoculars','General','rail-general'],['positions','fa-signs-post','Positions','rail-positions'],['financial','fa-money-bill','Financial','rail-financial'],['timecards','fa-clock','Timecards','rail-timecards'],['web','fa-globe','Web<br>Timesheets','rail-web'],['taxes','fa-id-card','Taxes','rail-taxes'],['retirement','fa-house','Retirement','rail-retirement']];return `<nav class="real-rail">${tabs.map(t=>`<button class="${t[3]} ${state.employeeModalTab===t[0]?'is-selected':''}" data-modal-tab="${t[0]}"><i class="fa ${t[1]}"></i><span>${t[2]}</span></button>`).join('')}<button class="rail-down"><i class="fa fa-chevron-down"></i></button></nav>`}
function maintenanceOverview(){return `<main class="modal-maint-content"><section class="maint-overview"><article><h3>General Information</h3><div class="profile-card"><h2>1334392 1334392 (1334392)</h2><span class="soft-pill">Active</span><div class="photo-thumb"></div><div class="profile-stack"><small>Address</small><p>,</p><h2>Emergency Contact info</h2><small>Emergency Contact</small><h2>Tax Status</h2><small>Federal</small></div><div class="profile-stack contact-stack"><small>Home Phone</small><p></p><small>Cell Phone</small><p></p><small>Email</small><p></p><small>Emergency Phone</small><p></p><small>State</small></div></div></article><article><h3>Employee Position Information</h3><div class="maintenance-card"><small>Positions & Control Point</small><p>BAR</p><small>Department</small><p>Engineer</p><small>Location</small><small>Supervisor</small><small>Union</small><small>Elected</small><p>No</p><small>Part Time</small><p>No</p></div></article><article><h3>Accruals</h3><div class="empty-panel">No records to display</div></article></section><section class="maint-bottom"><article><h3>Pay History</h3><div class="empty-panel">No records to display</div></article><article><h3>Deductions/Benefits</h3><div class="mini-grid"><div class="grid-toolbar"><div></div><div><button>Columns</button><button><i class="fa fa-ellipsis-vertical"></i></button></div></div><table class="poc-table"><thead><tr><th>Code</th><th>Type</th><th>Cycle</th><th>Amount</th></tr></thead><tbody><tr><td>FED</td><td></td><td>1,2,3,4,5</td><td>0.00</td></tr><tr><td>STATE</td><td></td><td>1,2,3,4,5</td><td>0.00</td></tr><tr><td>IATEST</td><td></td><td>1</td><td>0.00</td></tr></tbody></table></div></article></section></main>`}
function maintenanceGeneral(){const fields=['Employee Number*|1334392|disabled','Enrollment Plan||lookup','Date of Birth||date','Email Address*||','Status|Active|select','Hire Date*|11/20/2025|date','Anniversary Date*|11/20/2025|date','Gender|Female|select','Department|Engineer|lookup disabled','Seniority Date|11/20/2025|date','Review Month|0|select','Address 1||','Position*|BAR|lookup','Termination Date||date','Address 2||','Emergency Contact||','Location||lookup','SSN*|222-22-2222|','City||','County||','Union|___-__|disabled','First Name*|1334392|','State||select','ZIP|____-___|','Job Title||','Middle Name|1334392|','Home Phone|(___) ___-____|','Business Phone|(___) ___-____|','Supervisor||lookup disabled','Last Name*|1334392|','Cell Phone|(___) ___-____|','Photograph|BROWSE...   Or drop files here|upload','SOC Code||'];return `<main class="modal-maint-content general-content"><div class="general-form-grid">${fields.map(f=>{const p=f.split('|');return `<label class="${p[2]||''}"><span>${p[0]}</span><input value="${p[1]||''}" ${p[2]?.includes('disabled')?'disabled':''}>${p[2]?.includes('lookup')?'<i class="fa fa-magnifying-glass field-icon"></i>':''}${p[2]?.includes('date')?'<i class="fa fa-calendar field-icon"></i>':''}${p[2]?.includes('select')?'<i class="fa fa-caret-down field-icon"></i>':''}</label>`}).join('')}</div><label class="modal-check"><input type="checkbox"> Elected/Appointed</label><label class="modal-check"><input type="checkbox"> Part time</label><label class="modal-check"><input type="checkbox"> Confidential</label><h3>EEOC Revisions</h3><div class="mini-grid"><div class="grid-toolbar"><div><button><i class="fa fa-plus"></i> Create Revision</button><button><i class="fa fa-pen-to-square"></i> Edit</button><button><i class="fa fa-trash"></i> Delete</button></div><div><button>Columns</button><button><i class="fa fa-ellipsis-vertical"></i></button></div></div><table class="poc-table"><thead><tr><th>Effective Date</th><th>Race</th><th>Job</th><th>Function</th><th>Type</th></tr></thead><tbody><tr><td colspan="5">No records to display</td></tr></tbody></table></div></main>`}
function maintenanceShell(){return `<div class="before-modal-overlay"><section class="before-maint-modal"><div class="modal-titlebar"><h3>Employee Maintenance</h3><div class="modal-tools"><button><i class="fa fa-circle-user"></i> 1334392 1334392 1334392</button><i class="fa fa-note-sticky note-icon"></i><i class="fa fa-eraser"></i><i class="fa fa-link"></i><i class="fa fa-paperclip"></i><button class="primary-button">SAVE</button></div></div><div class="modal-maint-layout">${maintenanceRail()}${state.employeeModalTab==='general'?maintenanceGeneral():maintenanceOverview()}</div></section><button class="modal-close floating-close">×</button></div>`}
function homeView(){return `<section class="page-heading"><div><p class="eyebrow">After concept</p><h2>Payroll Home combines work, batches, and reports</h2><p>One starting point for daily work. Batches and reports are visible without turning the side nav into a sitemap.</p></div><span class="count-pill success">Simplified nav</span></section><section class="dashboard-grid"><article class="card work-today span-2"><div class="section-header"><h3>My Work Today</h3><span>Live counts mocked for demo</span></div><div class="work-grid">${workCards.map(w=>`<button class="metric-card" data-open="${esc(w[0])}"><span>${esc(w[2])}</span><strong>${esc(w[1])}</strong><em>${esc(w[0])}</em></button>`).join('')}</div></article><article class="card"><div class="section-header"><h3>Active Batches</h3><span>Top operational queue</span></div><div class="compact-list"><button data-open="Biweekly Payroll 05/24"><span>Biweekly Payroll 05/24</span><em>Ready</em></button><button data-open="Manual Checks Batch"><span>Manual Checks Batch</span><em>5 pending</em></button><button data-open="Direct Deposit Batch"><span>Direct Deposit Batch</span><em>Review</em></button></div></article><article class="card module-launch span-2"><div class="section-header"><h3>Payroll launch cards</h3><span>Module home merged into dashboard</span></div><div class="module-launch-grid">${moduleLaunchers.map(m=>`<button data-open="${esc(m[0])}"><span class="module-badge">PR</span><strong>${esc(m[0])}</strong><em>${esc(m[1])}</em><small>${esc(m[2])}</small></button>`).join('')}</div></article><article class="card"><div class="section-header"><h3>Shortcuts</h3><span>High frequency</span></div>${compactList(shortcuts)}</article><article class="card"><div class="section-header"><h3>Recent Pages</h3><span>Last opened</span></div>${compactList(recent)}</article><article class="card"><div class="section-header"><h3>Common Reports</h3><span>Customer recognizable</span></div>${compactList(commonReports)}</article><article class="card span-2"><div class="section-header"><h3>State and Compliance</h3><span>Searchable hub preview</span></div><div class="search-shell"><i class="fa fa-magnifying-glass"></i><span>Search by state, agency, report, or form</span></div><div class="chip-row"><button data-shortcut="State and Compliance">Washington Retirement</button><button data-shortcut="State and Compliance">Oregon Retirement</button><button data-shortcut="State and Compliance">California Wage and Withholding</button><button data-shortcut="State and Compliance">Affordable Care Act</button></div></article><article class="card impact-card"><div class="section-header"><h3>Impact Summary</h3><span>PR + global patterns</span></div><ul class="check-list"><li>Batches become a first-class work category</li><li>Reports stay grouped and searchable</li><li>Dashboard replaces static module cards</li><li>Data-heavy pages keep local tabs and modals</li></ul></article></section><section class="card"><div class="flow-strip"><span>Payroll Home</span><span>Batch / Report / Hub</span><span>Page</span><span>Tabs or Modal</span></div></section>`}
function myWorkView(){return `<section class="page-heading"><div><p class="eyebrow">Task queue</p><h2>My Work</h2><p>Actionable Payroll work without hunting through setup pages, reports, or state forms.</p></div></section><section class="card"><table class="poc-table"><thead><tr><th>Work item</th><th>Owner</th><th>Due</th><th>Status</th><th>Action</th></tr></thead><tbody><tr data-open="Timesheets Approval"><td>Timesheets awaiting approval</td><td>Payroll Clerk</td><td>Today</td><td>12 open</td><td>Review</td></tr><tr data-open="Biweekly Payroll 05/24"><td>Payroll runs in progress</td><td>Payroll Manager</td><td>Today</td><td>2 batches</td><td>Open</td></tr><tr data-open="Manual Checks Batch"><td>Manual checks pending</td><td>Payroll Clerk</td><td>Tomorrow</td><td>5 pending</td><td>Review</td></tr><tr data-open="Direct Deposit Batch"><td>Direct deposits needing review</td><td>Treasury</td><td>Today</td><td>3 exceptions</td><td>Resolve</td></tr></tbody></table></section>`}
function standardHub(title,items){return `<section class="page-heading"><div><p class="eyebrow">${esc(title)} hub</p><h2>${esc(title)}</h2><p>${title==='Batches'?'Payroll processes are grouped as operational batches with status, owner, and next action.':'Related pages stay together without competing for side-nav space.'}</p></div><span class="count-pill">${items.length} pages</span></section>${title==='Batches'?batchHubView(items):`<section class="hub-grid">${items.map(i=>`<article class="card hub-card"><div class="section-header"><h3>${esc(i)}</h3><span>PR</span></div><p>${pageDescription(i)}</p>${hubRow(i)}</article>`).join('')}</section>`}`}
function batchHubView(items){const rows=[['Biweekly Payroll 05/24','In progress','PPE 05/24/2026','87 employees','$284,126.44','Review exceptions'],['Manual Checks Batch','Pending approval','Created today','5 checks','$6,842.19','Approve'],['Direct Deposit Batch','Needs review','Effective 05/29/2026','3 exceptions','$251,604.12','Resolve'],['Retro Pay Batch','Draft','May adjustments','14 employees','$9,318.00','Continue'],['Void Checks Batch','Ready','Check date 05/22/2026','2 checks','$1,204.33','Post']];return `<section class="card batch-board"><div class="grid-toolbar"><div><button data-open="Open Payroll Batch"><i class="fa fa-plus"></i> New Batch</button><button data-open="Biweekly Payroll 05/24"><i class="fa fa-pen-to-square"></i> Open</button></div><div><button>Columns</button><button><i class="fa fa-ellipsis-vertical"></i></button></div></div><table class="poc-table"><thead><tr><th>Batch</th><th>Status</th><th>Period</th><th>Volume</th><th>Amount</th><th>Next action</th></tr></thead><tbody>${rows.map(r=>`<tr data-open="${esc(r[0])}"><td><strong>${esc(r[0])}</strong></td><td><span class="status-pill">${esc(r[1])}</span></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td></tr>`).join('')}</tbody></table></section><section class="hub-grid">${items.filter(i=>!rows.some(r=>r[0]===i)).map(i=>`<article class="card hub-card"><div class="section-header"><h3>${esc(i)}</h3><span>Batch setup</span></div><p>${pageDescription(i)}</p>${hubRow(i)}</article>`).join('')}</section>`}
function complianceView(){const q=state.search.toLowerCase();return `<section class="page-heading"><div><p class="eyebrow">Searchable hub</p><h2>State and Compliance</h2><p>State-specific pages move out of the side nav and into a hub built for search and grouping.</p></div></section><section class="card"><div class="hub-search"><i class="fa fa-magnifying-glass"></i><input id="hubSearch" value="${esc(state.search)}" placeholder="Search state, report, agency, or form..."><span>${Object.values(compliance).flat().length} destinations</span></div><div class="hub-grid">${Object.entries(compliance).map(([group,items])=>`<article class="card hub-card"><div class="section-header"><h3>${esc(group)}</h3><span>${items.length}</span></div><div class="hub-list-grid">${items.filter(i=>!q||i.toLowerCase().includes(q)).map(hubRow).join('')||'<p>No matches</p>'}</div></article>`).join('')}</div></section>`}
function pageDescription(title){const d={"Payroll Runs":"Create, calculate, review, and post payroll runs for the current cycle.","Biweekly Payroll 05/24":"Current biweekly payroll batch with exceptions, totals, and processing steps.","Manual Checks Batch":"Off-cycle check batch for one-time payments and corrections.","Direct Deposit Batch":"ACH review page for employee deposits, prenotes, and exception handling.","Payroll Register":"Register report with employee earnings, deductions, taxes, and net pay totals.","Labor Distribution":"Distribution report by fund, department, account, position, and pay code.","Employee Defaults":"Default payroll settings used when new employee records are created.","W 2 Adjustments":"Year-end correction page for employee wage and tax adjustments.","Timesheets Approval":"Approval queue for submitted employee time."};return d[title]||`Open ${title} with page-local tabs, actions, and modal behavior.`}
function beforeMaintenancePane(){return maintenanceShell()}function afterView(){if(state.destination)return destinationView(state.destination);if(state.selected==='PR Home')return homeView();if(state.selected==='State and Compliance')return complianceView();if(state.selected==='Employee Search')return employeeSearchView();return standardHub(state.selected,hubItems[state.selected]||[])}function employeePreviewConcept(rows){return `<section class="employee-workbench" style="--split:${state.splitWidth}%"><article class="card search-results-card"><div class="employee-filter-grid after-filters"><label><span>Status</span><button>Active <i class="fa fa-caret-down"></i></button></label><label><span>Employee Number</span><input value=""></label><label><span>Department</span><button>All <i class="fa fa-magnifying-glass"></i></button></label><label><span>Last Name</span><input value=""></label></div><div class="grid-toolbar"><div><button><i class="fa fa-plus"></i> Add</button><button><i class="fa fa-pen-to-square"></i> Edit</button><button><i class="fa fa-trash"></i> Delete</button></div><div><button>Columns</button><button><i class="fa fa-ellipsis-vertical"></i></button></div></div><table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>Job Title</th><th>Signal</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r[0]==='AURIN'?'is-selected':''}" data-open="Employee Maintenance"><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td></tr>`).join('')}</tbody></table><div class="grid-footer"><span>1 of 1 pages</span><span>50 items per page</span><span>5 items total</span></div></article><button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button><aside class="card employee-preview-card"><div class="preview-header"><p>Employee Preview</p><h3>Tomas Finn</h3><span>No. AURIN</span><div class="density-toggle"><button class="${state.density==="S"?"is-selected":""}" data-density-option="S">S</button><button class="${state.density==="M"?"is-selected":""}" data-density-option="M">M</button><button class="${state.density==="L"?"is-selected":""}" data-density-option="L">L</button></div></div><div class="preview-facts"><section><h4>Employment</h4><dl><dt>Status</dt><dd><span class="status-pill">Active</span></dd><dt>Department</dt><dd>FireDept</dd><dt>Job Title</dt><dd>EMT</dd><dt>Hire Date</dt><dd>2/18/2016</dd></dl></section><section><h4>Payroll Signals</h4><dl><dt>Next payroll</dt><dd>Biweekly 05/24</dd><dt>Direct deposit</dt><dd>On file</dd><dt>Open items</dt><dd>1 timecard exception</dd></dl></section></div><button class="primary-button full-width" data-open="Employee Maintenance">Open Employee</button></aside></section>`}
function employeeSearchView(){const concept=state.employeeConcept||'preview';const concepts=[['preview','Preview','Single click'],['split','Split Pane','Double click']];const rows=[['AURIN','Finn','FireDept','Active','EMT','High confidence'],['AGHAA','Hunt','FireDept','Active','Captain','Recent'],['ALLEE','Jackson','FireDept','Active','Paramedic','Favorite'],['AUSTM','Johnson','CityCncl','Active','Clerk','Needs review'],['CANJ','Burgundy','Finance','Active','Analyst','Match']];return `<section class="employee-demo-tabs">${concepts.map(c=>`<button class="${concept===c[0]?'is-selected':''}" data-concept="${c[0]}"><strong>${c[1]}</strong><span>${c[2]}</span></button>`).join('')}</section>${concept==='split'?employeeSplitPaneConcept(rows):employeePreviewConcept(rows)}`}function employeeSplitPaneConcept(rows){return `<section class="employee-workbench split-after" style="--split:${state.splitWidth}%"><article class="card search-results-card"><div class="employee-filter-grid after-filters"><label><span>Status</span><button>Active <i class="fa fa-caret-down"></i></button></label><label><span>Employee Number</span><input value="AURIN"></label><label><span>Department</span><button>FireDept <i class="fa fa-magnifying-glass"></i></button></label><label><span>Last Name</span><input value="Finn"></label></div><div class="grid-toolbar"><div><button><i class="fa fa-plus"></i> Add</button><button><i class="fa fa-pen-to-square"></i> Edit</button><button><i class="fa fa-trash"></i> Delete</button></div><div><button>Columns</button><button><i class="fa fa-ellipsis-vertical"></i></button></div></div><table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>SSN</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r[0]==='AURIN'?'is-selected':''}" data-open="Employee Maintenance"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>***-**-1937</td></tr>`).join('')}</tbody></table><div class="grid-footer"><span>1 of 1 pages</span><span>50 items per page</span><span>5 items total</span></div></article><button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button>${afterSplitPane()}</section>`}function afterSplitPane(){return `<aside class="card maintenance-pane after-split-pane"><div class="preview-header"><p>Employee Maintenance</p><h3>Tomas Finn</h3><span>No. AURIN</span><div class="density-toggle"><button class="${state.density==="S"?"is-selected":""}" data-density-option="S">S</button><button class="${state.density==="M"?"is-selected":""}" data-density-option="M">M</button><button class="${state.density==="L"?"is-selected":""}" data-density-option="L">L</button></div></div><div class="maintenance-toolbar"><button>Tomas Finn AURIN</button><i class="fa fa-note-sticky"></i><i class="fa fa-paperclip"></i><button class="primary-button">Save</button></div><div class="maintenance-body"><nav><button class="is-selected rail-overview"><i class="fa fa-user"></i>Overview</button><button class="rail-general"><i class="fa fa-binoculars"></i>General</button><button class="rail-financial"><i class="fa fa-money-bill"></i>Financial</button><button class="rail-timecards"><i class="fa fa-clock"></i>Timecards</button><button class="rail-web"><i class="fa fa-globe"></i>Web Timesheets</button><button class="rail-taxes"><i class="fa fa-id-card"></i>Taxes</button><button class="rail-retirement"><i class="fa fa-house"></i>Retirement</button><button class="rail-deductions"><i class="fa fa-money-bill"></i>Deductions</button></nav><section><h3>General Information</h3><div class="maintenance-card"><h2>Tomas Finn (AURIN)</h2><span class="soft-pill">Active</span><p>331 Kevin Street<br>Springbrook, 99999</p><strong>Emergency Contact info</strong><strong>Tax Status</strong></div><h3>Employee Position Information</h3><div class="maintenance-card compact"><p><b>Position</b><br>FIREFITR</p><p><b>Department</b><br>FireDept</p></div></section></div></aside>`}
function employeeCommandConcept(rows){return `<section class="command-layout"><article class="card command-card"><h3>Find an employee</h3><div class="command-search"><i class="fa fa-magnifying-glass"></i><input value="AURIN or Tomas Finn" aria-label="Command employee search"><button class="primary-button">Search</button></div><div class="filter-chips"><button>Active</button><button>My recent departments</button><button>Has open payroll work</button><button>Missing setup</button></div><h3>Recent and pinned</h3><div class="module-launch-grid">${rows.slice(0,4).map(r=>`<button data-open="Employee Maintenance"><span class="module-badge">PR</span><strong>${r[1]} ${r[0]}</strong><em>${r[2]} - ${r[4]}</em><small>${r[5]}</small></button>`).join('')}</div></article><aside class="card insights-card"><div class="section-header"><h3>Search signals</h3><span>Demo logic</span></div><p>3 employees opened this week from FireDept.</p><p>2 records have incomplete payroll setup.</p><p>Most common next action: Timecards.</p></aside></section>`}
function employeeGuidedConcept(rows){return `<section class="employee-workbench"><article class="card search-results-card"><div class="employee-searchbar"><i class="fa fa-magnifying-glass"></i><input value="Finn" aria-label="Employee search"><button>Active</button><button>Department</button><button>Columns</button></div><table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Name</th><th>Department</th><th>Status</th><th>Next action</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r[0]==='AURIN'?'is-selected':''}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><button data-open="Employee Maintenance">Choose action</button></td></tr>`).join('')}</tbody></table></article><button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button><aside class="card employee-preview-card"><div class="preview-header"><p>Open Tomas Finn as...</p><h3>Choose the work mode</h3><span>Reduces accidental deep maintenance entry</span></div><div class="guided-actions"><button data-open="Employee Maintenance"><i class="fa fa-user"></i><strong>General maintenance</strong><span>Open full employee record</span></button><button data-open="Employee Timecards"><i class="fa fa-table-list"></i><strong>Timecards</strong><span>Jump to timecard work</span></button><button data-open="Employee Payroll Setup"><i class="fa fa-gear"></i><strong>Payroll setup</strong><span>Deductions, accruals, retirement</span></button><button data-open="Employee Audit"><i class="fa fa-clock-rotate-left"></i><strong>History and audit</strong><span>Review changes</span></button></div></aside></section>`}
function destinationView(title){const tabs=['General','Details','History','Attachments','Audit'];const meta=pageMeta(title);return `<section class="page-heading"><div><p class="eyebrow">${esc(meta.type)}</p><h2>${esc(title)}</h2><p>${esc(meta.summary)}</p></div><div class="toolbar"><button>Save</button><button>Add</button><button>More Actions</button></div></section><section class="card destination-shell"><div class="tab-row">${tabs.map(t=>`<button class="${state.activeTab===t?'is-selected':''}" data-tab="${t}">${t}</button>`).join('')}</div><div class="destination-kpis">${meta.kpis.map(k=>`<div><span>${esc(k[0])}</span><strong>${esc(k[1])}</strong></div>`).join('')}</div><div class="destination-grid"><article><h3>${esc(meta.primaryTitle)}</h3><table class="poc-table"><thead><tr>${meta.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${meta.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></article><aside class="page-local-note"><strong>${esc(state.activeTab)}</strong><span>${esc(meta.localNote)}</span><button class="primary-button" id="openModal">Open Example Modal</button></aside></div></section>`}
function pageMeta(title){const defaults={type:'Payroll page',summary:`Mock ${title} page with believable static data. Tabs and modal behavior stay local to the page.`,primaryTitle:'Page details',kpis:[['Status','Active'],['Owner','Payroll'],['Updated','Today']],columns:['Field','Value','Status'],rows:[[title,'Static POC data','Ready'],['Navigation','Unchanged','Local'],['Modal state','Page local','Working']],localNote:'This local tab and modal behavior does not depend on side-nav routing.'};const map={
'Biweekly Payroll 05/24':{type:'Batch processing',summary:'Current payroll batch with totals, exceptions, approvals, and post-ready steps.',primaryTitle:'Batch checklist',kpis:[['Employees','87'],['Gross pay','$284,126.44'],['Exceptions','3']],columns:['Step','Owner','Status'],rows:[['Import time','Payroll Clerk','Complete'],['Calculate payroll','Payroll Manager','Complete'],['Review exceptions','Payroll Manager','In progress'],['Post payroll','Finance','Pending']],localNote:'A batch page can keep its own tabs, notes, attachments, and review modal.'},
'Manual Checks Batch':{type:'Batch processing',summary:'Off-cycle manual checks grouped for review, approval, printing, and posting.',primaryTitle:'Pending checks',kpis:[['Checks','5'],['Total','$6,842.19'],['Approval','Needed']],columns:['Employee','Check type','Amount'],rows:[['Tomas Finn','Retro correction','$1,244.18'],['Laura Jackson','Final payout','$2,104.75'],['Helga Franco','Stipend','$640.00']],localNote:'Manual check entry remains a normal page; the nav only gets users there faster.'},
'Direct Deposit Batch':{type:'Batch processing',summary:'ACH batch review with prenotes, exceptions, and bank file readiness.',primaryTitle:'Deposit exceptions',kpis:[['Deposits','84'],['Exceptions','3'],['ACH total','$251,604.12']],columns:['Employee','Issue','Action'],rows:[['AURIN','Routing validation','Review'],['ALLEE','Prenote pending','Hold'],['AVERJ','Amount changed','Approve']],localNote:'Bank review workflows can stay page-local while Batches becomes the launch point.'},
'Payroll Runs':{type:'Processing',summary:'Run payroll from calculation through review, posting, checks, and direct deposit.',primaryTitle:'Runs in progress',kpis:[['Open runs','2'],['Next payroll','05/29'],['Warnings','4']],columns:['Run','Period','Status'],rows:[['PR-2026-11','05/10 - 05/24','Review'],['PR-2026-10','04/26 - 05/09','Posted'],['PR-ADJ-05','May adjustments','Draft']],localNote:'Processing can link to batches without making every processing page a side-nav item.'},
'Payroll Register':{type:'Report',summary:'Customer-recognizable payroll register with employee earnings, deduction, tax, and net pay totals.',primaryTitle:'Report preview',kpis:[['Rows','87'],['Gross','$284,126.44'],['Net','$198,442.09']],columns:['Department','Gross','Net'],rows:[['FireDept','$98,211.30','$69,114.02'],['PubWks','$74,880.14','$52,010.47'],['Finance','$41,226.00','$29,870.22']],localNote:'Reports stay reports; the redesign only changes how users discover them.'},
'Employee Maintenance':{type:'Employee page',summary:'Employee record opened from search. Split pane, tabs, and modal state stay page-local.',primaryTitle:'Employee snapshot',kpis:[['Status','Active'],['Department','FireDept'],['Position','EMT']],columns:['Area','Current value','Status'],rows:[['General','Tomas Finn AURIN','Loaded'],['Position','FIREFITR / FireDept','Loaded'],['Deductions','15 records','Loaded']],localNote:'This proves the nav redesign is safe for tab and modal-heavy pages.'}
};return map[title]||defaults}
function compactList(items){return `<div class="compact-list">${items.map(i=>`<button data-open="${esc(i)}"><span>${esc(i)}</span><em>Open</em></button>`).join('')}</div>`}
function hubRow(item){return `<button class="hub-row" data-open="${esc(item)}"><span>${esc(item)}</span><em>Open page</em></button>`}
function wireContent(){
  document.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>{if(state.mode==='After'&&state.selected==='Employee Search'){state.employeeConcept='split';state.destination=null;render();return;}state.destination=el.dataset.open;state.activeTab='General';render()});
  document.querySelectorAll('[data-shortcut]').forEach(el=>el.onclick=()=>{if(el.dataset.shortcut==='State and Compliance'){state.selected='State and Compliance';state.destination=null}else{state.destination=el.dataset.shortcut}render()});
  document.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>{state.activeTab=el.dataset.tab;render()});
  document.querySelectorAll('[data-concept]').forEach(el=>el.onclick=()=>{state.employeeConcept=el.dataset.concept;render()});
  document.querySelectorAll('[data-employee-mode]').forEach(el=>el.onclick=()=>{state.employeeInteraction=el.dataset.employeeMode;render()});
  document.querySelectorAll('[data-employee-dbl]').forEach(el=>el.ondblclick=()=>{state.employeeInteraction=el.dataset.employeeDbl;state.employeeModalTab='overview';render()});
  document.querySelectorAll('[data-modal-tab]').forEach(el=>el.onclick=()=>{state.employeeModalTab=el.dataset.modalTab;render()});
  document.querySelectorAll('.modal-close').forEach(el=>el.onclick=()=>{state.employeeInteraction='results';state.employeeModalTab='overview';render()});
  const search=$('hubSearch');if(search)search.oninput=e=>{state.search=e.target.value;render()};
  const open=$('openModal');if(open)open.onclick=()=>{const modalEl=$('modal');if(modalEl)modalEl.hidden=false;};
  document.querySelectorAll('[data-density-option]').forEach(el=>el.onclick=(e)=>{e.preventDefault();e.stopPropagation();state.density=el.dataset.densityOption;render()});
}
$('beforeBtn').onclick=()=>setMode('Before');$('afterBtn').onclick=()=>setMode('After');$('modalClose').onclick=()=>$('modal').hidden=true;$('modalX').onclick=()=>$('modal').hidden=true;initModules();render();














/* Employee Search interaction patch: keep page stable, update right pane on row click */
(function(){
  const profileByCode={
    AURIN:{name:'Tomas Finn',dept:'FireDept',position:'EMT'},
    ALLEE:{name:'Laura Jackson',dept:'FireDept',position:'Paramedic'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager'}
  };
  const baseRender=render;
  render=function(){
    baseRender();
    const main=document.getElementById('mainView');
    if(!(state.mode==='After'&&state.selected==='Employee Search')) return;
    const rows=[...document.querySelectorAll('.employee-grid tbody tr')];
    rows.forEach((row)=>{
      row.onclick=(e)=>{
        const code=row.children?.[0]?.textContent?.trim();
        if(!code) return;
        rows.forEach(r=>r.classList.remove('is-selected'));
        row.classList.add('is-selected');
        state.selectedEmployee=code;
        state.employeeConcept='preview';
        paintPreview(code);
      };
      row.ondblclick=(e)=>{
        const code=row.children?.[0]?.textContent?.trim();
        if(!code) return;
        state.selectedEmployee=code;
        state.employeeConcept='split';
        render();
      };
    });
    paintPreview(state.selectedEmployee||'EBELI');
    document.querySelectorAll('[data-density-option]').forEach(btn=>{
      btn.onclick=(e)=>{e.preventDefault();e.stopPropagation();state.density=btn.dataset.densityOption;document.documentElement.setAttribute('data-ui-density',state.density); syncDensityButtons();document.querySelectorAll('[data-density-option]').forEach(b=>b.classList.toggle('is-selected',b===btn));};
    });
  };
  function paintPreview(code){
    const p=profileByCode[code]||{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager'};
    const h=document.querySelector('.preview-header h3');
    const n=document.querySelector('.preview-header span');
    if(h) h.textContent=p.name;
    if(n) n.textContent='No. '+code;
    const maint=document.querySelector('.after-split-pane .maintenance-card h2');
    if(maint) maint.textContent=`${p.name} (${code})`;
    const dept=document.querySelector('.after-split-pane .maintenance-card.compact p:nth-child(4)');
    if(dept) dept.innerHTML='<b>Department</b><br>'+p.dept;
    const pos=document.querySelector('.after-split-pane .maintenance-card.compact p:nth-child(1)');
    if(pos) pos.innerHTML='<b>Position</b><br>'+p.position;
  }
})();

function syncDensityButtons(){
  document.querySelectorAll('[data-density-option]').forEach(btn=>{
    btn.classList.toggle('is-selected', btn.dataset.densityOption===state.density);
  });
}

document.addEventListener('click',(e)=>{
  const btn=e.target.closest('[data-density-option]');
  if(!btn) return;
  e.preventDefault();
  e.stopPropagation();
  state.density=btn.dataset.densityOption;
  document.documentElement.setAttribute('data-ui-density',state.density);
  syncDensityButtons();
});
/* Cleanup pass: unified Employee Search model */
(function(){
  const employeeRows=[
    ['CASAV','Cooper','PubWks','Active','Softball Manager','***-**-3698'],
    ['CASTA','Smith','PubWks','Active','Mechanic','***-**-3190'],
    ['CASTJ','Jones','FireDept','Active','EMT','***-**-9848'],
    ['CERVT','Jenkins','RecDept','Active','Gym Manager','***-**-6119'],
    ['EBELI','Burgundy','Bldg/Saf','Active','PermTech','***-**-5032'],
    ['EDMOL','Michaels','CityCncl','Active','Analyst','***-**-0928']
  ];
  const profiles={
    CASAV:{name:'Cooper Casav',dept:'PubWks',position:'Softball Manager'},
    CASTA:{name:'Smith Casta',dept:'PubWks',position:'Mechanic'},
    CASTJ:{name:'Jones Castj',dept:'FireDept',position:'EMT'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech'},
    EDMOL:{name:'Michaels Edmol',dept:'CityCncl',position:'Analyst'}
  };
  if(!state.selectedEmployee) state.selectedEmployee='EBELI';
  function esc2(s){return String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]||c));}
  const baseEmployeeSearchView=employeeSearchView;
  employeeSearchView=function(){
    return `<section class="employee-workbench" style="--split:${state.splitWidth||40}%"><article class="card search-results-card"><div class="employee-filter-grid after-filters"><label><span>Status</span><button>Active <i class="fa fa-caret-down"></i></button></label><label><span>Employee Number</span><input value=""></label><label><span>Department</span><button>All <i class="fa fa-magnifying-glass"></i></button></label><label><span>Last Name</span><input value=""></label></div><div class="grid-toolbar"><div><button><i class="fa fa-plus"></i> Add</button><button><i class="fa fa-pen-to-square"></i> Edit</button><button><i class="fa fa-trash"></i> Delete</button></div><div><button>Columns</button><button><i class="fa fa-ellipsis-vertical"></i></button></div></div><table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>Job Title</th><th>SSN</th></tr></thead><tbody>${employeeRows.map(r=>`<tr class="${state.selectedEmployee===r[0]?'is-selected':''}" data-employee-row="${r[0]}"><td>${esc2(r[0])}</td><td>${esc2(r[1])}</td><td>${esc2(r[2])}</td><td>${esc2(r[3])}</td><td>${esc2(r[4])}</td><td>${esc2(r[5])}</td></tr>`).join('')}</tbody></table><div class="grid-footer"><span>1 of 2 pages</span><span>100 items per page</span><span>107 items total</span></div></article><button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button>${afterSplitPane()}</section>`;
  };
  const oldAfterSplitPane=afterSplitPane;
  afterSplitPane=function(){
    const p=profiles[state.selectedEmployee]||profiles.EBELI;
    return `<aside class="card maintenance-pane after-split-pane"><div class="preview-header"><p>Employee Maintenance</p><h3>${esc2(p.name)}</h3><span>No. ${esc2(state.selectedEmployee)}</span><div class="density-toggle"><button class="${state.density==='S'?'is-selected':''}" data-density-option="S">S</button><button class="${state.density==='M'?'is-selected':''}" data-density-option="M">M</button><button class="${state.density==='L'?'is-selected':''}" data-density-option="L">L</button></div></div><div class="maintenance-toolbar"><button>${esc2(p.name)} ${esc2(state.selectedEmployee)}</button><i class="fa fa-note-sticky"></i><i class="fa fa-paperclip"></i><button class="primary-button">Save</button></div><div class="maintenance-body"><nav><button class="is-selected rail-overview"><i class="fa fa-user"></i>Overview</button><button class="rail-general"><i class="fa fa-binoculars"></i>General</button><button class="rail-financial"><i class="fa fa-money-bill"></i>Financial</button><button class="rail-timecards"><i class="fa fa-clock"></i>Timecards</button><button class="rail-web"><i class="fa fa-globe"></i>Web Timesheets</button><button class="rail-taxes"><i class="fa fa-id-card"></i>Taxes</button><button class="rail-retirement"><i class="fa fa-house"></i>Retirement</button><button class="rail-deductions"><i class="fa fa-money-bill"></i>Deductions</button></nav><section><h3>General Information</h3><div class="maintenance-card"><h2>${esc2(p.name)} (${esc2(state.selectedEmployee)})</h2><span class="soft-pill">Active</span><p>714 Balden Lane<br>Springbrook,99999</p><strong>Emergency Contact info</strong><strong>Tax Status</strong></div><h3>Employee Position Information</h3><div class="maintenance-card compact"><p><b>Position</b><br>${esc2(p.position)}</p><p><b>Department</b><br>${esc2(p.dept)}</p></div></section></div></aside>`;
  };
})();

/* Final: always maintenance pane on Employee Search */
(function(){
  const people={CASAV:['Cooper Casav','PubWks','Softball Manager'],CASTA:['Smith Casta','PubWks','Mechanic'],CASTJ:['Jones Castj','FireDept','EMT'],CERVT:['Sam Jenkins','RecDept','Gym Manager'],EBELI:['Mike Burgundy','Bldg/Saf','PermTech'],EDMOL:['Michaels Edmol','CityCncl','Analyst']};
  state.employeeConcept='split';
  const baseES=employeeSearchView;
  employeeSearchView=function(){ state.employeeConcept='split'; return baseES(); };
  const baseRender=render;
  render=function(){
    baseRender();
    if(!(state.mode==='After'&&state.selected==='Employee Search')) return;
    const rows=[...document.querySelectorAll('.employee-grid tbody tr')];
    rows.forEach(r=>{
      r.onclick=()=>{
        rows.forEach(x=>x.classList.remove('is-selected'));
        r.classList.add('is-selected');
        const code=r.children?.[0]?.textContent?.trim();
        if(!code) return;
        state.selectedEmployee=code;
        const p=people[code]||['Sam Jenkins','RecDept','Gym Manager'];
        const h=document.querySelector('.preview-header h3'); if(h) h.textContent=p[0];
        const n=document.querySelector('.preview-header span'); if(n) n.textContent='No. '+code;
        const t=document.querySelector('.after-split-pane .maintenance-card h2'); if(t) t.textContent=`${p[0]} (${code})`;
      };
    });
  };
})();/* FINAL OVERRIDE: Employee Search behavior + density */
(function(){
  const profiles={
    CASAV:{name:'Cooper Casav',dept:'PubWks',position:'Softball Manager'},
    CASTA:{name:'Smith Casta',dept:'PubWks',position:'Mechanic'},
    CASTJ:{name:'Jones Castj',dept:'FireDept',position:'EMT'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech'},
    EDMOL:{name:'Michaels Edmol',dept:'CityCncl',position:'Analyst'}
  };

  function setMainPageFlag(){
    const main=document.getElementById('mainView');
    if(!main) return;
    main.dataset.page=(state.mode==='After'&&state.selected==='EmployeeSearch'?'employee-search':
      state.mode==='After'&&state.selected==='Employee Search'?'employee-search':'other');
  }

  const baseRender=render;
  render=function(){
    if(state.mode==='After' && state.selected==='Employee Search'){
      state.employeeConcept='split';
      if(!state.selectedEmployee) state.selectedEmployee='EBELI';
    }
    baseRender();
    setMainPageFlag();

    if(!(state.mode==='After'&&state.selected==='Employee Search')) return;

    const rows=[...document.querySelectorAll('.employee-grid tbody tr[data-employee-row], .employee-grid tbody tr')];
    rows.forEach((row)=>{
      row.onclick=()=>{
        const code=row.children?.[0]?.textContent?.trim();
        if(!code) return;
        rows.forEach(r=>r.classList.remove('is-selected'));
        row.classList.add('is-selected');
        state.selectedEmployee=code;
        updateMaintenancePane();
      };
      row.ondblclick=(e)=>{ e.preventDefault(); e.stopPropagation(); row.click(); };
    });

    document.querySelectorAll('[data-density-option]').forEach((btn)=>{
      btn.onclick=(e)=>{
        e.preventDefault();
        e.stopPropagation();
        state.density=btn.dataset.densityOption;
        document.documentElement.setAttribute('data-ui-density',state.density);
        document.querySelectorAll('[data-density-option]').forEach(b=>b.classList.toggle('is-selected',b===btn));
      };
    });

    document.documentElement.setAttribute('data-ui-density', state.density||'M');
    updateMaintenancePane();
  };

  function updateMaintenancePane(){
    const code=state.selectedEmployee||'EBELI';
    const p=profiles[code]||profiles.EBELI;
    const h=document.querySelector('.preview-header h3'); if(h) h.textContent=p.name;
    const no=document.querySelector('.preview-header span'); if(no) no.textContent='No. '+code;
    const t=document.querySelector('.after-split-pane .maintenance-card h2'); if(t) t.textContent=`${p.name} (${code})`;

    const compact=document.querySelectorAll('.after-split-pane .maintenance-card.compact p');
    if(compact.length>=2){
      compact[0].innerHTML=`<b>Position</b><br>${p.position}`;
      compact[1].innerHTML=`<b>Department</b><br>${p.dept}`;
    }
  }
})();
/* FINAL OVERRIDE 2: make splitter draggable + force density reactions */
(function(){
  function clamp(n,min,max){return Math.max(min,Math.min(max,n));}
  function applySplit(pct){
    state.splitWidth=clamp(pct,28,72);
    const wb=document.querySelector('#mainView[data-page="employee-search"] .employee-workbench');
    if(!wb) return;
    wb.style.setProperty('grid-template-columns', `${state.splitWidth}% 14px ${100-state.splitWidth}%`, 'important');
  }

  function wireSplitter(){
    const wb=document.querySelector('#mainView[data-page="employee-search"] .employee-workbench');
    const splitter=document.querySelector('#mainView[data-page="employee-search"] #splitter');
    if(!wb || !splitter) return;
    applySplit(state.splitWidth||40);

    let dragging=false;
    const onMove=(clientX)=>{
      const rect=wb.getBoundingClientRect();
      const raw=((clientX-rect.left)/rect.width)*100;
      applySplit(raw);
    };

    splitter.onmousedown=(e)=>{ dragging=true; e.preventDefault(); };
    window.addEventListener('mousemove',(e)=>{ if(dragging) onMove(e.clientX); });
    window.addEventListener('mouseup',()=>{ dragging=false; });

    splitter.ontouchstart=(e)=>{ dragging=true; };
    window.addEventListener('touchmove',(e)=>{ if(dragging&&e.touches?.[0]) onMove(e.touches[0].clientX); },{passive:true});
    window.addEventListener('touchend',()=>{ dragging=false; });
  }

  const baseRender=render;
  render=function(){
    baseRender();
    const main=document.getElementById('mainView');
    if(main && state.mode==='After' && state.selected==='Employee Search'){
      main.dataset.page='employee-search';
      document.documentElement.setAttribute('data-ui-density', state.density||'M');
      document.querySelectorAll('[data-density-option]').forEach(btn=>{
        btn.classList.toggle('is-selected',btn.dataset.densityOption===state.density);
        btn.onclick=(e)=>{
          e.preventDefault();e.stopPropagation();
          state.density=btn.dataset.densityOption;
          document.documentElement.setAttribute('data-ui-density',state.density);
          document.querySelectorAll('[data-density-option]').forEach(b=>b.classList.toggle('is-selected',b===btn));
        };
      });
      wireSplitter();
    }
  };
})();
/* HARD OVERRIDE CONTROLLER: robust splitter + density */
(function(){
  const PROFILE={
    CASAV:{name:'Cooper Casav',dept:'PubWks',position:'Softball Manager'},
    CASTA:{name:'Smith Casta',dept:'PubWks',position:'Mechanic'},
    CASTJ:{name:'Jones Castj',dept:'FireDept',position:'EMT'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech'},
    EDMOL:{name:'Michaels Edmol',dept:'CityCncl',position:'Analyst'},
    AURIN:{name:'Tomas Finn',dept:'FireDept',position:'EMT'},
    ALLEE:{name:'Laura Jackson',dept:'FireDept',position:'Paramedic'}
  };

  const DENSITY={
    S:{font:11,head:12,input:28,row:24,gap:6,padV:4,padH:7,title:26},
    M:{font:13,head:13,input:34,row:30,gap:10,padV:6,padH:9,title:38},
    L:{font:15,head:15,input:42,row:38,gap:14,padV:9,padH:12,title:46}
  };

  let drag=null;
  let wiredKey='';

  function inEmployeeSearch(){
    return !!document.querySelector('.employee-workbench') && /Employee Search/.test(document.body.innerText);
  }

  function getStateDensity(){
    try{return state.density || 'M';}catch{return 'M';}
  }

  function setStateDensity(v){
    try{ state.density=v; }catch{}
  }

  function getSplit(){
    try{return typeof state.splitWidth==='number' ? state.splitWidth : 40;}catch{return 40;}
  }

  function setSplit(v){
    try{ state.splitWidth=v; }catch{}
  }

  function clamp(n,min,max){ return Math.max(min,Math.min(max,n)); }

  function applySplit(pct){
    const wb=document.querySelector('.employee-workbench');
    if(!wb) return;
    const p=clamp(pct,28,72);
    setSplit(p);
    wb.style.setProperty('display','grid','important');
    wb.style.setProperty('grid-template-columns',`${p}% 14px ${100-p}%`,'important');
    wb.style.setProperty('gap','0','important');
    wb.style.setProperty('height','calc(100vh - 170px)','important');
    wb.style.setProperty('min-height','0','important');

    const left=wb.querySelector('.search-results-card');
    const right=wb.querySelector('.after-split-pane, .employee-preview-card');
    const splitter=wb.querySelector('#splitter, .splitter');
    if(left){ left.style.setProperty('height','100%','important'); left.style.setProperty('min-height','0','important'); left.style.setProperty('overflow','hidden','important'); }
    if(right){ right.style.setProperty('height','100%','important'); right.style.setProperty('min-height','0','important'); right.style.setProperty('overflow','hidden','important'); }
    if(splitter){
      splitter.style.setProperty('display','flex','important');
      splitter.style.setProperty('cursor','col-resize','important');
      splitter.style.setProperty('touch-action','none','important');
      splitter.style.setProperty('align-items','center','important');
      splitter.style.setProperty('justify-content','center','important');
    }

    const tbody=document.querySelector('.search-results-card .employee-grid tbody');
    if(tbody){ tbody.style.setProperty('display','block','important'); tbody.style.setProperty('overflow','auto','important'); }
    const maintBody=document.querySelector('.after-split-pane .maintenance-body');
    if(maintBody){ maintBody.style.setProperty('overflow','auto','important'); maintBody.style.setProperty('min-height','0','important'); }
  }

  function applyDensity(mode){
    const d=DENSITY[mode]||DENSITY.M;
    document.documentElement.setAttribute('data-ui-density',mode);
    setStateDensity(mode);

    document.querySelectorAll('[data-density-option]').forEach(btn=>btn.classList.toggle('is-selected',btn.dataset.densityOption===mode));

    const fg=document.querySelector('.employee-filter-grid');
    if(fg) fg.style.setProperty('gap',`${d.gap}px`,'important');

    document.querySelectorAll('.employee-filter-grid input,.employee-filter-grid button').forEach(el=>{
      el.style.setProperty('min-height',`${d.input}px`,'important');
      el.style.setProperty('font-size',`${d.font}px`,'important');
      el.style.setProperty('padding',`${d.padV}px ${d.padH}px`,'important');
    });

    document.querySelectorAll('.employee-grid th').forEach(el=>{
      el.style.setProperty('font-size',`${d.head}px`,'important');
      el.style.setProperty('padding',`${d.padV}px ${d.padH}px`,'important');
    });
    document.querySelectorAll('.employee-grid td').forEach(el=>{
      el.style.setProperty('font-size',`${d.font}px`,'important');
      el.style.setProperty('padding',`${d.padV}px ${d.padH}px`,'important');
      el.style.setProperty('height',`${d.row}px`,'important');
    });

    const title=document.querySelector('.preview-header h3');
    if(title) title.style.setProperty('font-size',`${d.title}px`,'important');

    document.querySelectorAll('.maintenance-body nav button').forEach(el=>{
      el.style.setProperty('font-size',`${d.font}px`,'important');
      el.style.setProperty('min-height',`${Math.round(d.row*2.2)}px`,'important');
    });
  }

  function updateRightPaneFromRow(row){
    const code=row?.children?.[0]?.textContent?.trim();
    if(!code) return;
    const p=PROFILE[code]||PROFILE.EBELI;

    document.querySelectorAll('.employee-grid tbody tr').forEach(r=>r.classList.remove('is-selected'));
    row.classList.add('is-selected');

    const h=document.querySelector('.preview-header h3'); if(h) h.textContent=p.name;
    const no=document.querySelector('.preview-header span'); if(no) no.textContent='No. '+code;
    const t=document.querySelector('.after-split-pane .maintenance-card h2'); if(t) t.textContent=`${p.name} (${code})`;
    const compact=document.querySelectorAll('.after-split-pane .maintenance-card.compact p');
    if(compact.length>=2){
      compact[0].innerHTML=`<b>Position</b><br>${p.position}`;
      compact[1].innerHTML=`<b>Department</b><br>${p.dept}`;
    }
    try{ state.selectedEmployee=code; state.employeeConcept='split'; }catch{}
  }

  function wireRows(){
    document.querySelectorAll('.employee-grid tbody tr').forEach(row=>{
      if(row.dataset.hardWired==='1') return;
      row.dataset.hardWired='1';
      row.addEventListener('click',()=>updateRightPaneFromRow(row));
      row.addEventListener('dblclick',(e)=>{ e.preventDefault(); e.stopPropagation(); updateRightPaneFromRow(row); });
    });
  }

  function wireSplitter(){
    const wb=document.querySelector('.employee-workbench');
    const splitter=wb?.querySelector('#splitter, .splitter');
    if(!wb || !splitter) return;

    const key=wb.childElementCount+':'+(splitter.dataset.wired||'0');
    if(wiredKey===key) return;
    wiredKey=key;
    splitter.dataset.wired='1';

    splitter.addEventListener('pointerdown',(e)=>{
      drag={id:e.pointerId, wb};
      splitter.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    splitter.addEventListener('pointermove',(e)=>{
      if(!drag || drag.id!==e.pointerId) return;
      const r=drag.wb.getBoundingClientRect();
      const pct=((e.clientX-r.left)/r.width)*100;
      applySplit(pct);
    });
    const stop=()=>{ drag=null; };
    splitter.addEventListener('pointerup',stop);
    splitter.addEventListener('pointercancel',stop);

    applySplit(getSplit()||40);
  }

  document.addEventListener('click',(e)=>{
    const btn=e.target.closest('[data-density-option]');
    if(!btn) return;
    e.preventDefault();
    e.stopPropagation();
    applyDensity(btn.dataset.densityOption||'M');
  },true);

  setInterval(()=>{
    if(window.__finalDemoLockActive) return;
    if(!inEmployeeSearch()) return;
    applySplit(getSplit()||40);
    applyDensity(getStateDensity()||'M');
    wireRows();
    wireSplitter();
  },250);
})();
/* FINAL: remove preview panel and density toggle UI */
(function(){
  const baseRender=render;
  render=function(){
    baseRender();
    if(window.__finalDemoLockActive) return;
    if(!(state.mode==='After' && state.selected==='Employee Search')) return;

    try{ state.employeeConcept='split'; }catch{}

    // Remove any density controls if present
    document.querySelectorAll('.density-toggle,[data-density-option]').forEach(el=>el.remove());

    // Remove preview-only cards/sections and keep maintenance pane only
    document.querySelectorAll('.employee-preview-card').forEach(el=>el.remove());
    const maint=document.querySelector('.after-split-pane, .maintenance-pane');
    if(maint){
      maint.classList.add('after-split-pane');
      maint.style.display='grid';
    }

    // Normalize header copy to maintenance language
    const p=document.querySelector('.preview-header p');
    if(p) p.textContent='Employee Maintenance';

    // Ensure split layout still uses left grid + splitter + maintenance
    const wb=document.querySelector('.employee-workbench');
    const left=wb?.querySelector('.search-results-card');
    const splitter=wb?.querySelector('#splitter, .splitter');
    if(wb && left && maint){
      wb.style.setProperty('display','grid','important');
      wb.style.setProperty('grid-template-columns','40% 14px 60%','important');
      wb.style.setProperty('gap','0','important');
      if(splitter) splitter.style.setProperty('display','flex','important');
    }
  }
})();
/* FOCUSED DEMO MODE: limited navigation + concise pages + token-based density */
(function(){
  const CLICKABLE = new Set(['PR Home','Employee Search','Recent']);
  const DENSITY = {
    XS:{fs:11,fsHead:12,input:26,row:22,gap:6,padV:3,padH:7,rail:13,title:30},
    S:{fs:12,fsHead:13,input:30,row:26,gap:8,padV:5,padH:8,rail:14,title:34},
    M:{fs:13,fsHead:14,input:34,row:30,gap:10,padV:6,padH:10,rail:15,title:38},
    L:{fs:15,fsHead:16,input:40,row:36,gap:14,padV:9,padH:12,rail:17,title:44}
  };

  function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
  function applyDensity(mode){
    const d=DENSITY[mode]||DENSITY.M;
    document.documentElement.setAttribute('data-ui-density',mode);
    state.uiDensity=mode;
    document.querySelectorAll('[data-ui-density-option]').forEach(b=>b.classList.toggle('is-selected',b.dataset.uiDensityOption===mode));

    const root=document.querySelector('#mainView[data-page="employee-search"]');
    if(!root) return;

    root.querySelectorAll('.employee-filter-grid').forEach(el=>el.style.setProperty('gap',`${d.gap}px`,'important'));
    root.querySelectorAll('.employee-filter-grid input,.employee-filter-grid button').forEach(el=>{
      el.style.setProperty('font-size',`${d.fs}px`,'important');
      el.style.setProperty('min-height',`${d.input}px`,'important');
      el.style.setProperty('padding',`${d.padV}px ${d.padH}px`,'important');
    });
    root.querySelectorAll('.employee-grid th').forEach(el=>{ el.style.setProperty('font-size',`${d.fsHead}px`,'important'); el.style.setProperty('padding',`${d.padV}px ${d.padH}px`,'important'); });
    root.querySelectorAll('.employee-grid td').forEach(el=>{ el.style.setProperty('font-size',`${d.fs}px`,'important'); el.style.setProperty('padding',`${d.padV}px ${d.padH}px`,'important'); el.style.setProperty('height',`${d.row}px`,'important'); });
    root.querySelectorAll('.grid-toolbar button,.grid-footer,.maintenance-body nav button,.maintenance-toolbar button').forEach(el=>el.style.setProperty('font-size',`${d.fsHead}px`,'important'));
    root.querySelectorAll('.preview-header h3').forEach(el=>el.style.setProperty('font-size',`${d.title}px`,'important'));
    root.querySelectorAll('.maintenance-body section,.maintenance-body nav').forEach(el=>el.style.setProperty('font-size',`${d.rail}px`,'important'));
  }

  function lockNav(){
    document.querySelectorAll('#sideNav .nav-item').forEach(btn=>{
      const key=btn.getAttribute('data-nav')||'';
      const allowed=CLICKABLE.has(key);
      btn.classList.toggle('is-locked',!allowed);
      if(!allowed){
        btn.onclick=(e)=>{e.preventDefault();e.stopPropagation();};
        btn.setAttribute('aria-disabled','true');
      } else {
        btn.removeAttribute('aria-disabled');
      }
      if(key==='PR Home'){
        const label=btn.querySelector('.nav-label');
        if(label) label.textContent='Home';
      }
    });
  }

  function fitMainToContent(main){
    if(!main) return;
    const parent = main.parentElement;
    parent?.style.removeProperty('height');
    parent?.style.removeProperty('min-height');
    const top = main.getBoundingClientRect().top;
    const bottomPad = parent ? parseFloat(getComputedStyle(parent).paddingBottom) || 0 : 0;
    const bottom = parent ? parent.getBoundingClientRect().bottom - bottomPad : window.innerHeight;
    const h = Math.max(320, Math.floor(bottom - top)) + 'px';
    main.style.setProperty('height', h, 'important');
    main.style.setProperty('min-height', '0', 'important');
    main.style.setProperty('overflow', 'hidden', 'important');
  }

  function conciseHome(){
    return `<section class="page-heading compact-heading"><h2>Payroll Home</h2></section>
      <section class="dashboard-grid concise-grid">
        <article class="card"><h3>Today's Work</h3><div class="mini-kpis"><div><strong>12</strong><span>Approvals</span></div><div><strong>2</strong><span>Runs</span></div><div><strong>5</strong><span>Manual Checks</span></div><div><strong>3</strong><span>Deposits</span></div></div></article>
        <article class="card"><h3>Batches</h3><table class="poc-table"><thead><tr><th>Batch</th><th>Status</th></tr></thead><tbody><tr><td>Biweekly Payroll 05/24</td><td>Ready</td></tr><tr><td>Manual Checks</td><td>Review</td></tr><tr><td>Direct Deposit</td><td>Review</td></tr></tbody></table></article>
        <article class="card"><h3>Reports</h3><table class="poc-table"><thead><tr><th>Report</th><th>Updated</th></tr></thead><tbody><tr><td>Payroll Register</td><td>Today</td></tr><tr><td>State Reports</td><td>Today</td></tr><tr><td>Timesheets Reports</td><td>Today</td></tr></tbody></table></article>
      </section>`;
  }

  function conciseMyWork(){
    return `<section class="page-heading compact-heading"><h2>My Work</h2></section>
      <section class="card"><table class="poc-table"><thead><tr><th>Task</th><th>Count</th><th>Priority</th></tr></thead><tbody><tr><td>Timesheets awaiting approval</td><td>12</td><td>High</td></tr><tr><td>Payroll runs in progress</td><td>2</td><td>High</td></tr><tr><td>Manual checks pending</td><td>5</td><td>Medium</td></tr><tr><td>Direct deposits needing review</td><td>3</td><td>Medium</td></tr></tbody></table></section>`;
  }

  function conciseFavorites(){
    return `<section class="page-heading compact-heading"><h2>Favorites</h2></section>
      <section class="card"><table class="poc-table"><thead><tr><th>Page</th><th>Module</th></tr></thead><tbody><tr><td>Employee Search</td><td>Payroll</td></tr><tr><td>Timesheets Approval</td><td>Payroll</td></tr><tr><td>Washington Retirement</td><td>Payroll</td></tr><tr><td>Published Reports</td><td>Payroll</td></tr></tbody></table></section>`;
  }

  function injectDensityToggle(){
    const target=document.querySelector('.after-split-pane .preview-header');
    if(!target || target.querySelector('.ui-density-toggle')) return;
    const wrap=document.createElement('div');
    wrap.className='ui-density-toggle';
    const mode=state.uiDensity||'M';
    wrap.innerHTML=`<button data-ui-density-option="XS" class="${mode==='XS'?'is-selected':''}">XS</button><button data-ui-density-option="S" class="${mode==='S'?'is-selected':''}">S</button><button data-ui-density-option="M" class="${mode==='M'?'is-selected':''}">M</button><button data-ui-density-option="L" class="${mode==='L'?'is-selected':''}">L</button>`;
    target.appendChild(wrap);
  }

  const baseRender=render;
  render=function(){
    baseRender();
    lockNav();

    if(!(state.mode==='After')) return;

    const main=document.getElementById('mainView');
    if(!main) return;

    if(state.selected==='PR Home'){
      main.innerHTML=conciseHome();
    } else if(state.selected==='My Work'){
      main.innerHTML=conciseMyWork();
    } else if(state.selected==='Favorites'){
      main.innerHTML=conciseFavorites();
    } else if(state.selected==='Employee Search'){
      main.dataset.page='employee-search';
      injectDensityToggle();
      applyDensity((state.uiDensity||'M'));
    }
  };

  document.addEventListener('click', (e)=>{
    const btn=e.target.closest('[data-ui-density-option]');
    if(!btn) return;
    e.preventDefault();
    e.stopPropagation();
    applyDensity(btn.dataset.uiDensityOption||'M');
  }, true);
})();
/* CUSTOMER DEMO LOCK LAYER */
(function(){
  const ALLOWED = new Set(['PR Home','Home','Employee Search','Recent']);

  function conciseView(name){
    if(name==='PR Home' || name==='Home') return `
      <section class="page-heading compact-heading"><h2>Payroll Home</h2></section>
      <section class="dashboard-grid concise-grid">
        <article class="card"><h3>Today's Work</h3><div class="mini-kpis"><div><strong>12</strong><span>Approvals</span></div><div><strong>2</strong><span>Runs</span></div><div><strong>5</strong><span>Manual Checks</span></div><div><strong>3</strong><span>Deposits</span></div></div></article>
        <article class="card"><h3>Batches</h3><table class="poc-table"><thead><tr><th>Batch</th><th>Status</th></tr></thead><tbody><tr><td>Biweekly Payroll 05/24</td><td>Ready</td></tr><tr><td>Manual Checks</td><td>Review</td></tr><tr><td>Direct Deposit</td><td>Review</td></tr></tbody></table></article>
        <article class="card"><h3>Reports</h3><table class="poc-table"><thead><tr><th>Report</th><th>Updated</th></tr></thead><tbody><tr><td>Payroll Register</td><td>Today</td></tr><tr><td>State Reports</td><td>Today</td></tr><tr><td>Timesheets Reports</td><td>Today</td></tr></tbody></table></article>
      </section>`;
    if(name==='My Work') return `
      <section class="page-heading compact-heading"><h2>My Work</h2></section>
      <section class="card"><table class="poc-table"><thead><tr><th>Task</th><th>Count</th><th>Priority</th></tr></thead><tbody><tr><td>Timesheets awaiting approval</td><td>12</td><td>High</td></tr><tr><td>Payroll runs in progress</td><td>2</td><td>High</td></tr><tr><td>Manual checks pending</td><td>5</td><td>Medium</td></tr><tr><td>Direct deposits needing review</td><td>3</td><td>Medium</td></tr></tbody></table></section>`;
    if(name==='Favorites') return `
      <section class="page-heading compact-heading"><h2>Favorites</h2></section>
      <section class="card"><table class="poc-table"><thead><tr><th>Page</th><th>Module</th></tr></thead><tbody><tr><td>Employee Search</td><td>Payroll</td></tr><tr><td>Timesheets Approval</td><td>Payroll</td></tr><tr><td>Washington Retirement</td><td>Payroll</td></tr><tr><td>Published Reports</td><td>Payroll</td></tr></tbody></table></section>`;
    return '';
  }

  function lockNav(){
    document.querySelectorAll('#sideNav .nav-item').forEach((btn)=>{
      const nav=btn.getAttribute('data-nav')||'';
      const allowed=ALLOWED.has(nav);
      btn.classList.toggle('is-locked', !allowed);
      btn.dataset.allowed = allowed ? '1' : '0';
      if(nav==='PR Home'){
        const lbl=btn.querySelector('.nav-label');
        if(lbl) lbl.textContent='Home';
      }
    });
  }

  document.addEventListener('click',(e)=>{
    const navBtn=e.target.closest('#sideNav .nav-item');
    if(navBtn){
      if(navBtn.dataset.allowed==='0'){
        e.preventDefault();
        e.stopPropagation();
        return;
      }
    }

    const anyOpen=e.target.closest('[data-open],[data-shortcut],[data-nav]');
    if(anyOpen && !(anyOpen.closest('#sideNav .nav-item')?.dataset.allowed==='1')){
      const main=document.getElementById('mainView');
      if(main && main.dataset.page==='employee-search') return;
    }
  },true);

  function simplifyCurrent(){
    if(window.__finalDemoLockActive) return;
    lockNav();

    const hero=document.querySelector('.hero-panel');
    const summary=document.querySelector('.summary-panel');
    if(hero) hero.style.display='none';
    if(summary) summary.style.display='none';

    const main=document.getElementById('mainView');
    if(!main) return;

    const selected=state.selected||'PR Home';
    if(!ALLOWED.has(selected)){
      state.selected='PR Home';
      if(typeof render==='function') render();
      return;
    }

    if(selected==='Employee Search'){
      main.dataset.page='employee-search';
      return;
    }

    const html=conciseView(selected);
    if(html) main.innerHTML=html;
  }

  // keep this enforced on top of legacy render layers
  setInterval(simplifyCurrent, 200);
})();
/* Interaction refinement: Employee Search starts full grid, splits on row click */
(function(){
  const PROFILE={
    CASAV:{name:'Cooper Casav',dept:'PubWks',position:'Softball Manager'},
    CASTA:{name:'Smith Casta',dept:'PubWks',position:'Mechanic'},
    CASTJ:{name:'Jones Castj',dept:'FireDept',position:'EMT'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech'},
    EDMOL:{name:'Michaels Edmol',dept:'CityCncl',position:'Analyst'},
    AURIN:{name:'Tomas Finn',dept:'FireDept',position:'EMT'},
    ALLEE:{name:'Laura Jackson',dept:'FireDept',position:'Paramedic'}
  };

  function inAfterEmployeeSearch(){
    return !!(state.mode==='After' && state.selected==='Employee Search');
  }

  function enterGridOnly(){
    const wb=document.querySelector('.employee-workbench');
    const right=document.querySelector('.after-split-pane, .employee-preview-card');
    const split=document.querySelector('#splitter, .splitter');
    if(!wb) return;
    wb.classList.add('grid-only');
    wb.style.setProperty('grid-template-columns','1fr','important');
    wb.style.setProperty('height','calc(100vh - 170px)','important');
    wb.style.setProperty('min-height','0','important');
    if(split) split.style.setProperty('display','none','important');
    if(right) right.style.setProperty('display','none','important');
  }

  function enterSplit(){
    const wb=document.querySelector('.employee-workbench');
    const right=document.querySelector('.after-split-pane, .employee-preview-card');
    const split=document.querySelector('#splitter, .splitter');
    if(!wb) return;
    wb.classList.remove('grid-only');
    const p=typeof state.splitWidth==='number'?state.splitWidth:40;
    wb.style.setProperty('grid-template-columns',`${p}% 14px ${100-p}%`,'important');
    if(split) split.style.setProperty('display','flex','important');
    if(right) right.style.setProperty('display','grid','important');
  }

  function paintEmployee(code){
    const p=PROFILE[code]||PROFILE.EBELI;
    const h=document.querySelector('.preview-header h3'); if(h) h.textContent=p.name;
    const n=document.querySelector('.preview-header span'); if(n) n.textContent='No. '+code;
    const t=document.querySelector('.after-split-pane .maintenance-card h2'); if(t) t.textContent=`${p.name} (${code})`;
    const compact=document.querySelectorAll('.after-split-pane .maintenance-card.compact p');
    if(compact.length>=2){
      compact[0].innerHTML=`<b>Position</b><br>${p.position}`;
      compact[1].innerHTML=`<b>Department</b><br>${p.dept}`;
    }
  }

  let wired=false;
  function wireRows(){
    document.querySelectorAll('.employee-grid tbody tr').forEach((row)=>{
      if(row.dataset.gridSplitWired==='1') return;
      row.dataset.gridSplitWired='1';
      row.addEventListener('click',()=>{
        const code=row.children?.[0]?.textContent?.trim();
        if(!code) return;
        document.querySelectorAll('.employee-grid tbody tr').forEach(r=>r.classList.remove('is-selected'));
        row.classList.add('is-selected');
        state.selectedEmployee=code; state.employeeInteraction='split';
        paintEmployee(code);
        enterSplit();
      });
    });
  }

  // reset behavior when entering Employee Search
  const baseSelectNav=window.selectNav;
  if(typeof baseSelectNav==='function' && !window.__gridOnlySelectPatched){
    window.__gridOnlySelectPatched=true;
    window.selectNav=function(item){
      baseSelectNav(item);
      if(state.mode==='After' && item==='Employee Search'){
        state.employeeInteraction='grid';
      }
    };
  }

  setInterval(()=>{
    if(window.__finalDemoLockActive) return;
    if(!inAfterEmployeeSearch()) return;
    const main=document.getElementById('mainView');
    if(main) main.dataset.page='employee-search';
    if(!state.employeeInteraction) state.employeeInteraction='grid';

    wireRows();

    if(state.employeeInteraction==='split'){
      enterSplit();
      paintEmployee(state.selectedEmployee||'EBELI');
    } else {
      enterGridOnly();
    }
  },180);
})();
/* Restore persistent Before/After toggle */
(function(){
  function ensureModeToggle(){
    if(document.querySelector('[data-demo-density]')) return;
    const content=document.querySelector('.content');
    if(!content) return;
    let bar=document.getElementById('pocModeBar');
    if(!bar){
      bar=document.createElement('div');
      bar.id='pocModeBar';
      bar.innerHTML='<button data-mode="Before">Before</button><button data-mode="After">After</button>';
      content.insertBefore(bar, content.firstChild);
    }
    const mode=state.mode||'Before';
    bar.querySelectorAll('button').forEach(btn=>{
      btn.classList.toggle('is-selected', btn.dataset.mode===mode);
      btn.onclick=(e)=>{
        e.preventDefault();
        e.stopPropagation();
        if(typeof setMode==='function') setMode(btn.dataset.mode);
      };
    });
  }
  setInterval(ensureModeToggle,200);
})();

/* Final compact enterprise pass: one optimized After layout, no density modes. */
(function(){
  const rows=[
    ['CASAV','Cooper','PubWks','Active','Softball Manager','***-**-3698'],
    ['CASTA','Smith','PubWks','Active','Mechanic','***-**-3190'],
    ['CASTJ','Jones','FireDept','Active','EMT','***-**-9848'],
    ['CERVT','Jenkins','RecDept','Active','Gym Manager','***-**-6119'],
    ['EBELI','Burgundy','Bldg/Saf','Active','PermTech','***-**-5032'],
    ['EDMOL','Michaels','CityCncl','Active','Analyst','***-**-0928'],
    ['FINNA','Finn','FireDept','Active','Paramedic','***-**-1937'],
    ['HUNTA','Hunt','FireDept','Active','Captain','***-**-8759'],
    ['JACKL','Jackson','FireDept','Active','Firefighter','***-**-4730'],
    ['AGUIR','Fillmore','PubWks','Active','Crew Lead','***-**-6614'],
    ['AUSTM','Johnson','CityCncl','Active','Clerk','***-**-4482'],
    ['CANJ','Burgundy','Finance','Active','Analyst','***-**-7210']
  ];
  const profiles={
    CASAV:{name:'Cooper Casav',dept:'PubWks',position:'Softball Manager',address:'415 Parkview Road'},
    CASTA:{name:'Smith Casta',dept:'PubWks',position:'Mechanic',address:'82 Cedar Street'},
    CASTJ:{name:'Jones Castj',dept:'FireDept',position:'EMT',address:'1197 Station Way'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager',address:'26 Civic Center'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech',address:'714 Balden Lane'},
    EDMOL:{name:'Michaels Edmol',dept:'CityCncl',position:'Analyst',address:'9 Council Plaza'},
    FINNA:{name:'Tomas Finn',dept:'FireDept',position:'Paramedic',address:'331 Kevin Street'},
    HUNTA:{name:'Avery Hunt',dept:'FireDept',position:'Captain',address:'48 Station Road'},
    JACKL:{name:'Lee Jackson',dept:'FireDept',position:'Firefighter',address:'77 Maple Avenue'},
    AGUIR:{name:'Riley Fillmore',dept:'PubWks',position:'Crew Lead',address:'201 Mill Road'},
    AUSTM:{name:'Morgan Johnson',dept:'CityCncl',position:'Clerk',address:'12 City Hall'},
    CANJ:{name:'Jordan Burgundy',dept:'Finance',position:'Analyst',address:'21 Ledger Lane'}
  };
  const safe=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]||c));
  const rail=[
    ['is-selected rail-overview','fa-user','Overview'],['rail-general','fa-binoculars','General'],['rail-positions','fa-signs-post','Positions'],
    ['rail-financial','fa-money-bill','Financial'],['rail-timecards','fa-clock','Timecards'],['rail-web','fa-globe','Web Timesheets'],
    ['rail-taxes','fa-id-card','Taxes'],['rail-retirement','fa-house','Retirement'],['rail-deductions','fa-money-bill','Deductions'],
    ['rail-benefits','fa-hand-holding-heart','Benefits'],['rail-distribution','fa-hand-holding-dollar','Distribution'],['rail-accruals','fa-circle-dollar-to-slot','Accruals']
  ];

  afterSplitPane=function(){
    const code=state.selectedEmployee||'CASTA';
    const p=profiles[code]||profiles.CASTA;
    return `<aside class="card maintenance-pane after-split-pane prod-maint compact-maint">
      <div class="prod-maint-title">
        <h3>Employee Maintenance</h3>
        <div class="prod-maint-actions"><button class="employee-chip"><i class="fa fa-user"></i>${safe(p.name)} ${safe(code)}</button><button class="icon-action"><i class="fa fa-note-sticky"></i></button><button class="icon-action"><i class="fa fa-link"></i></button><button class="icon-action"><i class="fa fa-paperclip"></i></button><button class="primary-button compact-save">Save</button></div>
      </div>
      <div class="maintenance-body">
        <nav>${rail.map(t=>`<button class="${t[0]}"><i class="fa ${t[1]}"></i><span>${t[2]}</span></button>`).join('')}</nav>
        <section class="prod-maint-surface">
          <div class="prod-overview-grid">
            <article class="prod-panel prod-general"><h4>General Information</h4><div class="compact-profile"><div class="compact-profile-title"><h2>${safe(p.name)} <span>(${safe(code)})</span></h2><span class="soft-pill">Active</span></div><dl><dt>Address</dt><dd>${safe(p.address)}<br>Springbrook, 99999</dd><dt>Home Phone</dt><dd>(___) ___-____</dd><dt>Email</dt><dd></dd><dt>Emergency Contact</dt><dd></dd><dt>Tax Status</dt><dd>Federal</dd></dl></div></article>
            <article class="prod-panel"><h4>Employee Position Information</h4><div class="prod-fields"><label><span>Position</span><b>${safe(p.position)}</b></label><label><span>Department</span><b>${safe(p.dept)}</b></label><label><span>Location</span><b></b></label><label><span>Supervisor</span><b></b></label><label><span>Union</span><b></b></label><label><span>Elected</span><b>No</b></label><label><span>Part Time</span><b>No</b></label></div></article>
            <article class="prod-panel"><h4>Accruals</h4><table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Balance</th><th>Hours</th></tr></thead><tbody><tr><td>A1</td><td>4.0000</td><td>0.0000</td></tr><tr><td>SICK</td><td>40.0000</td><td>8.0000</td></tr></tbody></table></article>
          </div>
          <div class="prod-bottom-grid"><article class="prod-panel prod-history"><h4>Pay History</h4><div class="empty-panel">No records to display</div></article><article class="prod-panel"><h4>Deductions/Benefits</h4><table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Cycle</th><th>Amount</th></tr></thead><tbody><tr><td>DiegoA</td><td>2,6</td><td>44.00</td></tr><tr><td>DiegoC</td><td>1,7</td><td>100.00</td></tr><tr><td>ABC</td><td>1,2,3,4,5</td><td>0.00</td></tr></tbody></table></article></div>
        </section>
      </div>
    </aside>`;
  };

  employeeSearchView=function(){
    const selected=state.selectedEmployee||'CASTA';
    return `<section class="employee-workbench compact-workbench" style="--split:${state.splitWidth||38}%"><article class="card search-results-card compact-search-card">
      <div class="employee-filter-grid after-filters"><label><span>Status</span><button>Active <i class="fa fa-caret-down"></i></button></label><label><span>Employee Number</span><input value=""></label><label><span>Department</span><button>All <i class="fa fa-magnifying-glass"></i></button></label><label><span>Last Name</span><input value=""></label><label><span>Social Security Number</span><input value="___-__-____"></label><label class="check-row"><input type="checkbox"> Salary Info</label></div>
      <div class="compact-command-row"><div><button><i class="fa fa-filter"></i>Advanced Search</button><button><i class="fa fa-chevron-up"></i>Hide Filters</button><button>Reset</button></div><div><button><i class="fa fa-plus"></i>Add</button><button><i class="fa fa-pen-to-square"></i>Edit</button><button><i class="fa fa-trash"></i>Delete</button></div></div>
      <table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>Job Title</th><th>SSN</th></tr></thead><tbody>${rows.map(r=>`<tr class="${selected===r[0]?'is-selected':''}"><td>${safe(r[0])}</td><td>${safe(r[1])}</td><td>${safe(r[2])}</td><td>${safe(r[3])}</td><td>${safe(r[4])}</td><td>${safe(r[5])}</td></tr>`).join('')}</tbody></table>
      <div class="grid-footer"><span>1 of 2 pages</span><span>100 items per page</span><span>107 items total</span></div></article><button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button>${afterSplitPane()}</section>`;
  };

  const baseRender=render;
  render=function(){
    document.documentElement.setAttribute('data-ui-density','COMPACT');
    if(state.mode==='After' && state.selected==='Employee Search'){
      state.employeeConcept='split';
      if(state.employeeInteraction!=='split') state.employeeInteraction='grid';
    }
    baseRender();
    document.querySelectorAll('[data-demo-density],.density-toggle,.ui-density-toggle,[data-density-option],[data-ui-density-option]').forEach(el=>el.remove());
  };
})();

/* Single compact enterprise Employee Search renderer. */
(function(){
  const rows=[
    ['CASAV','Cooper','PubWks','Active','Softball Manager','***-**-3698'],
    ['CASTA','Smith','PubWks','Active','Mechanic','***-**-3190'],
    ['CASTJ','Jones','FireDept','Active','EMT','***-**-9848'],
    ['CERVT','Jenkins','RecDept','Active','Gym Manager','***-**-6119'],
    ['EBELI','Burgundy','Bldg/Saf','Active','PermTech','***-**-5032'],
    ['EDMOL','Michaels','CityCncl','Active','Analyst','***-**-0928'],
    ['FINNA','Finn','FireDept','Active','Paramedic','***-**-1937'],
    ['HUNTA','Hunt','FireDept','Active','Captain','***-**-8759'],
    ['JACKL','Jackson','FireDept','Active','Firefighter','***-**-4730'],
    ['AGUIR','Fillmore','PubWks','Active','Crew Lead','***-**-6614'],
    ['AUSTM','Johnson','CityCncl','Active','Clerk','***-**-4482'],
    ['CANJ','Burgundy','Finance','Active','Analyst','***-**-7210']
  ];
  const profiles={
    CASAV:{name:'Cooper Casav',dept:'PubWks',position:'Softball Manager',address:'415 Parkview Road'},
    CASTA:{name:'Smith Casta',dept:'PubWks',position:'Mechanic',address:'82 Cedar Street'},
    CASTJ:{name:'Jones Castj',dept:'FireDept',position:'EMT',address:'1197 Station Way'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager',address:'26 Civic Center'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech',address:'714 Balden Lane'},
    EDMOL:{name:'Michaels Edmol',dept:'CityCncl',position:'Analyst',address:'9 Council Plaza'},
    FINNA:{name:'Tomas Finn',dept:'FireDept',position:'Paramedic',address:'331 Kevin Street'},
    HUNTA:{name:'Avery Hunt',dept:'FireDept',position:'Captain',address:'48 Station Road'},
    JACKL:{name:'Lee Jackson',dept:'FireDept',position:'Firefighter',address:'77 Maple Avenue'},
    AGUIR:{name:'Riley Fillmore',dept:'PubWks',position:'Crew Lead',address:'201 Mill Road'},
    AUSTM:{name:'Morgan Johnson',dept:'CityCncl',position:'Clerk',address:'12 City Hall'},
    CANJ:{name:'Jordan Burgundy',dept:'Finance',position:'Analyst',address:'21 Ledger Lane'}
  };
  const safe=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]||c));
  const rail=[
    ['is-selected rail-overview','fa-user','Overview'],
    ['rail-general','fa-binoculars','General'],
    ['rail-positions','fa-signs-post','Positions'],
    ['rail-financial','fa-money-bill','Financial'],
    ['rail-timecards','fa-clock','Timecards'],
    ['rail-web','fa-globe','Web Timesheets'],
    ['rail-taxes','fa-id-card','Taxes'],
    ['rail-retirement','fa-house','Retirement'],
    ['rail-deductions','fa-money-bill','Deductions'],
    ['rail-benefits','fa-hand-holding-heart','Benefits'],
    ['rail-distribution','fa-hand-holding-dollar','Distribution'],
    ['rail-accruals','fa-circle-dollar-to-slot','Accruals']
  ];

  afterSplitPane=function(){
    const code=state.selectedEmployee||'CASTA';
    const p=profiles[code]||profiles.CASTA;
    return `<aside class="card maintenance-pane after-split-pane prod-maint compact-maint">
      <div class="prod-maint-title">
        <h3>Employee Maintenance</h3>
        <div class="prod-maint-actions">
          <button class="employee-chip"><i class="fa fa-user"></i>${safe(p.name)} ${safe(code)}</button>
          <button class="icon-action" aria-label="Notes"><i class="fa fa-note-sticky"></i></button>
          <button class="icon-action" aria-label="Links"><i class="fa fa-link"></i></button>
          <button class="icon-action" aria-label="Attachments"><i class="fa fa-paperclip"></i></button>
          <button class="primary-button compact-save">Save</button>
        </div>
      </div>
      <div class="maintenance-body">
        <nav>${rail.map(t=>`<button class="${t[0]}"><i class="fa ${t[1]}"></i><span>${t[2]}</span></button>`).join('')}</nav>
        <section class="prod-maint-surface">
          <div class="prod-overview-grid">
            <article class="prod-panel prod-general">
              <h4>General Information</h4>
              <div class="compact-profile">
                <div><h2>${safe(p.name)} <span>(${safe(code)})</span></h2><span class="soft-pill">Active</span></div>
                <dl>
                  <dt>Address</dt><dd>${safe(p.address)}<br>Springbrook, 99999</dd>
                  <dt>Home Phone</dt><dd>(___) ___-____</dd>
                  <dt>Email</dt><dd></dd>
                  <dt>Emergency Contact</dt><dd></dd>
                  <dt>Tax Status</dt><dd>Federal</dd>
                </dl>
              </div>
            </article>
            <article class="prod-panel">
              <h4>Employee Position Information</h4>
              <div class="prod-fields">
                <label><span>Position</span><b>${safe(p.position)}</b></label>
                <label><span>Department</span><b>${safe(p.dept)}</b></label>
                <label><span>Location</span><b></b></label>
                <label><span>Supervisor</span><b></b></label>
                <label><span>Union</span><b></b></label>
                <label><span>Elected</span><b>No</b></label>
                <label><span>Part Time</span><b>No</b></label>
              </div>
            </article>
            <article class="prod-panel">
              <h4>Accruals</h4>
              <table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Balance</th><th>Hours</th></tr></thead><tbody><tr><td>A1</td><td>4.0000</td><td>0.0000</td></tr><tr><td>SICK</td><td>40.0000</td><td>8.0000</td></tr></tbody></table>
            </article>
          </div>
          <div class="prod-bottom-grid">
            <article class="prod-panel prod-history"><h4>Pay History</h4><div class="empty-panel">No records to display</div></article>
            <article class="prod-panel"><h4>Deductions/Benefits</h4><table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Cycle</th><th>Amount</th></tr></thead><tbody><tr><td>DiegoA</td><td>2,6</td><td>44.00</td></tr><tr><td>DiegoC</td><td>1,7</td><td>100.00</td></tr><tr><td>ABC</td><td>1,2,3,4,5</td><td>0.00</td></tr></tbody></table></article>
          </div>
        </section>
      </div>
    </aside>`;
  };

  employeeSearchView=function(){
    const selected=state.selectedEmployee||'CASTA';
    state.employeeConcept='split';
    state.employeeInteraction='split';
    return `<section class="employee-workbench compact-workbench" style="--split:${state.splitWidth||38}%">
      <article class="card search-results-card compact-search-card">
        <div class="employee-filter-grid after-filters">
          <label><span>Status</span><button>Active <i class="fa fa-caret-down"></i></button></label>
          <label><span>Employee Number</span><input value=""></label>
          <label><span>Department</span><button>All <i class="fa fa-magnifying-glass"></i></button></label>
          <label><span>Last Name</span><input value=""></label>
          <label><span>Social Security Number</span><input value="___-__-____"></label>
          <label class="check-row"><input type="checkbox"> Salary Info</label>
        </div>
        <div class="compact-command-row">
          <div><button><i class="fa fa-filter"></i>Advanced Search</button><button><i class="fa fa-chevron-up"></i>Hide Filters</button><button>Reset</button></div>
          <div><button><i class="fa fa-plus"></i>Add</button><button><i class="fa fa-pen-to-square"></i>Edit</button><button><i class="fa fa-trash"></i>Delete</button></div>
        </div>
        <table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>Job Title</th><th>SSN</th></tr></thead><tbody>${rows.map(r=>`<tr class="${selected===r[0]?'is-selected':''}"><td>${safe(r[0])}</td><td>${safe(r[1])}</td><td>${safe(r[2])}</td><td>${safe(r[3])}</td><td>${safe(r[4])}</td><td>${safe(r[5])}</td></tr>`).join('')}</tbody></table>
        <div class="grid-footer"><span>1 of 2 pages</span><span>100 items per page</span><span>107 items total</span></div>
      </article>
      <button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button>
      ${afterSplitPane()}
    </section>`;
  };

  const baseRender=render;
  render=function(){
    if(state.mode==='After' && state.selected==='Employee Search'){
      state.employeeConcept='split';
      state.employeeInteraction='split';
      state.selectedEmployee=state.selectedEmployee||'CASTA';
    }
    baseRender();
  };
})();
/* Demo lock: allowed pages + global density/font-size tokens */
(function(){
  window.__finalDemoLockActive = true;
  const ALLOWED = new Set(['Home','PR Home','Employee Search','Recent']);
  const DENSITIES = {
    COMPACT:{font:'12px',title:'24px',card:'10px',row:'28px',gap:'8px'}
  };

  function density(){
    return 'COMPACT';
  }

  function isDemoNavAllowed(nav){
    return ALLOWED.has(nav) && !(state.mode==='Before' && nav==='Recent');
  }

  function applyDemoDensity(){
    const mode = 'COMPACT';
    state.uiDensity = mode;
    state.density = mode;
    document.documentElement.setAttribute('data-ui-density', mode);
    const d = DENSITIES[mode];
    Object.entries({
      '--demo-font-size':d.font,
      '--demo-title-size':d.title,
      '--demo-card-pad':d.card,
      '--demo-row-height':d.row,
      '--demo-input-height':'38px',
      '--demo-gap':d.gap
    }).forEach(([key,value])=>document.documentElement.style.setProperty(key,value));
  }

  function conciseHome(){
    return `
      <section class="demo-home">
        <div class="home-title-row"><h2>Home</h2><span class="home-count">22</span></div>
        <section class="home-dashboard">
          <article class="card home-work">
            <div class="section-header"><h3>Today's Work</h3><span>Personal</span></div>
            <button class="home-stat"><i class="fa fa-thumbs-up"></i><strong>Approvals</strong><span>12</span><em>high priority</em></button>
            <button class="home-stat"><i class="fa fa-money-check"></i><strong>Manual Checks</strong><span>5</span><em>needs review</em></button>
            <button class="home-stat"><i class="fa fa-building-columns"></i><strong>Deposits</strong><span>3</span><em>exceptions</em></button>
            <button class="home-stat"><i class="fa fa-table-list"></i><strong>Timesheets</strong><span>2</span><em>due today</em></button>
          </article>
          <article class="card home-mix"><div class="section-header"><h3>Payroll Activity</h3><span>Demo Data</span></div><div class="donut" aria-hidden="true"></div><div class="home-legend"><span><b class="legend-approvals"></b>Approvals <strong>2</strong></span><span><b class="legend-tasks"></b>Tasks <strong>1</strong></span><span><b class="legend-pos"></b>Payroll Runs <strong>2</strong></span><span><b class="legend-inv"></b>Reports <strong>7</strong></span></div></article>
          <article class="card home-insights common-reports-card" data-common-reports-ready="1"><div class="section-header"><h3>Common Reports</h3><span>Demo Data</span></div><button class="is-visible">Payroll Register <em>PR</em></button><button class="is-visible">Timesheets Report <em>PR</em></button><button class="is-visible">State Reports <em>PR</em></button></article>
        </section>
        <section class="home-assist-row"><section class="card quick-access"><div class="section-header"><h3>Quick Access</h3><span><i class="fa fa-gear"></i></span></div><p class="quick-edit-hint">Tap to add or remove</p><div class="quick-grid"><section><h4>Favorites</h4><button class="is-visible">Timesheets Approval <em>PR</em></button><button class="is-visible">Employee Search <em>PR</em></button><button class="is-visible">Payroll Register <em>PR</em></button><button class="is-hidden">Direct Deposits <em>PR</em></button></section><section><h4>Payroll</h4><button class="is-visible">Employee Search <em>PR</em></button><button class="is-visible">Manual Checks <em>PR</em></button><button class="is-visible">Direct Deposits <em>PR</em></button><button class="is-hidden">Pay Adjustments <em>PR</em></button></section><section><h4>Processing</h4><button class="is-visible">Payroll Runs <em>PR</em></button><button class="is-visible">Timesheets Approval <em>PR</em></button><button class="is-visible">Void Checks <em>PR</em></button><button class="is-hidden">Retro Pay <em>PR</em></button></section></div></section><section class="card ai-suggestions"><div class="section-header"><h3>AI Suggestions</h3><span>3 ready</span></div><button><i class="fa fa-lightbulb"></i><strong>Review payroll approvals over 3 days</strong><em>12 open</em></button><button><i class="fa fa-chart-line"></i><strong>Direct deposit batch has exceptions</strong><em>3 items</em></button><button><i class="fa fa-clock-rotate-left"></i><strong>Open Employee Search from recent activity</strong><em>Today</em></button></section></section>
      </section>`;
  }

  function conciseMyWork(){
    return `
      <section class="demo-page">
        <div class="home-title-row"><h2>My Work</h2><span class="home-count">22</span></div>
        <section class="work-dashboard">
          <article class="card work-summary">
            <button class="home-stat"><i class="fa fa-thumbs-up"></i><strong>Approvals</strong><span>12</span><em>High priority</em></button>
            <button class="home-stat"><i class="fa fa-money-check"></i><strong>Manual Checks</strong><span>5</span><em>Needs review</em></button>
            <button class="home-stat"><i class="fa fa-building-columns"></i><strong>Deposits</strong><span>3</span><em>Exceptions</em></button>
            <button class="home-stat"><i class="fa fa-table-list"></i><strong>Timesheets</strong><span>2</span><em>Due today</em></button>
          </article>
          <article class="card work-queue">
            <div class="section-header"><h3>Priority Queue</h3><span>Today</span></div>
            <table class="poc-table"><thead><tr><th>Work Item</th><th>Owner</th><th>Due</th><th>Status</th></tr></thead><tbody><tr><td>Timesheets awaiting approval</td><td>Payroll Clerk</td><td>Today</td><td><span class="status-pill hot">12 open</span></td></tr><tr><td>Payroll runs in progress</td><td>Payroll Manager</td><td>Today</td><td><span class="status-pill">2 batches</span></td></tr><tr><td>Manual checks pending</td><td>Payroll Clerk</td><td>Tomorrow</td><td><span class="status-pill warm">5 pending</span></td></tr><tr><td>Direct deposits needing review</td><td>Treasury</td><td>Today</td><td><span class="status-pill warm">3 exceptions</span></td></tr></tbody></table>
          </article>
          <article class="card home-insights work-insights"><div class="section-header"><h3>Signals</h3><span>POC Demo</span></div><p class="alert-line">3 approvals pending more than 3 days.</p><p>Payroll run PR-2026-11 is ready for exception review.</p><p>Direct deposit batch has 3 validation exceptions.</p><hr><div class="section-header"><h3>Next Actions</h3><span>PR</span></div><button>Review Timesheets <em>12</em></button><button>Open Payroll Run <em>2</em></button><button>Resolve Deposits <em>3</em></button></article>
        </section>
      </section>`;
  }

  function conciseRecent(){
    return `
      <section class="demo-page">
        <div class="home-title-row"><h2>Recent</h2><span class="home-count">5</span></div>
        <section class="recent-dashboard">
          <article class="card recent-list">
            <div class="section-header"><div class="recent-section-title">Recently Opened</div><span>Payroll</span></div>
            <table class="poc-table recent-table"><thead><tr><th>Page</th><th>Area</th><th>Opened</th><th>Clear</th></tr></thead><tbody><tr><td>Employee Search</td><td>Payroll</td><td>Today</td><td><button class="recent-clear-button" type="button" data-clear-recent aria-label="Remove Employee Search from recent pages"><i class="fa fa-xmark"></i></button></td></tr><tr><td>Direct Deposits</td><td>Payroll</td><td>Today</td><td><button class="recent-clear-button" type="button" data-clear-recent aria-label="Remove Direct Deposits from recent pages"><i class="fa fa-xmark"></i></button></td></tr><tr><td>W 2 Adjustments</td><td>Compliance</td><td>Yesterday</td><td><button class="recent-clear-button" type="button" data-clear-recent aria-label="Remove W 2 Adjustments from recent pages"><i class="fa fa-xmark"></i></button></td></tr><tr><td>Washington Retirement</td><td>Compliance</td><td>Yesterday</td><td><button class="recent-clear-button" type="button" data-clear-recent aria-label="Remove Washington Retirement from recent pages"><i class="fa fa-xmark"></i></button></td></tr><tr><td>Payroll Register</td><td>Reports</td><td>May 24</td><td><button class="recent-clear-button" type="button" data-clear-recent aria-label="Remove Payroll Register from recent pages"><i class="fa fa-xmark"></i></button></td></tr></tbody></table>
          </article>
          <article class="card recent-rail">
            <div class="section-header"><h3>Frequent</h3><span>7 days</span></div>
            <button><i class="fa fa-magnifying-glass"></i><strong>Employee Search</strong><em>14 opens</em></button>
            <button><i class="fa fa-table-list"></i><strong>Timesheets Approval</strong><em>9 opens</em></button>
            <button><i class="fa fa-file-lines"></i><strong>Payroll Register</strong><em>6 opens</em></button>
            <button><i class="fa fa-building-columns"></i><strong>Direct Deposits</strong><em>5 opens</em></button>
          </article>
        </section>
        <section class="card quick-access recent-access"><div class="section-header"><div class="recent-section-title">Recent by Area</div><span><i class="fa fa-gear"></i></span></div><div class="quick-grid"><section><h4>People</h4><button>Employee Search <em>PR</em></button><button>Employee Maintenance <em>PR</em></button></section><section><h4>Batches</h4><button>Direct Deposits <em>PR</em></button><button>Manual Checks <em>PR</em></button></section><section><h4>Reports</h4><button>Payroll Register <em>PR</em></button><button>Published Reports <em>PR</em></button></section><section><h4>Compliance</h4><button>W 2 Adjustments <em>PR</em></button><button>Washington Retirement <em>PR</em></button></section></div></section>
      </section>`;
  }

  function conciseView(name){
    if(name==='Home' || name==='PR Home') return conciseHome();
    if(name==='My Work') return conciseMyWork();
    if(name==='Recent') return conciseRecent();
    return '';
  }

  function ensureDemoBar(){
    const content = document.querySelector('.content');
    if(!content) return;
    let bar = document.getElementById('pocModeBar');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'pocModeBar';
      content.insertBefore(bar, content.firstChild);
    }
    const mode = state.mode || 'Before';
    const compactEnabled = state.compactMode !== false;
    bar.innerHTML = `
      <div class="demo-bar-group" aria-label="Demo mode"><button data-mode="Before">Before</button><button data-mode="After">After</button></div>
      <div class="demo-bar-group compact-toggle-group" aria-label="Display mode"><button class="compact-mode-toggle ${compactEnabled?'is-selected':''}" type="button" aria-label="Toggle compact layout" title="Toggle compact layout" aria-pressed="${compactEnabled?'true':'false'}" data-compact-toggle><i class="fa fa-compress"></i></button></div>`;
    bar.querySelectorAll('[data-mode]').forEach(btn=>{
      btn.classList.toggle('is-selected', btn.dataset.mode===mode);
      btn.onclick=(e)=>{
        e.preventDefault();
        e.stopPropagation();
        setMode(btn.dataset.mode);
        applyDemoDensity();
      };
    });
    bar.querySelector('[data-compact-toggle]')?.addEventListener('click',e=>{
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const selected = state.selected;
      const mode = state.mode;
      state.compactMode = !(state.compactMode !== false);
      state.selected = selected;
      state.mode = mode;
      render();
    });
  }

  function lockNav(){
    document.querySelectorAll('#sideNav .nav-item').forEach(btn=>{
      const nav = btn.getAttribute('data-nav') || '';
      const allowed = isDemoNavAllowed(nav);
      btn.classList.toggle('is-locked', !allowed);
      btn.dataset.allowed = allowed ? '1' : '0';
      btn.setAttribute('aria-disabled', allowed ? 'false' : 'true');
      if(nav==='PR Home'){
        const label = btn.querySelector('.nav-label');
        if(label) label.textContent = state.mode==='After' ? 'Home' : 'PR Home';
      }
      btn.onclick = e=>{
        e.preventDefault();
        e.stopPropagation();
        if(!allowed) return;
        selectDemoNav(nav);
      };
    });
  }

  function selectDemoNav(next){
    state.selected = next;
    state.destination = null;
    state.activeTab = 'General';
    if(next==='Employee Search'){
      state.employeeConcept='preview';
      state.employeeInteraction = state.mode==='Before' ? 'preview' : 'grid';
    } else {
      state.employeeInteraction='grid';
    }
    render();
  }

  document.addEventListener('click',(e)=>{
    const navBtn = e.target.closest('#sideNav .nav-item');
    if(navBtn && navBtn.dataset.allowed==='0'){
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if(navBtn && navBtn.dataset.allowed==='1'){
      const next = navBtn.getAttribute('data-nav');
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      selectDemoNav(next);
      return;
    }

    const launcher = e.target.closest('[data-open],[data-shortcut]');
    if(launcher && !e.target.closest('#mainView[data-page="employee-search"]')){
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  function simplifyDemo(){
    ensureDemoBar();
    applyDemoDensity(density());
    lockNav();
    document.querySelectorAll('.hero-panel,.summary-panel').forEach(el=>el.style.display='none');

    const main = document.getElementById('mainView');
    if(!main) return;

    const selected = state.selected || 'PR Home';
    if(!isDemoNavAllowed(selected)){
      state.selected = state.mode==='Before' ? 'Home' : 'PR Home';
      render();
      return;
    }

    if(state.mode==='Before' && selected!=='Employee Search'){
      main.removeAttribute('data-page');
      main.dataset.demoPage = selected;
      fitMainToContent(main);
      return;
    }

    if(selected==='Employee Search' && state.mode==='After'){
      main.dataset.page = 'employee-search';
      main.dataset.demoPage = 'Employee Search';
      main.querySelectorAll('.density-toggle,.ui-density-toggle,[data-density-option],[data-ui-density-option]').forEach(el=>el.remove());
      return;
    }

    if(selected==='Employee Search' && state.mode==='Before'){
      main.dataset.page = 'employee-search-before';
      main.dataset.demoPage = 'Employee Search';
      return;
    }

    main.removeAttribute('data-page');
    const html = conciseView(selected);
    if(html && (main.dataset.demoPage!==selected || main.dataset.demoVersion!=='final-v2')){
      main.innerHTML = html;
      main.dataset.demoPage = selected;
      main.dataset.demoVersion = 'final-v2';
    }
    fitMainToContent(main);
  }

  render = function(){
    const main = document.getElementById('mainView');
    if(!main) return;

    renderNav();
    $('beforeBtn')?.classList.toggle('is-selected',state.mode==='Before');
    $('afterBtn')?.classList.toggle('is-selected',state.mode==='After');
    document.documentElement.setAttribute('data-ui-density', density());
    document.querySelectorAll('.hero-panel,.summary-panel').forEach(el=>el.style.display='none');

    const selected = isDemoNavAllowed(state.selected) ? state.selected : (state.mode==='Before' ? 'Home' : 'PR Home');
    state.selected = selected;

    if(state.mode==='Before'){
      main.removeAttribute('data-demo-version');
      main.dataset.demoPage = selected;
      if(selected==='Employee Search'){
        main.innerHTML = beforeEmployeeSearchView();
        main.dataset.page = 'employee-search-before';
      } else {
        main.removeAttribute('data-page');
        main.innerHTML = beforeView();
      }
    } else if(selected==='Employee Search'){
      state.employeeConcept = 'split';
      if(state.employeeInteraction !== 'split') state.employeeInteraction = 'grid';
      main.innerHTML = employeeSearchView();
      main.dataset.page = 'employee-search';
      main.dataset.demoPage = 'Employee Search';
    } else {
      main.removeAttribute('data-page');
      const html = conciseView(selected);
      if(html) main.innerHTML = html;
      main.dataset.demoPage = selected;
      main.dataset.demoVersion = 'final-v2';
    }

    simplifyDemo();
  };

  applyDemoDensity(density());
  setTimeout(simplifyDemo, 0);
})();
/* Demo splitter: direct drag support after the final lock layer */
(function(){
  const clamp = (value,min,max)=>Math.max(min, Math.min(max, value));

  function isEmployeeSearch(){
    return state.mode==='After' && state.selected==='Employee Search';
  }

  function applySplit(pct){
    const wb = document.querySelector('#mainView[data-page="employee-search"] .employee-workbench');
    if(!wb || wb.classList.contains('grid-only') || state.employeeInteraction!=='split') return;
    if(wb.classList.contains('single-compact-workbench')) return;
    const left = clamp(Math.round(pct), 28, 72);
    state.splitWidth = left;
    wb.style.setProperty('--split', left + '%');
    wb.style.setProperty('grid-template-columns', `${left}% 14px ${100-left}%`, 'important');
  }

  function wireSplitter(){
    if(!isEmployeeSearch()) return;
    const wb = document.querySelector('#mainView[data-page="employee-search"] .employee-workbench');
    const splitter = wb?.querySelector('#splitter, .splitter');
    if(!wb || !splitter || splitter.dataset.demoDragWired==='1') return;

    splitter.dataset.demoDragWired = '1';
    splitter.addEventListener('pointerdown', e=>{
      if(wb.classList.contains('grid-only')) return;
      splitter.setPointerCapture(e.pointerId);
      splitter.dataset.dragging = '1';
      e.preventDefault();
    });
    splitter.addEventListener('pointermove', e=>{
      if(splitter.dataset.dragging!=='1') return;
      const rect = wb.getBoundingClientRect();
      if(!rect.width) return;
      applySplit(((e.clientX - rect.left) / rect.width) * 100);
    });
    const stop = e=>{
      splitter.dataset.dragging = '0';
      try{ splitter.releasePointerCapture(e.pointerId); }catch{}
    };
    splitter.addEventListener('pointerup', stop);
    splitter.addEventListener('pointercancel', stop);
  }

  document.addEventListener('click', e=>{
    const beforeEmployeeAction = e.target.closest('#mainView[data-page="employee-search-before"] [data-employee-mode]');
    if(beforeEmployeeAction){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const beforeRow = e.target.closest('#mainView[data-page="employee-search-before"] tr[data-employee-dbl="maintenance"]');
      state.employeeInteraction = beforeRow ? 'maintenance' : (beforeEmployeeAction.dataset.employeeMode || 'results');
      if(beforeRow) state.employeeModalTab = 'overview';
      render();
      return;
    }

    const row = e.target.closest('#mainView[data-page="employee-search"] .employee-grid tbody tr');
    if(!row || !isEmployeeSearch()) return;
    const code = row.children?.[0]?.textContent?.trim();
    if(code) state.selectedEmployee = code;
    state.employeeConcept = 'split';
    state.employeeInteraction = 'split';
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    render();
    setTimeout(()=>{
      document.querySelectorAll('#mainView[data-page="employee-search"] .employee-grid tbody tr').forEach(r=>{
        r.classList.toggle('is-selected', r.children?.[0]?.textContent?.trim()===code);
      });
      applySplit(state.splitWidth || 40);
      wireSplitter();
    }, 0);
  }, true);

  setInterval(()=>{
    wireSplitter();
    if(isEmployeeSearch() && state.employeeInteraction==='split'){
      applySplit(state.splitWidth || 40);
    }
  }, 180);
})();
/* Before Employee Search: viewport-height production grid */
(function(){
  let queued = false;

  function syncBeforeEmployeeSearch(){
    const main = document.getElementById('mainView');
    if(!main) return;
    if(state.mode==='Before' && state.selected==='Employee Search'){
      main.dataset.page = 'employee-search-before';
      const parent = main.parentElement;
      parent?.style.removeProperty('height');
      parent?.style.removeProperty('min-height');
      const mainTop = main.getBoundingClientRect().top;
      const bottomPad = parent ? parseFloat(getComputedStyle(parent).paddingBottom) || 0 : 0;
      const bottom = parent ? parent.getBoundingClientRect().bottom - bottomPad : window.innerHeight;
      const h = Math.max(420, Math.floor(bottom - mainTop)) + 'px';
      main.style.setProperty('height', h, 'important');
      main.style.setProperty('max-height', h, 'important');
      main.style.setProperty('min-height', '0', 'important');
      main.style.setProperty('overflow', 'hidden', 'important');
    } else if(main.dataset.page==='employee-search-before'){
      main.removeAttribute('data-page');
      main.style.removeProperty('height');
      main.style.removeProperty('max-height');
      main.style.removeProperty('min-height');
      main.style.removeProperty('overflow');
      main.parentElement?.style.removeProperty('height');
      main.parentElement?.style.removeProperty('min-height');
    }
  }

  function queueSync(){
    if(queued) return;
    queued = true;
    requestAnimationFrame(()=>{
      queued = false;
      syncBeforeEmployeeSearch();
    });
  }

  const baseRender = render;
  render = function(){
    baseRender();
    syncBeforeEmployeeSearch();
  };

  window.addEventListener('resize', queueSync);
  document.addEventListener('click', e=>{
    if(e.target.closest('#beforeBtn, #afterBtn, #sideNav .nav-item')){
      setTimeout(queueSync, 0);
    }
  }, true);
  setTimeout(syncBeforeEmployeeSearch, 0);
})();

/* Final polish: Quick Access edit mode + production-style split pane */
(function(){
  const profileMap={
    CASAV:{name:'Cooper Casav',dept:'PubWks',position:'Softball Manager',address:'415 Parkview Road',ssn:'***-**-3698'},
    CASTA:{name:'Smith Casta',dept:'PubWks',position:'Mechanic',address:'82 Cedar Street',ssn:'***-**-3190'},
    CASTJ:{name:'Jones Castj',dept:'FireDept',position:'EMT',address:'1197 Station Way',ssn:'***-**-9848'},
    CERVT:{name:'Sam Jenkins',dept:'RecDept',position:'Gym Manager',address:'26 Civic Center',ssn:'***-**-6119'},
    EBELI:{name:'Mike Burgundy',dept:'Bldg/Saf',position:'PermTech',address:'714 Balden Lane',ssn:'***-**-5032'},
    EDMOL:{name:'Michaels Edmol',dept:'CityCncl',position:'Analyst',address:'9 Council Plaza',ssn:'***-**-0928'}
  };
  const safe=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]||c));

  afterSplitPane=function(){
    const code=state.selectedEmployee||'EBELI';
    const p=profileMap[code]||profileMap.EBELI;
    const railTabs=[
      ['is-selected rail-overview','fa-user','Overview'],
      ['rail-general','fa-binoculars','General'],
      ['rail-positions','fa-signs-post','Positions'],
      ['rail-financial','fa-money-bill','Financial'],
      ['rail-timecards','fa-clock','Timecards'],
      ['rail-web','fa-globe','Web<br>Timesheets'],
      ['rail-taxes','fa-id-card','Taxes'],
      ['rail-retirement','fa-house','Retirement'],
      ['rail-deductions','fa-money-bill','Deductions'],
      ['rail-benefits','fa-hand-holding-heart','Benefits'],
      ['rail-distribution','fa-hand-holding-dollar','Distribution'],
      ['rail-accruals','fa-circle-dollar-to-slot','Accruals'],
      ['rail-premiums','fa-circle-plus','Premiums'],
      ['rail-overtime','fa-clock-rotate-left','Overtime'],
      ['rail-history','fa-rotate-left','History'],
      ['rail-misc','fa-ellipsis','Miscellaneous']
    ];
    return `<aside class="card maintenance-pane after-split-pane prod-maint">
      <div class="prod-maint-title"><h3>Employee Maintenance</h3><div class="prod-maint-actions"><button><i class="fa fa-user"></i> ${safe(p.name)} ${safe(code)}</button><i class="fa fa-note-sticky"></i><i class="fa fa-link"></i><i class="fa fa-paperclip"></i><button class="primary-button">Save</button></div></div>
      <div class="maintenance-body">
        <nav>${railTabs.map(t=>`<button class="${t[0]}"><i class="fa ${t[1]}"></i><span>${t[2]}</span></button>`).join('')}<button class="rail-more"><i class="fa fa-chevron-down"></i></button></nav>
        <section class="prod-maint-surface">
          <div class="prod-overview-grid">
            <article class="prod-panel prod-general"><h4>General Information</h4><div class="prod-profile"><h2>${safe(p.name)} (${safe(code)})</h2><span class="soft-pill">Active</span><div class="prod-avatar"><i class="fa fa-user"></i></div><dl><dt>Address</dt><dd>${safe(p.address)}<br>Springbrook, 99999</dd><dt>Home Phone</dt><dd>(___) ___-____</dd><dt>Email</dt><dd></dd><dt>Emergency Contact</dt><dd></dd><dt>Tax Status</dt><dd>Federal</dd></dl></div></article>
            <article class="prod-panel"><h4>Employee Position Information</h4><div class="prod-fields"><label><span>Position</span><b>${safe(p.position)}</b></label><label><span>Department</span><b>${safe(p.dept)}</b></label><label><span>Location</span><b></b></label><label><span>Supervisor</span><b></b></label><label><span>Union</span><b></b></label><label><span>Elected</span><b>No</b></label><label><span>Part Time</span><b>No</b></label></div></article>
            <article class="prod-panel"><h4>Accruals</h4><table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Balance</th><th>Hours</th></tr></thead><tbody><tr><td>A1</td><td>4.0000</td><td>0.0000</td></tr><tr><td>SICK</td><td>40.0000</td><td>8.0000</td></tr></tbody></table></article>
          </div>
          <div class="prod-bottom-grid">
            <article class="prod-panel prod-history"><h4>Pay History</h4><div class="empty-panel">No records to display</div></article>
            <article class="prod-panel"><h4>Deductions/Benefits</h4><table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Cycle</th><th>Amount</th></tr></thead><tbody><tr><td>DiegoA</td><td>2,6</td><td>44.00</td></tr><tr><td>DiegoC</td><td>1,7</td><td>100.00</td></tr><tr><td>ABC</td><td>1,2,3,4,5</td><td>0.00</td></tr></tbody></table><div class="grid-footer"><span>1 of 1 pages</span><span>100 items per page</span><span>3 items total</span></div></article>
          </div>
        </section>
      </div>
    </aside>`;
  };

  function normalizeEditableCards(){
    document.querySelectorAll('.quick-access').forEach(card=>{
      card.classList.add('editable-card');
      const icon=card.querySelector('.section-header i.fa');
      if(icon && !icon.closest('.edit-toggle')){
        icon.parentElement?.classList.add('edit-toggle');
      }
      if(!card.querySelector('.quick-edit-hint')){
        card.querySelector('.section-header')?.insertAdjacentHTML('afterend','<p class="quick-edit-hint">Tap to add or remove</p>');
      }
      card.querySelectorAll('.quick-grid button').forEach(btn=>{
        if(!btn.classList.contains('is-hidden')) btn.classList.add('is-visible');
      });
    });

    document.querySelectorAll('.home-dashboard > .home-insights').forEach(card=>{
      const reportsHeader=[...card.querySelectorAll('.section-header')].find(h=>h.querySelector('h3')?.textContent.trim()==='Common Reports');
      if(!reportsHeader || card.dataset.commonReportsReady==='1') return;
      card.dataset.commonReportsReady='1';
      card.classList.add('common-reports-card','editable-card');
      reportsHeader.querySelector('span')?.insertAdjacentHTML('beforeend',' <button class="edit-toggle" type="button" aria-label="Edit common reports"><i class="fa fa-gear"></i></button>');
      const existing=[...reportsHeader.parentElement.children].filter(el=>el.tagName==='BUTTON');
      existing.forEach(btn=>btn.classList.add('is-visible'));
      const extras=[['Budget vs. Actual','GL'],['Open Invoices','AP'],['Cash Flow Summary','AR']];
      const last=existing[existing.length-1];
      extras.forEach(([name,area])=>{
        if(![...card.querySelectorAll('button')].some(btn=>btn.textContent.includes(name))){
          last?.insertAdjacentHTML('afterend',`<button class="is-hidden" type="button">${name} <em>${area}</em></button>`);
        }
      });
      reportsHeader.insertAdjacentHTML('afterend','<p class="quick-edit-hint">Tap to add or remove</p>');
    });
  }

  document.addEventListener('click',e=>{
    const toggle=e.target.closest('.editable-card .edit-toggle, .editable-card .fa-gear, .editable-card .fa-check');
    if(toggle){
      const card=toggle.closest('.editable-card');
      if(card){
        e.preventDefault();
        e.stopPropagation();
        const editing=!card.classList.contains('is-editing');
        card.classList.toggle('is-editing',editing);
        card.querySelectorAll('.section-header i.fa-gear,.section-header i.fa-check').forEach(icon=>{
          icon.classList.toggle('fa-gear',!editing);
          icon.classList.toggle('fa-check',editing);
        });
      }
      return;
    }

    const item=e.target.closest('.editable-card.is-editing button');
    if(item && !item.closest('.edit-toggle')){
      e.preventDefault();
      e.stopPropagation();
      const hidden=item.classList.toggle('is-hidden');
      item.classList.toggle('is-visible',!hidden);
    }
  },true);

  function polishEmployeeSearch(){
    if(!(state.mode==='After' && state.selected==='Employee Search')) return;
    const filters=document.querySelector('#mainView[data-page="employee-search"] .employee-filter-grid');
    if(filters){
      filters.querySelectorAll('.filter-search-button').forEach(btn=>btn.remove());
      if(!filters.querySelector('.filter-ssn')){
        filters.insertAdjacentHTML('beforeend','<label class="filter-ssn"><span>Social Security Number</span><input value="___-__-____"></label>');
      }
      if(!filters.querySelector('.filter-salary-check')){
        filters.insertAdjacentHTML('beforeend','<label class="check-row filter-salary-check"><input type="checkbox"> Include Employee Salary Information</label>');
      }
      if(!filters.nextElementSibling?.classList?.contains('employee-filter-actions')){
        filters.insertAdjacentHTML('afterend',`
          <div class="employee-filter-actions">
            <button type="button" class="filter-link"><i class="fa fa-filter"></i> Advanced Search</button>
            <button type="button" class="filter-link"><i class="fa fa-chevron-up"></i> Hide Filters</button>
            <button type="button" class="filter-reset">Reset</button>
            <button type="button" class="filter-search-button">Search</button>
          </div>`);
      }
    }
    fitAfterEmployeeSearch();
  }

  function fitAfterEmployeeSearch(){
    const main=document.getElementById('mainView');
    if(!main || main.dataset.page!=='employee-search') return;
    const parent=main.parentElement;
    parent?.style.removeProperty('height');
    parent?.style.removeProperty('min-height');
    const mainTop=main.getBoundingClientRect().top;
    const bottomPad=parent ? parseFloat(getComputedStyle(parent).paddingBottom) || 0 : 0;
    const bottom=parent ? parent.getBoundingClientRect().bottom - bottomPad : window.innerHeight;
    const h=Math.max(420, Math.floor(bottom - mainTop)) + 'px';
    main.style.setProperty('height', h, 'important');
    main.style.setProperty('max-height', h, 'important');
    main.style.setProperty('min-height', '0', 'important');
    main.style.setProperty('overflow', 'hidden', 'important');
    const workbench=main.querySelector('.employee-workbench');
    if(workbench){
      workbench.style.setProperty('height', '100%', 'important');
      workbench.style.setProperty('min-height', '0', 'important');
    }
  }

  const baseRender=render;
  render=function(){
    baseRender();
    normalizeEditableCards();
    polishEmployeeSearch();
  };
  document.addEventListener('click',e=>{
    setTimeout(()=>{normalizeEditableCards();polishEmployeeSearch();},0);
  },true);
})();

/* Final viewport guard for dashboard pages */
(function(){
  function fitDashboardPages(){
    const main=document.getElementById('mainView');
    if(!main || main.dataset.page==='employee-search' || main.dataset.page==='employee-search-before') return;
    if(main.dataset.demoPage==='PR Home' || main.dataset.demoPage==='Home'){
      main.style.removeProperty('height');
      main.style.removeProperty('max-height');
      main.style.removeProperty('min-height');
      main.style.removeProperty('overflow');
      main.parentElement?.style.removeProperty('height');
      main.parentElement?.style.removeProperty('min-height');
      return;
    }
    const top=main.getBoundingClientRect().top;
    const h=Math.max(320, Math.floor(window.innerHeight - top - 8)) + 'px';
    main.style.setProperty('height', h, 'important');
    main.style.setProperty('max-height', h, 'important');
    main.style.setProperty('min-height', '0', 'important');
    main.style.setProperty('overflow', 'auto', 'important');
    main.parentElement?.style.setProperty('height', h, 'important');
    main.parentElement?.style.setProperty('min-height', '0', 'important');
    main.querySelectorAll('h3').forEach(h3=>{
      if(h3.textContent.trim()==='What leadership should notice'){
        h3.closest('.card')?.remove();
      }
    });
  }
  const baseRender=render;
  render=function(){
    baseRender();
    fitDashboardPages();
  };
  let queued=false;
  function queueFit(){
    if(queued) return;
    queued=true;
    requestAnimationFrame(()=>{queued=false;fitDashboardPages();});
  }
  window.addEventListener('resize',queueFit);
  document.addEventListener('click',e=>{
    if(e.target.closest('#sideNav .nav-item, #beforeBtn, #afterBtn')){
      setTimeout(()=>{queueFit(); document.getElementById('mainView')?.scrollTo?.(0,0);},0);
    }
  },true);
  setTimeout(fitDashboardPages,0);
})();

/* Shell sidebar collapse */
(function(){
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.topbar-menu');
    if(!btn) return;
    e.preventDefault();
    const shell=document.querySelector('.app-shell');
    shell?.classList.toggle('nav-collapsed');
    setTimeout(()=>{
      window.dispatchEvent(new Event('resize'));
    },0);
  },true);
})();

/* Final interaction hardener: keep demo navigation/search deterministic. */
(function(){
  document.addEventListener('click', e=>{
    const nav = e.target.closest('#sideNav .nav-item[data-allowed="1"]');
    if(nav){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const next = nav.getAttribute('data-nav') || 'PR Home';
      state.selected = next;
      state.destination = null;
      state.activeTab = 'General';
      if(next==='Employee Search'){
        state.employeeConcept = 'split';
        state.employeeInteraction = state.mode==='Before' ? 'preview' : 'grid';
      }else{
        state.employeeInteraction = 'grid';
      }
      render();
      return;
    }

    const beforeSearch = e.target.closest('#mainView[data-page="employee-search-before"] [data-employee-mode]');
    if(beforeSearch){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const row = e.target.closest('#mainView[data-page="employee-search-before"] tr[data-employee-dbl="maintenance"]');
      state.employeeInteraction = row ? 'maintenance' : (beforeSearch.dataset.employeeMode || 'results');
      if(row) state.employeeModalTab = 'overview';
      render();
    }
  }, true);
})();

/* Final compact enterprise override loaded last. */
(function(){
  const rows=[['CASAV','Cooper','PubWks','Active','Softball Manager','***-**-3698'],['CASTA','Smith','PubWks','Active','Mechanic','***-**-3190'],['CASTJ','Jones','FireDept','Active','EMT','***-**-9848'],['CERVT','Jenkins','RecDept','Active','Gym Manager','***-**-6119'],['EBELI','Burgundy','Bldg/Saf','Active','PermTech','***-**-5032'],['EDMOL','Michaels','CityCncl','Active','Analyst','***-**-0928'],['FINNA','Finn','FireDept','Active','Paramedic','***-**-1937'],['HUNTA','Hunt','FireDept','Active','Captain','***-**-8759'],['JACKL','Jackson','FireDept','Active','Firefighter','***-**-4730'],['AGUIR','Fillmore','PubWks','Active','Crew Lead','***-**-6614'],['AUSTM','Johnson','CityCncl','Active','Clerk','***-**-4482'],['CANJ','Burgundy','Finance','Active','Analyst','***-**-7210']];
  const profiles={CASAV:['Cooper Casav','PubWks','Softball Manager','415 Parkview Road'],CASTA:['Smith Casta','PubWks','Mechanic','82 Cedar Street'],CASTJ:['Jones Castj','FireDept','EMT','1197 Station Way'],CERVT:['Sam Jenkins','RecDept','Gym Manager','26 Civic Center'],EBELI:['Mike Burgundy','Bldg/Saf','PermTech','714 Balden Lane'],EDMOL:['Michaels Edmol','CityCncl','Analyst','9 Council Plaza'],FINNA:['Tomas Finn','FireDept','Paramedic','331 Kevin Street'],HUNTA:['Avery Hunt','FireDept','Captain','48 Station Road'],JACKL:['Lee Jackson','FireDept','Firefighter','77 Maple Avenue'],AGUIR:['Riley Fillmore','PubWks','Crew Lead','201 Mill Road'],AUSTM:['Morgan Johnson','CityCncl','Clerk','12 City Hall'],CANJ:['Jordan Burgundy','Finance','Analyst','21 Ledger Lane']};
  const safe=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]||c));
  const rail=[['is-selected rail-overview','fa-user','Overview'],['rail-general','fa-binoculars','General'],['rail-positions','fa-signs-post','Positions'],['rail-financial','fa-money-bill','Financial'],['rail-timecards','fa-clock','Timecards'],['rail-web','fa-globe','Web Timesheets'],['rail-taxes','fa-id-card','Taxes'],['rail-retirement','fa-house','Retirement'],['rail-deductions','fa-money-bill','Deductions'],['rail-benefits','fa-hand-holding-heart','Benefits'],['rail-distribution','fa-hand-holding-dollar','Distribution'],['rail-accruals','fa-circle-dollar-to-slot','Accruals']];
  afterSplitPane=function(){
    const code=state.selectedEmployee||'CASTA';
    const p=profiles[code]||profiles.CASTA;
    return `<aside class="card maintenance-pane after-split-pane prod-maint compact-maint"><div class="prod-maint-title"><h3>Employee Maintenance</h3><div class="prod-maint-actions"><button class="employee-chip"><i class="fa fa-user"></i>${safe(p[0])} ${safe(code)}</button><button class="icon-action"><i class="fa fa-note-sticky"></i></button><button class="icon-action"><i class="fa fa-link"></i></button><button class="icon-action"><i class="fa fa-paperclip"></i></button><button class="primary-button compact-save">Save</button></div></div><div class="maintenance-body"><nav>${rail.map(t=>`<button class="${t[0]}"><i class="fa ${t[1]}"></i><span>${t[2]}</span></button>`).join('')}</nav><section class="prod-maint-surface"><div class="prod-overview-grid"><article class="prod-panel prod-general"><h4>General Information</h4><div class="compact-profile"><div class="compact-profile-title"><h2>${safe(p[0])} <span>(${safe(code)})</span></h2><span class="soft-pill">Active</span></div><dl><dt>Address</dt><dd>${safe(p[3])}<br>Springbrook, 99999</dd><dt>Home Phone</dt><dd>(___) ___-____</dd><dt>Email</dt><dd></dd><dt>Emergency Contact</dt><dd></dd><dt>Tax Status</dt><dd>Federal</dd></dl></div></article><article class="prod-panel"><h4>Employee Position Information</h4><div class="prod-fields"><label><span>Position</span><b>${safe(p[2])}</b></label><label><span>Department</span><b>${safe(p[1])}</b></label><label><span>Location</span><b></b></label><label><span>Supervisor</span><b></b></label><label><span>Union</span><b></b></label><label><span>Elected</span><b>No</b></label><label><span>Part Time</span><b>No</b></label></div></article><article class="prod-panel"><h4>Accruals</h4><table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Balance</th><th>Hours</th></tr></thead><tbody><tr><td>A1</td><td>4.0000</td><td>0.0000</td></tr><tr><td>SICK</td><td>40.0000</td><td>8.0000</td></tr></tbody></table></article></div><div class="prod-bottom-grid"><article class="prod-panel prod-history"><h4>Pay History</h4><div class="empty-panel">No records to display</div></article><article class="prod-panel"><h4>Deductions/Benefits</h4><table class="poc-table prod-mini-table"><thead><tr><th>Code</th><th>Cycle</th><th>Amount</th></tr></thead><tbody><tr><td>DiegoA</td><td>2,6</td><td>44.00</td></tr><tr><td>DiegoC</td><td>1,7</td><td>100.00</td></tr><tr><td>ABC</td><td>1,2,3,4,5</td><td>0.00</td></tr></tbody></table></article></div></section></div></aside>`;
  };
  employeeSearchView=function(){
    const selected=state.selectedEmployee||'CASTA';
    return `<section class="employee-workbench compact-workbench" style="--split:${state.splitWidth||38}%"><article class="card search-results-card compact-search-card"><div class="employee-filter-grid after-filters"><label><span>Status</span><button>Active <i class="fa fa-caret-down"></i></button></label><label><span>Employee Number</span><input value=""></label><label><span>Department</span><button>All <i class="fa fa-magnifying-glass"></i></button></label><label><span>Last Name</span><input value=""></label><label><span>Social Security Number</span><input value="___-__-____"></label><label class="check-row"><input type="checkbox"> Salary Info</label></div><div class="compact-command-row"><div><button><i class="fa fa-filter"></i>Advanced Search</button><button><i class="fa fa-chevron-up"></i>Hide Filters</button><button>Reset</button></div><div><button><i class="fa fa-plus"></i>Add</button><button><i class="fa fa-pen-to-square"></i>Edit</button><button><i class="fa fa-trash"></i>Delete</button></div></div><table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>Job Title</th><th>SSN</th></tr></thead><tbody>${rows.map(r=>`<tr class="${selected===r[0]?'is-selected':''}"><td>${safe(r[0])}</td><td>${safe(r[1])}</td><td>${safe(r[2])}</td><td>${safe(r[3])}</td><td>${safe(r[4])}</td><td>${safe(r[5])}</td></tr>`).join('')}</tbody></table><div class="grid-footer"><span>1 of 2 pages</span><span>100 items per page</span><span>107 items total</span></div></article><button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button>${afterSplitPane()}</section>`;
  };
  const baseRender=render;
  render=function(){
    document.documentElement.setAttribute('data-ui-density','COMPACT');
    if(state.mode==='After' && state.selected==='Employee Search'){
      state.employeeConcept='split';
      if(state.employeeInteraction!=='split') state.employeeInteraction='grid';
    }
    baseRender();
    document.querySelectorAll('[data-demo-density],.density-toggle,.ui-density-toggle,[data-density-option],[data-ui-density-option]').forEach(el=>el.remove());
  };
})();

/* Single optimized compact mode. This is intentionally last. */
(function(){
  const rows=[
    ['CASAV','Cooper','PubWks','Active','Softball Manager','***-**-3698'],
    ['CASTA','Smith','PubWks','Active','Mechanic','***-**-3190'],
    ['CASTJ','Jones','FireDept','Active','EMT','***-**-9848'],
    ['CERVT','Jenkins','RecDept','Active','Gym Manager','***-**-6119'],
    ['EBELI','Burgundy','Bldg/Saf','Active','PermTech','***-**-5032'],
    ['EDMOL','Michaels','CityCncl','Active','Analyst','***-**-0928'],
    ['FINNA','Finn','FireDept','Active','Paramedic','***-**-1937'],
    ['HUNTA','Hunt','FireDept','Active','Captain','***-**-8759'],
    ['JACKL','Jackson','FireDept','Active','Firefighter','***-**-4730'],
    ['AGUIR','Fillmore','PubWks','Active','Crew Lead','***-**-6614'],
    ['AUSTM','Johnson','CityCncl','Active','Clerk','***-**-4482'],
    ['CANJ','Burgundy','Finance','Active','Analyst','***-**-7210'],
    ['MEYER','Meyer','Finance','Active','Payroll Tech','***-**-2109'],
    ['RAMIR','Ramirez','PubWks','Active','Inspector','***-**-6740']
  ];
  const profiles={
    CASAV:['Cooper Casav','PubWks','Softball Manager','415 Parkview Road'],
    CASTA:['Smith Casta','PubWks','Mechanic','82 Cedar Street'],
    CASTJ:['Jones Castj','FireDept','EMT','1197 Station Way'],
    CERVT:['Sam Jenkins','RecDept','Gym Manager','26 Civic Center'],
    EBELI:['Mike Burgundy','Bldg/Saf','PermTech','714 Balden Lane'],
    EDMOL:['Michaels Edmol','CityCncl','Analyst','9 Council Plaza'],
    FINNA:['Tomas Finn','FireDept','Paramedic','331 Kevin Street'],
    HUNTA:['Avery Hunt','FireDept','Captain','48 Station Road'],
    JACKL:['Lee Jackson','FireDept','Firefighter','77 Maple Avenue'],
    AGUIR:['Riley Fillmore','PubWks','Crew Lead','201 Mill Road'],
    AUSTM:['Morgan Johnson','CityCncl','Clerk','12 City Hall'],
    CANJ:['Jordan Burgundy','Finance','Analyst','21 Ledger Lane'],
    MEYER:['Meyer Meyer','Finance','Payroll Tech','44 Ledger Way'],
    RAMIR:['Ramirez Ramir','PubWks','Inspector','33 Utility Drive']
  };
  const rail=[
    ['Overview','fa-user','rail-blue',true],
    ['General','fa-binoculars','rail-blue'],
    ['Positions','fa-signs-post','rail-green'],
    ['Financial','fa-money-bill','rail-green'],
    ['Timecards','fa-clock','rail-olive'],
    ['Web Timesheets','fa-globe','rail-gold'],
    ['Taxes','fa-id-card','rail-magenta'],
    ['Retirement','fa-house','rail-purple'],
    ['Deductions','fa-money-bill','rail-green'],
    ['Benefits','fa-heart','rail-cyan'],
    ['Distribution','fa-hand-holding-dollar','rail-indigo'],
    ['Accruals','fa-circle-dollar-to-slot','rail-pink'],
    ['Premiums','fa-circle-plus','rail-green'],
    ['Overtime','fa-clock-rotate-left','rail-coral'],
    ['History','fa-rotate-left','rail-olive'],
    ['Miscellaneous','fa-ellipsis','rail-slate']
  ];
  const safe=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  document.addEventListener('click',e=>{
    const btn=e.target.closest('.topbar-menu');
    if(!btn) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
  },true);

  function stripModeControls(){
    document.querySelectorAll('[data-demo-density],.density-toggle,.ui-density-toggle,[data-density-option],[data-ui-density-option]').forEach(el=>el.remove());
  }

  function clearLegacyPaneSizing(){
    const main=document.getElementById('mainView');
    if(main?.dataset.page!=='employee-search') return;
    const parent=main.parentElement;
    parent?.style.removeProperty('height');
    parent?.style.removeProperty('min-height');
    const top=main.getBoundingClientRect().top;
    const bottomPad=parent ? parseFloat(getComputedStyle(parent).paddingBottom) || 0 : 0;
    const bottom=parent ? parent.getBoundingClientRect().bottom - bottomPad : window.innerHeight;
    const h=Math.max(420, Math.floor(bottom - top)) + 'px';
    main.style.removeProperty('max-height');
    main.style.setProperty('height', h, 'important');
    main.style.setProperty('max-height', h, 'important');
    main.style.setProperty('min-height', '0', 'important');
    main.style.setProperty('overflow', 'hidden', 'important');
    const workbench = main.querySelector('.single-compact-workbench');
    if(workbench){
      workbench.style.removeProperty('grid-template-columns');
      workbench.style.setProperty('height', '100%', 'important');
      workbench.style.setProperty('min-height', '0', 'important');
      workbench.style.removeProperty('--split');
      if(state.compactLeft) workbench.style.setProperty('--compact-left', state.compactLeft);
    }
    const pane=main.querySelector('.compact-maint');
    if(pane){
      const width=pane.getBoundingClientRect().width;
      pane.classList.toggle('is-narrow', width > 0 && width < 640);
      pane.classList.toggle('is-medium', width >= 640 && width < 860);
    }
  }

  function syncCompactToggle(){
    const toggle=document.querySelector('[data-compact-toggle]');
    if(!toggle) return;
    const enabled = state.compactMode !== false;
    toggle.classList.toggle('is-selected', enabled);
    toggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
  }

  function applyCompactTooltips(){
    const targets = document.querySelectorAll([
      '#mainView[data-page="employee-search"] .single-command-row button',
      '#mainView[data-page="employee-search"] .employee-grid th',
      '#mainView[data-page="employee-search"] .employee-grid td',
      '#mainView[data-page="employee-search"] .employee-chip span',
      '#mainView[data-page="employee-search"] .compact-rail span',
      '#mainView[data-page="employee-search"] .panel-title h4',
      '#mainView[data-page="employee-search"] .compact-fields dt',
      '#mainView[data-page="employee-search"] .compact-fields dd'
    ].join(','));
    targets.forEach(el=>{
      const text=(el.textContent||'').replace(/\s+/g,' ').trim();
      if(text) el.setAttribute('title',text);
    });
  }

  afterSplitPane=function(){
    const code=state.selectedEmployee||'CASTA';
    const p=profiles[code]||profiles.CASTA;
    return `
      <aside class="card maintenance-pane after-split-pane compact-maint">
        <header class="compact-maint-header">
          <h3>Employee Maintenance</h3>
          <div class="compact-maint-actions">
            <button class="employee-chip" type="button"><i class="fa fa-user"></i><span>${safe(p[0])} ${safe(code)}</span></button>
            <button class="icon-action" type="button" aria-label="Notes"><i class="fa fa-note-sticky"></i></button>
            <button class="icon-action" type="button" aria-label="Links"><i class="fa fa-link"></i></button>
            <button class="icon-action" type="button" aria-label="Attachments"><i class="fa fa-paperclip"></i></button>
            <button class="compact-save" type="button">Save</button>
          </div>
        </header>
        <div class="compact-maint-body">
          <nav class="compact-rail" aria-label="Employee detail sections">
            ${rail.map(([label,icon,color,selected])=>`<button class="${selected?'is-selected':''}" type="button"><i class="fa ${icon} ${color}"></i><span>${safe(label)}</span></button>`).join('')}
          </nav>
          <section class="compact-detail-scroll">
            <div class="compact-detail-top">
              <article class="compact-panel compact-general">
                <div class="panel-title"><h4>General Information</h4><span class="soft-pill">Active</span></div>
                <h2>${safe(p[0])} <span>(${safe(code)})</span></h2>
                <dl class="compact-fields">
                  <dt>Address</dt><dd>${safe(p[3])}<br>Springbrook, 99999</dd>
                  <dt>Home Phone</dt><dd>(___) ___-____</dd>
                  <dt>Email</dt><dd>employee@springbrook.gov</dd>
                  <dt>Emergency Contact</dt><dd>On file</dd>
                  <dt>Tax Status</dt><dd>Federal</dd>
                </dl>
              </article>
              <article class="compact-panel compact-position">
                <div class="panel-title"><h4>Employee Position Information</h4></div>
                <dl class="compact-fields two-col">
                  <dt>Position</dt><dd>${safe(p[2])}</dd>
                  <dt>Department</dt><dd>${safe(p[1])}</dd>
                  <dt>Location</dt><dd>Springbrook</dd>
                  <dt>Supervisor</dt><dd>Payroll Manager</dd>
                  <dt>Union</dt><dd>None</dd>
                  <dt>Part Time</dt><dd>No</dd>
                </dl>
              </article>
              <article class="compact-panel compact-accruals">
                <div class="panel-title"><h4>Accruals</h4></div>
                <table class="poc-table compact-mini-table"><thead><tr><th>Code</th><th>Balance</th><th>Hours</th></tr></thead><tbody><tr><td>A1</td><td>4.0000</td><td>0.0000</td></tr><tr><td>SICK</td><td>40.0000</td><td>8.0000</td></tr><tr><td>VAC</td><td>16.0000</td><td>0.0000</td></tr></tbody></table>
              </article>
            </div>
            <div class="compact-detail-bottom">
              <article class="compact-panel compact-pay-history">
                <div class="panel-title"><h4>Pay History</h4></div>
                <div class="compact-empty">No records to display</div>
              </article>
              <article class="compact-panel compact-deductions">
                <div class="panel-title"><h4>Deductions/Benefits</h4></div>
                <table class="poc-table compact-mini-table"><thead><tr><th>Code</th><th>Cycle</th><th>Amount</th></tr></thead><tbody><tr><td>DiegoA</td><td>2,6</td><td>44.00</td></tr><tr><td>DiegoC</td><td>1,7</td><td>100.00</td></tr><tr><td>ABC</td><td>1,2,3,4,5</td><td>0.00</td></tr></tbody></table>
              </article>
            </div>
          </section>
        </div>
      </aside>`;
  };

  employeeSearchView=function(){
    const isSplit=state.employeeInteraction==='split';
    const selected=isSplit ? (state.selectedEmployee||'CASTA') : '';
    return `
      <section class="employee-workbench single-compact-workbench ${isSplit?'is-split':'grid-only'}" ${isSplit&&state.compactLeft?`style="--compact-left:${safe(state.compactLeft)}"`:''}>
        <article class="card single-search-panel">
          <section class="single-filter-grid" aria-label="Employee filters">
            <label><span>Status</span><button type="button">Active <i class="fa fa-caret-down"></i></button></label>
            <label><span>Employee Number</span><input value=""></label>
            <label><span>Department</span><button type="button">All <i class="fa fa-magnifying-glass"></i></button></label>
            <label><span>Last Name</span><input value=""></label>
            <label><span>Social Security Number</span><input value="___-__-____"></label>
            <label class="single-check"><input type="checkbox"> Salary Info</label>
          </section>
          <section class="single-command-row" aria-label="Employee search actions">
            <div>
              <button type="button"><i class="fa fa-filter"></i>Advanced Search</button>
              <button type="button"><i class="fa fa-chevron-up"></i>Hide Filters</button>
              <button type="button">Reset</button>
              <button type="button" class="outline-search"><i class="fa fa-magnifying-glass"></i>Search</button>
            </div>
            <div>
              <button type="button"><i class="fa fa-plus"></i>Add</button>
              <button type="button"><i class="fa fa-pen-to-square"></i>Edit</button>
              <button type="button"><i class="fa fa-trash"></i>Delete</button>
              <span class="grid-spacer" aria-hidden="true"></span>
              <button type="button" class="columns-button">Columns <i class="fa fa-caret-down"></i></button>
              <button type="button" class="kebab-button" aria-label="More grid options"><i class="fa fa-ellipsis-vertical"></i></button>
            </div>
          </section>
          <div class="single-grid-wrap">
            <table class="poc-table employee-grid"><thead><tr><th>Employee Number</th><th>Last Name</th><th>Department</th><th>Status</th><th>Job Title</th><th>SSN</th></tr></thead><tbody>${rows.map(r=>`<tr data-emp="${safe(r[0])}" class="${selected===r[0]?'is-selected':''}"><td>${safe(r[0])}</td><td>${safe(r[1])}</td><td>${safe(r[2])}</td><td>${safe(r[3])}</td><td>${safe(r[4])}</td><td>${safe(r[5])}</td></tr>`).join('')}</tbody></table>
          </div>
          <footer class="grid-footer"><span>1 of 2 pages</span><span>100 items per page</span><span>107 items total</span></footer>
        </article>
        ${isSplit?`<button class="splitter" id="splitter" type="button" aria-label="Resize panes"><span></span></button>${afterSplitPane()}`:''}
      </section>`;
  };

  const priorRender=render;
  render=function(){
    document.documentElement.setAttribute('data-ui-density','COMPACT');
    if(typeof state.compactMode === 'undefined') state.compactMode = true;
    document.documentElement.setAttribute('data-compact-enabled', state.compactMode !== false ? 'true' : 'false');
    state.uiDensity='COMPACT';
    state.density='COMPACT';
    if(state.mode==='After' && state.selected==='Employee Search'){
      state.employeeConcept='split';
      if(state.employeeInteraction!=='split') state.employeeInteraction='grid';
    }
    priorRender();
    stripModeControls();
    syncCompactToggle();
    applyCompactTooltips();
    clearLegacyPaneSizing();
    requestAnimationFrame(clearLegacyPaneSizing);
    setTimeout(()=>{syncCompactToggle();applyCompactTooltips();clearLegacyPaneSizing();},0);
  };

  document.addEventListener('click',e=>{
    const compactToggle=e.target.closest('[data-compact-toggle]');
    if(compactToggle){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const selected = state.selected;
      const mode = state.mode;
      state.compactMode = !(state.compactMode !== false);
      state.selected = selected;
      state.mode = mode;
      render();
      return;
    }

    const row=e.target.closest('#mainView[data-page="employee-search"] .employee-grid tbody tr[data-emp]');
    if(row){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      state.selectedEmployee=row.dataset.emp;
      state.employeeConcept='split';
      state.employeeInteraction='split';
      render();
      return;
    }
    setTimeout(()=>{syncCompactToggle();applyCompactTooltips();clearLegacyPaneSizing();},30);
  },true);
  document.addEventListener('pointerdown',e=>{
    const splitter=e.target.closest('#mainView[data-page="employee-search"] .single-compact-workbench .splitter');
    if(!splitter) return;
    const workbench=splitter.closest('.single-compact-workbench');
    if(!workbench) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    splitter.setPointerCapture?.(e.pointerId);
    workbench.dataset.compactDragging='1';
  },true);
  document.addEventListener('pointermove',e=>{
    const workbench=document.querySelector('#mainView[data-page="employee-search"] .single-compact-workbench[data-compact-dragging="1"]');
    if(!workbench) return;
    const rect=workbench.getBoundingClientRect();
    if(!rect.width) return;
    const gutter=8;
    const minLeft=Math.min(280,Math.max(220,rect.width*.16));
    const minRight=Math.min(220,Math.max(96,rect.width*.08));
    const maxLeft=Math.max(minLeft,rect.width-minRight-gutter);
    const leftPx=Math.max(minLeft,Math.min(maxLeft,e.clientX-rect.left));
    const next=(leftPx/rect.width)*100;
    state.compactLeft=next.toFixed(1)+'%';
    workbench.style.setProperty('--compact-left',state.compactLeft);
    clearLegacyPaneSizing();
  },true);
  document.addEventListener('keydown',e=>{
    const splitter=e.target.closest?.('#mainView[data-page="employee-search"] .single-compact-workbench .splitter');
    if(!splitter || (e.key!=='ArrowRight' && e.key!=='ArrowLeft')) return;
    const workbench=splitter.closest('.single-compact-workbench');
    if(!workbench) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    state.compactLeft=e.key==='ArrowRight' ? '86%' : '18%';
    workbench.style.setProperty('--compact-left',state.compactLeft);
    clearLegacyPaneSizing();
  },true);
  document.addEventListener('pointerup',e=>{
    const workbench=document.querySelector('#mainView[data-page="employee-search"] .single-compact-workbench[data-compact-dragging="1"]');
    if(!workbench) return;
    workbench.dataset.compactDragging='0';
    e.target?.releasePointerCapture?.(e.pointerId);
    clearLegacyPaneSizing();
  },true);
  window.addEventListener('resize',()=>requestAnimationFrame(clearLegacyPaneSizing));
  setTimeout(()=>{syncCompactToggle();applyCompactTooltips();clearLegacyPaneSizing();},100);
})();

/* Final modal/home interaction guard. */
(function(){
  function closeBeforeMaintenance(){
    if(!(state.mode==='Before' && state.selected==='Employee Search')) return false;
    if(!document.querySelector('.before-maint-modal')) return false;
    state.employeeInteraction='results';
    state.employeeModalTab='overview';
    render();
    return true;
  }
  document.addEventListener('click',e=>{
    const close=e.target.closest('.before-modal-overlay .modal-close, .before-modal-overlay .floating-close');
    if(!close) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    closeBeforeMaintenance();
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape') return;
    if(closeBeforeMaintenance()){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    }
  },true);
})();

/* Final story page and split-pane keyboard shortcuts. */
(function(){
  beforeView=function(){
    if(state.selected==='Employee Search') return beforeEmployeeSearchView();
    return `<section class="page-heading before-story-hero"><div><p class="eyebrow">Current Pattern</p><h2>Home and Payroll Home are separate starts</h2><p>Useful work signals exist, but typography, spacing, navigation, and modal behavior are not governed by one compact enterprise pattern.</p></div><span class="count-pill">Two home concepts</span></section>
      <section class="grid two before-story-grid">
        <article class="card app-home-card"><div class="section-header"><h3>Application Home dashboard</h3><span>Separate from Payroll</span></div><div class="mini-dashboard"><div><strong>2</strong><span>Approvals</span></div><div><strong>0</strong><span>Tasks</span></div></div><div class="flow-strip compressed"><span>App Home</span><span>Module Switch</span><span>Payroll</span></div><p>Users see summary counts, then leave the dashboard to find the actual Payroll work surface.</p></article>
        <article class="card app-home-card"><div class="section-header"><h3>Payroll module home</h3><span>Predetermined cards</span></div><div class="legacy-card-row"><button data-open="COLA"><span class="module-badge">PR</span>COLA</button><button data-open="Computer Checks"><span class="module-badge">PR</span>Computer Checks</button><button data-open="Manual Checks"><span class="module-badge">PR</span>Manual Checks</button></div><p>Launch cards help, but they are isolated from personal work, recent activity, common reports, and density controls.</p></article>
      </section>
      <section class="grid two before-story-grid">
        <article class="card"><h3>Current Pattern</h3><ul class="check-list warning"><li>Font sizes vary by page and component instead of following shared tokens</li><li>Spacing is generous even when users need dense scanning</li><li>Search result grids and maintenance details live in separate moments</li><li>Full-screen modals interrupt context and hide the selected row</li><li>Home, module home, recent work, and favorites feel disconnected</li></ul></article>
        <article class="card muted-card"><h3>New Pattern</h3><ul class="check-list"><li>Typography tokens define readable compact sizes across the app</li><li>Spacing and layout tokens let pages tighten without feeling squeezed</li><li>Dual-pane splitter keeps search results and employee details visible together</li><li>Compact view uses tokens to increase information density intentionally</li><li>Home combines module context, personal work, quick access, and AI suggestions</li></ul></article>
      </section>
      <section class="card before-token-card"><div class="section-header"><h3>What Changes With Tokens</h3><span>Demo narrative</span></div><div class="token-comparison-grid"><div><strong>Font Size Tokens</strong><span>Before: page-specific sizes. After: compact type scale that still preserves hierarchy.</span></div><div><strong>Spacing Tokens</strong><span>Before: fixed padding creates empty space. After: card, row, and gap tokens adapt to enterprise workflows.</span></div><div><strong>Split Pane</strong><span>Before: modal opens over context. After: splitter lets users expand grid or details without losing flow.</span></div><div><strong>Compact Mode</strong><span>Before: density is accidental. After: density is a designed state using shared tokens.</span></div></div></section>
      <section class="card muted-card"><div class="section-header"><h3>Demo Flow</h3><span>Current to new</span></div><div class="flow-strip"><span>Separate Homes</span><span>Tokenized Density</span><span>Split Pane</span><span>Compact Enterprise Layout</span></div><p>The value is not just smaller UI. The value is predictable density: more useful work visible with less scrolling, fewer modals, and fewer context switches.</p></section>`;
  };

  function setCompactPane(left){
    const workbench=document.querySelector('#mainView[data-page="employee-search"] .single-compact-workbench.is-split');
    if(!workbench) return false;
    state.compactLeft=left;
    workbench.style.setProperty('--compact-left',left);
    if(typeof clearLegacyPaneSizing==='function') clearLegacyPaneSizing();
    return true;
  }

  document.addEventListener('keydown',e=>{
    if(e.key!=='ArrowRight' && e.key!=='ArrowLeft') return;
    const workbench=document.querySelector('#mainView[data-page="employee-search"] .single-compact-workbench.is-split');
    if(!workbench || state.mode!=='After' || state.selected!=='Employee Search') return;
    const tag=(e.target?.tagName||'').toLowerCase();
    if((tag==='input' || tag==='textarea' || tag==='select') && !e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    const current=parseFloat(state.compactLeft || getComputedStyle(workbench).getPropertyValue('--compact-left') || '42') || 42;
    if(e.key==='ArrowRight'){
      setCompactPane(current >= 84 ? '42%' : '86%');
    }else{
      setCompactPane(current <= 20 ? '42%' : '18%');
    }
  },true);

  const storyRender=render;
  render=function(){
    storyRender();
    const main=document.getElementById('mainView');
    if(!main || state.mode!=='Before' || state.selected==='Employee Search') return;
    if(main.querySelector('.token-comparison-grid')) return;
    main.innerHTML=beforeView();
    main.removeAttribute('data-page');
    main.dataset.demoPage=state.selected || 'Home';
    main.dataset.demoVersion='story-v1';
    if(typeof fitMainToContent==='function') fitMainToContent(main);
  };

  setTimeout(()=>{
    if(state.mode==='Before' && state.selected!=='Employee Search') render();
  },0);
})();

/* Final Employee Search pager normalization. */
(function(){
  function pageTextFromFooter(footer){
    const text=(footer.textContent||'').replace(/\s+/g,' ');
    const match=text.match(/of\s+(\d+)\s+pages/i);
    return `of ${match ? match[1] : '2'} pages`;
  }

  function normalizeGridFooters(){
    document.querySelectorAll('#mainView[data-page="employee-search"] .grid-footer, #mainView[data-page="employee-search-before"] .grid-footer').forEach(footer=>{
      const pageText=pageTextFromFooter(footer);
      const isEmpty=/of\s+0\s+pages/i.test(pageText);
      const isBefore=footer.closest('#mainView[data-page="employee-search-before"]');
      const total=footer.dataset.total || (isBefore ? (isEmpty ? '0' : '6') : (isEmpty ? '0' : '140'));
      footer.classList.add('poc-grid-footer');
      footer.innerHTML=`<div class="pager-controls" aria-label="Grid pagination">
        <button type="button" disabled aria-label="First page"><i class="fa fa-backward-step"></i></button>
        <button type="button" disabled aria-label="Previous page"><i class="fa fa-chevron-left"></i></button>
        <span class="page-current">1</span>
        <span>${pageText}</span>
        <button type="button" ${isEmpty?'disabled':''} aria-label="Next page"><i class="fa fa-chevron-right"></i></button>
        <button type="button" ${isEmpty?'disabled':''} aria-label="Last page"><i class="fa fa-forward-step"></i></button>
        <select aria-label="Items per page"><option selected>100</option></select>
        <span>items per page</span>
      </div>
      <span class="grid-total">(${total} items total)</span>`;
    });
  }

  const footerRender=render;
  render=function(){
    footerRender();
    normalizeGridFooters();
    requestAnimationFrame(normalizeGridFooters);
  };
  document.addEventListener('click',()=>setTimeout(normalizeGridFooters,0),true);
  setTimeout(normalizeGridFooters,0);
})();

/* Ask Cirrus contextual side sheet. */
(function(){
  const btn=$('askCirrusButton');
  const sheet=$('askCirrusSheet');
  const close=$('askCirrusClose');
  const scrim=$('askCirrusScrim');
  const title=$('askCirrusTitle');
  const context=$('askCirrusContext');
  const messages=$('askCirrusMessages');
  const input=$('askCirrusInput');
  const send=$('askCirrusSend');
  const clear=$('askCirrusClear');
  if(!btn || !sheet || !close || !scrim || !title || !context || !messages || !input || !send || !clear) return;
  const employeeNames={
    CASAV:'Cooper Casav',
    CASTA:'Smith Casta',
    CASTJ:'Jones Castj',
    CERVT:'Sam Jenkins',
    EBELI:'Mike Burgundy',
    EDMOL:'Michaels Edmol',
    FINNA:'Tomas Finn',
    HUNTA:'Avery Hunt',
    JACKL:'Lee Jackson',
    AGUIR:'Riley Fillmore',
    AUSTM:'Morgan Johnson',
    CANJ:'Jordan Burgundy',
    MEYER:'Meyer Meyer',
    RAMIR:'Ramirez Ramirez'
  };

  function currentCirrusContext(){
    const mode=state.mode || 'Before';
    const selected=state.selected || (mode==='After' ? 'PR Home' : 'Home');
    const displayPage=selected==='PR Home' ? 'Payroll Home' : selected;
    const isEmployee=selected==='Employee Search';
    const isSplit=isEmployee && mode==='After' && state.employeeInteraction==='split';
    const selectedEmployee=state.selectedEmployee || (isSplit ? 'CASTA' : '');
    const selectedEmployeeName=isEmployee ? employeeContextName(selectedEmployee) : '';
    const tags=[`Mode: ${mode}`, `Page: ${displayPage}`, 'Module: Payroll'];
    if(isEmployee) tags.push(`Layout: ${isSplit ? 'Split pane' : mode==='Before' ? 'Search + modal' : 'Search grid'}`);
    if(isEmployee && selectedEmployeeName) tags.push(`Employee: ${selectedEmployeeName}`);
    return {mode,selected,displayPage,isEmployee,isSplit,selectedEmployee,selectedEmployeeName,tags};
  }

  function employeeContextName(code){
    const detailName=document.querySelector('#mainView[data-page="employee-search"] .compact-profile-title h2')?.textContent;
    const parsed=detailName?.replace(/\s*\([^)]*\)\s*/g,' ').replace(/\s+/g,' ').trim();
    if(parsed) return parsed;
    if(code && employeeNames[code]) return employeeNames[code];
    const row=document.querySelector(`#mainView[data-page="employee-search"] tr[data-emp="${CSS.escape(code||'')}"]`);
    const last=row?.children?.[1]?.textContent?.trim();
    return last || code || '';
  }

  function openingAnswer(ctx){
    if(ctx.isEmployee && ctx.mode==='After'){
      return 'I can use the Payroll module, Employee Search grid, selected row, and split-pane detail context to answer questions about the current employee workflow. In this POC, the main signal is that the user can inspect search results and employee maintenance details without leaving the page.';
    }
    if(ctx.isEmployee){
      return 'I can see the current Employee Search flow in Before mode. The useful context is the filter state, result grid, and the modal maintenance pattern that interrupts the selected row.';
    }
    if(ctx.selected==='State and Compliance'){
      return 'I can use the Payroll module and State and Compliance hub context to answer questions about where state, retirement, unemployment, and year-end pages live after the navigation is reduced.';
    }
    if(ctx.mode==='After'){
      return 'I can use the Payroll Home context to answer questions about work cards, recent pages, reports, shortcuts, and where the user should go next.';
    }
    return 'I can use the current Payroll navigation context to explain what the user is seeing, including the separate home surfaces, long side navigation, and where the proposed After flow reduces friction.';
  }

  function responseFor(question,ctx){
    const q=question.toLowerCase();
    const asksPurpose=q.includes('point') || q.includes('purpose') || q.includes('why use') || q.includes('what is this page') || q.includes('what does this page');
    const asksDemo=q.includes('demo') || q.includes('show my boss') || q.includes('what should i ask') || q.includes('what can i ask') || q.includes('suggest');
    const asksNext=q.includes('next') || q.includes('do now') || q.includes('action') || q.includes('need');
    const asksMetric=q.includes('metric') || q.includes('measure') || q.includes('click') || q.includes('time') || q.includes('friction');
    const asksExplain=q.includes('explain') || q.includes('summarize') || q.includes('what am i looking at');

    if(asksDemo){
      if(ctx.isEmployee && ctx.mode==='After'){
        return [
          'Good demo questions for this page:',
          '1. "What changed for Employee Search?"',
          '2. "Why is split pane better than a modal here?"',
          '3. "What context would Cirrus use for the selected employee?"',
          '4. "What should the payroll clerk do next?"'
        ].join('\n');
      }
      if(ctx.selected==='State and Compliance'){
        return [
          'Good demo questions for this hub:',
          '1. "Where do I find Washington Retirement?"',
          '2. "Show me unemployment-related pages."',
          '3. "Why were state pages moved out of the side nav?"'
        ].join('\n');
      }
      return [
        'Good demo questions for Payroll Home:',
        '1. "What is the point of this page?"',
        '2. "What needs my attention today?"',
        '3. "Where do I resume my last Payroll task?"',
        '4. "How does this reduce clicks compared with the old nav?"'
      ].join('\n');
    }

    if(asksPurpose || asksExplain){
      if(ctx.isEmployee && ctx.mode==='After'){
        return 'This page is the Employee Search workbench. Its point is to keep the result grid and the employee record visible together, so a payroll user can search, compare rows, and inspect maintenance details without opening a separate modal and losing context.';
      }
      if(ctx.isEmployee){
        return 'This is the current Employee Search pattern. It demonstrates the friction the POC is trying to reduce: search results and employee maintenance happen in separate moments, so the user has to open, close, and re-orient around the selected row.';
      }
      if(ctx.selected==='State and Compliance'){
        return 'This hub is for low-frequency compliance destinations. Instead of making every state, retirement, unemployment, and year-end page compete in the side nav, the user searches or scans grouped categories here.';
      }
      if(ctx.mode==='After'){
        return 'Payroll Home is the daily launch surface. It brings work cards, active batches, recent pages, shortcuts, reports, and suggestions into one place so the user starts from the work they need to do instead of hunting through navigation.';
      }
      return 'This page shows the current friction: Home and Payroll Home are separate starts, the side nav carries too many destinations, and users have to remember where work lives before they can actually do it.';
    }

    if(asksMetric){
      if(ctx.isEmployee){
        return 'The measurable signal here is context switching per employee edit. In the Before flow, the user searches, opens maintenance separately, then returns to the grid. In the After flow, selecting a row opens details beside the grid, so the pilot can measure clicks, modal opens, and time to complete an employee lookup/edit.';
      }
      if(ctx.selected==='State and Compliance'){
        return 'The measurable signal here is time to locate a low-frequency page. The POC reduces nav scanning by moving state/compliance pages into a searchable hub, so the pilot can compare time-to-page and failed searches before and after.';
      }
      return 'The measurable signal here is clicks to first useful action. Payroll Home should reduce the path from "I need to do payroll work" to a specific work card, recent page, report, or shortcut.';
    }

    if(asksNext){
      if(ctx.isEmployee && ctx.isSplit){
        return `The next action is to review ${ctx.selectedEmployeeName || 'the selected employee'} in the detail pane while keeping the grid visible. From here, the user can compare another row, check accruals or deductions, then save without leaving Employee Search.`;
      }
      if(ctx.isEmployee){
        return 'The next action is to run the search, choose an employee row, and open maintenance. This Before flow is useful in the demo because it shows why the split-pane pilot matters.';
      }
      if(ctx.selected==='State and Compliance') return 'The next action is to search or choose a compliance group. For a demo, try asking for a specific state page so the value of the hub is obvious.';
      return 'The next action is to start from the visible work: review approvals, open an active batch, resume a recent page, or jump to a common report. Cirrus should recommend from those visible options before sending the user into navigation.';
    }

    if(q.includes('where') || q.includes('find') || q.includes('locate')){
      if(ctx.selected==='State and Compliance') return 'This page is already the grouped hub for low-frequency compliance work. Cirrus would use the visible groups and search context to point to the right state, retirement, unemployment, tax, or wage reporting page.';
      if(q.includes('report')) return 'For reports, Cirrus should first point to the Common Reports area on Payroll Home or the Reports hub, depending on whether the user needs a frequent report or the full report list.';
      if(q.includes('recent') || q.includes('last')) return 'To resume work, use Recent. In the POC, Recent is promoted to a top-level destination so users do not have to remember or scroll back to the page they were using.';
      return 'Based on this context, Cirrus should answer from the active Payroll page first, then suggest the nearest hub such as Recent, Reports, State and Compliance, or Employee Search instead of making the user scan the full navigation.';
    }
    if(q.includes('employee') || q.includes('person') || q.includes('record')){
      return ctx.isEmployee ? 'The current context includes Employee Search plus the selected employee row. In the split-pane version, Cirrus can answer while preserving both the grid and the employee record, which avoids the modal context switch.' : 'For employee-specific questions, Cirrus should route the user to Employee Search and preserve their current Payroll context so they can return to the page they started from.';
    }
    if(q.includes('why') || q.includes('what changed') || q.includes('difference')){
      return 'The important change is that Cirrus can answer with page awareness. Instead of being a generic help panel, it knows the current module, page, mode, selected row, and visible workflow, then explains the next action in that context.';
    }
    return `Using the current ${ctx.displayPage} context, Cirrus would answer against what is visible now and include the relevant Payroll workflow state instead of giving a generic product answer.`;
  }

  function messageHtml(role,text){
    return `<article class="ask-message ${role}"><strong>${role==='ai'?'Cirrus':'Jason Rodriguez'}</strong><p>${esc(text)}</p></article>`;
  }

  function syncAskCirrus(){
    const ctx=currentCirrusContext();
    title.textContent=`Ask Cirrus about ${ctx.displayPage}`;
    context.innerHTML=ctx.tags.map(tag=>`<b>${esc(tag)}</b>`).join('');
    if(!messages.dataset.seed || messages.dataset.page!==ctx.displayPage || messages.dataset.mode!==ctx.mode){
      messages.dataset.seed='1';
      messages.dataset.page=ctx.displayPage;
      messages.dataset.mode=ctx.mode;
      messages.innerHTML=messageHtml('ai',openingAnswer(ctx));
    }
  }

  function openSheet(){
    syncAskCirrus();
    sheet.classList.add('is-open');
    sheet.setAttribute('aria-hidden','false');
    btn.classList.add('is-open');
    scrim.hidden=false;
    setTimeout(()=>input.focus(),40);
  }

  function closeSheet(){
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden','true');
    btn.classList.remove('is-open');
    scrim.hidden=true;
    btn.focus();
  }

  function sendQuestion(){
    const question=input.value.trim();
    if(!question) return;
    const ctx=currentCirrusContext();
    messages.insertAdjacentHTML('beforeend',messageHtml('user',question));
    messages.insertAdjacentHTML('beforeend',messageHtml('ai',responseFor(question,ctx)));
    input.value='';
    messages.scrollTop=messages.scrollHeight;
  }

  btn.addEventListener('click',()=>sheet.classList.contains('is-open') ? closeSheet() : openSheet());
  close.addEventListener('click',closeSheet);
  scrim.addEventListener('click',closeSheet);
  send.addEventListener('click',sendQuestion);
  clear.addEventListener('click',()=>{
    messages.dataset.seed='';
    input.value='';
    syncAskCirrus();
  });
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter' && (e.ctrlKey || e.metaKey)){
      e.preventDefault();
      sendQuestion();
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && sheet.classList.contains('is-open')) closeSheet();
  });

  const askRender=render;
  render=function(){
    askRender();
    if(sheet.classList.contains('is-open')) syncAskCirrus();
  };
})();

/* Recent page row clearing. */
(function(){
  function clearRecentRow(e,button){
    const clear=button || e.currentTarget || e.target.closest('[data-clear-recent]');
    if(!clear) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation?.();
    const row=clear.closest('tr');
    const tbody=row?.parentElement;
    row?.remove();
    const count=document.querySelector('#mainView[data-demo-page="Recent"] .home-count');
    if(count){
      const next=Math.max(0,(parseInt(count.textContent,10)||0)-1);
      count.textContent=String(next);
    }
    if(tbody && !tbody.querySelector('tr')){
      tbody.innerHTML='<tr><td colspan="4" class="recent-empty">No recent pages to display</td></tr>';
    }
  }

  function wireRecentClearButtons(){
    document.querySelectorAll('[data-clear-recent]').forEach(btn=>{
      if(btn.dataset.clearWired==='1') return;
      btn.dataset.clearWired='1';
      btn.addEventListener('click',clearRecentRow,true);
    });
  }

  document.addEventListener('click',e=>clearRecentRow(e),true);
  const recentClearRender=render;
  render=function(){
    recentClearRender();
    wireRecentClearButtons();
  };
  wireRecentClearButtons();
})();
