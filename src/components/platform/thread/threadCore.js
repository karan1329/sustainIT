import { tr, locale, num } from '../../../i18n';
// The Thread: one assured carbon number traced from source to seat.
// Ported from the standalone demo (website/thread). Draws into an existing skeleton inside `root`
// and returns a cleanup function.
export function mountThread(root, LOGOS, onOpenPlanner) {
// swap every translated string inside a data structure
const deep=o=>{for(const k in o){const v=o[k];if(typeof v==='string')o[k]=tr(v);else if(v&&typeof v==='object')deep(v)}return o};
const byId=id=>root.querySelector('#'+id);

const NS='http://www.w3.org/2000/svg', svg=byId('th-v');
const REDUCED=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);(parent||svg).appendChild(e);return e}
function tx(x,y,s,cls,parent,anchor,fill){const e=el('text',{x,y,class:cls,'text-anchor':anchor||'start'},parent);if(fill)e.setAttribute('fill',fill);e.textContent=s;return e}
const fmt=n=>Math.round(n).toLocaleString(locale());

/* ---------------- data ---------------- */
const SEATS={
  board:{name:'Board pack',who:'BOARD',hex:'#C77700',line:['One IT number, with its','range and three decisions.']},
  cio:{name:'Recommendations',who:'CIO',hex:'#4F5FE0',line:['Actions ranked by what','they save, dollars first.']},
  cso:{name:'Scenario playground',who:'CSO',hex:'#0F9B8E',line:['Try a plan and see if it','gets you to 2030.']},
  cmp:{name:'Disclosure, mapped',who:'COMPLIANCE',hex:'#7B61D9',line:['Each strand filed against','every framework that asks.']}
};
const SEAT_ORDER=['board','cio','cso','cmp'];

const COLS=[
 {id:'cloud',cl:'OPERATE',t:'Public cloud',lg:['aws','azure','gcp'],conf:'A',base:1900,
  src:'AWS CUR 2.0 and Data Exports, Azure Cost Management exports, GCP Billing export, all normalised to the FinOps FOCUS schema.',
  how:'Per-resource kWh from vCPU-hours × utilisation × instance power curves, × region PUE, × hourly grid intensity. The embodied share of the server fleet is allocated per vCPU-hour.',
  seats:{board:'Cloud line on the IT number, with month-on-month trend.',cio:'Rightsizing, ARM/Graviton moves, idle shutdown, commitment cover.',cso:'Region and architecture lever in the scenario model.',cmp:'Scope 3 cat 1 (purchased cloud services), dual-reported location and market-based.'}},
 {id:'dc',cl:'OPERATE',t:'Data centres & colo',lg:['schneider','netapp','vmware'],conf:'B',base:1600,
  src:'DCIM feeds (EcoStruxure IT, Sunbird), colo power invoices, generator fuel logs, refrigerant top-ups, energy attribute certificates and PPAs.',
  how:'Metered kWh per hall and rack, PUE, WUE and CUE, allocated to applications through CMDB rack mapping. Diesel and refrigerant leaks become Scope 1; certificates drive market-based Scope 2.',
  seats:{board:'Owned and colo footprint, energy intensity per rack.',cio:'Consolidation, cooling setpoints, decommissioning zombie servers.',cso:'Renewable PPA lever; the market vs location gap.',cmp:'Scope 2 dual-reported; Scope 1 for gensets and refrigerants; energy mix datapoints.'}},
 {id:'network',cl:'OPERATE',t:'Network & CDN',lg:['cloudflare','cisco','fastly'],conf:'C',base:300,
  src:'Carrier and MPLS invoices, CDN delivery logs (Akamai, Cloudflare), cloud egress GB, WAN device inventory.',
  how:'A fixed-plus-marginal power model for network gear, not a flat kWh per GB (which overstates), with CDN bytes by region × grid intensity.',
  seats:{board:'Small line, shown for completeness.',cio:'Egress cost and CDN cache-hit improvements.',cso:'Mostly follows grid decarbonisation; a weak lever.',cmp:'Scope 3 cat 1; owned WAN gear in Scope 2.'}},
 {id:'endpoints',cl:'OPERATE',t:'Endpoints & workplace',lg:['microsoft','apple'],conf:'B',base:400,
  src:'Intune, Jamf and SCCM inventory, DEX telemetry (power states, battery health, uptime), office meter data.',
  how:'In-use energy from device telemetry and power states × site grid intensity. Device age and battery health feed the refresh model on the hardware strand.',
  seats:{board:'Fleet size, age and in-use energy.',cio:'Power policies; battery-led refresh instead of calendar refresh.',cso:'Refresh-cycle lever, shared with the hardware strand.',cmp:'Scope 2 in offices; home-working energy as optional Scope 3 cat 7.'}},
 {id:'hardware',cl:'BUY',t:'IT hardware purchases',lg:['dell','hp','sap'],conf:'B',base:3100,
  src:'Procurement POs (Coupa, SAP Ariba), the SKU Master, OEM product carbon footprints (Dell, HP, Lenovo, Apple), ITAD certificates at end of life.',
  how:'Every PO line is resolved to a SKU and its OEM PCF. Embodied carbon is booked at purchase; ITAD weight and recovery rate close the loop at end of life.',
  seats:{board:'Embodied carbon: usually the biggest line nobody sees.',cio:'Refresh cycle, refurbished buys, spec right-sizing, capex deferral.',cso:'Refresh-cycle lever, the largest single dial in most estates.',cmp:'Scope 3 cat 2 (capital goods), or cat 1 if expensed; cat 5 at end of life.'}},
 {id:'vendors',cl:'BUY',t:'IT vendors & services',lg:['sap','ibm','googlesheets'],conf:'C',base:3600,unique:true,
  src:'Accounts payable by vendor (MSPs, telcos, integrators, software), CDP supplier responses, supplier PCFs over the PACT data exchange.',
  how:'The GHG Protocol hybrid method: supplier-specific, revenue-allocated factors where the vendor discloses; inflation-adjusted spend-based EEIO where it does not. Confidence rises as vendors respond. We have not seen another tool collect this strand.',
  seats:{board:'Vendor share of the IT number and % backed by real supplier data.',cio:'Vendor consolidation; renewal clauses that require carbon data.',cso:'Supplier-engagement lever: the SBTi supplier target lives here.',cmp:'Scope 3 cat 1, method disclosed per vendor, data-quality score per line.'}},
 {id:'saas',cl:'BUY',t:'SaaS & business apps',lg:['okta','slack','atlassian','zoom'],conf:'C',base:700,
  src:'SSO sign-ins (Okta, Entra ID), SaaS management platforms (Zylo, Productiv), licence and seat counts, vendor sustainability disclosures.',
  how:'Per-seat intensity from vendor disclosures, else spend-based. Inactive seats found in SSO logs are flagged as cost and carbon waste at the same time.',
  seats:{board:'App sprawl in one line: spend, seats, carbon.',cio:'Licence reclaim on inactive seats; duplicate-tool consolidation.',cso:'A small carbon lever but a large cost one.',cmp:'Scope 3 cat 1.'}},
 {id:'ai',cl:'GROW',t:'AI & LLM usage',lg:['openai','anthropic','gemini'],conf:'D',base:300,
  src:'Usage exports from OpenAI, Anthropic, Bedrock and Azure OpenAI. Self-hosted GPU-hours arrive on the cloud strand.',
  how:'Tokens by model × estimated energy per token × provider region grid. Held at class D until providers disclose energy, which opens a vendor data request automatically.',
  seats:{board:'Fastest-growing line, always shown with its range.',cio:'Model routing: small models for classification-type calls.',cso:'Routing lever, plus an AI adoption growth scenario.',cmp:'Scope 3 cat 1, disclosed as an estimate with a method note.'}},
 {id:'marketing',cl:'GROW',t:'Marketing & ad tech',lg:['googleads','meta','linkedin','tiktok'],conf:'C',base:1100,
  src:'Ad platform delivery logs (DV360, The Trade Desk, Meta, Google Ads), impressions by format and supply path, martech SaaS spend.',
  how:'Per-impression emissions across ad selection, creative delivery and device display, following the Ad Net Zero Global Media Sustainability Framework (GMSF).',
  seats:{board:'Media carbon reported next to media spend.',cio:'Supply-path optimisation: fewer resellers, lower fees, less carbon.',cso:'A media carbon budget per campaign.',cmp:'Scope 3 cat 1 (purchased services), modelled method disclosed.'}},
];
deep(SEATS);deep(COLS);
const COL=Object.fromEntries(COLS.map(c=>[c.id,c]));
const TOTAL=COLS.reduce((a,c)=>a+c.base,0); // 13,000

