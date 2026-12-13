const $ = (id) => document.getElementById(id);
const translations = {
 en:{navAbout:"About",navExplore:"Explore",navLibrary:"PDF Library",navVideos:"Videos",navArticles:"Articles",navContact:"Contact",heroTitle:'Understand the planet.<br><span>Protect our future.</span>',heroText:"A free, independent learning platform for environmental protection, safer food, public health and sustainable living.",exploreBtn:"Explore knowledge",aboutTitle:"A clearer view of the challenges shaping our world.",aboutText:"MRH GreenLens is a non-profit public-awareness initiative that brings research, educational resources and practical knowledge closer to ordinary people. We believe accessible information can help communities recognise risks, ask better questions and make responsible choices.",exploreTitle:"Knowledge for a living planet.",libraryTitle:"The open resource library.",videoTitle:"Stories and science<br>that inspire action.",articlesTitle:"Understand the issues.",contactTitle:"Let's make knowledge accessible."},
 bn:{navAbout:"পরিচিতি",navExplore:"অন্বেষণ",navLibrary:"পিডিএফ সংগ্রহ",navVideos:"ভিডিও",navArticles:"প্রবন্ধ",navContact:"যোগাযোগ",heroTitle:'পৃথিবীকে বুঝুন।<br><span>ভবিষ্যৎকে রক্ষা করুন।</span>',heroText:"পরিবেশ সুরক্ষা, নিরাপদ খাদ্য, জনস্বাস্থ্য ও টেকসই জীবনযাপনের জন্য একটি বিনামূল্যের শিক্ষামূলক প্ল্যাটফর্ম।",exploreBtn:"জ্ঞান অন্বেষণ করুন",aboutTitle:"আমাদের পৃথিবীর চ্যালেঞ্জগুলিকে আরও স্পষ্টভাবে জানুন।",aboutText:"MRH GreenLens একটি অলাভজনক জনসচেতনতামূলক উদ্যোগ। গবেষণা, শিক্ষামূলক উপকরণ ও ব্যবহারিক জ্ঞান সাধারণ মানুষের কাছে পৌঁছে দেওয়াই আমাদের লক্ষ্য।",exploreTitle:"জীবন্ত পৃথিবীর জন্য জ্ঞান।",libraryTitle:"উন্মুক্ত তথ্যভাণ্ডার।",videoTitle:"যে গল্প ও বিজ্ঞান<br>কর্মে অনুপ্রাণিত করে।",articlesTitle:"সমস্যাগুলি বুঝুন।",contactTitle:"জ্ঞানকে সকলের কাছে পৌঁছে দিই।"},
 hi:{navAbout:"परिचय",navExplore:"खोजें",navLibrary:"पीडीएफ संग्रह",navVideos:"वीडियो",navArticles:"लेख",navContact:"संपर्क",heroTitle:'धरती को समझें।<br><span>भविष्य की रक्षा करें।</span>',heroText:"पर्यावरण संरक्षण, सुरक्षित भोजन, जनस्वास्थ्य और टिकाऊ जीवन के लिए एक निःशुल्क शैक्षिक मंच।",exploreBtn:"ज्ञान देखें",aboutTitle:"हमारी दुनिया की चुनौतियों को स्पष्ट रूप से समझें।",aboutText:"MRH GreenLens एक गैर-लाभकारी जन-जागरूकता पहल है। हमारा उद्देश्य शोध, शैक्षिक संसाधन और उपयोगी ज्ञान आम लोगों तक पहुँचाना है।",exploreTitle:"जीवंत धरती के लिए ज्ञान।",libraryTitle:"खुला संसाधन पुस्तकालय।",videoTitle:"ऐसी कहानियाँ और विज्ञान<br>जो कार्रवाई के लिए प्रेरित करें।",articlesTitle:"मुद्दों को समझें।",contactTitle:"ज्ञान को सभी के लिए सुलभ बनाएँ।"}
};
const initialResources = [
 {id:"seed1",title:"WHO: Air pollution and health",type:"article",topic:"Environment",lang:"English",url:"https://www.who.int/health-topics/air-pollution",description:"Public-health information about air pollution, exposure and health impacts."},
 {id:"seed2",title:"Five keys to safer food",type:"pdf",topic:"Food Safety",lang:"English",url:"https://www.who.int/publications/i/item/9789241594639",description:"WHO educational guidance on keeping food safe and preventing foodborne illness."},
 {id:"seed3",title:"Convention on Biological Diversity",type:"article",topic:"Biodiversity",lang:"English",url:"https://www.cbd.int/intro/",description:"An introduction to biodiversity and global conservation efforts."},
 {id:"seed4",title:"UN Sustainable Development Goals",type:"article",topic:"Sustainable Development",lang:"English",url:"https://sdgs.un.org/goals",description:"The global goals for a more equitable and sustainable future."},
 {id:"seed5",title:"WHO: Food safety",type:"article",topic:"Food Safety",lang:"English",url:"https://www.who.int/news-room/fact-sheets/detail/food-safety",description:"Key facts about foodborne hazards and safer food systems."}
];
const localKey="mrhGreenLensResourcesV1";
function getResources(){try{return [...initialResources,...JSON.parse(localStorage.getItem(localKey)||"[]")]}catch{return initialResources}}
function safeText(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderResources(){
 const q=$("searchInput").value.toLowerCase().trim(), type=$("typeFilter").value, topic=$("topicFilter").value;
 const list=getResources().filter(r=>(type==="all"||r.type===type)&&(topic==="all"||r.topic===topic)&&[r.title,r.description,r.topic,r.lang].join(" ").toLowerCase().includes(q));
 $("resourceList").innerHTML=list.map(r=>`<article class="resource-card"><div class="resource-meta"><span>${safeText(r.topic.toUpperCase())} · ${safeText(r.lang)}</span><span class="resource-type">${r.type.toUpperCase()}</span></div><h3>${safeText(r.title)}</h3><p>${safeText(r.description||"Open this educational resource.")}</p><a href="${safeText(r.url)}" target="_blank" rel="noopener">Open resource ↗</a></article>`).join("");
 $("emptyState").hidden=list.length>0;
 renderAdminList();
}
["searchInput","typeFilter","topicFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderResources));
$("language").addEventListener("change",e=>{const t=translations[e.target.value];document.documentElement.lang=e.target.value;document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t[el.dataset.i18n];if(v)el.innerHTML=v})});
$("year").textContent=new Date().getFullYear();
$("menuToggle").addEventListener("click",()=>$("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("nav").classList.remove("open")));
const modal=$("adminModal");
$("adminOpen").addEventListener("click",()=>{modal.hidden=false;renderAdminList()});
$("adminClose").addEventListener("click",()=>modal.hidden=true);
modal.addEventListener("click",e=>{if(e.target===modal)modal.hidden=true});
function renderAdminList(){
 const added=(()=>{try{return JSON.parse(localStorage.getItem(localKey)||"[]")}catch{return []}})();
 $("adminList").innerHTML=added.length?added.map(r=>`<div class="admin-item"><span>${safeText(r.title)} <small>(${safeText(r.type)})</small></span><button data-remove="${safeText(r.id)}">Remove</button></div>`).join(""):"<p class='small-note'>No locally added resources yet.</p>";
 $("adminList").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{const next=added.filter(r=>r.id!==b.dataset.remove);localStorage.setItem(localKey,JSON.stringify(next));renderResources()}));
}
$("resourceForm").addEventListener("submit",e=>{
 e.preventDefault();
 const added=(()=>{try{return JSON.parse(localStorage.getItem(localKey)||"[]")}catch{return []}})();
 added.unshift({id:"local"+Date.now(),title:$("rTitle").value.trim(),type:$("rType").value,topic:$("rTopic").value,lang:$("rLang").value,url:$("rUrl").value.trim(),description:$("rDescription").value.trim()});
 localStorage.setItem(localKey,JSON.stringify(added));e.target.reset();renderResources();
});
$("exportData").addEventListener("click",()=>{const data=localStorage.getItem(localKey)||"[]";const blob=new Blob([data],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mrh-greenlens-resources.json";a.click();URL.revokeObjectURL(a.href)});
$("importData").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!Array.isArray(data))throw Error();localStorage.setItem(localKey,JSON.stringify(data));renderResources();alert("Local resources imported.")}catch{alert("Could not import. Please select a valid exported JSON file.")}e.target.value=""});
$("resetData").addEventListener("click",()=>{if(confirm("Remove all locally added resources from this browser?")){localStorage.removeItem(localKey);renderResources()}});
renderResources();
