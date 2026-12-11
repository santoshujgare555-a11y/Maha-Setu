/* ===== v2.5: Web3Forms — फॉर्म थेट Admin (संतोष) च्या ईमेलवर =====
   👇 खालील ओळीत Web3Forms Access Key टाका (web3forms.com वरून ईमेलवर आलेली).
   ही key HTML मध्ये उघडी असणेच अपेक्षित आहे (पासवर्ड नाही). key नसेल तर फॉर्म WhatsApp वर पाठवतो. */
const W3F_KEY = 'ea75c5ca-25e2-4ed9-85ae-1f437762a0a9';
const W3F_URL = "https://api.web3forms.com/submit";
const APP_VER = "v3.3";
/* =====================================================================
   महाराष्ट्र प्रॉपर्टी व रोजगार सेतू — v2.7 (client-side; forms → Web3Forms email, WhatsApp fallback)
   DATA: Admin-verified entries are added by hand to these arrays.
   Ship EMPTY — no fake data. Copy the example shape, remove the //.
   ===================================================================== */
let LISTINGS = [];
let LAND_ADS = [];
let SEVA = [];
let TEAM = [
  { role:"founder", name:"संतोष उजगरे", nameEn:"S. R. Ujgare", title:"संस्थापक व प्रशासक", area:"आळंदी देवाची, ता. खेड, जि. पुणे" }
];
let JOBS = [];
let LAND_IMG = {};
let LAND_PLACE_Q = "";
/* ===================================================================== */

const WA_NUM = "917775057917";
const SITE = "महाराष्ट्र प्रॉपर्टी व रोजगार सेतू";
const PTYPES = ["शेतजमीन","प्लॉट","घर","फ्लॅट","रो हाऊस","फार्म हाऊस","दुकान","ऑफिस","हॉटेल","गोडाऊन","औद्योगिक जागा","विकसनासाठी जमीन"];
const UNITS = ["गुंठे","एकर","हेक्टर","चौ.फूट","चौ.मीटर"];
const DISTRICTS = ["अहिल्यानगर (अहमदनगर)","अकोला","अमरावती","बीड","भंडारा","बुलढाणा","चंद्रपूर","छत्रपती संभाजीनगर","धाराशिव","धुळे","गडचिरोली","गोंदिया","हिंगोली","जळगाव","जालना","कोल्हापूर","लातूर","मुंबई शहर","मुंबई उपनगर","नागपूर","नांदेड","नंदुरबार","नाशिक","पालघर","परभणी","पुणे","रायगड","रत्नागिरी","सांगली","सातारा","सिंधुदुर्ग","सोलापूर","ठाणे","वर्धा","वाशिम","यवतमाळ"];
const DIST_EN = {"अहिल्यानगर (अहमदनगर)":"Ahilyanagar","अकोला":"Akola","अमरावती":"Amravati","बीड":"Beed","भंडारा":"Bhandara","बुलढाणा":"Buldhana","चंद्रपूर":"Chandrapur","छत्रपती संभाजीनगर":"Chhatrapati Sambhajinagar","धाराशिव":"Dharashiv","धुळे":"Dhule","गडचिरोली":"Gadchiroli","गोंदिया":"Gondia","हिंगोली":"Hingoli","जळगाव":"Jalgaon","जालना":"Jalna","कोल्हापूर":"Kolhapur","लातूर":"Latur","मुंबई शहर":"Mumbai City","मुंबई उपनगर":"Mumbai Suburban","नागपूर":"Nagpur","नांदेड":"Nanded","नंदुरबार":"Nandurbar","नाशिक":"Nashik","पालघर":"Palghar","परभणी":"Parbhani","पुणे":"Pune","रायगड":"Raigad","रत्नागिरी":"Ratnagiri","सांगली":"Sangli","सातारा":"Satara","सिंधुदुर्ग":"Sindhudurg","सोलापूर":"Solapur","ठाणे":"Thane","वर्धा":"Wardha","वाशिम":"Washim","यवतमाळ":"Yavatmal"};
const TYPE_EN = {"शेतजमीन":"Agricultural Land","प्लॉट":"Plot","घर":"House","फ्लॅट":"Flat","रो हाऊस":"Row House","फार्म हाऊस":"Farm House","दुकान":"Shop","ऑफिस":"Office","हॉटेल":"Hotel","गोडाऊन":"Godown / Warehouse","औद्योगिक जागा":"Industrial Space","विकसनासाठी जमीन":"Land for Development"};
const UNIT_EN = {"गुंठे":"Guntha","एकर":"Acre","हेक्टर":"Hectare","चौ.फूट":"sq.ft","चौ.मीटर":"sq.m"};
const BUSINESSES = ["आर्किटेक्ट","इंजिनिअर","प्लंबर","इलेक्ट्रिशियन","पेंटर","इंटिरियर डिझायनर","सुतार / फर्निचर","गवंडी / मिस्त्री / बांधकाम कामगार","JCB / ट्रॅक्टर / टिपर मालक","ड्रायव्हर / ऑपरेटर (JCB, मशीन)","सिमेंट / स्टील / रेती / खडी विक्रेते","वीटभट्टी / साहित्य पुरवठा","सोलर","बोरवेल","प्रॉपर्टी फोटोग्राफर / व्हिडिओ क्रिएटर","वकील / नोंदणी सेवा (नोटरी, रजिस्ट्री)","जमीन मोजणी","अकाउंटंट","कॉम्प्युटर ऑपरेटर","बँक लोन एजंट / सल्लागार","प्रॉपर्टी एजंट / ब्रोकर","इतर"];
const AGENT_BIZ = "प्रॉपर्टी एजंट / ब्रोकर";
const SEVA_KW = [[/आर्किटेक्ट|architect/i,"आर्किटेक्ट"],[/इंजिनि|इंजिनी|engineer/i,"इंजिनिअर"],[/प्लंबर|plumber/i,"प्लंबर"],[/इलेक्ट्रि|वायरमन|electric/i,"इलेक्ट्रिशियन"],[/पेंटर|रंगकाम|painter/i,"पेंटर"],[/इंटिरि|इंटीरि|interior/i,"इंटिरियर डिझायनर"],[/सुतार|फर्निचर|carpenter|furniture/i,"सुतार / फर्निचर"],[/गवंडी|मिस्त्री|mason/i,"गवंडी / मिस्त्री / बांधकाम कामगार"],[/jcb|जेसीबी|ट्रॅक्टर|टिपर|tractor|tipper/i,"JCB / ट्रॅक्टर / टिपर मालक"],[/सिमेंट|स्टील|रेती|खडी|cement|steel|sand/i,"सिमेंट / स्टील / रेती / खडी विक्रेते"],[/वीट|विट|brick/i,"वीटभट्टी / साहित्य पुरवठा"],[/सोलर|solar/i,"सोलर"],[/बोअर|बोरवेल|बोर\s*वेल|borewell/i,"बोरवेल"],[/फोटोग्राफर|व्हिडिओ|व्हिडीओ|photographer|video/i,"प्रॉपर्टी फोटोग्राफर / व्हिडिओ क्रिएटर"],[/वकील|नोटरी|रजिस्ट्री|lawyer|advocate|notary/i,"वकील / नोंदणी सेवा (नोटरी, रजिस्ट्री)"],[/मोजणी|सर्व्हेअर|सर्वेअर|surveyor/i,"जमीन मोजणी"],[/अकाउंटंट|अकौंटंट|accountant/i,"अकाउंटंट"],[/कॉम्प्युटर|संगणक|computer/i,"कॉम्प्युटर ऑपरेटर"],[/ड्रायव्हर|ड्रायवर|चालक|driver/i,"ड्रायव्हर / ऑपरेटर (JCB, मशीन)"],[/लोन|कर्ज|loan/i,"बँक लोन एजंट / सल्लागार"],[/एजंट|ब्रोकर|दलाल|agent|broker/i,"प्रॉपर्टी एजंट / ब्रोकर"]];
const WORKS = ["बांधकाम कामगार","गवंडी","मिस्त्री","प्लंबर","इलेक्ट्रिशियन","पेंटर","सुतार","ड्रायव्हर (ट्रॅक्टर / JCB / टिपर)","ऑपरेटर (JCB / मशीन)","हेल्पर","ऑफिस / कॉम्प्युटर ऑपरेटर","अकाउंटंट","सुरक्षा रक्षक","शेती काम","इतर"];
const LISTS = {PTYPES,UNITS,DISTRICTS,BUSINESSES,WORKS};
const ADMIN_NOTE = "तुमची माहिती तपासून (Admin पडताळणी) नंतरच यादीत दिसेल.";

/* ---------- helpers ---------- */
const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc = s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DEVA = "०१२३४५६७८९";
const toLatin = s=>String(s||"").replace(/[०-९]/g,d=>DEVA.indexOf(d));
function cleanPhone(v){ let d=toLatin(v).replace(/\D/g,""); if(d.length===12&&d.startsWith("91"))d=d.slice(2); if(d.length===11&&d.startsWith("0"))d=d.slice(1); return d; }
const validPhone = v=>/^[6-9]\d{9}$/.test(cleanPhone(v));
function fmtINR(n){ n=Math.round(Number(n)||0); const s=String(n); if(s.length<=3)return "₹"+s; const last=s.slice(-3); let rest=s.slice(0,-3); rest=rest.replace(/\B(?=(\d{2})+(?!\d))/g,","); return "₹"+rest+","+last; }
function trimNum(x){ return String(Math.round(x*100)/100).replace(/\.0+$/,""); }
function priceWords(n){ n=Number(n)||0; if(n>=1e7)return trimNum(n/1e7)+" कोटी"; if(n>=1e5)return trimNum(n/1e5)+" लाख"; if(n>=1e3)return trimNum(n/1e3)+" हजार"; return String(n); }
function priceWordsEn(n){ n=Number(n)||0; if(n>=1e7)return trimNum(n/1e7)+" Crore"; if(n>=1e5)return trimNum(n/1e5)+" Lakh"; if(n>=1e3)return trimNum(n/1e3)+" Thousand"; return String(n); }
const norm = s=>toLatin(String(s||"")).toLowerCase().replace(/[\s.,\-–()\/]+/g,"");
const has = (hay,needle)=>!needle||norm(hay).includes(norm(needle));
function waLink(text,num=WA_NUM){ return "https://wa.me/"+(num||"")+"?text="+encodeURIComponent(text); }
function openWA(url){ const w=window.open(url,"_blank","noopener"); if(!w){ location.href=url; } }
let toastT; function toast(m){ const t=$("#toast"); t.textContent=m; t.classList.add("on"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("on"),2200); }
async function copyText(txt){ try{ await navigator.clipboard.writeText(txt); }catch(e){ const ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(_){} ta.remove(); } toast("कॉपी झाले ✓"); }
function fillSelect(sel){ const list=LISTS[sel.dataset.opts]||[]; const all=sel.dataset.all; sel.innerHTML=(all?`<option value="">${esc(all)}</option>`:"")+list.map(o=>`<option>${esc(o)}</option>`).join(""); if(sel.dataset.def)sel.value=sel.dataset.def; }
const REF_STORE_KEY = "mahaSetuRef";
const SAVED_STORE_KEY = "mahaSetuSaved";
const DRAFTS_STORE_KEY = "mahaSetuDrafts";
const SITE_URL = (() => { try { return location.origin + location.pathname.replace(/index\.html$/, ""); } catch(e) { return "https://santoshujgare555-a11y.github.io/Maha-Setu/"; } })();
const REF = (() => {
  try {
    const r = (new URLSearchParams(location.search).get("ref") || "").replace(/[^\w\-]/g, "").slice(0, 30);
    if (r) { localStorage.setItem(REF_STORE_KEY, r); return r; }
    return (localStorage.getItem(REF_STORE_KEY) || "").slice(0, 30);
  } catch (e) { return ""; }
})();
function getSavedIds() { try { return JSON.parse(localStorage.getItem(SAVED_STORE_KEY) || "[]"); } catch(e) { return []; } }
function isSaved(id) { return getSavedIds().includes(id); }
function toggleSave(id) {
  let arr = getSavedIds();
  if (arr.includes(id)) { arr = arr.filter(x => x !== id); toast("जतन यादीतून काढले"); }
  else { arr.unshift(id); toast("जतन केले ★ (माझे खाते मध्ये पहा)"); }
  try { localStorage.setItem(SAVED_STORE_KEY, JSON.stringify(arr.slice(0, 100))); } catch(e) {}
  updateAllViews();
}
function shareItemLink(hash, title) {
  const r = REF ? `?ref=${encodeURIComponent(REF)}` : "";
  const url = `${SITE_URL}${r}#${hash}`;
  const text = `🏡 *${SITE}*\n${title}\n👉 पहा: ${url}\nसहकार्यातून समृद्धीकडे 🙏`;
  if (navigator.share) {
    navigator.share({ title: SITE, text, url }).catch(() => openWA("https://wa.me/?text=" + encodeURIComponent(text)));
  } else {
    openWA("https://wa.me/?text=" + encodeURIComponent(text));
  }
}
function favBtn(id) {
  const on = isSaved(id);
  return `<button type="button" class="btn btn-sm btn-fav${on ? " saved" : ""}" data-fav="${esc(id)}">${on ? "★ जतन केले" : "🔖 जतन करा"}</button>`;
}
function shrBtn(hash, title) {
  return `<button type="button" class="btn btn-sm btn-shr" data-shr="${esc(hash)}" data-shrt="${esc(title)}">📤 शेअर</button>`;
}
function mapBtn(place) {
  if (!place) return "";
  const url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place + ", Maharashtra");
  return `<a class="btn btn-sm btn-map" href="${url}" target="_blank" rel="noopener">🗺️ नकाशा</a>`;
}

/* ---------- WhatsApp generic links ---------- */
const WA_TEXTS = {
  contact: `नमस्कार 🙏\n${SITE} बद्दल माहिती हवी आहे.`,
  register: `नमस्कार 🙏\nमला ${SITE} वर नोंदणी करायची आहे.\nनाव: \nगाव / तालुका: \nकाम / व्यवसाय: `,
  coord: `नमस्कार 🙏\nमला ${SITE} साठी क्षेत्र समन्वयक म्हणून काम करायची इच्छा आहे.\nनाव: \nगाव / तालुका: `,
  status: `नमस्कार 🙏\nमी ${SITE} वर नोंद पाठवली होती. तिची स्थिती कळवाल का?\nनाव: \nमोबाईल: `
};
document.addEventListener("click",e=>{ const a=e.target.closest("[data-wa]"); if(!a)return; e.preventDefault(); openWA(waLink(WA_TEXTS[a.dataset.wa]||WA_TEXTS.contact)); });
function setWaHrefs(){ $$("[data-wa]").forEach(a=>a.href=waLink(WA_TEXTS[a.dataset.wa]||WA_TEXTS.contact)); }

/* ---------- empty state ---------- */
function emptyState(kind){
  const go={property:["#post","प्रॉपर्टी नोंदवा"],seva:["#sevareg","माझी सेवा नोंदवा"],jobs:["#job","काम हवे — नोंदणी"]}[kind];
  return `<div class="empty" style="grid-column:1/-1"><div class="e1">पहिल्या नोंदी लवकरच — तुमची नोंद आजच पाठवा</div><p>${ADMIN_NOTE}</p><a class="btn btn-s" href="${go[0]}">${esc(go[1])} →</a></div>`;
}
function noMatch(){ return `<div class="empty" style="grid-column:1/-1"><div class="e1">या शोधासाठी नोंद सापडली नाही</div><p>फिल्टर बदलून पाहा, किंवा तुमची गरज नोंदवा — योग्य नोंद आली की कळवू.</p><a class="btn btn-p" href="#demand">मागणी नोंदवा →</a></div>`; }