const STAGES=[
 {id:'norm',t:'Normalise',s:'FOCUS and FX',d:'Every source lands in one schema: FinOps FOCUS for cost and usage, SI units for activity, FX and inflation adjusted. Duplicates across sources (the same laptop in Coupa and in Intune) collapse into one record.'},
 {id:'res',t:'Resolve',s:'SKU and CMDB',d:'Entity resolution maps every row to an asset, vendor, application and business unit using the SKU Master, the CMDB and cloud tags. Untagged spend shows up as untagged instead of being spread quietly across everything else.'},
 {id:'act',t:'Activity',s:'kWh and units',d:'Rows become physical activity: kWh from utilisation and power curves, units purchased, impressions served, tokens processed. Spend is used only where no activity exists.'},
 {id:'fac',t:'Factor match',s:'PCF before EEIO',d:'A strict factor hierarchy: supplier-specific, then product PCF, then hybrid, then spend-based EEIO. Hourly grid intensity, location and market-based. Every factor is version-pinned so last quarter never silently changes.'},
 {id:'unc',t:'Allocate',s:'Range and class',d:'Allocation to application, business unit and product, then Monte Carlo over activity and factor uncertainty. Every number carries P10, P50 and P90 and a Data Confidence class from A to D.'},
];
const GATES=[
 {id:'lin',t:'Lineage ID',d:'Every value is stamped with a GreenThread ID: a hash of source row, factor version and method. Any number on any screen walks back to the row it came from.'},
 {id:'dq',t:'Data quality',d:'Completeness, freshness and outlier checks per strand. Gaps are filled with declared estimates, never silently, and the fill rate is scored for the disclosure.'},
 {id:'log',t:'Audit log',d:'An append-only, hash-chained log of every change: who overrode which factor, when, and why. A restatement keeps the old number beside the new one and the reason.'},
 {id:'mc',t:'Maker-checker',d:'Dual control on manual entries, factor overrides and boundary or classification changes, with period sign-off by the data owner.'},
 {id:'ev',t:'Evidence pack',d:'Assurance-ready: an auditor samples any number and receives its receipts (source rows, factor documents, method notes), shaped for ISAE 3410 and ISSA 5000 limited assurance.'},
];

