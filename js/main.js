const pages=[["index.html","الرئيسية"],["places.html","الأماكن"],["guide.html","الدليل"],["gallery.html","المعرض"],["contact.html","تواصل"]];
const current=location.pathname.split("/").pop()||"index.html";
const nav=document.querySelector(".nav-links");
if(nav)nav.innerHTML=pages.map(([url,label])=>`<a href="${url}" class="${current===url?"active":""}">${label}</a>`).join("");
const footer=document.querySelector(".footer-links");
if(footer)footer.innerHTML=pages.map(([url,label])=>`<a href="${url}">${label}</a>`).join("");
const menu=document.querySelector(".menu-btn");
if(menu)menu.addEventListener("click",()=>{nav.classList.toggle("open");menu.setAttribute("aria-expanded",nav.classList.contains("open"));});
const theme=document.querySelector(".theme-toggle");
if(theme){if(localStorage.getItem("alex-theme")==="dark")document.body.classList.add("dark");theme.addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("alex-theme",document.body.classList.contains("dark")?"dark":"light");});}
const search=document.querySelector("#placeSearch"),filters=document.querySelectorAll(".filter-btn");
function filterPlaces(){const q=(search?.value||"").trim().toLowerCase(),active=document.querySelector(".filter-btn.active")?.dataset.filter||"all";let shown=0;document.querySelectorAll(".place-card").forEach(card=>{const ok=card.dataset.name.toLowerCase().includes(q)&&(active==="all"||card.dataset.type===active);card.hidden=!ok;if(ok)shown++;});const empty=document.querySelector(".empty-state");if(empty)empty.style.display=shown?"none":"block";}
if(search)search.addEventListener("input",filterPlaces);
filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(b=>b.classList.remove("active"));btn.classList.add("active");filterPlaces();}));
const form=document.querySelector("#contactForm");
if(form)form.addEventListener("submit",e=>{e.preventDefault();let valid=true;[["name",v=>v.trim().length>=3,"اكتبي الاسم (3 حروف على الأقل)."],["email",v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),"اكتبي بريدًا إلكترونيًا صحيحًا."],["subject",v=>v.trim().length>0,"اكتبي موضوع الرسالة."],["message",v=>v.trim().length>=10,"الرسالة لازم تكون 10 أحرف على الأقل."]].forEach(([id,check,msg])=>{const input=form.elements[id],group=input.closest(".form-group"),error=group.querySelector(".error"),ok=check(input.value);group.classList.toggle("invalid",!ok);error.textContent=ok?"":msg;if(!ok)valid=false;});const success=document.querySelector(".success");if(success){success.style.display=valid?"block":"none";if(valid)form.reset();}});