/* ---------- cards ---------- */
function repBtn(id,ctype){ return `<a class="btn btn-sm btn-rep" data-report="${esc(id||"")}" href="#complaint?refid=${encodeURIComponent(id||"")}${ctype?"&ctype="+encodeURIComponent(ctype):""}">⚠️ तक्रार</a>`; }
function propCard(p){
  const verified = p.docStatus==="तपासले";
  const msg = `नमस्कार 🙏\nमला ${SITE} वरील या प्रॉपर्टीबद्दल माहिती हवी आहे:\nID: ${p.id}\n${p.type} (${p.mode}) — ${p.village}, ता. ${p.taluka}, जि. ${p.district}\nकिंमत: ${fmtINR(p.price)}\nमाझे नाव: `;
  return `<article class="li"><div class="ph2">${p.photo?`<img src="${esc(p.photo)}" alt="${esc(p.type)} — ${esc(p.village)}" loading="lazy">`:esc(p.type)}</div><div class="bd">
   <div><span class="chip ${isWant(p.mode)?"want":p.mode==="भाडे"?"rent":"sale"}">${esc(p.mode)}</span>${isWant(p.mode)?`<span class="chip want">मागणी</span>`:`<span class="chip ${verified?"ok":"pend"}">कागदपत्र पडताळणी: ${verified?"तपासले":"बाकी"}</span>`}</div>
   <h3>${esc(p.title||p.type)}</h3><div class="pr">${isWant(p.mode)?"बजेट: ":""}${fmtINR(p.price)}${p.mode==="भाडे"||p.mode==="भाड्याने घेणे"?" / महिना":""} <small style="font-size:14px;color:var(--mut)">(${priceWords(p.price)})</small></div>
   <div class="meta">📍 ${esc(p.village)}, ता. ${esc(p.taluka)}, जि. ${esc(p.district)}${p.area?` · 📐 ${esc(p.area)} ${esc(p.unit||"")}`:""}</div>
   ${p.desc?`<div class="meta">${esc(p.desc)}</div>`:""}${p.rera?`<div class="meta rera">🪪 MahaRERA एजंट नोंदणी क्र.: <b>${esc(p.rera)}</b></div>`:""}<div class="meta" style="font-size:12px">ID: ${esc(p.id)}</div>
   <div class="act"><a class="btn btn-w btn-sm" href="${waLink(msg)}" target="_blank" rel="noopener">${WA_ICON} चौकशी करा</a>${mapBtn([p.village,p.taluka,p.district].filter(Boolean).join(", "))}${favBtn(p.id)}${shrBtn("property?q=" + encodeURIComponent(p.id), (p.title || p.type) + " — " + p.village)}${repBtn(p.id)}</div></div></article>`;
}
function sevaCard(s){
  const ph=cleanPhone(s.phone);
  const msg=`नमस्कार 🙏 मी ${SITE} वर तुमची माहिती पाहिली. मला ${s.business} कामासाठी माहिती हवी आहे.\nमाझे नाव: \nगाव: `;
  return `<article class="li"><div class="bd"><span class="chip sale">${esc(s.business)}</span><h3>${esc(s.name)}</h3>
   <div class="meta">📍 ${esc(s.village)}, ता. ${esc(s.taluka)}, जि. ${esc(s.district)}</div>${s.experience?`<div class="meta">अनुभव: ${esc(s.experience)} वर्षे</div>`:""}${s.desc?`<div class="meta">${esc(s.desc)}</div>`:""}${s.rera?`<div class="meta rera">🪪 MahaRERA एजंट नोंदणी क्र.: <b>${esc(s.rera)}</b></div>`:""}
   <div class="act"><a class="btn btn-p btn-sm" href="tel:+91${ph}">📞 कॉल</a><a class="btn btn-w btn-sm" href="${waLink(msg,"91"+ph)}" target="_blank" rel="noopener">${WA_ICON} WhatsApp</a>${favBtn(s.id)}${shrBtn("seva?business=" + encodeURIComponent(s.business), s.business + " — " + s.name)}${repBtn(s.id,"सेवा देणाऱ्याबद्दल तक्रार")}</div></div></article>`;
}
function jobCard(j){
  const msg=`नमस्कार 🙏\n${SITE} वरील या कामाबद्दल माहिती हवी आहे:\nID: ${j.id} — ${j.title}\nमाझे नाव: \nमोबाईल: `;
  return `<article class="li"><div class="bd"><h3>${esc(j.title)}</h3>${j.employer?`<div class="meta">${esc(j.employer)}</div>`:""}
   <div class="meta">📍 ${esc(j.village)}, ता. ${esc(j.taluka)}, जि. ${esc(j.district)}</div>${j.wage?`<div class="pr" style="font-size:17px">${esc(j.wage)}</div>`:""}${j.desc?`<div class="meta">${esc(j.desc)}</div>`:""}
   <div class="act"><a class="btn btn-w btn-sm" href="${waLink(msg)}" target="_blank" rel="noopener">${WA_ICON} चौकशी करा</a>${favBtn(j.id)}${shrBtn("jobs", j.title + " — " + j.village)}${repBtn(j.id)}</div></div></article>`;
}

