/* ===== CONFIG : modifier ici ===== */
const CFG={whatsapp:"212621003381",currency:"MAD",adminPin:"1234",
 zones:[{id:"agency",fee:0,fr:"Récupération à l'agence",en:"Pick-up at the agency",ar:"الاستلام من الوكالة"},
  {id:"casa",fee:50,fr:"Livraison Casablanca",en:"Delivery in Casablanca",ar:"التوصيل داخل الدار البيضاء"},
  {id:"moh",fee:150,fr:"Livraison Mohammedia",en:"Delivery in Mohammedia",ar:"التوصيل إلى المحمدية"},
  {id:"cmn",fee:250,fr:"Aéroport Mohammed V",en:"Mohammed V Airport",ar:"مطار محمد الخامس"}]};
const CARS=[
 {id:"sandero",n:"Dacia Sandero 2026",cat:"eco",tr:"manual",fu:"diesel",s:5,p:300,img:"sandero"},
 {id:"clio",n:"Renault Clio 5 2026",cat:"eco",tr:"manual",fu:"diesel",s:5,p:350,img:"clio"},
 {id:"208",n:"Peugeot 208 2026",cat:"eco",tr:"manual",fu:"diesel",s:5,p:350,img:"208"},
 {id:"golf",n:"Golf 8.5 R-Line",cat:"premium",tr:"auto",fu:"petrol",s:5,p:800,img:"golf"},
 {id:"touareg",n:"VW Touareg 2026",cat:"suv",tr:"auto",fu:"diesel",s:5,p:1300,img:"touareg"},
 {id:"rr",n:"Range Rover Sport",cat:"suv",tr:"auto",fu:"diesel",s:5,p:2200,img:"rangerover"},
 {id:"cayenne",n:"Porsche Cayenne S",cat:"suv",tr:"auto",fu:"petrol",s:5,p:2500,img:"cayenne"}];