const TRACES={
 cloud:{col:'cloud',t:'One EC2 instance, one month',steps:{
  collect:'CUR line: m5.2xlarge, eu-central-1, 720 h, $331.20, tag app=billing-api',
  norm:'FOCUS row: ServiceCategory Compute, BilledCost 331.20 USD, ConsumedQuantity 720 h',
  res:'Instance → app billing-api → BU Consumer Billing (CMDB)',
  act:'8 vCPU at 34% average utilisation → 98 W → 70.6 kWh; × PUE 1.15 → 81.1 kWh',
  fac:'Frankfurt grid, hourly-weighted 0.38 kgCO2e/kWh → 30.8 kg; + embodied 6.1 kg → 36.9 kgCO2e',
  unc:'P10 31.2, P90 44.8 kg, Class A (metered usage, modelled power)',
  lin:'GT-7f3a-c91e: CUR row 18,442, factor library v2026.11, method cloud-power-v3',
  dq:'720 of 720 hours present, tags complete',
  log:'No overrides, factor version pinned',
  mc:'Auto-approved: within tolerance of the prior month',
  ev:'Receipt exportable for auditor sampling',
  board:'Rolls into the Cloud line: 1,900 t, class A',
  cio:'Rightsize to m7g.xlarge (Graviton): −$191/mo, −19 kgCO2e/mo',
  cso:'Feeds the cloud region and architecture lever',
  cmp:'Scope 3 cat 1, purchased cloud services, dual-reported'}},
 laptop:{col:'hardware',t:'1,200 laptops, one refresh',steps:{
  collect:'Coupa PO 4500-2231: 1,200 × business laptop 14", $1,380,000',
  norm:'Unit price $1,150, FY2026 capex, USD',
  res:'PO line → SKU Master → OEM model and config (16 GB, 512 GB) → matched to the Intune fleet on arrival',
  act:'1,200 units received; in-use energy follows on the endpoints strand',
  fac:'OEM PCF 312 kgCO2e per unit (cradle to gate + transport) → 374.4 tCO2e',
  unc:'OEM range ±18% → P10 307, P90 442 t, Class B (product-level PCF)',
  lin:'GT-2b88-04d1: PO line → SKU → OEM PCF document (2025 edition)',
  dq:'1,200 of 1,200 units matched to a SKU',
  log:'Capitalised → classified Scope 3 cat 2 under finance policy v4, logged',
  mc:'Classification checked by a second reviewer',
  ev:'PO, PCF document and mapping rule attached',
  board:'Rolls into Hardware embodied: 3,100 t, class B',
  cio:'Extend refresh 4 → 5 years: −$69k/yr capex, −18.7 tCO2e/yr',
  cso:'Drives the refresh-cycle lever',
  cmp:'Scope 3 cat 2 (capital goods); cat 5 at ITAD'}},
 ads:{col:'marketing',t:'Q3 programmatic campaign',steps:{
  collect:'DV360 + The Trade Desk: 420M impressions, $2.94M media at $7 CPM',
  norm:'Impressions by format (display 71%, video 29%), country and supply path',
  res:'Campaign → brand → BU Marketing; 38 SSPs and resellers in the path',
  act:'Per-impression model: ad selection, creative delivery, device display (GMSF)',
  fac:'0.62 gCO2e per impression → 260.4 tCO2e (selection 48%, delivery 31%, device 21%)',
  unc:'P10 182, P90 365 t, Class C (modelled, industry framework)',
  lin:'GT-91c0-5ae7: campaign ID → delivery logs → GMSF model version',
  dq:'94% of impressions carry supply-path data; the rest estimated and declared',
  log:'Framework version pinned for the period',
  mc:'Marketing ops sign-off on the campaign boundary',
  ev:'Disclosed as a modelled estimate with a method note',
  board:'Rolls into Marketing: 1,100 t, class C',
  cio:'Cut 40% of resellers (supply-path optimisation): −$63.8k fees, −50.0 tCO2e',
  cso:'Sets a media carbon budget per campaign',
  cmp:'Scope 3 cat 1, purchased services, modelled'}},
 ai:{col:'ai',t:'LLM usage, one month',steps:{
  collect:'Provider usage API: 2.1B tokens, frontier model, $31,500',
  norm:'Tokens by model, input/output and region',
  res:'API keys → apps: support-bot 60%, code-assist 25%, analytics 15%',
  act:'Estimated 2.3 Wh per 1k tokens → 4,830 kWh',
  fac:'Provider region grid 0.35 kgCO2e/kWh → 1.69 tCO2e',
  unc:'P10 0.8, P90 3.9 t, Class D (provider discloses no energy data)',
  lin:'GT-c4e2-7710: usage export → model-energy table v2026.10',
  dq:'100% token coverage; the energy factor is an estimate',
  log:'Class D flag opens an automatic vendor data request',
  mc:'Auto-approved, estimate class declared',
  ev:'Method note and vendor request log attached',
  board:'Rolls into AI: 300 t, class D, data request open',
  cio:'Route the support-bot’s 60% of tokens to a small model: −$17.0k/mo, −0.91 tCO2e/mo',
  cso:'Drives the model-routing lever',
  cmp:'Scope 3 cat 1, disclosed as an estimate'}},
};
deep(STAGES);deep(GATES);deep(TRACES);
const PHASES=[['collect',tr("COLLECT")]].concat(STAGES.map(s=>[s.id,s.t.toUpperCase()]),GATES.map(g=>[g.id,g.t.toUpperCase()]));

/* ---------------- geometry ---------------- */
const BY=427, NX=34, NW=222, NH=62, FANX=455, SPLIT=1300;
const STAGE_X=[505,600,695,790,885], GATE_X=[990,1060,1130,1200,1270];
const CARD_X=1420, CARD_W=212, CARD_H=150, CARD_CY={board:130,cio:330,cso:530,cmp:730}, SEAT_OFF={board:-10,cio:-3.5,cso:3.5,cmp:10};
let yy=78; COLS.forEach((c,i)=>{if(i===4||i===7)yy+=22;c.y=yy;c.cy=yy+NH/2;yy+=NH+12;c.off=(i-4)*4.5});