/* ---------- filters ---------- */
function filterProps(f){
  return LISTINGS.filter(p=>
    (!f.ptype||p.type===f.ptype)&&(!f.mode||p.mode===f.mode)&&(!f.district||p.district===f.district)&&
    has(p.taluka,f.taluka)&&has(p.village,f.village)&&
    (!f.min||Number(p.price)>=Number(f.min))&&(!f.max||Number(p.price)<=Number(f.max))&&
    (!f.q||norm([p.title,p.type,p.mode,p.village,p.taluka,p.district,p.desc,p.id].join(" ")).includes(norm(f.q)))
  );
}
function filterSeva(f){ return SEVA.filter(s=>(!f.business||s.business===f.business)&&(!f.place||norm([s.village,s.taluka,s.district].join(" ")).includes(norm(f.place)))); }
function filterJobs(f){ return JOBS.filter(j=>(!f.q||norm([j.title,j.employer,j.desc].join(" ")).includes(norm(f.q)))&&(!f.place||norm([j.village,j.taluka,j.district].join(" ")).includes(norm(f.place)))); }
const formObj = form=>Object.fromEntries(new FormData(form).entries());
function landPh(n){ n=String(n).replace(/\D/g,"").slice(-10); return {tel:"tel:+91"+n, show:n.slice(0,5)+" "+n.slice(5)}; }
/* v2.2: मूळ पोस्टर (जसेच्या तसे, फक्त आकार लहान) — id नुसार */
/* LAND_IMG populated dynamically from data/listings.json */
function landCard(a){
  const want=a.mode==="मागणी";
  const calls=(a.phones&&a.phones.length)?a.phones.map(n=>{const p=landPh(n);return `<a class="btn btn-p btn-sm" href="${p.tel}">📞 ${p.show}</a>`;}).join(""):`<a class="btn btn-p btn-sm lsetu" href="tel:+917775057917">📞 संपर्क: 77750 57917 (महा सेतू)</a>`;
  return `<article class="li land" data-mode="${esc(a.mode)}" data-id="${esc(a.id)}">${LAND_IMG[a.id]?`<button type="button" class="lpost" data-lid="${esc(a.id)}" aria-label="पोस्टर मोठे पहा"><img src="${LAND_IMG[a.id]}" alt="मूळ जाहिरात पोस्टर — ${esc(a.place)}" loading="lazy" decoding="async"><span class="lzoom">🔍 मोठे पहा</span></button>`:""}<div class="bd">
   <div><span class="chip ${want?"want":"sale"}">${esc(a.mode)}</span></div>
   <h3>${esc(a.what)}</h3>${a.price?`<div class="pr">${esc(a.price)}</div>`:""}
   <div class="meta">📍 ${esc(a.place)}</div>${a.details?`<div class="meta">${esc(a.details)}</div>`:""}${a.facilities?`<div class="meta lfac">सुविधा: ${esc(a.facilities)}</div>`:""}${a.by?`<div class="meta lcon">जाहिरातदार: ${esc(a.by)}</div>`:""}${a.fbby?`<div class="meta lcon">Facebook पोस्ट: ${esc(a.fbby)}</div>`:""}
   ${a.video?`<div class="lvid" style="margin:8px 0 4px"><video controls playsinline preload="metadata" ${LAND_IMG[a.id]?`poster="${LAND_IMG[a.id]}"`:""} src="${esc(a.video)}" style="width:100%;max-height:420px;border-radius:12px;background:#000;display:block"></video></div>`:""}
   <div class="act">${calls}${mapBtn(a.place)}${favBtn(a.id)}${shrBtn("land", a.what + " — " + a.place)}</div>
   <div class="meta lsrc">स्रोत: ${esc(a.src||"सोशल मीडिया (Facebook ग्रुप)")}</div>
   <span class="ltag">सोशल मीडियावरून — खात्री करून व्यवहार करा</span></div></article>`;
}
/* v2.2 पोस्टर लाईटबॉक्स */
let LB_LAST=null;
function openLandLb(id){ const lb=$("#landLb"); if(!lb||!LAND_IMG[id]) return; LB_LAST=document.activeElement; const im=$("#landLbImg"); im.src=LAND_IMG[id]; const a=LAND_ADS.find(x=>x.id===id); im.alt="मूळ जाहिरात पोस्टर"+(a?" — "+a.place:""); lb.hidden=false; document.documentElement.classList.add("lb-open"); $("#landLbX").focus(); }
function closeLandLb(){ const lb=$("#landLb"); if(!lb||lb.hidden) return; lb.hidden=true; $("#landLbImg").removeAttribute("src"); document.documentElement.classList.remove("lb-open"); if(LB_LAST&&LB_LAST.focus) try{LB_LAST.focus();}catch(e){} }
let LAND_MODE="";
function renderLand(){
  const r=LAND_ADS.filter(a=>(!LAND_MODE||a.mode===LAND_MODE)&&(!LAND_PLACE_Q||norm([a.what,a.place,a.details,a.facilities].join(" ")).includes(norm(LAND_PLACE_Q))));
  $$("#landTabs button").forEach(b=>{const on=b.dataset.lmode===LAND_MODE;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");});
  $("#landCount").textContent=`${r.length} जाहिराती`;
  $("#landList").innerHTML=r.map(landCard).join("");
}
function renderProps(){ const f=formObj($("#pFilter")); const r=filterProps(f); $("#pCount").textContent=LISTINGS.length?`${r.length} नोंदी सापडल्या`:""; $("#pResults").innerHTML=!LISTINGS.length?emptyState("property"):(r.length?r.map(propCard).join(""):noMatch()); }
function renderSeva(){ const f=formObj($("#sFilter")); const r=filterSeva(f); $("#sCount").textContent=SEVA.length?`${r.length} व्यावसायिक सापडले`:""; $("#sResults").innerHTML=!SEVA.length?emptyState("seva"):(r.length?r.map(sevaCard).join(""):noMatch()); }
function renderJobs(){ const f=formObj($("#jFilter")); const r=filterJobs(f); $("#jCount").textContent=JOBS.length?`${r.length} संधी सापडल्या`:""; $("#jResults").innerHTML=!JOBS.length?emptyState("jobs"):(r.length?r.map(jobCard).join(""):noMatch()); }

/* ---------- free-text (Marathi) query parser ---------- */
const NUMW = {"एक":1,"दोन":2,"तीन":3,"चार":4,"पाच":5,"सहा":6,"सात":7,"आठ":8,"नऊ":9,"दहा":10,"बारा":12,"पंधरा":15,"वीस":20,"पंचवीस":25,"तीस":30,"पस्तीस":35,"चाळीस":40,"पन्नास":50,"साठ":60,"सत्तर":70,"पंचाहत्तर":75,"ऐंशी":80,"नव्वद":90,"शंभर":100};
const TYPE_KW = [[/रो\s*हाऊस|row\s*house/i,"रो हाऊस"],[/फार्म\s*हाऊस|फार्महाऊस|farm/i,"फार्म हाऊस"],[/प्लॉट|प्लाट|plot/i,"प्लॉट"],[/शेत|जमीन|land|agri/i,"शेतजमीन"],[/फ्लॅट|फ्लॅट|flat|bhk/i,"फ्लॅट"],[/दुकान|गाळा|shop/i,"दुकान"],[/ऑफिस|office/i,"ऑफिस"],[/गोडाऊन|गोदाम|godown|warehouse/i,"गोडाऊन"],[/हॉटेल|hotel/i,"हॉटेल"],[/इंडस्ट्रि|औद्योगिक|industrial/i,"औद्योगिक जागा"],[/घर|बंगला|house|home/i,"घर"]];
const STOP = new Set(["मला","मल","पाहिजे","पाहिजेत","हवा","हवी","हवे","हवंय","आहे","मध्ये","मधे","ला","रुपये","रुपयांपर्यंत","रुपयात","पर्यंत","आत","च्या","चा","ची","चे","साठी","शोधा","शोध","इथे","जवळ","एखादा","एखादी","कुठे","कोणी","द्या","करा","विक्री","विक्रीसाठी","खरेदी","विकत","घ्यायचा","घ्यायचे","भाड्याने","भाडे","भाड्यावर","किंमत","बजेट","लाख","लाखांपर्यंत","लाखात","कोटी","हजार","the","in","for","under","below","upto","rent","sale","buy","rs","₹","आणि","व","किंवा","चांगला","चांगली","स्वस्त","नवीन","जुना","जागा","प्रॉपर्टी","property","नोकरी","काम","job","jobs","सेवा"]);
function parseQuery(text){
  const raw=toLatin(text||"").trim(); const out={ptype:"",mode:"",min:0,max:0,words:[],seva:"",jobs:false,raw};
  for(const [re,t] of TYPE_KW){ if(re.test(raw)){ out.ptype=t; break; } }
  if(/भाड|rent|किरायाने/i.test(raw)) out.mode="भाडे"; else if(/विक्री|विकत|खरेदी|sale|buy/i.test(raw)) out.mode="विक्री";
  if(/नोकरी|काम\s*(हवे|पाहिजे|शोध)|job|रोजगार|कामगार/i.test(raw)) out.jobs=true;
  let sevaRe=null; for(const [r,b] of SEVA_KW){ if(r.test(raw)){ out.seva=b; sevaRe=r; break; } }
  // price: number + unit
  const re=/(\d+(?:\.\d+)?|[\u0900-\u097F]+)\s*(लाख|लाखां|लाखा|lakh|lac|l\b|कोटी|crore|cr\b|हजार|k\b)/gi; let m, prices=[];
  while((m=re.exec(raw))){ let n=parseFloat(m[1]); if(isNaN(n)){ n=NUMW[m[1].replace(/ं$/,"")]||NUMW[m[1]]; } if(!n)continue; const u=m[2].toLowerCase(); const mul=/कोटी|crore|cr/.test(u)?1e7:/हजार|k/.test(u)?1e3:1e5; prices.push({v:n*mul,idx:m.index,end:re.lastIndex}); }
  if(prices.length){ const p=prices[0]; const after=raw.slice(p.end,p.end+14); const before=raw.slice(Math.max(0,p.idx-8),p.idx);
    if(prices.length>1){ out.min=Math.min(prices[0].v,prices[1].v); out.max=Math.max(prices[0].v,prices[1].v); }
    else if(/पासून|पेक्षा\s*जास्त|वर|above|from|min/i.test(after+before)) out.min=p.v; else out.max=p.v; }
  // leftover words → place / free words
  let words=raw.replace(/(\d+(?:\.\d+)?)\s*(लाख\S*|कोटी\S*|हजार\S*|lakh|lac|crore|cr|k)\b/gi," ").split(/[\s,.;:!?।]+/).filter(Boolean);
  words=words.map(w=>w.replace(/(मध्ये|मधील|मधे|मधला|तील|च्या|चा|ची|चे|ला|पर्यंत|पासून)$/,"")).filter(w=>w.length>1);
  out.words=words.filter(w=>!STOP.has(w.toLowerCase())&&!NUMW[w]&&!NUMW[w.replace(/ं$/,"")]&&!TYPE_KW.some(([r])=>r.test(w))&&!/^\d+$/.test(w)&&!/^(लाख|कोटी|हजार|रुपय)/.test(w)&&!/^(भाड|विक्री|खरेदी|नोकरी|काम)/.test(w)&&!(out.seva&&out.seva.includes(w))&&!(sevaRe&&sevaRe.test(w)));
  return out;
}
function runFind(q){
  const P=parseQuery(q); const out=$("#findOut");
  const words=P.words; const match=(hay)=>words.every(w=>norm(hay).includes(norm(w)));
  const only=P.seva?"s":P.jobs?"j":(P.ptype||P.mode||P.max||P.min)?"p":"";
  const props=(only&&only!=="p")?[]:LISTINGS.filter(p=>(!P.ptype||p.type===P.ptype)&&(!P.mode||p.mode===P.mode)&&(!P.min||p.price>=P.min)&&(!P.max||p.price<=P.max)&&match([p.title,p.type,p.village,p.taluka,p.district,p.desc].join(" ")));
  const lands=(only&&only!=="p")?[]:LAND_ADS.filter(a=>(!P.mode||a.mode===P.mode)&&match([a.what,a.place,a.price,a.details,a.facilities,a.by].join(" ")));
  const seva=(only&&only!=="s")?[]:SEVA.filter(s=>(!P.seva||s.business===P.seva)&&match([s.name,s.business,s.village,s.taluka,s.district,s.desc].join(" ")));
  const jobs=(only&&only!=="j")?[]:JOBS.filter(j=>match([j.title,j.employer,j.village,j.taluka,j.district,j.desc].join(" ")));
  const chips=[]; if(P.ptype)chips.push("प्रकार: "+P.ptype); if(P.mode)chips.push("व्यवहार: "+P.mode); if(P.min)chips.push("किमान: "+fmtINR(P.min)); if(P.max)chips.push("कमाल: "+fmtINR(P.max)); if(P.seva)chips.push("व्यवसाय: "+P.seva); if(words.length)chips.push("शब्द / ठिकाण: "+words.join(", "));
  const total=LISTINGS.length+LAND_ADS.length+SEVA.length+JOBS.length;
  let h=q?`<div class="box" id="findChips"><b>तुमचा शोध समजला:</b><div>${chips.length?chips.map(c=>`<span class="chip sale">${esc(c)}</span>`).join(""):'<span class="chip pend">सर्व नोंदी</span>'}</div></div>`:"";
  if(!total){ h+=`<div class="results">${emptyState(P.seva?"seva":P.jobs?"jobs":"property")}</div>`; }
  else { const order=P.seva?["s","l","p","j"]:P.jobs?["j","s","l","p"]:["l","p","s","j"];
    const sec={l:[`जमीन / प्लॉट जाहिराती (${lands.length})`,lands.map(landCard)],p:[`प्रॉपर्टी (${props.length})`,props.map(propCard)],s:[`व्यावसायिक (${seva.length})`,seva.map(sevaCard)],j:[`कामाच्या संधी (${jobs.length})`,jobs.map(jobCard)]};
    let any=false; order.forEach(k=>{ if(sec[k][1].length){ any=true; h+=`<h2 class="bal" style="color:var(--pur);margin:14px 0 8px">${sec[k][0]}</h2><div class="results">${sec[k][1].join("")}</div>`; } });
    if(!any) h+=`<div class="results">${noMatch()}</div>`; }
  out.innerHTML=h;
}

/* ---------- forms (schema → render → validate → WhatsApp) ---------- */
const F = {
  name:{k:"name",l:"तुमचे पूर्ण नाव",s:"नाव",req:1,ph:"उदा. संतोष पाटील"},
  phone:{k:"phone",l:"मोबाईल नंबर",s:"मोबाईल",req:1,type:"tel",ph:"10 अंकी नंबर"},
  village:{k:"village",l:"गाव / शहर",s:"गाव",req:1,ph:"उदा. आळंदी"},
  taluka:{k:"taluka",l:"तालुका",s:"तालुका",req:1,ph:"उदा. खेड"},
  district:{k:"district",l:"जिल्हा",s:"जिल्हा",req:1,type:"select",opts:"DISTRICTS",def:"पुणे"},
  ref:{k:"ref",l:"संदर्भ / माहिती देणाऱ्याचा ID (असल्यास)",s:"संदर्भ",ph:"ऐच्छिक"},
  REra:{k:"rera",l:"MahaRERA एजंट नोंदणी क्रमांक (ऐच्छिक)",s:"MahaRERA एजंट नोंदणी क्र.",ph:"उदा. A5xxxxxxxxxx",full:1,showIf:v=>v.business===AGENT_BIZ,hint:"प्रॉपर्टी एजंट / ब्रोकर म्हणून काम करण्यासाठी MahaRERA नोंदणी आवश्यक असू शकते. क्रमांक असल्यास लिहा — Admin तो MahaRERA च्या अधिकृत वेबसाइटवर तपासेल आणि नंतरच यादीत दाखवेल."}
};
const isWant = m => m==="खरेदी हवी"||m==="भाड्याने घेणे";
const FORMS = {
 post:{title:"प्रॉपर्टी नोंदवा",sub:"जाहिरात द्या — शेतजमीन, प्लॉट, घर, फ्लॅट, दुकान, गोडाऊन — विक्री किंवा भाड्याने",ad:1,photos:1,cls:"",head:"🏠 *नवीन प्रॉपर्टी नोंदणी*",
  notes:[["y","<b>मालकाची संमती आवश्यक.</b> स्वतःची प्रॉपर्टी किंवा मालकाची स्पष्ट परवानगी असलेलीच प्रॉपर्टी नोंदवा. नोंदीवर “कागदपत्र पडताळणी: बाकी” असे दिसेल — या वेबसाइटकडून मालकी हक्काची पडताळणी केली जात नाही."],["p","प्रॉपर्टी दलाली / एजंट म्हणून काम करण्यासाठी MahaRERA नोंदणी आवश्यक असू शकते. कोणतेही कमिशन/शुल्क संबंधित पक्षांनी आधी लेखी ठरवावे."]],
  fields:[{k:"who",l:"तुम्ही कोण?",s:"नोंदवणारा",req:1,type:"seg",opts:["मालक स्वतः","मालकाचा प्रतिनिधी","एजंट / माहिती देणारा"],full:1,showIf:v=>!isWant(v.mode)},
   F.name,F.phone,{k:"mode",l:"व्यवहार",s:"व्यवहार",req:1,type:"seg",opts:["विक्री","भाडे","खरेदी हवी","भाड्याने घेणे"]},
   {k:"ptype",l:"प्रॉपर्टीचा प्रकार",s:"प्रकार",req:1,type:"select",opts:"PTYPES"},F.village,F.taluka,F.district,
   {k:"area",l:"क्षेत्रफळ",s:"क्षेत्रफळ",req:v=>!isWant(v.mode),type:"area"},
   {k:"price",l:"अपेक्षित किंमत / मासिक भाडे / बजेट (₹)",s:"अपेक्षित किंमत",req:1,type:"number",ph:"उदा. 1500000"},
   {k:"gat",l:"गट / सर्वे नंबर (ऐच्छिक)",s:"गट / सर्वे नं.",ph:"उदा. गट नं. 123",showIf:v=>!isWant(v.mode)},
   {k:"docs",l:"7/12 उतारा / कागदपत्रे",s:"कागदपत्रे (नोंदवणाऱ्यानुसार)",type:"seg",opts:["उपलब्ध आहेत","अजून नाहीत","माहित नाही"],full:1,showIf:v=>!isWant(v.mode)},
   {k:"owner",l:"मालकाचे नाव (प्रतिनिधी / एजंट असल्यास आवश्यक)",s:"मालकाचे नाव",ph:"मालकाचे पूर्ण नाव",showIf:v=>!isWant(v.mode)},
   {k:"rera",l:"MahaRERA एजंट नोंदणी क्रमांक (ऐच्छिक)",s:"MahaRERA एजंट नोंदणी क्र.",ph:"उदा. A5xxxxxxxxxx",showIf:v=>!isWant(v.mode)&&v.who==="एजंट / माहिती देणारा",hint:"असल्यास लिहा — Admin तो MahaRERA च्या अधिकृत वेबसाइटवर तपासेल."},
   {k:"desc",l:"अधिक माहिती (रस्ता, पाणी, वीज, NA इ.)",s:"माहिती",type:"textarea",full:1},
   F.ref,
   {k:"consent",l:"मी स्वतः मालक आहे किंवा मालकाची स्पष्ट संमती घेऊनच ही माहिती देत आहे. दिलेली माहिती खरी आहे.",s:"मालकाची संमती",req:1,type:"check",full:1,showIf:v=>!isWant(v.mode)},
   {k:"consent2",l:"मी दिलेली माहिती खरी आहे. योग्य प्रॉपर्टी असल्यास Admin ने मला संपर्क करावा.",s:"संपर्कास संमती",req:1,type:"check",full:1,showIf:v=>isWant(v.mode)}],
  head:v=>isWant(v.mode)?`🔎 *प्रॉपर्टी हवी — ${v.mode}*`:"🏠 *नवीन प्रॉपर्टी नोंदणी*",
  extra:(v)=> (!isWant(v.mode)&&v.who&&v.who!=="मालक स्वतः"&&!v.owner.trim())?{owner:"प्रतिनिधी / एजंट असल्यास मालकाचे नाव आवश्यक"}:null,
  tail:v=>isWant(v.mode)?[]:["कागदपत्र पडताळणी: बाकी","📷 फोटो / व्हिडिओ पुढील मेसेजमध्ये पाठवत आहे."]},
 propmgmt:{title:"🏠 मालमत्ता व्यवस्थापन सेवा",sub:"बाहेरगावी राहता? तुमचे घर / फ्लॅट / दुकान आम्ही सांभाळू — भाडेकरू शोधणे, भाडेकरार, भाडे वसुली, दुरुस्ती",cls:"",head:"🏠 *मालमत्ता व्यवस्थापन — नवीन विनंती*",
  notes:[["y","<b>फक्त मालक किंवा मालकाच्या संमतीने.</b> ही सेवा महा सेतू टीम (Admin) स्थानिक पातळीवर देते. शुल्क व अटी काम सुरू करण्याआधी लेखी ठरवल्या जातील."],["p","भाडेकरार नोंदणीकृत (Leave & License) करणे आणि भाडेकरूची पोलीस पडताळणी करणे कायद्याने आवश्यक आहे. भाडेकरू मिळण्याची हमी दिली जात नाही."]],
  fields:[F.name,F.phone,{k:"livein",l:"तुम्ही सध्या कुठे राहता? (शहर / देश)",s:"मालक सध्या राहतात",ph:"उदा. मुंबई / दुबई"},
   {k:"ptype",l:"मालमत्तेचा प्रकार",s:"प्रकार",req:1,type:"select",opts:"PTYPES"},F.village,F.taluka,F.district,
   {k:"need",l:"कोणती सेवा हवी?",s:"हवी असलेली सेवा",req:1,type:"seg",opts:["भाडेकरू शोधणे","भाडेकरार","भाडे वसुली","दुरुस्ती / देखभाल","सर्व सेवा"],full:1},
   {k:"price",l:"अपेक्षित मासिक भाडे (₹) (ऐच्छिक)",s:"अपेक्षित मासिक भाडे",type:"number",ph:"उदा. 12000"},
   {k:"desc",l:"अधिक माहिती (पत्ता, खोल्या, सध्याची स्थिती)",s:"माहिती",type:"textarea",full:1},F.ref,
   {k:"consent",l:"मी स्वतः मालक आहे किंवा मालकाची स्पष्ट संमती घेऊनच ही विनंती करत आहे. Admin ने मला संपर्क करावा.",s:"मालकाची संमती",req:1,type:"check",full:1}],
  tail:[]},
 sevareg:{title:"माझी सेवा नोंदवा",ad:1,photos:1,sub:"व्यावसायिक प्रोफाइल — आर्किटेक्ट, प्लंबर, JCB, साहित्य विक्रेते, वकील…",cls:"s",head:"🛠️ *व्यावसायिक प्रोफाइल नोंदणी*",
  notes:[["p","नोंदणी मोफत आहे. ग्राहक मिळण्याची किंवा ठरावीक उत्पन्नाची हमी दिली जात नाही."]],
  fields:[F.name,{k:"business",l:"व्यवसाय",s:"व्यवसाय",req:1,type:"select",opts:"BUSINESSES"},{k:"other",l:"व्यवसाय “इतर” असल्यास नाव लिहा",s:"इतर व्यवसाय",showIf:v=>v.business==="इतर"},F.REra,F.phone,F.village,F.taluka,F.district,
   {k:"exp",l:"अनुभव (वर्षे)",s:"अनुभव (वर्षे)",type:"number",ph:"उदा. 5"},{k:"areaServed",l:"कुठे कुठे सेवा देता?",s:"सेवा क्षेत्र",ph:"उदा. आळंदी, चाकण, खेड"},
   {k:"desc",l:"कामाची माहिती",s:"माहिती",type:"textarea",full:1},F.ref,
   {k:"consent",l:"माझे नाव, व्यवसाय, गाव आणि मोबाईल नंबर यादीत सार्वजनिक दाखवण्यास माझी संमती आहे.",s:"नंबर दाखवण्यास संमती",req:1,type:"check",full:1}],
  extra:(v)=>(v.business==="इतर"&&!v.other.trim())?{other:"व्यवसायाचे नाव लिहा"}:null,
  tail:["📷 कामाचे फोटो पुढील मेसेजमध्ये पाठवत आहे."]},
 partner:{title:"व्यावसायिक भागीदार बना",sub:"सेवा भागीदार म्हणून नोंदणी — आपल्या भागातील लोकांना योग्य सेवा मिळवून देण्यासाठी",cls:"",head:"🤝 *व्यावसायिक भागीदार नोंदणी*",
  notes:[["y","<b>भागीदार म्हणजे:</b> नोंदणीकृत सेवा भागीदार. यात कोणतेही उत्पन्न, कमिशन किंवा पैशांचे वचन नाही, आणि कोणतीही फी नाही. भविष्यात कोणती व्यवस्था असेल तर ती आधी स्पष्ट व लेखी सांगितली जाईल."]],
  fields:[F.name,F.phone,{k:"ptype2",l:"भागीदारीचा प्रकार",s:"भागीदारी प्रकार",req:1,type:"seg",opts:["सेवा देणारा व्यावसायिक","साहित्य विक्रेता","गाव प्रतिनिधी (माहिती देणारा)"],full:1},
   {k:"business",l:"व्यवसाय / काम",s:"व्यवसाय",req:1,type:"select",opts:"BUSINESSES"},F.village,F.taluka,F.district,
   F.REra,
   {k:"desc",l:"तुमच्याबद्दल थोडक्यात",s:"माहिती",type:"textarea",full:1},
   {k:"consent",l:"मी दिलेली माहिती खरी आहे. भागीदारीत उत्पन्नाची कोणतीही हमी नाही हे मला मान्य आहे.",s:"अटी मान्य",req:1,type:"check",full:1}],
  tail:[]},
 job:{title:"काम हवे — नोंदणी",ad:1,sub:"बेरोजगार / काम शोधणाऱ्यांसाठी मोफत नोंदणी",cls:"g",head:"👷 *काम शोधणारा — नोंदणी*",
  notes:[["p","नोंदणी मोफत आहे. योग्य काम आले की संपर्क होईल; नोकरीची हमी दिली जात नाही. कोणीही नोकरीसाठी पैसे मागितल्यास <a href='#complaint'>तक्रार करा</a>."]],
  fields:[F.name,F.phone,{k:"age",l:"वय",s:"वय",type:"number",ph:"उदा. 28"},{k:"work",l:"कोणते काम हवे?",s:"काम",req:1,type:"select",opts:"WORKS"},
   {k:"exp",l:"अनुभव",s:"अनुभव",ph:"उदा. 3 वर्षे गवंडी काम"},{k:"edu",l:"शिक्षण",s:"शिक्षण",ph:"ऐच्छिक"},F.village,F.taluka,F.district,
   {k:"wage",l:"अपेक्षित मजुरी / पगार",s:"अपेक्षित मजुरी",ph:"ऐच्छिक"},{k:"avail",l:"कधीपासून उपलब्ध?",s:"उपलब्धता",type:"seg",opts:["लगेच","15 दिवसांत","नंतर"],full:1},
   {k:"consent",l:"माझी माहिती काम देणाऱ्यांना दाखवण्यास माझी संमती आहे.",s:"संमती",req:1,type:"check",full:1}],
  tail:[]},
 demand:{title:"ग्राहकांची मागणी नोंदवा",sub:"प्रॉपर्टी हवी, भाड्याने जागा हवी, कारागीर / सेवा हवी, कामगार हवे",cls:"b",head:"📋 *ग्राहक मागणी*",
  notes:[["p","तुमची गरज नोंदवा. योग्य प्रॉपर्टी / व्यावसायिक उपलब्ध झाल्यास Admin तुम्हाला संपर्क करतील."]],
  fields:[F.name,F.phone,{k:"need",l:"काय हवे आहे?",s:"गरज",req:1,type:"seg",opts:["प्रॉपर्टी खरेदी हवी","भाड्याने घेणे (जागा हवी)","कारागीर / सेवा","कामगार हवे"],full:1},
   {k:"detail",l:"तपशील",s:"तपशील",req:1,type:"textarea",full:1,ph:"उदा. 2 BHK फ्लॅट / 5 गुंठे प्लॉट / घराचे वायरिंग काम"},F.village,F.taluka,F.district,
   {k:"budget",l:"बजेट (₹, ऐच्छिक)",s:"बजेट",ph:"उदा. 10 लाखांपर्यंत"},{k:"when",l:"कधीपर्यंत?",s:"कधीपर्यंत",type:"seg",opts:["लगेच","1 महिन्यात","3 महिन्यात","फक्त चौकशी"],full:1}],
  tail:[]},
 referrer:{title:"माहिती देणारे (Referrer) — नोंदणी",sub:"ओळखीतल्या लोकांची प्रॉपर्टी किंवा सेवांची माहिती मंचावर आणून देणाऱ्यांसाठी मोफत नोंदणी",cls:"g",head:"🤝 *माहिती देणारे (Referrer) — नोंदणी*",
  notes:[["p","नोंदणी मोफत आहे. Admin तुमची नोंद WhatsApp वर ठेवतील; तुम्ही आणलेली प्रॉपर्टी / सेवा नोंदवताना फॉर्ममधील “संदर्भ” जागेत तुमचे नाव लिहा, म्हणजे माहिती कोणी दिली हे स्पष्ट राहील. स्वतंत्र Referrer ID आणि “माझी कमाई” पान <b>(टप्पा 2 मध्ये येणार)</b>."],["y","नोंदणी केल्याने आपोआप कोणतेही उत्पन्न मिळत नाही; उत्पन्नाची हमी नाही. कोणताही मोबदला फक्त व्यवहार प्रत्यक्ष पूर्ण झाल्यावर आणि आधी केलेल्या लेखी करारानुसारच. प्रॉपर्टी दलाली/कमिशनसाठी MahaRERA एजंट नोंदणी आवश्यक असू शकते."]],
  fields:[F.name,F.phone,F.village,F.taluka,F.district,
   {k:"rtype",l:"कोणती माहिती आणू शकता?",s:"माहितीचा प्रकार",req:1,type:"seg",opts:["प्रॉपर्टी","व्यावसायिक / सेवा","दोन्ही"],full:1},
   {k:"area2",l:"कोणत्या गावांतील / भागातील माहिती?",s:"भाग",ph:"उदा. आळंदी, चऱ्होली, मरकळ",full:1},
   {k:"work2",l:"तुमचा सध्याचा व्यवसाय / काम (ऐच्छिक)",s:"सध्याचे काम",ph:"ऐच्छिक"},
   {k:"consent",l:"मी फक्त मालकाच्या / व्यावसायिकाच्या संमतीनेच त्यांची माहिती देईन, आणि खोटी माहिती देणार नाही.",s:"संमती",req:1,type:"check",full:1}],
  tail:[]},
 complaint:{title:"तक्रार नोंदवा",sub:"बनावट प्रॉपर्टी, खोटी कागदपत्रे, दिशाभूल करणारी जाहिरात किंवा इतर तक्रार",cls:"r",head:"⚠️ *तक्रार*",
  notes:[["r","तुमची तक्रार Admin च्या ईमेलवर जाईल (अडचण आल्यास WhatsApp पर्याय). संबंधित नोंद तपासून गरज असल्यास यादीतून काढली जाईल. फसवणूक झाली असल्यास पोलिसांकडेही तक्रार करा."]],
  fields:[F.name,F.phone,{k:"ctype",l:"तक्रारीचा प्रकार",s:"प्रकार",req:1,type:"select",opts:["बनावट प्रॉपर्टी","खोटी कागदपत्रे","दिशाभूल करणारी जाहिरात","सेवा देणाऱ्याबद्दल तक्रार","नोकरीसाठी पैसे मागितले","माझी माहिती संमतीशिवाय दाखवली","इतर"]},
   {k:"refid",l:"संबंधित नोंदीचा ID (असल्यास)",s:"नोंद ID",ph:"उदा. P-0001"},{k:"detail",l:"तक्रारीचा तपशील",s:"तपशील",req:1,type:"textarea",full:1}],
  tail:[]},
 contact:{title:"संपर्क / चौकशी",sub:"प्रश्न, सूचना किंवा चौकशी — थेट महा सेतू टीमकडे",cls:"g",head:"💬 *संपर्क / चौकशी*",back:["#home","← मुख्यपृष्ठ"],
  notes:[["p","तुमचा प्रश्न थेट Admin कडे पोहोचतो. उत्तर फोन / WhatsApp वर दिले जाईल."]],
  fields:[F.name,F.phone,{k:"topic",l:"विषय",s:"विषय",req:1,type:"select",opts:["प्रॉपर्टी","काम / नोकरी","सेवा / व्यावसायिक","जाहिरात / वेबसाइट","इतर"]},
   {k:"village",l:"गाव (ऐच्छिक)",s:"गाव",ph:"उदा. आळंदी"},
   {k:"msg",l:"तुमचा प्रश्न / संदेश",s:"संदेश",req:1,type:"textarea",full:1,ph:"उदा. आळंदी परिसरात 2 गुंठे प्लॉट उपलब्ध आहे का?"}],
  tail:[]}
};
/* v2.5: ईमेल विषयासाठी प्रकार (category) */
const W3CAT = {
  post:v=>["प्रॉपर्टी",v.ptype,v.mode].filter(Boolean).join(" · "),
  propmgmt:v=>[v.need,v.ptype].filter(Boolean).join(" · "),
  sevareg:v=>["सेवा",v.business==="इतर"&&v.other?v.other:v.business].filter(Boolean).join(" · "),
  job:v=>["काम हवे",v.work].filter(Boolean).join(" · "),
  partner:v=>["भागीदार",v.ptype2].filter(Boolean).join(" · "),
  demand:v=>["मागणी",v.need].filter(Boolean).join(" · "),
  referrer:()=>"Referrer नोंदणी",
  complaint:v=>["तक्रार",v.ctype].filter(Boolean).join(" · "),
  contact:v=>["चौकशी",v.topic].filter(Boolean).join(" · ")
};
function fieldHTML(f,pre){
  const id="f_"+f.k, rq=f.req===1?' <span class="req">*</span>':typeof f.req==="function"?' <span class="req rqd">*</span>':"", full=f.full?" full":"";
  const opts=Array.isArray(f.opts)?f.opts:(LISTS[f.opts]||[]);
  const val=pre[f.k]!=null?pre[f.k]:(f.k==="ref"?REF:"");
  if(f.type==="seg") return `<div class="f${full}" data-k="${f.k}" data-wrap="${f.k}" role="radiogroup" aria-label="${esc(f.l)}"><span class="f" style="font-weight:600;color:var(--pur-d);font-size:14px">${esc(f.l)}${rq}</span><div class="seg">${opts.map(o=>`<label><input type="radio" name="${f.k}" value="${esc(o)}"${val===o?" checked":""}><span>${esc(o)}</span></label>`).join("")}</div><span class="err" id="e_${f.k}"></span></div>`;
  if(f.type==="check") return `<div class="full" data-wrap="${f.k}"><label class="chk" data-k="${f.k}"><input type="checkbox" name="${f.k}" value="होय" id="${id}"><span>${esc(f.l)}${rq}</span></label><span class="err" id="e_${f.k}"></span></div>`;
  let ctl;
  if(f.type==="select") ctl=`<select class="inp" name="${f.k}" id="${id}"><option value="">— निवडा —</option>${opts.map(o=>`<option${(val||f.def)===o?" selected":""}>${esc(o)}</option>`).join("")}</select>`;
  else if(f.type==="textarea") ctl=`<textarea class="inp" name="${f.k}" id="${id}" placeholder="${esc(f.ph||"")}">${esc(val)}</textarea>`;
  else if(f.type==="area") ctl=`<span class="row2"><input class="inp" name="area" id="${id}" type="number" inputmode="decimal" min="0" step="any" placeholder="उदा. 5"><select class="inp" name="unit" aria-label="एकक">${UNITS.map(u=>`<option>${u}</option>`).join("")}</select></span>`;
  else ctl=`<input class="inp" name="${f.k}" id="${id}" ${f.type==="tel"?'type="tel" inputmode="numeric" maxlength="16" autocomplete="tel"':f.type==="number"?'type="number" inputmode="numeric" min="0" step="any"':'type="text"'} placeholder="${esc(f.ph||"")}" value="${esc(val)}">`;
  return `<label class="f${full}" for="${id}" data-k="${f.k}" data-wrap="${f.k}">${esc(f.l)}${rq}${ctl}${f.hint?`<small class="hint">${esc(f.hint)}</small>`:""}<span class="err" id="e_${f.k}"></span></label>`;
}
let curForm=null;
function formVals(key,form){ const S=FORMS[key], fd=new FormData(form), v={}; S.fields.forEach(f=>{ v[f.k]=(fd.get(f.k)||"").toString().trim(); }); v.unit=(fd.get("unit")||"").toString(); return v; }
const isShown=(f,v)=>!f.showIf||!!f.showIf(v);
const isReq=(f,v)=>typeof f.req==="function"?!!f.req(v):!!f.req;
function applyShow(key,form){
  const S=FORMS[key]; if(!S||!form)return; const v=formVals(key,form);
  S.fields.forEach(f=>{ const w=form.querySelector(`[data-wrap="${f.k}"]`); if(!w)return; const on=isShown(f,v); w.hidden=!on;
    const r=w.querySelector(".rqd"); if(r)r.hidden=!isReq(f,v); if(!on){ const er=$("#e_"+f.k); if(er)er.textContent=""; w.querySelectorAll(".bad").forEach(x=>x.classList.remove("bad")); w.classList.remove("bad"); } });
  if(key==="post"){ const pw=form.querySelector('[data-wrap="price"]'); if(pw&&pw.firstChild&&pw.firstChild.nodeType===3) pw.firstChild.textContent=isWant(v.mode)?"बजेट (₹) ":v.mode==="भाडे"?"मासिक भाडे (₹) ":"अपेक्षित किंमत (₹) "; }
}
function w3fReady(){ return typeof W3F_KEY==="string" && W3F_KEY!=="PASTE_WEB3FORMS_KEY" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(W3F_KEY.trim()); }
function adWord(key){ return FORMS[key]&&FORMS[key].ad?"जाहिरात":"माहिती"; }
/* v2.5: जाहिरातीचे छोटे शीर्षक (फोटो मेसेज व ईमेल विषयासाठी) */
function adTitle(key,v){ const cat=W3CAT[key]?W3CAT[key](v):FORMS[key].title; return [cat,v.village,v.name].filter(Boolean).join(" — "); }
function photoLink(key,v){ return waLink(`नमस्कार, ${SITE} — "${adTitle(key,v)}" या ${FORMS[key].ad?"जाहिरातीचे":"नोंदणीचे"} फोटो पाठवत आहे 📷`); }
function renderForm(key,pre){
  const S=FORMS[key]; curForm=key; const W=adWord(key), ready=w3fReady(); const back=S.back||["#register","← नोंदणी पर्याय"];
  const hasLoc=S.fields.some(f=>f.k==="district"||f.k==="taluka"||f.k==="village");
  const pinBox=hasLoc?`<div class="pin-box"><div class="pin-row"><label class="f" style="margin:0;flex:1">📮 पिनकोड टाकून गाव/तालुका/जिल्हा आपोआप भरा (ऐच्छिक)<input class="inp" id="pinLookup" type="text" inputmode="numeric" maxlength="6" placeholder="उदा. 412105"></label><span id="pinMsg" class="small" style="margin:0"></span></div><div class="pin-chips" id="pinChips"></div></div>`:"";
  $("#formView").innerHTML=`<a class="back" href="${back[0]}">${back[1]}</a><div class="ph ${S.cls}"><h1>${esc(S.title)}</h1><p>${esc(S.sub)}</p></div>
   <div class="note g"><b>${ADMIN_NOTE}</b> ${ready?`“${W} पाठवा” दाबल्यावर ही माहिती थेट महा सेतू Admin च्या ईमेलवर पोहोचते.`:`“WhatsApp वर पाठवा” दाबल्यावर ही माहिती तयार मेसेजच्या रूपात तुमच्या WhatsApp मध्ये उघडेल; तिथे “Send” दाबा.`}</div>
   ${S.notes.map(([c,t])=>`<div class="note ${c}">${t}</div>`).join("")}
   <form class="box" id="theForm" novalidate data-form="${key}">${pinBox}<div class="fgrid">${S.fields.map(f=>fieldHTML(f,pre)).join("")}</div>
   <label class="hp" aria-hidden="true">Bot check<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label>
   ${S.photos?`<div class="note p w3photo" id="photoNote"><span>📷 <b>फोटो WhatsApp वर पाठवा</b> — फॉर्ममध्ये फोटो जोडता येत नाहीत.</span><a class="btn btn-w btn-sm" id="photoLink" href="${photoLink(key,{})}" target="_blank" rel="noopener">${WA_ICON} फोटो पाठवा (+91 77750 57917)</a></div>`:""}
   <p class="w3pre" id="w3pre">🔍 ${S.ad||key==="partner"||key==="referrer"?`तुमची ${W} तपासणीसाठी महा सेतू टीमकडे जाईल; मंजुरीनंतर प्रसिद्ध होईल.`:"तुमची माहिती थेट महा सेतू टीमकडे जाईल; Admin तपासून तुम्हाला संपर्क करतील."}</p>
   <div class="sendrow"><button class="btn ${ready?"btn-p":"btn-w"}" type="submit" id="w3Submit">${ready?`📨 ${W} पाठवा`:`${WA_ICON} WhatsApp वर पाठवा`}</button><span style="font-size:13px;color:var(--mut)"><span class="req" style="color:#d22">*</span> आवश्यक माहिती</span></div></form>
   <div class="w3ok" id="w3ok" hidden role="status" aria-live="polite"></div>
   <div class="w3err" id="w3err" hidden role="alert"></div>
   <div class="box" id="sentBox" hidden><h2 id="sentH">मेसेज तयार ✓</h2><p id="sentP">WhatsApp उघडले नसेल तर खालील बटण दाबा. Admin पडताळणीनंतरच नोंद यादीत दिसेल.</p><div class="preview" id="msgPreview"></div><div class="sendrow"><a class="btn btn-w" id="sentLink" href="#" target="_blank" rel="noopener">${WA_ICON} WhatsApp वर पाठवा</a><button class="btn btn-o btn-sm" type="button" id="copyMsg">मेसेज कॉपी करा</button></div></div>`;
  $("#theForm").addEventListener("submit",submitForm);
  if(hasLoc) setupPincodeLookup($("#theForm"));
  const upd=()=>{ applyShow(key,$("#theForm")); const pl=$("#photoLink"); if(pl) pl.href=photoLink(key,formVals(key,$("#theForm"))); };
  ["input","change"].forEach(ev=>$("#theForm").addEventListener(ev,upd)); upd();
  $("#theForm").addEventListener("input",e=>{ const w=e.target.closest("[data-k]"); if(w){ w.querySelectorAll(".bad").forEach(x=>x.classList.remove("bad")); w.classList.remove("bad"); const er=$("#e_"+w.dataset.k); if(er)er.textContent=""; }});
}
function validateForm(key,form){
  const S=FORMS[key], v=formVals(key,form), errs={};
  S.fields.forEach(f=>{ if(!isShown(f,v)) v[f.k]=""; });
  S.fields.forEach(f=>{
    if(!isShown(f,v)) return;
    const x=v[f.k];
    if(isReq(f,v)&&!x){ errs[f.k]= f.type==="check"?"हा बॉक्स निवडणे आवश्यक आहे": f.type==="seg"||f.type==="select"?"कृपया एक पर्याय निवडा":"ही माहिती आवश्यक आहे"; return; }
    if(f.type==="tel"&&x&&!validPhone(x)) errs[f.k]="योग्य 10 अंकी मोबाईल नंबर लिहा (6/7/8/9 ने सुरू)";
    if((f.type==="number"||f.type==="area")&&x&&!(Number(x)>0)) errs[f.k]="योग्य संख्या लिहा";
  });
  if(S.extra){ const e=S.extra(v); if(e)Object.assign(errs,e); }
  return {v,errs};
}
/* v2.5: एकाच ठिकाणी सर्व भरलेली माहिती [लेबल, मूल्य] — WhatsApp मेसेज व ईमेल दोन्हीसाठी */
function msgPairs(key,v){
  const S=FORMS[key]; const want=key==="post"&&isWant(v.mode); const P=[];
  S.fields.forEach(f=>{ if(f.type==="check")return; if(!isShown(f,v))return; let x=v[f.k]; if(!x)return;
    if(f.type==="tel")x=cleanPhone(x);
    if(f.k==="area")x=`${x} ${v.unit}`;
    if(f.k==="price"||(f.k==="budget"&&/^\d+$/.test(x)))x=`${fmtINR(x)} (${priceWords(x)})${f.k==="price"&&(v.mode==="भाडे"||v.mode==="भाड्याने घेणे")?" / महिना":""}`;
    if(f.k==="exp"&&key==="sevareg")x=`${x} वर्षे`;
    P.push([f.k==="price"&&want?"बजेट":f.k==="price"&&v.mode==="भाडे"?"मासिक भाडे":f.s, x]); });
  return P;
}
function buildMessage(key,v){
  const S=FORMS[key]; const L=[`*${SITE}*`,typeof S.head==="function"?S.head(v):S.head,""];
  msgPairs(key,v).forEach(([l,x])=>L.push(`${l}: ${x}`));
  S.fields.filter(f=>f.type==="check"&&isShown(f,v)).forEach(c=>L.push(`✅ ${c.s}: होय`));
  (typeof S.tail==="function"?S.tail(v):(S.tail||[])).forEach(t=>L.push(t));
  L.push("", `ℹ️ ${ADMIN_NOTE}`);
  return L.join("\n");
}
/* v2.5: Web3Forms */
function w3fSubject(key,v){ const S=FORMS[key], cat=W3CAT[key]?W3CAT[key](v):S.title;
  return S.ad?`महा सेतू: नवीन जाहिरात — ${cat} — ${v.name}`:`महा सेतू: ${S.title} — ${cat} — ${v.name}`; }
function refStamp(d){ d=d||new Date(); const p=n=>String(n).padStart(2,"0");
  const id=`MS-${String(d.getFullYear()).slice(2)}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  let t; try{ t=d.toLocaleString("mr-IN",{day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit"}); }catch(e){ t=d.toString(); }
  return {id,time:t}; }
function w3fPayload(key,v,ref){
  const S=FORMS[key];
  const p={access_key:W3F_KEY, subject:w3fSubject(key,v), from_name:"महा सेतू वेबसाइट", botcheck:false, "फॉर्म":S.title};
  msgPairs(key,v).forEach(([l,x])=>{ p[l]=x; });
  S.fields.filter(f=>f.type==="check"&&isShown(f,v)).forEach(c=>{ p[c.s]="होय"; });
  if(S.photos) p["फोटो"]="फॉर्मसोबत फोटो नाहीत — WhatsApp (+91 77750 57917) वर स्वतंत्र येतील";
  if(key==="post"&&!isWant(v.mode)) p["कागदपत्र पडताळणी"]="बाकी";
  p["संदर्भ क्रमांक"]=ref.id; p["वेळ"]=ref.time; p["पान"]=location.href.split("#")[0]+"#"+key; p["आवृत्ती"]=APP_VER;
  return p;
}
function w3Hide(){ ["#w3ok","#w3err","#sentBox"].forEach(q=>{ const e=$(q); if(e)e.hidden=true; }); }
function showSuccess(key,v,ref){
  const W=adWord(key), S=FORMS[key]; w3Hide(); $("#theForm").hidden=true; const pn=$("#photoNote"); 
  const ok=$("#w3ok");
  ok.innerHTML=`<h2>✅ ${W} मिळाली! आम्ही लवकरच संपर्क करू</h2>
   <p>तुमची ${W} महा सेतू टीमकडे पोहोचली आहे. ${S.ad?"तपासणी व मंजुरीनंतरच ती प्रसिद्ध होईल.":"Admin तपासून तुम्हाला संपर्क करतील."}</p>
   <div class="w3ref">संदर्भ क्रमांक: <b id="w3RefId">${esc(ref.id)}</b><br>वेळ: <b id="w3RefTime">${esc(ref.time)}</b></div>
   ${S.photos?`<div class="w3photo"><span>📷 फोटो असतील तर आता WhatsApp वर पाठवा:</span><a class="btn btn-w btn-sm" id="okPhoto" href="${photoLink(key,v)}" target="_blank" rel="noopener">${WA_ICON} फोटो पाठवा</a></div>`:""}
   <div class="sendrow"><button class="btn btn-o btn-sm" type="button" id="w3Again">नवीन ${W} भरा</button><a class="btn btn-o btn-sm" href="#home">मुख्यपृष्ठ</a></div>`;
  ok.hidden=false; if(pn) pn.hidden=true;
  $("#w3Again").onclick=()=>renderForm(key,{});
  window.__w3State="sent"; ok.scrollIntoView({behavior:"smooth",block:"start"});
}
const W3ERR={
  setup:"ईमेलने पाठवण्याची सोय अजून सुरू झालेली नाही, म्हणून तुमची माहिती अजून कुठेही पाठवली गेलेली नाही. खालील “WhatsApp वर पाठवा” बटण दाबा — सर्व माहिती तयार मेसेजमध्ये आहे; WhatsApp मध्ये “Send” दाबा.",
  offline:"इंटरनेट बंद दिसत आहे — तुमची {W} पाठवली गेलेली नाही. इंटरनेट सुरू करून “पुन्हा प्रयत्न करा” दाबा, किंवा खालील “WhatsApp वर पाठवा” बटण वापरा.",
  network:"सर्व्हरशी संपर्क होऊ शकला नाही — तुमची {W} पाठवली गेलेली नाही. पुन्हा प्रयत्न करा, किंवा खालील “WhatsApp वर पाठवा” बटण वापरा.",
  server:"{W} पाठवताना अडचण आली — ती पाठवली गेलेली नाही. पुन्हा प्रयत्न करा, किंवा खालील “WhatsApp वर पाठवा” बटण वापरा."
};
function showFallback(key,msg,url,kind,detail){
  const W=adWord(key); w3Hide();
  const er=$("#w3err");
  er.innerHTML=`<h2>${kind==="setup"?"📲 WhatsApp वर पाठवा":`❌ ${W} पाठवता आली नाही`}</h2><p>${W3ERR[kind].replace(/\{W\}/g,W)}</p>${detail?`<p class="w3ref">तपशील: ${esc(detail)}</p>`:""}
   <div class="sendrow"><a class="btn btn-w" id="fbWa" href="${url}" target="_blank" rel="noopener">${WA_ICON} WhatsApp वर पाठवा</a>${kind!=="setup"?`<button class="btn btn-o btn-sm" type="button" id="w3Retry">पुन्हा प्रयत्न करा</button>`:""}</div>`;
  er.className=kind==="setup"?"note y":"w3err"; er.hidden=false;
  $("#msgPreview").textContent=msg; $("#sentLink").href=url; $("#sentBox").hidden=false;
  if(kind!=="setup"){ $("#sentH").textContent="तयार मेसेज (WhatsApp साठी)"; $("#sentP").textContent="“WhatsApp वर पाठवा” दाबल्यावर हा मेसेज Admin (+91 77750 57917) च्या WhatsApp वर उघडेल; तिथे “Send” दाबा."; }
  $("#copyMsg").onclick=()=>copyText(msg);
  const r=$("#w3Retry"); if(r) r.onclick=()=>{ const f=$("#theForm"); if(f) f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event("submit",{cancelable:true})); };
  window.__lastWA=url; window.__w3State="fallback:"+kind;
  er.scrollIntoView({behavior:"smooth",block:"start"});
}
async function submitForm(e){
  e.preventDefault(); const form=e.target, key=form.dataset.form;
  if(form.dataset.busy==="1") return;
  $$(".bad",form).forEach(x=>x.classList.remove("bad")); $$(".err",form).forEach(x=>x.textContent="");
  const {v,errs}=validateForm(key,form); const keys=Object.keys(errs);
  if(keys.length){ keys.forEach(k=>{ const w=form.querySelector(`[data-k="${k}"]`); const er=$("#e_"+k); if(er)er.textContent=errs[k]; if(w){ const c=w.querySelector(".inp"); (c||w).classList.add("bad"); if(w.classList.contains("chk"))w.classList.add("bad"); } });
    const first=form.querySelector(`[data-k="${keys[0]}"]`); if(first){ first.scrollIntoView({behavior:"smooth",block:"center"}); const c=first.querySelector("input,select,textarea"); if(c)setTimeout(()=>c.focus({preventScroll:true}),300); }
    toast("कृपया लाल रंगातील माहिती तपासा"); return; }
  const msg=buildMessage(key,v), url=waLink(msg);
  window.__lastWA=url;
  const hp=form.querySelector('[name="botcheck"]');
  if(hp&&hp.checked){ window.__w3State="bot"; return; }           /* honeypot: बॉट — काहीही पाठवू नका */
  if(!w3fReady()){ showFallback(key,msg,url,"setup"); openWA(url); return; }   /* key नाही → थेट WhatsApp (ईमेल गेल्याचे भासवू नका) */
  if(navigator.onLine===false){ showFallback(key,msg,url,"offline"); return; }
  const ref=refStamp(), btn=$("#w3Submit"), label=btn?btn.innerHTML:"";
  form.dataset.busy="1"; if(btn){ btn.disabled=true; btn.textContent="पाठवत आहे…"; }
  let ctl=null, timer=null;
  try{
    if(window.AbortController){ ctl=new AbortController(); timer=setTimeout(()=>ctl.abort(),20000); }
    const res=await fetch(W3F_URL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(w3fPayload(key,v,ref)),signal:ctl?ctl.signal:undefined});
    let j=null; try{ j=await res.json(); }catch(_){}
    const okRes=res.ok&&j&&(j.success===true||j.success==="true");
    if(okRes) showSuccess(key,v,ref);
    else { const m=j&&(j.message||(j.body&&j.body.message)); showFallback(key,msg,url,"server",`त्रुटी ${res.status}${m?" — "+String(m).slice(0,140):""}`); }
  }catch(err){
    showFallback(key,msg,url,navigator.onLine===false?"offline":"network");
  }finally{
    if(timer)clearTimeout(timer); form.dataset.busy="";
    if(btn){ btn.disabled=false; btn.innerHTML=label; }
  }
}

/* ---------- AI templates (not AI: offline generators) ---------- */
let AI=null, variant=0;
function aiRead(){ const fd=new FormData($("#aiForm")); const v={}; for(const [k,x] of fd.entries())v[k]=x.toString().trim(); return v; }
function placeMr(v){ return [v.village, v.taluka?("ता. "+v.taluka):"", v.district?("जि. "+v.district.replace(/ \(.*\)/,"")):""].filter(Boolean).join(", "); }
function placeEn(v){ return [v.placeEn||[v.village,v.taluka].filter(Boolean).join(", "), DIST_EN[v.district]?("Dist. "+DIST_EN[v.district]):""].filter(Boolean).join(", "); }
function feats(v){ return (v.features||"").split(/[,،;\n]+/).map(s=>s.trim()).filter(Boolean).slice(0,6); }
function genAdMr(v,n){
  const sale=v.mode!=="भाडे", pl=placeMr(v), ar=v.area?`${v.area} ${v.unit}`:"", pr=`${fmtINR(v.price)} (${priceWords(v.price)})${sale?"":" / महिना"}`, F=feats(v);
  const fl=F.length?F.map(x=>"✔️ "+x).join("\n"):"";
  const A=[
   `🏡 *${sale?"विक्रीसाठी":"भाड्याने देणे आहे"}: ${v.ptype}*\n\n📍 ठिकाण: ${pl}\n${ar?`📐 क्षेत्रफळ: ${ar}\n`:""}💰 ${sale?"अपेक्षित किंमत":"मासिक भाडे"}: ${pr}\n${fl?`\n${fl}\n`:""}\n📞 संपर्क: ${v.name} – ${cleanPhone(v.phone)}\n\nटीप: कागदपत्रांची पडताळणी खरेदीदाराने स्वतः करावी.`,
   `📢 *सुवर्णसंधी!* ${v.village} येथे ${ar?ar+" ":""}${v.ptype} ${sale?"विक्रीसाठी उपलब्ध":"भाड्याने उपलब्ध"}.\n\n${F.length?"वैशिष्ट्ये: "+F.join(", ")+"\n":""}${sale?"किंमत":"भाडे"}: ${pr}\nठिकाण: ${pl}\n\nप्रत्यक्ष पाहणीसाठी आजच संपर्क करा:\n${v.name} 📞 ${cleanPhone(v.phone)}\n\n(व्यवहारापूर्वी कागदपत्रे स्वतः तपासा.)`,
   `${v.ptype} — ${sale?"विक्री":"भाडे"}\n${pl}\n${ar?ar+" | ":""}${pr}\n${F.length?F.join(" • ")+"\n":""}संपर्क: ${v.name}, ${cleanPhone(v.phone)}\n#${(v.village||"").replace(/\s+/g,"")} #${(v.ptype||"").replace(/\s+/g,"")} #प्रॉपर्टी`];
  return A[n%A.length];
}
function genAdEn(v,n){
  const sale=v.mode!=="भाडे", t=TYPE_EN[v.ptype]||v.ptype, pl=placeEn(v), ar=v.area?`${v.area} ${UNIT_EN[v.unit]||v.unit}`:"", pr=`${fmtINR(v.price)} (${priceWordsEn(v.price)})${sale?"":" per month"}`, F=feats(v);
  const A=[
   `🏡 *${t} ${sale?"for Sale":"for Rent"}*\n\n📍 Location: ${pl}\n${ar?`📐 Area: ${ar}\n`:""}💰 ${sale?"Expected price":"Monthly rent"}: ${pr}\n${F.length?"\nHighlights: "+F.join(", ")+"\n":""}\n📞 Contact: ${v.name} – ${cleanPhone(v.phone)}\n\nNote: Buyers should verify all documents independently.`,
   `📢 Great opportunity! ${ar?ar+" ":""}${t} available ${sale?"for sale":"on rent"} at ${pl}.\n${F.length?"Highlights: "+F.join(", ")+"\n":""}${sale?"Price":"Rent"}: ${pr}\nCall ${v.name} for a site visit: ${cleanPhone(v.phone)}\n(Please verify documents before any deal.)`,
   `${t} | ${sale?"Sale":"Rent"} | ${pl}\n${ar?ar+" | ":""}${pr}\n${F.length?F.join(" • ")+"\n":""}Contact: ${v.name}, ${cleanPhone(v.phone)}`];
  return A[n%A.length];
}
function genWa(v){
  const sale=v.mode!=="भाडे";
  return `नमस्कार 🙏\n${placeMr(v)} येथे ${v.area?v.area+" "+v.unit+" ":""}${v.ptype} ${sale?"विक्रीसाठी":"भाड्याने देण्यासाठी"} उपलब्ध आहे.\n${sale?"अपेक्षित किंमत":"मासिक भाडे"}: ${fmtINR(v.price)} (${priceWords(v.price)})${feats(v).length?"\nवैशिष्ट्ये: "+feats(v).join(", "):""}\n\nअधिक माहिती / पाहणीसाठी संपर्क:\n${v.name} – ${cleanPhone(v.phone)}\n\n– ${SITE}`;
}
const REPLIES = [
 ["किंमत विचारली",(v,c)=>`नमस्कार ${c||"[नाव]"} 🙏\n${v.ptype||"[प्रकार]"} (${v.village||"[गाव]"}) ची ${v.mode==="भाडे"?"मासिक भाडे":"अपेक्षित किंमत"} ${v.price?fmtINR(v.price):"[किंमत]"} आहे. प्रत्यक्ष पाहणीसाठी तुम्हाला केव्हा सोयीचे आहे ते कळवा.\n– ${v.name||"[तुमचे नाव]"}`],
 ["पाहणीसाठी वेळ",(v,c)=>`नमस्कार ${c||"[नाव]"} 🙏\nपाहणीसाठी तुम्ही [दिवस] रोजी [वेळ] दरम्यान ${v.village||"[गाव]"} येथे येऊ शकता. येण्यापूर्वी एकदा फोन करा: ${v.phone?cleanPhone(v.phone):"[मोबाईल]"}.\n– ${v.name||"[तुमचे नाव]"}`],
 ["कागदपत्रे विचारली",(v,c)=>`नमस्कार ${c||"[नाव]"} 🙏\n7/12 उतारा व इतर कागदपत्रांच्या प्रती पाहणीच्या वेळी दाखवतो. व्यवहारापूर्वी कृपया तुमच्या वकिलाकडून कागदपत्रे तपासून घ्या.\n– ${v.name||"[तुमचे नाव]"}`],
 ["अजून उपलब्ध आहे का?",(v,c)=>`नमस्कार ${c||"[नाव]"} 🙏\nहो, ${v.village||"[गाव]"} येथील ${v.ptype||"[प्रकार]"} अजून उपलब्ध आहे. माहिती किंवा पाहणीसाठी कॉल करा: ${v.phone?cleanPhone(v.phone):"[मोबाईल]"}.`],
 ["आता उपलब्ध नाही",(v,c)=>`नमस्कार ${c||"[नाव]"} 🙏\nक्षमस्व, ही प्रॉपर्टी आता उपलब्ध नाही. तुमची गरज (बजेट, ठिकाण, प्रकार) कळवा — योग्य पर्याय आला तर नक्की कळवतो.\n– ${v.name||"[तुमचे नाव]"}`],
 ["भाडे / डिपॉझिट अटी",(v,c)=>`नमस्कार ${c||"[नाव]"} 🙏\nमासिक भाडे ${v.price?fmtINR(v.price):"[भाडे]"} आहे. डिपॉझिट: [रक्कम], करार कालावधी: [महिने]. लेखी भाडे करार करूनच जागा दिली जाईल.\n– ${v.name||"[तुमचे नाव]"}`],
 ["सेवा: कामाचा दर विचारला",(v,c)=>`नमस्कार ${c||"[नाव]"} 🙏\nतुमच्या कामाची माहिती (काय काम, ठिकाण, फोटो) WhatsApp वर पाठवा. काम पाहून दर आणि वेळ कळवतो.\n– ${v.name||"[तुमचे नाव]"}`],
 ["धन्यवाद",(v,c)=>`संपर्क केल्याबद्दल धन्यवाद ${c||""} 🙏\nकाही प्रश्न असल्यास कधीही कळवा.\n– ${v.name||"[तुमचे नाव]"}`]
];
function renderReply(){ const v=AI||aiRead(); const i=+$("#replyType").value||0; const t=REPLIES[i][1](v,$("#replyCust").value.trim()); $("#replyOut").value=t; $("#replyShare").href="https://wa.me/?text="+encodeURIComponent(t); }
function aiValidate(){
  const f=$("#aiForm"), v=aiRead(), errs={};
  if(!v.ptype)errs.ptype="प्रकार निवडा"; if(!v.village)errs.village="गाव लिहा"; if(!v.district)errs.district="जिल्हा निवडा";
  if(!(Number(v.price)>0))errs.price="किंमत / भाडे लिहा"; if(!v.name)errs.name="नाव लिहा"; if(!validPhone(v.phone))errs.phone="योग्य 10 अंकी मोबाईल नंबर लिहा";
  if(v.area&&!(Number(v.area)>0))errs.area="योग्य संख्या लिहा";
  $$(".err",f).forEach(e=>e.textContent=""); $$(".bad",f).forEach(e=>e.classList.remove("bad"));
  Object.entries(errs).forEach(([k,m])=>{ const el=f.elements[k]; if(el){ el.classList.add("bad"); const er=el.closest("label").querySelector(".err"); if(er)er.textContent=m; } });
  return Object.keys(errs).length?null:v;
}
function aiGenerate(){
  $("#adMr").value=genAdMr(AI,variant); $("#adEn").value=genAdEn(AI,variant);
  const w=genWa(AI); $("#waMsg").value=w; $("#waShare").href="https://wa.me/?text="+encodeURIComponent(w); $("#waShare").removeAttribute("aria-disabled");
  renderReply(); drawPoster(AI).then(()=>{ $("#posterDl").disabled=false; });
}
/* ---------- poster (canvas 1080×1080) ---------- */
let logoImg=null;
function loadLogo(){ if(logoImg)return Promise.resolve(logoImg); return new Promise(res=>{ const svg=$(".brand .logo svg").outerHTML; const im=new Image(); im.onload=()=>{logoImg=im;res(im)}; im.onerror=()=>res(null); im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg); }); }
function fitFont(ctx,text,maxW,size,weight,fam){ let s=size; do{ ctx.font=`${weight} ${s}px ${fam}`; if(ctx.measureText(text).width<=maxW)break; s-=2; }while(s>18); return s; }
function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
async function drawPoster(v){
  try{ await Promise.all([document.fonts.load('800 60px "Baloo 2"'),document.fonts.load('600 40px "Mukta"'),document.fonts.load('800 40px "Mukta"')]); }catch(e){}
  const logo=await loadLogo(); const c=$("#poster"), x=c.getContext("2d"), W=1080, H=1080, B='"Baloo 2","Mukta",sans-serif', M='"Mukta","Baloo 2",sans-serif';
  const sale=v.mode!=="भाडे";
  // bg
  let g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,"#FFF8EE"); g.addColorStop(1,"#FFEBD2"); x.fillStyle=g; x.fillRect(0,0,W,H);
  x.fillStyle="rgba(247,147,30,.14)"; x.beginPath(); x.arc(W-60,H-300,260,0,7); x.fill(); x.beginPath(); x.arc(40,560,150,0,7); x.fill();
  // header band
  g=x.createLinearGradient(0,0,W,0); g.addColorStop(0,"#2E0F5E"); g.addColorStop(1,"#6A2BC2"); x.fillStyle=g; x.fillRect(0,0,W,220);
  x.fillStyle="#F7931E"; x.fillRect(0,220,W,12);
  x.fillStyle="#fff"; rr(x,40,30,180,160,26); x.fill(); if(logo)x.drawImage(logo,52,44,156,130);
  x.textBaseline="alphabetic"; x.fillStyle="#FFC93C"; fitFont(x,"महाराष्ट्र प्रॉपर्टी",790,64,800,B); x.fillText("महाराष्ट्र प्रॉपर्टी",250,100);
  x.fillStyle="#fff"; fitFont(x,"व रोजगार सेतू",790,64,800,B); x.fillText("व रोजगार सेतू",250,165);
  x.fillStyle="#FFE08A"; x.font=`600 30px ${M}`; x.fillText("जोडुया संधी… घडवूया भविष्य…",252,206);
  // ribbon
  const rib=sale?"विक्रीसाठी":"भाड्याने देणे आहे"; x.font=`800 64px ${B}`; const rw=x.measureText(rib).width+90;
  g=x.createLinearGradient(0,0,rw,0); g.addColorStop(0,"#FF6B00"); g.addColorStop(1,"#FFA62B"); x.fillStyle=g; rr(x,(W-rw)/2,268,rw,96,48); x.fill();
  x.fillStyle="#fff"; x.textAlign="center"; x.fillText(rib,W/2,338);
  // type
  x.fillStyle="#4B1F8C"; const ts=fitFont(x,v.ptype,W-120,128,800,B); x.fillText(v.ptype,W/2,365+ts);
  let y=365+ts+58;
  // location + area
  x.fillStyle="#2E0F5E"; const pl=placeMr(v); fitFont(x,"📍 "+pl,W-120,46,700,M); x.fillText(pl,W/2,y);
  if(v.area){ y+=56; x.fillStyle="#5d5470"; x.font=`700 44px ${M}`; x.fillText(`क्षेत्रफळ: ${v.area} ${v.unit}`,W/2,y); }
  // price box
  y+=34; const ptxt=`${fmtINR(v.price)}${sale?"":" / महिना"}`, pw2=`(${priceWords(v.price)})`;
  x.font=`800 84px ${B}`; const pbw=Math.min(W-120,Math.max(x.measureText(ptxt).width+120,560));
  x.fillStyle="#fff"; x.strokeStyle="#F7931E"; x.lineWidth=6; rr(x,(W-pbw)/2,y,pbw,140,30); x.fill(); x.stroke();
  x.fillStyle="#E25D00"; fitFont(x,ptxt,pbw-60,84,800,B); x.fillText(ptxt,W/2,y+84); x.fillStyle="#5d5470"; x.font=`700 32px ${M}`; x.fillText(`${sale?"अपेक्षित किंमत":"मासिक भाडे"} ${pw2}`,W/2,y+124);
  y+=140+52;
  // features
  const F=feats(v).slice(0,3); if(F.length){ x.fillStyle="#14803A"; const ft=F.join("  •  "); fitFont(x,ft,W-120,38,700,M); x.fillText("✓ "+ft,W/2,y); }
  // contact bar
  g=x.createLinearGradient(0,0,W,0); g.addColorStop(0,"#128C3E"); g.addColorStop(1,"#22B356"); x.fillStyle=g; x.fillRect(0,H-210,W,150);
  x.fillStyle="#fff"; x.font=`700 36px ${M}`; x.fillText("संपर्क: "+v.name,W/2,H-158); const ph=cleanPhone(v.phone); x.font=`800 70px ${B}`; x.fillText(ph.slice(0,5)+" "+ph.slice(5),W/2,H-86);
  // footer
  x.fillStyle="#2E0F5E"; x.fillRect(0,H-60,W,60); x.fillStyle="#FFE08A"; x.font=`600 24px ${M}`; x.fillText("कागदपत्रांची पडताळणी खरेदीदाराने स्वतः करावी  •  "+SITE,W/2,H-22);
  x.textAlign="left"; window.__posterDrawn=true;
}
function posterBlob(){ return new Promise(r=>$("#poster").toBlob(r,"image/png")); }