const T={
fr:{nav_fleet:"Flotte",nav_book:"Réserver",nav_faq:"FAQ",nav_contact:"Contact",hero_h:"Votre voiture à Casablanca, prête quand vous l'êtes.",hero_p:"De la Sandero pour la semaine à la Cayenne pour le week-end : économique ou premium, réservez en deux minutes sur WhatsApp.",hero_cta:"Voir la flotte",hero_wa:"Écrire sur WhatsApp",fleet_h:"Notre flotte",all:"Toutes",eco:"Économique",premium:"Premium",suv:"SUV",manual:"Manuelle",auto:"Automatique",diesel:"Diesel",petrol:"Essence",seats:"places",perday:"/ jour",bookbtn:"Réserver",unav:"Indisponible",book_h:"Réservez votre voiture",book_p:"Choisissez le véhicule et les dates : le total s'affiche en direct. Un message prérempli part sur WhatsApp, l'agence confirme.",s1:"Choisissez votre voiture et vos dates.",s2:"Envoyez la demande sur WhatsApp.",s3:"L'agence confirme et vous remet les clés ou vous livre.",l_car:"Voiture",l_pick:"Lieu de remise",l_from:"Du",l_to:"Au",l_name:"Nom",l_phone:"Téléphone",c_days:"Durée",c_rent:"Location",c_deliv:"Livraison",c_total:"Total estimé",send:"Envoyer sur WhatsApp",days:"jour(s)",e_dates:"Choisissez des dates valides.",e_name:"Indiquez votre nom et téléphone.",terms_h:"Conditions de location",t1:"Permis de conduire valide et pièce d'identité (CIN ou passeport).",t2:"Une caution est demandée à la remise du véhicule.",t3:"Le véhicule est rendu propre et avec le même niveau de carburant.",t4:"Kilométrage, assurance et âge minimum : confirmés par l'agence à la réservation.",faq_h:"Questions fréquentes",q1:"Comment réserver ?",a1:"Remplissez le formulaire ci-dessus : votre demande part sur WhatsApp et l'agence vous confirme la disponibilité.",q2:"Le prix affiché est-il définitif ?",a2:"C'est une estimation (jours × tarif + livraison). L'agence confirme le prix final, notamment pour les longues durées.",q3:"Livrez-vous à l'aéroport ?",a3:"Oui, la livraison à l'aéroport Mohammed V et à Mohammedia est possible, avec les frais indiqués dans le formulaire.",q4:"Puis-je annuler ou modifier ?",a4:"Oui, prévenez simplement l'agence sur WhatsApp le plus tôt possible.",loc_h:"Nous trouver",addr:"95 Rue Sultane Abdelhamid, Rez-de-chaussée, Bourgogne, Casablanca",maps:"Ouvrir dans Maps",admin:"Espace gérant",admin_h:"Espace gérant",pin:"Code PIN",login:"Entrer",bad:"PIN incorrect.",price_d:"Prix / jour",avail:"Disponible",save:"Enregistrer",reset:"Réinitialiser",saved:"Enregistré.",wa_t:"Bonjour Ferraji Cars, je souhaite réserver :"},
en:{nav_fleet:"Fleet",nav_book:"Book",nav_faq:"FAQ",nav_contact:"Contact",hero_h:"Your car in Casablanca, ready when you are.",hero_p:"From a Sandero for the week to a Cayenne for the weekend: economy or premium, book in two minutes on WhatsApp.",hero_cta:"See the fleet",hero_wa:"Message on WhatsApp",fleet_h:"Our fleet",all:"All",eco:"Economy",premium:"Premium",suv:"SUV",manual:"Manual",auto:"Automatic",diesel:"Diesel",petrol:"Petrol",seats:"seats",perday:"/ day",bookbtn:"Book",unav:"Unavailable",book_h:"Book your car",book_p:"Pick a vehicle and dates: the total updates live. A prefilled message opens on WhatsApp and the agency confirms.",s1:"Choose your car and dates.",s2:"Send the request on WhatsApp.",s3:"The agency confirms and hands over the keys or delivers.",l_car:"Car",l_pick:"Pick-up / delivery",l_from:"From",l_to:"To",l_name:"Name",l_phone:"Phone",c_days:"Duration",c_rent:"Rental",c_deliv:"Delivery",c_total:"Estimated total",send:"Send on WhatsApp",days:"day(s)",e_dates:"Please choose valid dates.",e_name:"Please enter your name and phone.",terms_h:"Rental terms",t1:"Valid driving licence and ID (national ID or passport).",t2:"A deposit is required when the car is handed over.",t3:"Return the car clean and with the same fuel level.",t4:"Mileage, insurance and minimum age: confirmed by the agency at booking.",faq_h:"FAQ",q1:"How do I book?",a1:"Fill in the form above: your request opens on WhatsApp and the agency confirms availability.",q2:"Is the displayed price final?",a2:"It's an estimate (days × rate + delivery). The agency confirms the final price, especially for long rentals.",q3:"Do you deliver to the airport?",a3:"Yes, delivery to Mohammed V Airport and Mohammedia is available, with the fees shown in the form.",q4:"Can I cancel or change?",a4:"Yes, just tell the agency on WhatsApp as early as possible.",loc_h:"Find us",addr:"95 Rue Sultane Abdelhamid, Ground floor, Bourgogne, Casablanca",maps:"Open in Maps",admin:"Manager area",admin_h:"Manager area",pin:"PIN code",login:"Enter",bad:"Wrong PIN.",price_d:"Price / day",avail:"Available",save:"Save",reset:"Reset",saved:"Saved.",wa_t:"Hello Ferraji Cars, I'd like to book:"},
ar:{nav_fleet:"الأسطول",nav_book:"احجز",nav_faq:"أسئلة",nav_contact:"اتصل",hero_h:"سيارتك في الدار البيضاء، جاهزة متى أردت.",hero_p:"من ساندييرو للأسبوع إلى كايين لنهاية الأسبوع: اقتصادية أو فاخرة، احجز في دقيقتين عبر واتساب.",hero_cta:"شاهد الأسطول",hero_wa:"راسلنا على واتساب",fleet_h:"أسطولنا",all:"الكل",eco:"اقتصادية",premium:"فاخرة",suv:"SUV",manual:"عادي",auto:"أوتوماتيك",diesel:"ديزل",petrol:"بنزين",seats:"مقاعد",perday:"/ اليوم",bookbtn:"احجز",unav:"غير متوفرة",book_h:"احجز سيارتك",book_p:"اختر السيارة والتواريخ ويظهر المجموع مباشرة. تصلك رسالة جاهزة على واتساب والوكالة تؤكد.",s1:"اختر سيارتك والتواريخ.",s2:"أرسل الطلب عبر واتساب.",s3:"تؤكد الوكالة وتسلمك المفاتيح أو توصل لك السيارة.",l_car:"السيارة",l_pick:"مكان التسليم",l_from:"من",l_to:"إلى",l_name:"الاسم",l_phone:"الهاتف",c_days:"المدة",c_rent:"الكراء",c_deliv:"التوصيل",c_total:"المجموع التقديري",send:"أرسل عبر واتساب",days:"يوم",e_dates:"المرجو اختيار تواريخ صحيحة.",e_name:"المرجو إدخال الاسم والهاتف.",terms_h:"شروط الكراء",t1:"رخصة سياقة صالحة وبطاقة تعريف أو جواز سفر.",t2:"يتم طلب ضمانة عند تسليم السيارة.",t3:"تُرجع السيارة نظيفة وبنفس مستوى الوقود.",t4:"المسافة والتأمين والسن الأدنى: تؤكدها الوكالة عند الحجز.",faq_h:"أسئلة شائعة",q1:"كيف أحجز؟",a1:"املأ النموذج أعلاه فيصلك الطلب على واتساب وتؤكد الوكالة التوفر.",q2:"هل السعر المعروض نهائي؟",a2:"هو تقدير (الأيام × السعر + التوصيل) والوكالة تؤكد السعر النهائي خاصة للمدد الطويلة.",q3:"هل توصلون إلى المطار؟",a3:"نعم، التوصيل إلى مطار محمد الخامس والمحمدية ممكن بالرسوم الظاهرة في النموذج.",q4:"هل يمكنني الإلغاء أو التعديل؟",a4:"نعم، أخبر الوكالة عبر واتساب في أقرب وقت.",loc_h:"أين نوجد",addr:"95 زنقة السلطان عبد الحميد، الطابق الأرضي، بورگون، الدار البيضاء",maps:"افتح في الخريطة",admin:"فضاء المسير",admin_h:"فضاء المسير",pin:"الرمز السري",login:"دخول",bad:"رمز خاطئ.",price_d:"السعر / اليوم",avail:"متوفرة",save:"حفظ",reset:"إعادة ضبط",saved:"تم الحفظ.",wa_t:"سلام Ferraji Cars، أريد حجز:"}};
const $=s=>document.querySelector(s),KEY="ferraji_fleet_v1";
let lang=localStorage.getItem("ferraji_lang")||"fr",fc="all",ft="all",over={};
try{over=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const t=k=>T[lang][k]||k,car=c=>({...c,...(over[c.id]||{})});
const fmt=n=>n.toLocaleString(lang==="ar"?"fr-MA":lang)+" "+CFG.currency;
const waUrl=(m)=>`https://wa.me/${CFG.whatsapp}${m?"?text="+encodeURIComponent(m):""}`;

function chips(el,vals,cur,set){el.innerHTML=vals.map(v=>`<button class="chip" aria-pressed="${v===cur}" data-v="${v}">${t(v)}</button>`).join("");
 el.onclick=e=>{const b=e.target.closest("button");if(b){set(b.dataset.v);renderFleet()}}}
function renderFleet(){
 chips($("#fCat"),["all","eco","premium","suv"],fc,v=>fc=v);chips($("#fTr"),["all","manual","auto"],ft,v=>ft=v);
 $("#cars").innerHTML=CARS.map(car).filter(c=>(fc==="all"||c.cat===fc)&&(ft==="all"||c.tr===ft)).map(c=>`
 <article class="card ${c.avail===false?"off":""}"><div class="ph"><img src="images/${c.img}.jpg" alt="${c.n}" loading="lazy"></div>
 <div class="in"><h3>${c.n}</h3><div class="meta">${t(c.cat)} · ${t(c.tr)} · ${t(c.fu)} · ${c.s} ${t("seats")}</div>
 <div class="price">${fmt(c.p)} <small>${t("perday")}</small></div>
 <a class="btn" href="#book" data-car="${c.id}">${c.avail===false?t("unav"):t("bookbtn")}</a></div></article>`).join("");
 document.querySelectorAll("[data-car]").forEach(a=>a.onclick=()=>{$("#fCar").value=a.dataset.car;calc()});
}
function renderForm(){
 const cv=$("#fCar").value,lv=$("#fLoc").value;
 $("#fCar").innerHTML=CARS.map(car).map(c=>`<option value="${c.id}" ${c.avail===false?"disabled":""}>${c.n} – ${fmt(c.p)}</option>`).join("");
 $("#fLoc").innerHTML=CFG.zones.map(z=>`<option value="${z.id}">${z[lang]}${z.fee?" (+"+fmt(z.fee)+")":""}</option>`).join("");
 if(cv)$("#fCar").value=cv;if(lv)$("#fLoc").value=lv;calc();
}
function state(){
 const c=car(CARS.find(x=>x.id===$("#fCar").value)||CARS[0]),z=CFG.zones.find(x=>x.id===$("#fLoc").value),
 a=new Date($("#fFrom").value),b=new Date($("#fTo").value),d=Math.round((b-a)/864e5);
 return{c,z,d:d>0?d:0,ok:d>0}}
function calc(){const s=state();
 $("#cDays").textContent=s.ok?`${s.d} ${t("days")}`:"–";$("#cRent").textContent=s.ok?fmt(s.d*s.c.p):"–";
 $("#cDel").textContent=fmt(s.z.fee);$("#cTot").textContent=s.ok?fmt(s.d*s.c.p+s.z.fee):"–"}
function send(){const s=state(),n=$("#fName").value.trim(),p=$("#fPhone").value.trim();
 if(!s.ok)return $("#err").textContent=t("e_dates");if(!n||!p)return $("#err").textContent=t("e_name");$("#err").textContent="";
 const m=`${T.fr.wa_t}\n• Voiture : ${s.c.n}\n• Lieu : ${s.z.fr}\n• Du ${$("#fFrom").value} au ${$("#fTo").value} (${s.d} jour(s))\n• Total estimé : ${s.d*s.c.p+s.z.fee} ${CFG.currency}\n• Nom : ${n}\n• Tél : ${p}`;
 window.open(waUrl(m),"_blank","noopener")}
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
 $("#faqList").innerHTML=[1,2,3,4].map(i=>`<details><summary>${t("q"+i)}</summary><p>${t("a"+i)}</p></details>`).join("");
 renderFleet();renderForm()}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{lang=b.dataset.l;localStorage.setItem("ferraji_lang",lang);applyLang()});