/* ---------------- draw ---------------- */
const gBg=el('g',{}),gStr=el('g',{}),gFlow=el('g',{}),gGate=el('g',{}),gStage=el('g',{}),gNode=el('g',{}),gCab=el('g',{}),gCard=el('g',{}),gDot=el('g',{});

// section labels
tx(NX,48,tr("01  COLLECT FROM NINE SOURCES"),'t-lab',gBg);
tx(452,BY-128,tr("02  COMPUTE ONCE"),'t-lab',gBg);
tx(970,BY-222,tr("03  ASSURE AT FIVE GATES"),'t-lab',gBg);
tx(CARD_X,38,tr("04  DECIDE BY SEAT"),'t-lab',gBg);
// compute band
el('rect',{x:440,y:BY-110,width:500,height:200,rx:16,fill:'#F4F4F3',stroke:'#1C1C1C','stroke-opacity':.06},gBg);
// cluster labels
[[tr('OPERATE'),0,3],[tr('BUY'),4,6],[tr('GROW'),7,8]].forEach(([n,a,b])=>{
  const y0=COLS[a].y,y1=COLS[b].y+NH,cy=(y0+y1)/2;
  el('line',{x1:22,y1:y0+4,x2:22,y2:y1-4,stroke:'#1C1C1C','stroke-opacity':.18},gBg);
  const t=tx(16,cy,n,'t-lab',gBg,'middle');t.setAttribute('transform',`rotate(-90 16 ${cy})`);
});

// strands
const strandEl={},flowEl={};
COLS.forEach(c=>{
  const y=BY+c.off;
  const d=`M${NX+NW},${c.cy} C${NX+NW+100},${c.cy} ${FANX-95},${y} ${FANX},${y} L${SPLIT},${y}`;
  strandEl[c.id]=el('path',{d,class:'strand','data-col':c.id},gStr);
  flowEl[c.id]=el('path',{d,class:'flow'},gFlow);
  flowEl[c.id].style.animationDelay=(-Math.random()*2.6).toFixed(2)+'s';
});

// stage collars
STAGES.forEach((s,i)=>{
  const x=STAGE_X[i], g=el('g',{class:'hit',tabindex:0,role:'button','aria-label':tr("Compute stage: ")+s.t,'data-stage':s.id},gStage);
  el('rect',{x:x-44,y:BY-62,width:88,height:124,fill:'transparent'},g);
  el('rect',{x:x-4,y:BY-26,width:8,height:52,rx:3,class:'collar'},g);
  tx(x,BY-40,s.t,'t-stage',g,'middle');
  tx(x,BY+46,s.s,'t-stsub',g,'middle');
});
// gates
GATES.forEach((gt,i)=>{
  const x=GATE_X[i], g=el('g',{class:'hit',tabindex:0,role:'button','aria-label':tr("Assurance gate: ")+gt.t,'data-gate':gt.id},gGate);
  el('polygon',{points:`${x-9},${BY-188} ${x+9},${BY-204} ${x+9},${BY+188} ${x-9},${BY+204}`,class:'plate'},g);
  const row=i%2===0?BY+232:BY+256;
  el('line',{x1:x,y1:BY+206,x2:x,y2:row-12,stroke:'#1C1C1C','stroke-opacity':.2},g);
  tx(x,row,`${String(i+1).padStart(2,'0')} ${gt.t}`,'t-gate',g,'middle');
});
// split clasp
el('rect',{x:SPLIT-3,y:BY-24,width:8,height:48,rx:3,fill:'#1C1C1C'},gStage);
tx(SPLIT-10,BY+46,tr("SPLIT BY SEAT"),'t-stsub',gStage,'end');

// collection nodes
const nodeEl={};
COLS.forEach(c=>{
  const g=el('g',{class:'node',tabindex:0,role:'button','aria-label':tr("Source: ")+c.t,'data-col':c.id},gNode);
  el('rect',{x:NX,y:c.y,width:NW,height:NH,rx:10,class:'box'},g);
  if(c.unique){el('rect',{x:NX,y:c.y+12,width:3,height:NH-24,rx:1.5,fill:'#28A462'},g)}
  tx(NX+14,c.y+26,c.t,'t-h',g);
  let lx=NX+14;c.lg.forEach(k=>{const L=LOGOS[k];if(!L)return;const hh=Math.min(13,46/L.ar),ww=hh*L.ar;el('image',{href:L.uri,x:lx,y:c.y+45-hh/2,width:ww,height:hh,class:'nlogo'},g);lx+=ww+12});
  const bx=NX+NW-18;
  el('circle',{cx:bx,cy:c.y+18,r:9,fill:c.unique?'#28A462':'#1C1C1C','fill-opacity':c.unique?1:.85},g);
  tx(bx,c.y+21.5,c.conf,'t-badge',g,'middle');
  nodeEl[c.id]=g;
});