/* ---------- team ---------- */
function initials(n){ const p=(n||"").trim().split(/\s+/); return (p[0]||"").slice(0,1)+(p.length>1?p[p.length-1].slice(0,1):""); }
function teamHTML(){
  const list=TEAM.filter(t=>t.show!==false).sort((a,b)=>(b.role==="founder")-(a.role==="founder"));
  const f=list.filter(t=>t.role==="founder"), c=list.filter(t=>t.role!=="founder");
  const card=(t,big)=>{ const msg=big?`नमस्कार ${t.name} 🙏\nमी ${SITE} वरून संपर्क करत आहे.\nमाझे नाव: \nगाव: \nकाम: `:`नमस्कार 🙏\nमला ${SITE} चे क्षेत्र समन्वयक ${t.name} यांच्याशी संपर्क करायचा आहे.\nमाझे नाव: \nगाव: `;
    return `<article class="tm ${big?"founder":"coord"}"><span class="av" aria-hidden="true">${esc(initials(t.name))}</span><div class="tb"><span class="trole">${esc(t.title)}</span><h3>${esc(t.name)}${t.nameEn?` <small>(${esc(t.nameEn)})</small>`:""}</h3><div class="tarea">📍 ${t.area==="लवकरच"?`क्षेत्र: <i>लवकरच</i>`:esc(t.area)}</div>${t.phone?`<div class="tph">📞 +91 ${t.phone.slice(2,7)} ${t.phone.slice(7)}</div><a class="btn btn-w btn-sm" href="https://wa.me/${t.phone}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${WA_ICON} WhatsApp</a> <a class="btn btn-sm" href="tel:+${t.phone}">📞 कॉल</a>`:`<a class="btn btn-w btn-sm" href="${waLink(msg)}" target="_blank" rel="noopener">${WA_ICON} संपर्क</a>`}</div></article>`; };
  return `${f.map(t=>card(t,true)).join("")}${c.length?`<div class="coords">${c.map(t=>card(t,false)).join("")}</div>`:""}<p class="tnote">✅ सर्व नोंदींची अंतिम पडताळणी संस्थापक/प्रशासक करतात.</p><p class="tsub">समन्वयकांचे वैयक्तिक नंबर फक्त त्यांच्या संमतीनेच दाखवले जातात; इतर “संपर्क” बटणे Admin WhatsApp (+91 77750 57917) वर जातात.</p>`;
}
function renderTeam(){ $$("[data-team]").forEach(el=>el.innerHTML=teamHTML()); }

/* ---------- router ---------- */
function parseHash(){ const h=decodeURIComponent(location.hash.slice(1)||"home"); const [name,qs]=h.split("?"); const params=Object.fromEntries(new URLSearchParams(qs||"")); return {name:name||"home",params}; }
const VIEWS=["home","property","land","find","jobs","seva","register","account","rules","ai","admin","team","guide","broker"];
function route(){
  const {name,params}=parseHash(); let view=name;
  if(FORMS[name]){ view="form"; renderForm(name,params); }
  else if(!VIEWS.includes(name)) view="home";
  $$(".view").forEach(s=>s.hidden=s.dataset.view!==view);
  $$("[data-nav]").forEach(a=>a.classList.toggle("on",a.dataset.nav===name));
  if(view==="property"){ const f=$("#pFilter"); ["mode","ptype","district","village","taluka","q","min","max"].forEach(k=>{ if(params[k]!=null&&f.elements[k])f.elements[k].value=params[k]; }); renderProps(); }
  if(view==="seva"){ const f=$("#sFilter"); if(params.business)f.elements.business.value=params.business; renderSeva(); }
  if(view==="jobs") renderJobs();
  if(view==="land"){ if(params.mode!=null) LAND_MODE=(params.mode==="विक्री"||params.mode==="मागणी")?params.mode:""; renderLand(); }
  if(view==="find"){ $("#fq").value=params.q||""; runFind(params.q||""); }
  closeDrawer();
  if(!(name==="home"&&params.keep)) window.scrollTo(0,0);
  document.title=(view==="home"?"":(($(`[data-view="${view}"] h1`)||{}).textContent||"")+" | ")+SITE;
  if(window.setuViewIn) window.setuViewIn(view);
}
/* ---------- drawer ---------- */
function openDrawer(){ $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden","false"); $("#burger").setAttribute("aria-expanded","true"); $("#drawerX").focus(); }
function closeDrawer(){ $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden","true"); $("#burger").setAttribute("aria-expanded","false"); }

/* ---------- init ---------- */
const WA_ICON = "<svg viewBox=\"0 0 32 32\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.6-5.6C5.2 10 10 5.3 16 5.3S26.8 10 26.8 15.8 22 26.4 16 26.4zm6-7.8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z\"/></svg>";
(function init(){
  $$("select[data-opts]").forEach(fillSelect);
  setWaHrefs();
  $("#burger").addEventListener("click",openDrawer); $("#drawerX").addEventListener("click",closeDrawer);
  $("#drawer").addEventListener("click",e=>{ if(e.target.id==="drawer"||e.target.closest("a"))closeDrawer(); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape")closeDrawer(); });
  $("#homeSearch").addEventListener("submit",e=>{ e.preventDefault(); location.hash="find?q="+encodeURIComponent($("#hq").value.trim()); });
  $("#findForm").addEventListener("submit",e=>{ e.preventDefault(); const q=$("#fq").value.trim(); history.replaceState(null,"","#find?q="+encodeURIComponent(q)); runFind(q); });
  ["input","change"].forEach(ev=>{ $("#pFilter").addEventListener(ev,renderProps); $("#sFilter").addEventListener(ev,renderSeva); $("#jFilter").addEventListener(ev,renderJobs); });
  $("#pReset").addEventListener("click",()=>setTimeout(renderProps,0));
  // AI
  $("#replyType").innerHTML=REPLIES.map((r,i)=>`<option value="${i}">${esc(r[0])}</option>`).join(""); renderReply();
  $("#replyType").addEventListener("change",renderReply); $("#replyCust").addEventListener("input",renderReply);
  $("#aiForm").addEventListener("submit",e=>{ e.preventDefault(); const v=aiValidate(); if(!v){ toast("कृपया लाल रंगातील माहिती भरा"); return; } AI=v; variant=0; $("#aiVariant").disabled=false; aiGenerate(); toast("साचे तयार ✓"); });
  $("#aiForm").addEventListener("change",e=>{ if(e.target.name==="mode")$("#aiForm .pl").textContent=e.target.value==="भाडे"?"मासिक भाडे (₹)":"अपेक्षित किंमत (₹)"; });
  $("#aiVariant").addEventListener("click",()=>{ if(!AI)return; variant++; aiGenerate(); toast("नवा नमुना ✓"); });

  // v1.3: guide helpers
  document.addEventListener("click",e=>{
    const g=e.target.closest("[data-gto]"); if(g){ e.preventDefault(); const t=document.getElementById(g.dataset.gto); if(t){ t.scrollIntoView({behavior:"smooth",block:"start"}); } return; }
    const p=e.target.closest("[data-promo-open]"); if(p){ setTimeout(()=>{ const b=document.querySelector('#aiTabs button[data-t="promo"]'); if(b)b.click(); },60); return; }
    const r=e.target.closest("[data-to-road]"); if(r){ e.preventDefault(); location.hash="home?keep=1"; setTimeout(()=>{ const t=document.getElementById("roadmap"); if(t)t.scrollIntoView({block:"start"}); },80); }
  });
  $("#aiTabs").addEventListener("click",e=>{ const b=e.target.closest("button"); if(!b)return; $$("#aiTabs button").forEach(x=>x.classList.toggle("on",x===b)); $$(".out").forEach(o=>o.hidden=o.dataset.tp!==b.dataset.t); });
  document.addEventListener("click",e=>{ const b=e.target.closest("[data-copy]"); if(b){ const t=$("#"+b.dataset.copy).value; if(t)copyText(t); else toast("आधी साचे तयार करा"); } });
  $("#waShare").addEventListener("click",e=>{ if(!AI){ e.preventDefault(); toast("आधी साचे तयार करा"); } else { e.preventDefault(); openWA($("#waShare").href); } });
  $("#replyShare").addEventListener("click",e=>{ e.preventDefault(); openWA($("#replyShare").href); });
  $("#posterDl").addEventListener("click",async()=>{ const b=await posterBlob(); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="setu-poster-"+((AI&&AI.village)||"property").replace(/\s+/g,"-")+".png"; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500); toast("पोस्टर डाउनलोड होत आहे ✓"); });
  if(navigator.canShare){ try{ if(navigator.canShare({files:[new File([""],"a.png",{type:"image/png"})]})){ const s=$("#posterShare"); s.hidden=false; s.addEventListener("click",async()=>{ if(!AI)return toast("आधी साचे तयार करा"); const b=await posterBlob(); try{ await navigator.share({files:[new File([b],"setu-poster.png",{type:"image/png"})],title:SITE}); }catch(e){} }); } }catch(e){} }
  // empty poster placeholder
  (async()=>{ const c=$("#poster").getContext("2d"); c.fillStyle="#F1EAFB"; c.fillRect(0,0,1080,1080); c.fillStyle="#4B1F8C"; c.textAlign="center"; c.font='700 44px "Mukta",sans-serif'; c.fillText("माहिती भरून “साचे तयार करा” दाबा",540,540); c.textAlign="left"; })();
  // PWA install: Android Chrome gives a prompt; elsewhere explain the browser menu step
  let deferredInstall=null;
  { const sb=document.getElementById("mShare"); if(sb) sb.addEventListener("click",async()=>{ const u=location.href.split("#")[0]; const t="महाराष्ट्र प्रॉपर्टी व रोजगार सेतू — जोडूया संधी… घडवूया भविष्य…"; if(navigator.share){ try{ await navigator.share({title:t,text:t,url:u}); }catch(e){} return; } window.open("https://wa.me/?text="+encodeURIComponent(t+"\n"+u),"_blank","noopener"); }); }
  window.addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); deferredInstall=e; });
  $("#installBtn").addEventListener("click",async()=>{
    if(deferredInstall){ deferredInstall.prompt(); try{ await deferredInstall.userChoice; }catch(e){} deferredInstall=null; return; }
    const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
    toast(ios?"Safari मध्ये खालील शेअर बटण (⬆️) → “Add to Home Screen” दाबा":"ब्राउझर मेनू (⋮) → “Add to Home screen / होम स्क्रीनवर जोडा” दाबा");
  });
  renderTeam();
  $$("#landTabs button").forEach(b=>b.addEventListener("click",()=>{ LAND_MODE=b.dataset.lmode; renderLand(); }));
  $("#landList").addEventListener("click",ev=>{ const b=ev.target.closest(".lpost"); if(b){ ev.preventDefault(); openLandLb(b.dataset.lid); } });
  $("#landLbX").addEventListener("click",closeLandLb);
  $("#landLb").addEventListener("click",ev=>{ if(ev.target.id==="landLb") closeLandLb(); });
  document.addEventListener("keydown",ev=>{ if(ev.key==="Escape") closeLandLb(); });
  window.addEventListener("hashchange",closeLandLb);
  window.addEventListener("hashchange",route); route();
})();

/* ===== v1.4: splash, transitions, reveal, ripple ===== */
(function(){
  var R=document.documentElement, RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  try{ var mm=document.querySelector(".mhero .mmap"); if(mm&&mm.src) R.style.setProperty("--mapimg","url("+mm.src+")"); }catch(e){}
  /* reveal */
  var io=null, pending=[];
  function revealOne(el){ el.classList.add("in"); }
  window.setuRevealAll=function(){ document.querySelectorAll(".rv").forEach(function(el){ el.style.transition="none"; revealOne(el); if(io) io.unobserve(el); }); };
  function scan(root){
    if(RM||!("IntersectionObserver" in window)) return;
    if(!io) io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ revealOne(e.target); io.unobserve(e.target);} }); },{rootMargin:"0px 0px -6% 0px",threshold:.08});
    var sel=".icons12 .mi,.mc,.ms,.sb,.box,.tm,.steps li,.li,.gd .card,.faq details";
    (root||document).querySelectorAll(sel).forEach(function(el){
      if(el.dataset.rv) return; el.dataset.rv="1";
      var sibs=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
      el.style.setProperty("--d",Math.min(sibs,9)*35+"ms"); el.classList.add("rv"); io.observe(el);
    });
  }
  window.setuRevealScan=scan;
  /* view transition hook (called from route) */
  var last=((document.querySelector(".view:not([hidden])")||{}).dataset||{}).view||null;
  window.setuViewIn=function(view){
    var s=document.querySelector('.view[data-view="'+view+'"]'); if(!s) return;
    if(last!==null && last!==view && !RM){ s.classList.remove("vin"); void s.offsetWidth; s.classList.add("vin"); }
    last=view; if(!R.classList.contains("splash-on")) setTimeout(function(){scan(s);},0);
  };
  document.addEventListener("animationend",function(e){ if(e.target.classList&&e.target.classList.contains("vin")) e.target.classList.remove("vin"); });
  /* ripple + icon tap */
  document.addEventListener("pointerdown",function(e){
    if(RM) return;
    var mi=e.target.closest&&e.target.closest(".mi"); if(mi){ mi.classList.remove("tap"); void mi.offsetWidth; mi.classList.add("tap"); setTimeout(function(){mi.classList.remove("tap");},520); return; }
    var h=e.target.closest&&e.target.closest(".btn,.ms,.sb,.bnav a,.sp-act button"); if(!h) return;
    if(!h.classList.contains("riphost")){ if(getComputedStyle(h).position==="static") h.style.position="relative"; h.classList.add("riphost"); }
    var r=h.getBoundingClientRect(), d=Math.max(r.width,r.height)*2.2, s=document.createElement("span");
    s.className="rip"; s.style.width=s.style.height=d+"px"; s.style.left=(e.clientX-r.left-d/2)+"px"; s.style.top=(e.clientY-r.top-d/2)+"px";
    h.appendChild(s); setTimeout(function(){ s.remove(); },600);
  },{passive:true});
  /* splash */
  var sp=document.getElementById("splash");
  function startAfter(){ scan(document.querySelector(".view:not([hidden])")); }
  if(!R.classList.contains("splash-on")||!sp){ if(sp) sp.remove(); startAfter(); return; }
  try{ sessionStorage.setItem("setuSplashSeen","1"); }catch(e){}
  /* v1.6: Diwali fireworks on the splash (canvas, capped, stops on close) */
  var fxStop=(function(){
    var dyRow=sp.querySelector(".sp-diyas"), act=sp.querySelector(".sp-act");
    function fitDiyas(){ if(!dyRow||!act) return; dyRow.style.visibility=(dyRow.offsetTop<act.offsetTop+act.offsetHeight+6)?"hidden":""; }
    fitDiyas();
    var cv=document.getElementById("spFx");
    if(RM||!cv||!cv.getContext) return function(){};
    var c=cv.getContext("2d"); if(!c) return function(){};
    var W=0,H=0,D=Math.min(window.devicePixelRatio||1,2),P=[],raf=0,alive=true,last=0,t0=0,nextAt=180,cap=420;
    var COL=["#FFD36B","#FFC23A","#FF9A1F","#FF7A1A","#FF5FA8","#FF3D8B","#4BE38A","#8CFF6A","#FFF3C4"];
    function pick(a){ return a[(Math.random()*a.length)|0]; }
    function rnd(a,b){ return a+Math.random()*(b-a); }
    function size(){ W=sp.clientWidth; H=sp.clientHeight; cv.width=Math.round(W*D); cv.height=Math.round(H*D); c.setTransform(D,0,0,D,0,0); cap=Math.round(Math.min(800,Math.max(360,W*H/500))); fitDiyas(); }
    function zones(){
      var f=sp.querySelector(".sp-fig").getBoundingClientRect(), tx=[];
      [".sp-hi",".sp-msg",".sp-slo",".sp-dw",".sp-act"].forEach(function(q){ var e=sp.querySelector(q); if(e){ var r=e.getBoundingClientRect(); tx.push([r.left-12,r.top-10,r.right+12,r.bottom+10]); } });
      return {f:f, fx:f.left+f.width*.5, fy:f.top+f.height*.22, rx:f.width*.30, ry:f.height*.19, tx:tx};
    }
    var Z=null, side=false;
    function mask(x,y){
      var dx=(x-Z.fx)/Z.rx, dy=(y-Z.fy)/Z.ry, d=dx*dx+dy*dy;
      if(d<1) return 0;
      var m=d<1.6?(d-1)/.6:1;
      for(var i=0;i<Z.tx.length;i++){ var r=Z.tx[i]; if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3]) return 0; }
      return m;
    }
    function spot(){
      var f=Z.f, i, x, y, L=(side=!side);
      for(i=0;i<8;i++){
        var k=Math.random();
        if(k<.45){ /* top sky */
          y=rnd(Math.max(24,H*.05),Math.max(60,f.top+f.height*.06));
          x=L?rnd(W*.08,f.left+f.width*.28):rnd(f.right-f.width*.28,W*.92);
          if(y<f.top*.6&&Math.random()<.4) x=rnd(W*.25,W*.75);
        }else{ /* sides of the photo */
          y=rnd(f.top+f.height*.08,f.top+f.height*.6);
          x=L?rnd(W*.04,Math.max(W*.06,f.left+f.width*.14)):rnd(Math.min(W*.94,f.right-f.width*.14),W*.96);
        }
        if(mask(x,y)>.5) return [x,y];
      }
      return [L?W*.14:W*.86, Math.max(30,f.top*.5)];
    }
    function burst(x,y){
      var type=Math.random(), R=Math.min(W,H)*rnd(.2,.29), n, i, a, s, col=pick(COL), col2=pick(COL);
      if(P.length>cap) return;
      if(type<.2){ /* gold willow */
        n=46; for(i=0;i<n;i++){ a=Math.PI*2*i/n+rnd(-.08,.08); s=R*rnd(.75,1)/30; P.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.028,l:0,L:rnd(1500,1900),c:Math.random()<.8?"#FFD36B":"#FFF3C4",r:1.8,tw:1}); }
      }else if(type<.42){ /* ring */
        n=44; for(i=0;i<n;i++){ a=Math.PI*2*i/n; s=R/32; P.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.012,l:0,L:rnd(950,1150),c:i%3?col:"#FFF3C4",r:2.2,tw:0}); }
      }else{ /* peony, two colours */
        n=(62+Math.random()*22)|0; for(i=0;i<n;i++){ a=Math.random()*Math.PI*2; s=R*Math.sqrt(Math.random()*.7+.3)/30; P.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.016,l:0,L:rnd(900,1350),c:Math.random()<.55?col:col2,r:rnd(1.8,2.5),tw:Math.random()<.25?1:0}); }
      }
      for(i=0;i<5;i++){ a=Math.random()*6.283; s=rnd(.3,1); P.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.01,l:0,L:rnd(200,320),c:"#FFF6D8",r:1.9,tw:0}); }
    }
    function launch(){
      Z=zones(); var p=spot(), rise=rnd(70,130);
      if(Math.random()<.6) P.push({x:p[0]+rnd(-8,8),y:p[1]+rise,vx:0,vy:-rise/26,g:0,l:0,L:430,c:"#FFE7A3",r:1.6,rk:1,tx:p[0],ty:p[1]});
      else burst(p[0],p[1]);
    }
    function frame(t){
      if(!alive) return;
      raf=requestAnimationFrame(frame);
      if(!t0){ t0=t; last=t; }
      var dt=Math.min(50,t-last), k=dt/16.667; last=t;
      if(!W) size();
      if(t-t0>=nextAt){ launch(); if(t-t0<900&&Math.random()<.7) launch(); nextAt=(t-t0)+rnd(300,560); }
      if(!Z) Z=zones();
      c.globalCompositeOperation="destination-out"; c.fillStyle="rgba(0,0,0,"+Math.min(.5,.2*k)+")"; c.fillRect(0,0,W,H);
      c.globalCompositeOperation="lighter";
      var drag=Math.pow(.972,k), q=[], i, p, a, m;
      for(i=0;i<P.length;i++){
        p=P[i]; p.l+=dt;
        if(p.l>=p.L){ if(p.rk) burst(p.tx,p.ty); continue; }
        q.push(p);
        if(!p.rk){ p.vx*=drag; p.vy=p.vy*drag+p.g*k; } p.x+=p.vx*k; p.y+=p.vy*k;
        m=mask(p.x,p.y); if(m<=0) continue;
        a=p.rk?1:Math.pow(1-p.l/p.L,1.3);
        if(p.tw&&Math.random()<.35) a*=.25;
        c.globalAlpha=a*m; c.fillStyle=p.c; c.beginPath(); c.arc(p.x,p.y,p.r,0,6.283); c.fill();
      }
      c.globalAlpha=1; P=q;
    }
    function onR(){ size(); Z=null; }
    window.addEventListener("resize",onR);
    size(); raf=requestAnimationFrame(frame);
    return function(){ if(!alive) return; alive=false; cancelAnimationFrame(raf); window.removeEventListener("resize",onR); P=[]; try{ c.clearRect(0,0,W,H); }catch(e){} };
  })();
  var DUR=RM?3200:4000, timer=null, done=false;
  sp.style.setProperty("--spdur",DUR+"ms");
  function close(){
    if(done) return; done=true; clearTimeout(timer); fxStop();
    try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(typeof GA!=="undefined"){ GA.pause(); } }catch(e){}
    sp.classList.add("out");
    setTimeout(function(){ R.classList.remove("splash-on"); sp.remove(); startAfter(); var h=document.querySelector("#burger"); }, RM?200:560);
  }
  window.setuCloseSplash=close;
  timer=window.__introOn?null:setTimeout(close,DUR);
  window.setuSplashGo=function(){ if(done) return; clearTimeout(timer); timer=setTimeout(close,DUR); };
  document.getElementById("spGo").addEventListener("click",function(e){ e.stopPropagation(); close(); });
  sp.addEventListener("click",function(e){ if(!e.target.closest(".sp-act")) close(); });
  document.addEventListener("keydown",function k(e){ if(e.key==="Escape"||e.key==="Enter"){ close(); document.removeEventListener("keydown",k);} });
  var say=document.getElementById("spSay");
  say.hidden=false; say.classList.add("pulse");
  var GA=new Audio("assets/media/sarathi-chime.mp3");
  GA.preload="auto";
  say.addEventListener("click",function(e){
    e.stopPropagation(); clearTimeout(timer); sp.classList.add("hold"); say.classList.remove("pulse");
    try{
      GA.currentTime=0;
      GA.onended=function(){ timer=setTimeout(close,700); };
      GA.onerror=function(){ timer=setTimeout(close,1500); };
      var p=GA.play(); if(p&&p.catch) p.catch(function(){ timer=setTimeout(close,1500); });
      say.textContent="🔊 ऐकत आहात…";
    }catch(err){ timer=setTimeout(close,1500); }
  });
})();