["#fCar","#fLoc","#fFrom","#fTo"].forEach(s=>$(s).addEventListener("input",calc));
$("#send").onclick=send;
$("#waHero").href=$("#waLoc").href=waUrl("");
$("#yr").textContent=new Date().getFullYear();
const today=new Date().toISOString().slice(0,10);$("#fFrom").min=$("#fTo").min=today;
$("#fFrom").addEventListener("change",()=>{$("#fTo").min=$("#fFrom").value||today});
const tk=document.createElementNS("http://www.w3.org/2000/svg","path");
tk.setAttribute("d","M25 115 A85 85 0 0 1 195 115");tk.setAttribute("stroke-dasharray","30 8");$("#ticks").append(tk);
/* Admin */
const dlg=$("#dlg");
$("#adminBtn").onclick=()=>{$("#pin").value="";$("#pinErr").textContent="";$("#pinBox").hidden=false;$("#adm").hidden=true;dlg.showModal()};
$("#dx").onclick=()=>dlg.close();
function admRows(){$("#admRows").innerHTML=CARS.map(car).map(c=>`<tr><td>${c.n}</td><td><input type="number" min="0" step="10" data-p="${c.id}" value="${c.p}"></td><td><input type="checkbox" data-a="${c.id}" ${c.avail===false?"":"checked"}></td></tr>`).join("")}
$("#pinOk").onclick=()=>{if($("#pin").value===CFG.adminPin){$("#pinBox").hidden=true;$("#adm").hidden=false;admRows()}else $("#pinErr").textContent=t("bad")};
$("#admSave").onclick=()=>{over={};CARS.forEach(c=>{over[c.id]={p:Math.max(0,+document.querySelector(`[data-p="${c.id}"]`).value||c.p),avail:document.querySelector(`[data-a="${c.id}"]`).checked}});
 localStorage.setItem(KEY,JSON.stringify(over));$("#admMsg").textContent=t("saved");renderFleet();renderForm()};