// cables + cards
function cub(p0,p1,p2,p3,t){const u=1-t;return[u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]}
const cableEl={},cflowEl={},cardEl={};
SEAT_ORDER.forEach(k=>{
  const S=SEATS[k],o=BY+SEAT_OFF[k],cy=CARD_CY[k];
  const P=[[SPLIT+5,o],[SPLIT+60,o],[CARD_X-62,cy],[CARD_X,cy]];
  const d=`M${P[0]} C${P[1]} ${P[2]} ${P[3]}`;
  if(k==='board'){
    // braid of the three lanes
    const g=el('g',{class:'braid'},gCab);
    ['#4F5FE0','#0F9B8E','#7B61D9'].forEach((col,j)=>{
      let pts=[];
      for(let n=0;n<=80;n++){const t=n/80,a=cub(...P,t),b=cub(...P,Math.min(1,t+.001)),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
        const amp=3.2*Math.sin(Math.PI*Math.min(1,t*1.15)), w=amp*Math.sin(t*Math.PI*9+j*2*Math.PI/3);
        pts.push([(a[0]+nx*w).toFixed(1),(a[1]+ny*w).toFixed(1)])}
      el('path',{d:'M'+pts.map(p=>p.join(',')).join(' L'),fill:'none',stroke:col,'stroke-width':1.8,'stroke-linecap':'round'},g);
    });
    cableEl[k]=g;
    el('path',{d,class:'cable',stroke:'transparent'},gCab).id='cab-board';
  } else {
    cableEl[k]=el('path',{d,class:'cable',stroke:S.hex,id:'cab-'+k},gCab);
  }
  cflowEl[k]=el('path',{d,class:'cflow'},gCab);
  // card
  const g=el('g',{class:'card',tabindex:0,role:'button','aria-label':tr("Seat: ")+S.name,'data-seat':k},gCard);
  const y0=cy-CARD_H/2;
  el('rect',{x:CARD_X,y:y0,width:CARD_W,height:CARD_H,rx:14,class:'cbox'},g);
  el('rect',{x:CARD_X,y:y0+16,width:4,height:CARD_H-32,rx:2,fill:S.hex},g);
  tx(CARD_X+18,y0+28,S.who,'t-who',g,'start',S.hex);
  tx(CARD_X+18,y0+60,S.name,'t-name',g);
  tx(CARD_X+18,y0+88,S.line[0],'t-line',g);
  tx(CARD_X+18,y0+106,S.line[1],'t-line',g);
  tx(CARD_X+18,y0+134,tr("OPEN VIEW →"),'t-stsub',g,'start',S.hex);
  cardEl[k]=g;
});

/* ---------------- state + panel ---------------- */
const panel=byId('th-panel');
let state={type:'none'}, anim=null;

function setClasses(){
  const s=state;
  COLS.forEach(c=>{
    const on=(s.type==='col'||s.type==='trace')&&s.id===c.id, dim=(s.type==='col'||s.type==='trace')&&!on;
    strandEl[c.id].classList.toggle('on',on);strandEl[c.id].classList.toggle('dim',dim);
    flowEl[c.id].classList.toggle('on',on);flowEl[c.id].classList.toggle('dim',dim);
    nodeEl[c.id].classList.toggle('sel',on);nodeEl[c.id].classList.toggle('dim',dim);
  });
  SEAT_ORDER.forEach(k=>{
    const dim=s.type==='seat'&&s.id!==k;
    cableEl[k].classList.toggle('dim',dim);cflowEl[k].classList.toggle('dim',dim);
    cardEl[k].classList.toggle('dim',dim);cardEl[k].classList.toggle('sel',s.type==='seat'&&s.id===k);
  });
  svg.querySelectorAll('[data-stage],[data-gate]').forEach(g=>g.classList.toggle('sel',(s.type==='stage'&&g.dataset.stage===s.id)||(s.type==='gate'&&g.dataset.gate===s.id)));
  root.querySelectorAll('button[data-seat]').forEach(b=>b.classList.toggle('on',(s.type==='seat'&&b.dataset.seat===s.id)||(s.type==='none'&&b.dataset.seat==='all')));
  root.querySelectorAll('button[data-trace]').forEach(b=>b.classList.toggle('on',s.type==='trace'&&b.dataset.trace===s.tid));
}
const seatLines=c=>`<div class="seats">${SEAT_ORDER.map(k=>`<div class="seatline"><span class="who" style="color:${SEATS[k].hex}">${SEATS[k].who}</span><span>${c.seats[k]}</span></div>`).join('')}</div>`;

