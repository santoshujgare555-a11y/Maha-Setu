(function(){try{
var APP="महा सेतू",PH="7775057917",LINK=location.origin+location.pathname;
var B=document.getElementById('jvB'),P=document.getElementById('jvP'),L=document.getElementById('jvL'),I=document.getElementById('jvI'),C=document.getElementById('jvC');
var st={mode:''};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function add(t,cls,acts){var d=document.createElement('div');d.className='m '+cls;d.textContent=t;if(acts&&acts.length){var a=document.createElement('div');a.className='a';acts.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=x[1];a.appendChild(b)});d.appendChild(a)}L.appendChild(d);L.scrollTop=L.scrollHeight;return d}
function say(t,acts){add(t,'b',acts)}
function copy(t){try{navigator.clipboard.writeText(t).then(function(){say('✅ कॉपी झालं')},function(){say('कॉपी जमलं नाही – मजकूर दाबून धरून कॉपी करा')})}catch(e){say('कॉपी जमलं नाही – मजकूर दाबून धरून कॉपी करा')}}
function wa(t,ph){window.open('https://wa.me/'+(ph?'91'+ph:'')+'?text='+encodeURIComponent(t),'_blank')}
function chips(){C.innerHTML='';[['✉️ मेसेज बनव','मेसेज'],['📂 काय उघडू?','मदत'],['📞 संपर्क','संपर्क'],['📤 शेअर','शेअर']].forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=function(){run(x[1])};C.appendChild(b)})}
function norm(s){return String(s||'').toLowerCase().replace(/[.,!?।]/g,' ').replace(/\s+/g,' ').trim()}
function inJv(el){return el.closest&&el.closest('#jvP,#jvB')}
function vis(el){var r=el.getBoundingClientRect();return r.width>0&&r.height>0}
function labels(){var seen={},out=[];Array.prototype.forEach.call(document.querySelectorAll('nav button,nav a,[role=tab],.tabs button,.tab,.tile,.agent,.card[onclick],button.big,.menu button,.menu a'),function(e){if(inJv(e))return;var t=(e.textContent||'').replace(/\s+/g,' ').trim();if(t.length<2||t.length>28||seen[t])return;seen[t]=1;out.push(t)});return out.slice(0,14)}
function openThing(q){var w=norm(q).replace(/^(उघड|उघडा|दाखव|दाखवा|जा|ओपन|open|show)\s*/,'').trim();if(!w)return say('काय उघडू? उदा. "उघड '+(labels()[0]||'फॉर्म')+'"');
var best=null,bl=999;Array.prototype.forEach.call(document.querySelectorAll('button,a,[role=tab],summary,[onclick],.tile,.agent,h2,h3'),function(e){if(inJv(e)||!vis(e))return;var t=norm(e.textContent);if(t&&t.length<80&&t.indexOf(w)>-1&&t.length<bl){best=e;bl=t.length}});
if(!best)return say('"'+w+'" असं नाव मला दिसलं नाही. "मदत" म्हणा, म्हणजे उघडता येणारी नावं दाखवतो.');
P.classList.remove('on');setTimeout(function(){try{best.scrollIntoView({behavior:'smooth',block:'center'});if(/^(H2|H3)$/.test(best.tagName)===false)best.click()}catch(e){}},150)}
function msgFlow(name){var n=name||'ग्राहक',s='— '+APP;var T=[
['नमस्कार','नमस्कार '+n+'! 🙏 '+APP+' कडून आपले स्वागत आहे. काही मदत लागल्यास कधीही संपर्क करा.\n'+s],
['ऑफर/नवीन माहिती','नमस्कार '+n+'! 🌟 आमच्याकडे नवीन माहिती/सेवा उपलब्ध आहे. सविस्तर पाहण्यासाठी: '+LINK+'\n'+s],
['ऑर्डर कन्फर्म','नमस्कार '+n+', आपली ऑर्डर/विनंती आम्हाला मिळाली आहे ✅ लवकरच संपर्क करतो. धन्यवाद! 🙏\n'+s],
['आठवण','नमस्कार '+n+', एक छोटी आठवण 🙏 कृपया आपल्या कामाची पुढची माहिती/रक्कम कळवावी. धन्यवाद.\n'+s]];
say(n+' साठी ४ मेसेज:');T.forEach(function(x){add(x[0]+':\n'+x[1],'b',[['📋 कॉपी',function(){copy(x[1])}],['💬 WhatsApp',function(){wa(x[1])}]])})}
function run(q){q=String(q||'').trim();if(!q)return;add(q,'u');var n=norm(q);
if(st.mode==='name'){st.mode='';return msgFlow(/^(नको|skip|कोणीही)$/.test(n)?'':q)}
if(/मदत|help|काय करू/.test(n)){var lb=labels();return say('मी हे करू शकतो:\n• मेसेज – ग्राहकाला मेसेज बनवतो\n• उघड <नाव> – अॅपमधलं काहीही उघडतो\n• संपर्क – संपर्काचा नंबर\n• शेअर – अॅपची लिंक पाठवतो'+(lb.length?'\n\nउघडता येणारी नावं:\n'+lb.join(' · '):'')+'\n\nटीप: मी ठरलेली कामे करतो; स्वतः विचार करणारा AI नाही.')}
if(/मेसेज|संदेश|message|msg/.test(n)){st.mode='name';return say('ग्राहकाचे नाव सांगा (नको असल्यास "नको" लिहा):')}
if(/संपर्क|नंबर|माहिती|contact/.test(n))return say('संपर्क: संतोष उजगरे (संस्थापक)\n📞 '+PH,[['📞 कॉल',function(){location.href='tel:+91'+PH}],['💬 WhatsApp',function(){wa('नमस्कार, '+APP+' बद्दल माहिती हवी होती.',PH)}]]);
if(/शेअर|share|लिंक|पाठव/.test(n)){var m='🙏 '+APP+' — हे अॅप पाहा: '+LINK;return say(m,[['📤 शेअर',function(){if(navigator.share)navigator.share({text:m}).catch(function(){});else wa(m)}],['📋 कॉपी',function(){copy(m)}]])}
if(/^(उघड|उघडा|दाखव|दाखवा|जा|ओपन|open|show)/.test(n))return openThing(q);
if(labels().some(function(l){return n.indexOf(norm(l))>-1&&norm(l).length>2}))return openThing(q);
say('हे मला अजून समजलं नाही 🙏 "मदत" म्हणा, मी काय काय करू शकतो ते सांगतो.')}
B.onclick=function(){P.classList.toggle('on');if(P.classList.contains('on')&&!L.children.length){say('नमस्कार भाऊ! मी AI Sarathi 🤖\nखालची बटणं दाबा किंवा बोला/लिहा. "मदत" म्हणा.');chips()}};
document.getElementById('jvX').onclick=function(){P.classList.remove('on')};
document.getElementById('jvS').onclick=function(){var v=I.value;I.value='';run(v)};
I.addEventListener('keydown',function(e){if(e.key==='Enter'){var v=I.value;I.value='';run(v)}});
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,M=document.getElementById('jvM');
if(!SR)M.style.display='none';else M.onclick=function(){try{var r=new SR();r.lang='mr-IN';r.interimResults=false;M.textContent='🔴';r.onresult=function(e){var t=e.results[0][0].transcript;I.value='';run(t)};r.onerror=function(){say('आवाज ऐकू आला नाही – लिहून सांगा 🙏')};r.onend=function(){M.textContent='🎤'};r.start()}catch(e){M.textContent='🎤'}};
window.__jvRun=run;
(function(){var b=document.getElementById('jvB');if(!b)return;var sx,sy,ox,oy,mv=false;
b.addEventListener('touchstart',function(e){var t=e.touches[0],r=b.getBoundingClientRect();sx=t.clientX;sy=t.clientY;ox=r.left;oy=r.top;mv=false},{passive:true});
b.addEventListener('touchmove',function(e){var t=e.touches[0];if(Math.abs(t.clientX-sx)+Math.abs(t.clientY-sy)>8)mv=true;if(!mv)return;b.style.left=Math.max(0,Math.min(innerWidth-44,ox+t.clientX-sx))+'px';b.style.top=Math.max(0,Math.min(innerHeight-44,oy+t.clientY-sy))+'px';b.style.right='auto';b.style.bottom='auto'},{passive:true});
b.addEventListener('click',function(e){if(mv){e.stopImmediatePropagation();e.preventDefault();mv=false}},true)})();

}catch(e){console.log('jarvis',e)}})();