$("#admReset").onclick=()=>{over={};localStorage.removeItem(KEY);admRows();renderFleet();renderForm();$("#admMsg").textContent=t("saved")};

Object.assign(T.fr,{srv_h:"Nos services",sv1_h:"Économique ou premium",sv1_p:"De la Sandero à la Cayenne : une voiture pour chaque budget et chaque occasion.",sv2_h:"Voitures récentes",sv2_p:"Modèles 2026 et finitions haut de gamme, prêts à partir.",sv3_h:"Livraison",sv3_p:"Récupérez à l'agence ou faites-vous livrer à Casablanca, Mohammedia ou à l'aéroport.",sv4_h:"Réservation WhatsApp",sv4_p:"Une demande, une confirmation rapide, sans paperasse inutile."});
Object.assign(T.en,{srv_h:"Our services",sv1_h:"Economy or premium",sv1_p:"From the Sandero to the Cayenne: a car for every budget and every occasion.",sv2_h:"Recent cars",sv2_p:"2026 models and high-end trims, ready to go.",sv3_h:"Delivery",sv3_p:"Pick up at the agency or get delivered in Casablanca, Mohammedia or at the airport.",sv4_h:"WhatsApp booking",sv4_p:"One request, a quick confirmation, no needless paperwork."});
Object.assign(T.ar,{srv_h:"خدماتنا",sv1_h:"اقتصادية أو فاخرة",sv1_p:"من ساندييرو إلى كايين: سيارة لكل ميزانية ولكل مناسبة.",sv2_h:"سيارات حديثة",sv2_p:"موديلات 2026 وتجهيزات راقية جاهزة للانطلاق.",sv3_h:"التوصيل",sv3_p:"استلم من الوكالة أو نوصلها لك في الدار البيضاء أو المحمدية أو المطار.",sv4_h:"الحجز عبر واتساب",sv4_p:"طلب واحد وتأكيد سريع بدون أوراق زائدة."});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
function watch(){document.querySelectorAll(".rv:not(.in),.card:not(.in)").forEach((e,i)=>{e.style.setProperty("--d",(i%4)*.12+"s");io.observe(e)})}
document.querySelectorAll(".srv-c").forEach(c=>c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")}));
const _rf=renderFleet;renderFleet=function(){_rf();watch()};
applyLang();