function renderNone(){
  panel.innerHTML=`<div class="pgrid"><div>
   <p class="pk">${tr("How to read the thread")}</p><h2 class="ptitle">${tr("The same number, whoever is reading it")}</h2>
   <p class="ptxt">${tr("Most carbon tools build a separate dashboard for each audience, and the numbers on them rarely agree. Here the laptop on a Coupa PO is the same record in the CIO's refresh plan, the CSO's scenario and the ESRS line, and it carries one lineage ID through all three.")}</p>
   <p class="ptxt">${tr("The thread stays <b style=\"color:var(--acc)\">green</b> until it clears assurance. Only then does it take a seat's colour: <b style=\"color:var(--cio)\">blue</b> when it is read as cost, <b style=\"color:var(--cso)\">teal</b> as carbon, <b style=\"color:var(--cmp)\">purple</b> as disclosure, and a <b style=\"color:var(--brd)\">braid</b> of all three for the board.")}</p>
  </div><div>
   <p class="pk">${tr("Data confidence, carried on every number")}</p>
   <div class="legend">
    <div><span class="conf">A</span><b>${tr("Metered")}</b><br>${tr("Measured activity with a specific factor. Cloud usage, DC meters.")}</div>
    <div><span class="conf">B</span><b>${tr("Known")}</b><br>${tr("Known activity with a product or average factor. OEM PCFs, telemetry.")}</div>
    <div><span class="conf">C</span><b>${tr("Modelled")}</b><br>${tr("Modelled activity or hybrid spend. Vendors, SaaS, media.")}</div>
    <div><span class="conf">D</span><b>${tr("Estimated")}</b><br>${tr("Spend-based, or the provider discloses nothing. AI APIs today.")}</div>
   </div>
   <p class="ptxt" style="margin-top:14px">${tr("The <b style=\"color:var(--acc)\">green edge</b> marks IT vendors, the strand we have not seen another tool collect and usually the biggest line in the estate.")}</p>
  </div></div>`;
}
function renderCol(c){
  panel.innerHTML=`<div class="pgrid"><div>
   <p class="pk">${tr('{group} group,',{group:c.cl})} <span class="conf" style="${c.unique?'background:var(--acc)':''}">${c.conf}</span>${tr('confidence class')} ${c.conf}</p>
   <h2 class="ptitle">${c.t}</h2>
   <p class="ptxt"><b>${tr("What we collect.")}</b> ${c.src}</p>
   <p class="ptxt"><b>${tr("What we compute.")}</b> ${c.how}</p>
   <p class="ptxt"><b>${tr("Share of the illustrative estate:")}</b> ${fmt(c.base)} tCO2e ${tr('of')} ${fmt(TOTAL)} (${num(c.base/TOTAL*100,1)} %).</p>
  </div><div><p class="pk">${tr("What each seat gets from this strand")}</p>${seatLines(c)}</div></div>`;
}
function renderStage(s,kind){
  const keys=Object.keys(TRACES);
  panel.innerHTML=`<div class="pgrid"><div>
   <p class="pk">${kind==='stage'?tr("Compute stage"):tr("Assurance gate")}</p><h2 class="ptitle">${s.t}</h2><p class="ptxt">${s.d}</p>
  </div><div><p class="pk">${tr("What happens here in each worked trace")}</p><ul class="receipt">${keys.map(k=>`<li class="lit"><span class="ph">${COL[TRACES[k].col].t.toUpperCase()}</span><span>${TRACES[k].steps[s.id]}</span></li>`).join('')}</ul></div></div>`;
}
function bars(items,max,colorFn,ghost){return `<div class="bars">${items.map(([lab,v,extra])=>`<div class="bar"><span>${lab}</span><span class="tr" style="position:relative"><span class="fill" style="width:${(v/max*100).toFixed(1)}%;background:${colorFn(lab,extra)}"></span>${ghost&&Math.abs(extra-v)>.5?`<span style="position:absolute;top:-2px;bottom:-2px;left:${(extra/max*100).toFixed(1)}%;width:2px;background:var(--ink);opacity:.7"></span>`:''}</span><span class="v">${fmt(v)} t</span></div>`).join('')}</div>`}
function renderSeat(k){
  const S=SEATS[k];
  if(k==='board'){
    const sorted=[...COLS].sort((a,b)=>b.base-a.base);
    const cd=COLS.filter(c=>c.conf==='C'||c.conf==='D').reduce((a,c)=>a+c.base,0);
    panel.innerHTML=`<div class="pgrid"><div>
      <p class="pk" style="color:${S.hex}">${tr("Board, illustrative FY2026")}</p>
      <div class="big">${fmt(TOTAL)} <span style="font-size:28px">tCO2e</span></div>
      <div class="bigsub">${tr("IT FOOTPRINT, LIKELY RANGE 11,400 TO 15,300 T")}</div>
      <div class="kpis">
        <div class="kpi"><div class="kv">85%</div><div class="kl">${tr("SCOPE 3, 11,000 T")}</div></div>
        <div class="kpi"><div class="kv">15%</div><div class="kl">${tr("SCOPE 1 AND 2, 2,000 T")}</div></div>
        <div class="kpi"><div class="kv">${Math.round(cd/TOTAL*100)}%</div><div class="kl">${tr("TONNES IN CLASS C OR D")}</div></div>
      </div>
      <p class="pk">${tr("Three decisions for this quarter")}</p>
      <ol class="decisions">
        <li><b>${tr("Move the laptop refresh cycle from 4 to 5 years.")}</b> ${tr("−620 tCO2e a year on hardware embodied carbon, and a capex deferral the CFO will like more than the carbon.")}</li>
        <li><b>${tr("Start a supplier data programme with the top 20 IT vendors.")}</b> ${tr("3,600 t sits on spend-based factors today; real supplier data moves it from class C towards B and makes the SBTi supplier target reachable.")}</li>
        <li><b>${tr("Shift 30% of cloud workloads to low-carbon regions at renewal.")}</b> ${tr("About −400 tCO2e a year at near-zero cost where latency allows.")}</li>
      </ol>
    </div><div>
      <p class="pk">${tr("Where the number comes from (click a bar to open its strand)")}</p>
      ${bars(sorted.map(c=>[c.t,c.base,c.conf]),3600,(l,conf)=>({A:'rgba(28,28,28,.85)',B:'rgba(28,28,28,.6)',C:'rgba(28,28,28,.38)',D:'rgba(28,28,28,.2)'})[conf])}
      <p class="ptxt" style="margin-top:14px">${tr("Bar brightness shows confidence, bright for metered and faint for estimated, so the board can see how much of the number it could defend in front of an auditor.")}</p>
    </div></div>`;
    panel.querySelectorAll('.bar').forEach((b,i)=>{b.style.cursor='pointer';b.onclick=()=>select({type:'col',id:sorted[i].id})});
  } else if(k==='cio'){
    const rows=[['laptop',tr("Extend laptop refresh 4 → 5 years (1,200 units)"),69000,18.7,'yr','B'],['ads',tr("Supply-path optimisation: cut 40% of resellers"),63840,50.0,'campaign','C'],['ai',tr("Route support-bot tokens to a small model"),17010,0.91,'mo','D'],['cloud',tr("Rightsize m5.2xlarge → m7g.xlarge"),191,0.019,'mo','A']];
    panel.innerHTML=`<div>
      <p class="pk" style="color:${S.hex}">${S.who}</p><h2 class="ptitle">${tr("Every action priced in dollars first and tonnes second")}</h2>
      <p class="ptxt">${tr("The CIO reads the thread as cost. Each recommendation carries its saving, its carbon and its")} <b>${tr("net saving per tonne avoided")}</b>${tr(", and every action below pays for itself. The carbon saving comes with the money saving, and in our experience that is what gets an action through a budget meeting.")}</p>
      <table class="t"><thead><tr><th>${tr("ACTION (WORKED EXAMPLE)")}</th><th>${tr("SAVING")}</th><th>${tr("tCO2e AVOIDED")}</th><th>${tr("NET SAVING / t")}</th><th>${tr("CLASS")}</th><th></th></tr></thead><tbody>
      ${rows.map(r=>`<tr><td>${r[1]}</td><td class="num">−$${fmt(r[2])} / ${tr(r[4])}</td><td class="num">${r[3]<1?num(r[3],r[3]<.1?3:2):num(r[3],1)} / ${tr(r[4])}</td><td class="num">$${num(r[2]/r[3]/1000,1)}k</td><td><span class="conf">${r[5]}</span></td><td><a href="#" data-tr="${r[0]}" style="color:${S.hex};font:500 11px var(--mono);text-decoration:none">${tr("TRACE ▶")}</a></td></tr>`).join('')}
      </tbody></table>
      <p class="ptxt" style="margin-top:12px">${tr("Ranked across a whole estate, this table usually opens with licence reclaim and refresh policy rather than cloud, because those are the areas nobody was measuring before.")}</p></div>`;
    panel.querySelectorAll('[data-tr]').forEach(a=>a.onclick=e=>{e.preventDefault();startTrace(a.dataset.tr)});
  } else if(k==='cso'){
    renderCSO();
  } else {
    const map={cloud:[tr("Scope 3, cat 1"),tr("Purchased cloud services")],dc:[tr("Scope 2 and Scope 1"),tr("Electricity (dual); gensets, refrigerants")],network:[tr("Scope 3, cat 1"),tr("Carrier and CDN services")],endpoints:[tr("Scope 2 (cat 7 optional)"),tr("Office electricity; optional home-working")],hardware:[tr("Scope 3, cats 2 and 5"),tr("Capital goods; end-of-life via ITAD")],vendors:[tr("Scope 3, cat 1"),tr("Purchased IT services, hybrid method")],saas:[tr("Scope 3, cat 1"),tr("Purchased software services")],ai:[tr("Scope 3, cat 1"),tr("Purchased AI services, estimate")],marketing:[tr("Scope 3, cat 1"),tr("Purchased media services, modelled")]};
    panel.innerHTML=`<div>
      <p class="pk" style="color:${S.hex}">${S.who}</p><h2 class="ptitle">${tr("One calculation, filed in every framework that asks for it")}</h2>
      <p class="ptxt">${tr("Compliance reads the thread as disclosure. Each strand lands on a GHG Protocol scope and category once, and the same assured number fills every framework below. Nobody keeps a second spreadsheet or re-keys figures, and the method and confidence class travel with every figure.")}</p>
      <div style="margin:4px 0 12px"><span class="pill">GHG PROTOCOL SCOPE 1–3</span><span class="pill">ESRS E1</span><span class="pill">BRSR CORE</span><span class="pill">CALIFORNIA SB 253</span><span class="pill">IFRS S2</span><span class="pill">ISAE 3410</span><span class="pill">ISSA 5000</span></div>
      <table class="t"><thead><tr><th>${tr("STRAND")}</th><th>GHG PROTOCOL</th><th>${tr("BOUNDARY")}</th><th>${tr("METHOD DISCLOSED")}</th><th>${tr("CLASS")}</th></tr></thead><tbody>
      ${COLS.map(c=>`<tr><td>${c.t}</td><td class="num">${map[c.id][0]}</td><td>${map[c.id][1]}</td><td style="color:var(--muted)">${c.seats.cmp}</td><td><span class="conf">${c.conf}</span></td></tr>`).join('')}
      </tbody></table></div>`;
  }
}