/* ===== v3.0: Dynamic Data, Growth Tools, Favorites, Referrer Builder & Admin Publisher ===== */
function getDrafts() {
  try { return JSON.parse(localStorage.getItem(DRAFTS_STORE_KEY) || '{"listings":[],"landAds":[],"seva":[],"jobs":[]}'); }
  catch(e) { return {listings:[],landAds:[],seva:[],jobs:[]}; }
}
function saveDrafts(d) {
  try { localStorage.setItem(DRAFTS_STORE_KEY, JSON.stringify(d)); } catch(e) {}
}
function applyCatalogData(data) {
  const drafts = getDrafts();
  LISTINGS = [...(drafts.listings || []), ...(data.listings || [])];
  LAND_ADS = [...(drafts.landAds || []), ...(data.landAds || [])];
  SEVA = [...(drafts.seva || []), ...(data.seva || [])];
  JOBS = [...(drafts.jobs || []), ...(data.jobs || [])];
  if (Array.isArray(data.team) && data.team.length) TEAM = data.team;
  LAND_IMG = {};
  LAND_ADS.forEach(a => { if (a.image) LAND_IMG[a.id] = a.image; });
  updateHomeStats();
  renderTeam();
  updateAllViews();
}
let BASE_CATALOG = { listings:[], landAds:[], seva:[], jobs:[], team:TEAM };
async function loadCatalog() {
  try {
    const res = await fetch("data/listings.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    BASE_CATALOG = await res.json();
    applyCatalogData(BASE_CATALOG);
  } catch (e) {
    console.warn("listings.json fetch failed:", e);
    applyCatalogData(BASE_CATALOG);
  }
}
function updateHomeStats() {
  const set = (id, n) => { const el = document.getElementById(id); if (el) el.textContent = String(n); };
  set("stLand", LAND_ADS.length);
  set("stProp", LISTINGS.length);
  set("stSeva", SEVA.length);
  set("stJobs", JOBS.length);
}
function renderSaved() {
  const box = $("#savedList"), cnt = $("#savedCount");
  if (!box || !cnt) return;
  const ids = getSavedIds();
  const cards = [];
  ids.forEach(id => {
    const l = LAND_ADS.find(x => x.id === id); if (l) return cards.push(landCard(l));
    const p = LISTINGS.find(x => x.id === id); if (p) return cards.push(propCard(p));
    const s = SEVA.find(x => x.id === id); if (s) return cards.push(sevaCard(s));
    const j = JOBS.find(x => x.id === id); if (j) return cards.push(jobCard(j));
  });
  cnt.textContent = String(cards.length);
  box.innerHTML = cards.length ? cards.join("") : '<div class="empty"><div class="e1">अजून कोणतीही नोंद जतन केलेली नाही</div><p>कोणत्याही प्रॉपर्टी, जमीन, सेवा किंवा नोकरी कार्डवरील “🔖 जतन करा” बटण दाबा.</p></div>';
}
function updateAllViews() {
  if ($("#landList")) renderLand();
  if ($("#pResults")) renderProps();
  if ($("#sResults")) renderSeva();
  if ($("#jResults")) renderJobs();
  if ($("#findOut") && !$('[data-view="find"]').hidden) runFind($("#fq").value || "");
  renderSaved();
  if (window.setuRevealScan) window.setuRevealScan(document.querySelector(".view:not([hidden])"));
}
function syncPromoLinks() {
  const cleanUrl = SITE_URL;
  ["promo1","promo2","promo3","promo4","promo5"].forEach(id => {
    const ta = document.getElementById(id);
    if (!ta) return;
    ta.value = ta.value.replace(/https:\/\/santoshujgare555-a11y\.github\.io\/Maha-Setu\//g, cleanUrl);
    const btn = document.querySelector(`[data-promo="${id.replace("promo","")}"]`);
    if (btn) btn.href = "https://wa.me/?text=" + encodeURIComponent(ta.value);
  });
}
function setupGrowthTools() {
  syncPromoLinks();
  document.addEventListener("click", e => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { e.preventDefault(); toggleSave(fav.dataset.fav); return; }
    const shr = e.target.closest("[data-shr]");
    if (shr) { e.preventDefault(); shareItemLink(shr.dataset.shr, shr.dataset.shrt || ""); return; }
  });
  const pq = $("#propQuickChips");
  if (pq) {
    pq.addEventListener("click", e => {
      const b = e.target.closest("[data-pf]"); if (!b) return;
      const [k, val] = b.dataset.pf.split(":");
      const f = $("#pFilter");
      if (f && f.elements[k]) {
        const already = f.elements[k].value === val;
        f.elements[k].value = already ? "" : val;
        $$("[data-pf]", pq).forEach(x => x.classList.toggle("on", x === b && !already));
        renderProps();
      }
    });
  }
  const lq = $("#landQuickChips");
  if (lq) {
    lq.addEventListener("click", e => {
      const b = e.target.closest("[data-lq]"); if (!b) return;
      LAND_PLACE_Q = b.dataset.lq || "";
      $$("[data-lq]", lq).forEach(x => x.classList.toggle("on", x === b));
      renderLand();
    });
  }
  const refInp = $("#refCodeInput"), refOut = $("#refLinkOut"), refWa = $("#refWaBtn");
  function buildRefLink() {
    if (!refInp || !refOut) return;
    const code = (refInp.value || REF || "SEVA-MITRA").trim().replace(/[^\w\-]/g, "-").slice(0, 30);
    const url = `${SITE_URL}?ref=${encodeURIComponent(code)}`;
    refOut.textContent = url;
    if (refWa) {
      const msg = `नमस्कार 🙏\n${SITE} — महाराष्ट्रातील प्रॉपर्टी, नोकरी आणि स्थानिक सेवांचे मोफत व्यासपीठ!\n👉 येथे पहा: ${url}\nसहकार्यातून समृद्धीकडे`;
      refWa.href = "https://wa.me/?text=" + encodeURIComponent(msg);
    }
  }
  if (refInp) {
    if (REF) refInp.value = REF;
    buildRefLink();
    $("#refBuildBtn").addEventListener("click", () => { buildRefLink(); toast("रेफरल लिंक तयार ✓"); });
    refInp.addEventListener("input", buildRefLink);
    $("#refCopyBtn").addEventListener("click", () => copyText(refOut.textContent));
  }
  const apForm = $("#adminPubForm");
  if (apForm) {
    apForm.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(apForm);
      const kind = fd.get("kind"), title = (fd.get("title") || "").trim(), place = (fd.get("place") || "").trim();
      if (!title || !place) { toast("शीर्षक आणि ठिकाण आवश्यक आहे"); return; }
      const mode = (fd.get("mode") || "विक्री").trim();
      const price = (fd.get("price") || "").trim();
      const phone = cleanPhone(fd.get("phone") || "");
      const details = (fd.get("details") || "").trim();
      const idPrefix = { landAds:"L", listings:"P", seva:"S", jobs:"J" }[kind] || "X";
      const id = `${idPrefix}-${String(Date.now()).slice(-4)}`;
      const today = new Date().toISOString().slice(0, 10);
      let entry;
      if (kind === "landAds") {
        entry = { id, mode: mode === "मागणी" ? "मागणी" : "विक्री", what: title, place, price, details, facilities: "", by: "महा सेतू Admin", phones: phone ? [phone] : [] };
      } else if (kind === "listings") {
        entry = { id, type: "प्लॉट", mode, title, village: place, taluka: "", district: "पुणे", area: "", unit: "गुंठे", price: Number(price.replace(/\D/g, "")) || 0, desc: details, photo: "", docStatus: "बाकी", added: today, rera: "" };
      } else if (kind === "seva") {
        entry = { id, business: mode || "इतर", name: title, village: place, taluka: "", district: "पुणे", phone: phone || "7775057917", experience: "", desc: details, added: today, rera: "" };
      } else {
        entry = { id, title, employer: "", village: place, taluka: "", district: "पुणे", wage: price, desc: details, contact: phone || "7775057917", added: today };
      }
      const drafts = getDrafts();
      drafts[kind] = drafts[kind] || [];
      drafts[kind].unshift(entry);
      saveDrafts(drafts);
      applyCatalogData(BASE_CATALOG);
      $("#apJsonOut").value = JSON.stringify(entry, null, 2);
      toast("नोंद तात्पुरती साईटवर जोडली ✓");
    });
    $("#apCopyJson").addEventListener("click", () => {
      const v = $("#apJsonOut").value;
      if (v) copyText(v); else toast("आधी प्रिव्ह्यू जोडा");
    });
    $("#apDownloadJson").addEventListener("click", () => {
      const full = { ...BASE_CATALOG, listings: LISTINGS, landAds: LAND_ADS, seva: SEVA, jobs: JOBS, team: TEAM };
      const blob = new Blob([JSON.stringify(full, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "listings.json";
      document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast("listings.json डाउनलोड झाले ✓");
    });
    $("#apClearDrafts").addEventListener("click", () => {
      saveDrafts({listings:[],landAds:[],seva:[],jobs:[]});
      applyCatalogData(BASE_CATALOG);
      $("#apJsonOut").value = "";
      toast("तात्पुरत्या नोंदी काढल्या ✓");
    });
  }
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  initWeatherBar();
  initCalculators();
}

/* ===== v3.3: Public APIs (India Post Pincode, Open-Meteo Weather) + Land/EMI Calculators ===== */
const DIST_ALIAS = Object.assign(
  Object.fromEntries(Object.entries(DIST_EN).map(([mr, en]) => [en.toLowerCase(), mr])),
  {
    "ahmadnagar": "अहिल्यानगर (अहमदनगर)",
    "ahmednagar": "अहिल्यानगर (अहमदनगर)",
    "aurangabad": "छत्रपती संभाजीनगर",
    "osmanabad": "धाराशिव",
    "raigarh": "रायगड",
    "raigarh(mh)": "रायगड",
    "mumbai": "मुंबई शहर",
    "mumbai city": "मुंबई शहर",
    "mumbai suburban": "मुंबई उपनगर"
  }
);
function setupPincodeLookup(form) {
  const inp = $("#pinLookup", form), msg = $("#pinMsg", form), chips = $("#pinChips", form);
  if (!inp) return;
  let lastPin = "";
  inp.addEventListener("input", async () => {
    const pin = toLatin(inp.value).replace(/\D/g, "").slice(0, 6);
    inp.value = pin;
    if (pin.length < 6) { msg.textContent = ""; chips.innerHTML = ""; lastPin = ""; return; }
    if (pin === lastPin) return;
    lastPin = pin;
    msg.textContent = "शोधत आहे…";
    chips.innerHTML = "";
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();
      const rec = Array.isArray(data) && data[0];
      const pos = rec && rec.Status === "Success" && Array.isArray(rec.PostOffice) ? rec.PostOffice : [];
      if (!pos.length) { msg.textContent = "पिनकोड सापडला नाही"; return; }
      const first = pos[0];
      const mrDist = DIST_ALIAS[(first.District || "").toLowerCase()] || "";
      if (mrDist && form.elements.district) form.elements.district.value = mrDist;
      if (first.Block && first.Block !== "NA" && form.elements.taluka && !form.elements.taluka.value.trim()) {
        form.elements.taluka.value = first.Block;
      }
      msg.textContent = `✓ ${mrDist || first.District} (${first.Block || ""})`;
      chips.innerHTML = pos.slice(0, 8).map(p => `<button type="button" class="pin-chip" data-pin-v="${esc(p.Name)}" data-pin-b="${esc(p.Block || "")}">📍 ${esc(p.Name)}</button>`).join("");
    } catch (e) {
      msg.textContent = "पिनकोड सेवा उपलब्ध नाही";
    }
  });
  chips.addEventListener("click", e => {
    const b = e.target.closest("[data-pin-v]");
    if (!b) return;
    if (form.elements.village) form.elements.village.value = b.dataset.pinV;
    if (b.dataset.pinB && b.dataset.pinB !== "NA" && form.elements.taluka) form.elements.taluka.value = b.dataset.pinB;
    toast("गाव व तालुका भरले ✓");
  });
}
const WMO_MR = code => {
  if (code === 0) return ["☀️", "स्वच्छ आकाश"];
  if (code <= 3) return ["⛅", "अंशतः ढगाळ"];
  if (code <= 48) return ["🌫️", "धुके"];
  if (code <= 67) return ["🌧️", "पाऊस"];
  if (code <= 82) return ["🌦️", "पावसाच्या सरी"];
  if (code >= 95) return ["⛈️", "वादळी पाऊस"];
  return ["🌤️", "हवामान"];
};
async function loadWeather(lat, lon, label) {
  const txt = $("#wText"), ico = $("#wIcon");
  if (!txt || !ico) return;
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FKolkata`);
    const j = await res.json();
    const c = j && j.current;
    if (!c) throw new Error("No weather");
    const [em, desc] = WMO_MR(Number(c.weather_code));
    ico.textContent = em;
    txt.innerHTML = `<b>${esc(label)}: ${Math.round(c.temperature_2m)}°C</b> · ${desc} · आर्द्रता ${c.relative_humidity_2m}% · वारा ${Math.round(c.wind_speed_10m)} km/h`;
  } catch (e) {
    txt.textContent = "हवामान सध्या लोड होऊ शकले नाही";
  }
}
function initWeatherBar() {
  const sel = $("#wCity"), gps = $("#wGpsBtn");
  if (!sel) return;
  const runSel = () => {
    const [lat, lon, label] = sel.value.split(",");
    loadWeather(lat, lon, label);
  };
  sel.addEventListener("change", runSel);
  runSel();
  if (gps && navigator.geolocation) {
    gps.addEventListener("click", () => {
      $("#wText").textContent = "तुमचे ठिकाण शोधत आहे…";
      navigator.geolocation.getCurrentPosition(
        pos => loadWeather(pos.coords.latitude.toFixed(4), pos.coords.longitude.toFixed(4), "तुमचे ठिकाण"),
        () => { toast("लोकेशन परवानगी नाकारली"); runSel(); },
        { timeout: 8000 }
      );
    });
  } else if (gps) {
    gps.hidden = true;
  }
}
function initCalculators() {
  const SQFT = { guntha: 1089, acre: 43560, sqft: 1, sqm: 10.76391, hectare: 107639.1 };
  $$("[data-area-calc]").forEach(box => {
    const val = box.querySelector("[data-ac-val]"), unit = box.querySelector("[data-ac-unit]"), out = box.querySelector("[data-ac-out]");
    const upd = () => {
      const n = Number(val.value) || 0;
      const sf = n * (SQFT[unit.value] || 1);
      out.innerHTML = `<b>${trimNum(sf / 1089)} गुंठे</b> · ${trimNum(sf / 43560)} एकर · <b>${Math.round(sf).toLocaleString("en-IN")} चौ.फूट</b> · ${trimNum(sf / 10.76391)} चौ.मी · ${trimNum(sf / 107639.1)} हेक्टर`;
    };
    val.addEventListener("input", upd); unit.addEventListener("change", upd); upd();
  });
  $$("[data-emi-calc]").forEach(box => {
    const amt = box.querySelector("[data-em-amt]"), rate = box.querySelector("[data-em-rate]"), yrs = box.querySelector("[data-em-yrs]"), out = box.querySelector("[data-em-out]");
    const upd = () => {
      const P = Math.max(0, Number(amt.value) || 0);
      const r = (Math.max(0, Number(rate.value) || 0) / 12) / 100;
      const n = Math.max(1, Math.round((Number(yrs.value) || 1) * 12));
      const emi = r > 0 ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P / n;
      const tot = emi * n, intr = Math.max(0, tot - P);
      out.innerHTML = `मासिक हप्ता (EMI): <b>${fmtINR(emi)}</b><br>एकूण व्याज: ${fmtINR(intr)} · एकूण परतफेड: ${fmtINR(tot)}`;
    };
    [amt, rate, yrs].forEach(el => el.addEventListener("input", upd)); upd();
  });
}
document.addEventListener("DOMContentLoaded", () => {
  setupGrowthTools();
  loadCatalog();
});