function renderCSO(){
  const S=SEATS.cso;
  panel.innerHTML=`<div class="pgrid"><div>
   <p class="pk" style="color:${S.hex}">${tr("CSO, scenario planner")}</p><h2 class="ptitle">${tr("The CSO reads the thread as carbon")}</h2>
   <p class="ptxt">${tr("The planner above is this seat. It starts from the same baseline the board signs off, strand by strand, so whatever plan you build there is the real number with your changes applied.")}</p>
   <p style="margin-top:16px"><button class="chip" id="th-open-planner">${tr("Open the planner ↑")}</button></p>
  </div><div><p class="pk">${tr("What the CSO gets from each strand")}</p><div class="seats">${COLS.map(c=>`<div class="seatline"><span class="who">${c.t.toUpperCase()}</span><span>${c.seats.cso}</span></div>`).join('')}</div></div></div>`;
  byId('th-open-planner').onclick=()=>onOpenPlanner&&onOpenPlanner();
}
function renderTrace(tid){
  const T=TRACES[tid],c=COL[T.col];
  const rows=PHASES.map(([id,lab])=>`<li data-ph="${id}"><span class="ph">${lab}</span><span>${T.steps[id]}</span></li>`).join('')+
    SEAT_ORDER.map(k=>`<li data-ph="${k}" class="seat"><span class="ph" style="color:${SEATS[k].hex}">${SEATS[k].who}</span><span>${T.steps[k]}</span></li>`).join('');
  panel.innerHTML=`<div class="pgrid"><div>
    <p class="pk">${tr('Worked example from {source}',{source:c.t})}</p><h2 class="ptitle">${T.t}</h2>
    <p class="ptxt">${tr("This is one record followed from the source system to every seat. The green pulse is the record, and each line on the right lights up as it clears a stage or a gate. You can recompute every figure from the line above it.")}</p>
    <p class="ptxt"><b>${tr("Why it matters:")}</b> ${c.how}</p>
    <p style="margin-top:16px"><button class="chip" id="replay">${tr("↻ Replay")}</button></p>
  </div><div><ul class="receipt" id="rcpt">${rows}</ul></div></div>`;
  byId('replay').onclick=()=>startTrace(tid);
}

/* trace animation */
function startTrace(tid){
  stopAnim();
  state={type:'trace',id:TRACES[tid].col,tid};setClasses();renderTrace(tid);
  const items=[...root.querySelectorAll('#rcpt li')], lit=id=>{items.forEach(li=>li.classList.remove('now'));const li=items.find(l=>l.dataset.ph===id);if(li){li.classList.add('lit','now')}};
  const path=strandEl[TRACES[tid].col], L=path.getTotalLength();
  const thresholds=[['collect',0]].concat(STAGES.map((s,i)=>[s.id,STAGE_X[i]]),GATES.map((g,i)=>[g.id,GATE_X[i]]));
  if(REDUCED){items.forEach(li=>li.classList.add('lit'));return}
  const dot=el('circle',{r:6,fill:'#28A462',class:'dotp'},gDot), halo=el('circle',{r:13,fill:'#28A462','fill-opacity':.22,class:'dotp'},gDot);
  const seatDots=SEAT_ORDER.map(k=>el('circle',{r:5,fill:SEATS[k].hex,class:'dotp',opacity:0},gDot));
  const D1=5200,D2=1300,t0=performance.now();let done=new Set();
  function frame(now){
    const t=now-t0;
    if(t<D1){
      const e=t/D1, p=path.getPointAtLength(e*L);
      dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);halo.setAttribute('cx',p.x);halo.setAttribute('cy',p.y);
      thresholds.forEach(([id,x])=>{if(p.x>=x-2&&!done.has(id)){done.add(id);lit(id)}});
    } else if(t<D1+D2){
      dot.remove();halo.remove();
      const e=(t-D1)/D2, ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;
      SEAT_ORDER.forEach((k,i)=>{const cp=byId('cab-'+k),l=cp.getTotalLength(),p=cp.getPointAtLength(ee*l);seatDots[i].setAttribute('cx',p.x);seatDots[i].setAttribute('cy',p.y);seatDots[i].setAttribute('opacity',1)});
      thresholds.forEach(([id])=>{if(!done.has(id)){done.add(id);lit(id)}});
    } else {
      items.forEach(li=>li.classList.add('lit'));items.forEach(li=>li.classList.remove('now'));
      seatDots.forEach(d=>{d.setAttribute('r',7)});
      anim=null;return;
    }
    anim=requestAnimationFrame(frame);
  }
  lit('collect');anim=requestAnimationFrame(frame);
}
function stopAnim(){if(anim)cancelAnimationFrame(anim);anim=null;gDot.innerHTML=''}

function select(s){
  stopAnim();state=s;setClasses();
  if(s.type==='none')renderNone();
  else if(s.type==='col')renderCol(COL[s.id]);
  else if(s.type==='seat')renderSeat(s.id);
  else if(s.type==='stage')renderStage(STAGES.find(x=>x.id===s.id),'stage');
  else if(s.type==='gate')renderStage(GATES.find(x=>x.id===s.id),'gate');
}
function bindKey(elm,fn){elm.addEventListener('click',fn);elm.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}})}
COLS.forEach(c=>{
  bindKey(nodeEl[c.id],()=>select(state.type==='col'&&state.id===c.id?{type:'none'}:{type:'col',id:c.id}));
  nodeEl[c.id].addEventListener('mouseenter',()=>{if(state.type==='none'){strandEl[c.id].classList.add('on');flowEl[c.id].classList.add('on')}});
  nodeEl[c.id].addEventListener('mouseleave',()=>{if(state.type==='none'){strandEl[c.id].classList.remove('on');flowEl[c.id].classList.remove('on')}});
});
SEAT_ORDER.forEach(k=>bindKey(cardEl[k],()=>select({type:'seat',id:k})));
svg.querySelectorAll('[data-stage]').forEach(g=>bindKey(g,()=>select({type:'stage',id:g.dataset.stage})));
svg.querySelectorAll('[data-gate]').forEach(g=>bindKey(g,()=>select({type:'gate',id:g.dataset.gate})));
root.querySelectorAll('button[data-seat]').forEach(b=>b.onclick=()=>select(b.dataset.seat==='all'?{type:'none'}:{type:'seat',id:b.dataset.seat}));
root.querySelectorAll('button[data-trace]').forEach(b=>b.onclick=()=>startTrace(b.dataset.trace));
const onKey=e=>{if(e.key==='Escape'&&root.contains(document.activeElement))select({type:'none'})};
document.addEventListener('keydown',onKey);
select({type:'none'});
return ()=>{stopAnim();document.removeEventListener('keydown',onKey);[gBg,gStr,gFlow,gGate,gStage,gNode,gCab,gCard,gDot].forEach(g=>g.remove())};
}
