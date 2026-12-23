const API='http://localhost:3000';
const api=axios.create({baseURL:API,timeout:8000});
const THEME={Tutoring:['#6d28d9','#2563eb','📚'],Tailoring:['#be185d','#f59e0b','🧵'],Repairs:['#0e7490','#4f46e5','🔧'],Creative:['#c026d3','#f97316','🎨'],Cooking:['#dc2626','#f59e0b','🍳'],Fitness:['#059669','#0ea5e9','🏋️'],Music:['#7c3aed','#ec4899','🎵'],Gardening:['#15803d','#84cc16','🌿'],Other:['#8b5cf6','#f59e0b','✨']};
function art(cat){const [c1,c2,ic]=THEME[cat]||['#8b5cf6','#ec4899','✨'];
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="r"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="640" height="420" fill="url(#g)"/><circle cx="520" cy="60" r="190" fill="url(#r)"/><circle cx="90" cy="380" r="150" fill="url(#r)"/><circle cx="320" cy="210" r="110" fill="#000" fill-opacity=".18"/><text x="320" y="248" font-size="120" text-anchor="middle">${ic}</text></svg>`;
return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg).replace(/'/g,'%27')}
const FALLBACK=art('');
const REMOTE={Tutoring:['photo-1503676260728-1c00da094a0b','photo-1522202176988-66273c2fd55f'],Tailoring:['photo-1558769132-cb1aea458c5e','photo-1452860606245-08befc0ff44b','photo-1605289355680-75fb41239154'],Repairs:['photo-1530124566582-a618bc2615dc','photo-1621905251189-08b45d6a269e','photo-1581092160562-40aa08e78837'],Creative:['photo-1513364776144-60967b0f800f','photo-1561070791-2526d30994b5'],Cooking:['photo-1556910103-1c02745aae4d','photo-1466637574441-749b8f19452f'],Fitness:['photo-1544367567-0f2fcb009e0b','photo-1517836357463-d25dfeac3438'],Music:['photo-1511379938547-c1f69419868d','photo-1510915361894-db8b60106cb1'],Gardening:['photo-1416879595882-3373a0480b5b','photo-1585320806297-9794b3e4eeae']};
const uimg=id=>(/^(https?:|images\/)/.test(id)?id:`https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`).replace(/['"<>\s]/g,c=>'%'+c.charCodeAt(0).toString(16));
function imgFail(el){const l=JSON.parse(el.dataset.list),n=+(el.dataset.st||0)+1;el.dataset.st=n;if(n<l.length)el.src=l[n];else{el.onerror=null;el.src=art(el.dataset.cat)}}
const imgTag=(cat,lock,cls='',alt='',ids=[],img='')=>{const l=[img,...ids,...(REMOTE[cat]||[])].filter(Boolean).map(uimg);return `<img class="${cls}" loading="lazy" alt="${alt}" data-cat="${cat}" data-list='${JSON.stringify(l)}' src="${l[0]||art(cat)}" onerror="imgFail(this)">`};
const fd=d=>d?new Date(d+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICONS={Tutoring:'📚',Tailoring:'🧵',Repairs:'🔧',Creative:'🎨',Cooking:'🍳',Fitness:'🏋️',Music:'🎵',Gardening:'🌿',Other:'✨'};
const favs=()=>{try{return JSON.parse(localStorage.getItem('ss_favs')||'[]')}catch{return[]}};
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];localStorage.setItem('ss_favs',JSON.stringify(f));return f.includes(id)}
function toast(msg,err=false){let w=document.querySelector('.toast-wrap');const t=document.createElement('div');t.className='toast-x'+(err?' err':'');t.setAttribute('role','alert');t.textContent=msg;w.append(t);setTimeout(()=>t.remove(),3800)}
const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));
const avatarUrl=s=>s.personImage?s.personImage:s.gender?`https://randomuser.me/api/portraits/${s.gender==='m'?'men':'women'}/${s.avatar}.jpg`:`https://i.pravatar.cc/90?u=${encodeURIComponent(s.name)}`;
function cardHTML(s){const on=favs().includes(s.id),r=+s.rating||0;return `<div class="col-sm-6 col-lg-4 col-xl-3 reveal"><article class="skill-card">
<div class="thumb-wrap">${imgTag(s.category,s.id,'thumb',esc(s.title||s.category),s.photos||[],s.image||'')}<span class="cat-badge">${ICONS[s.category]||'⭐'} ${esc(s.category)}</span>
<button class="fav ${on?'on':''}" data-fav="${s.id}" aria-label="Save listing"><i class="bi bi-heart${on?'-fill':''}"></i></button></div>
<div class="p-3 d-flex flex-column flex-grow-1">
<div class="d-flex align-items-center gap-2 mb-2"><img class="avatar" alt="${esc(s.name)}" src="${avatarUrl(s)}" onerror="this.onerror=null;this.src=FALLBACK"><div><strong>${esc(s.name)}</strong><div class="stars small">${stars(r)} <span class="meta">${r||'New'}</span></div></div></div>
<h3 class="h6 fw-semibold">${esc(s.title||s.category)}</h3><p class="meta flex-grow-1">${esc(s.description).slice(0,90)}…</p>
<div class="meta"><div><i class="bi bi-calendar-event"></i>${s.startDate?fd(s.startDate)+' – '+fd(s.endDate):'Dates not set'}</div><div><i class="bi bi-clock"></i>${esc(s.availability)}</div><div><i class="bi bi-geo-alt"></i>${esc(s.location)}</div><div><i class="bi bi-telephone"></i>${esc(s.contact)}</div></div>
<a class="btn btn-grad w-100 mt-3" href="skill.html?id=${s.id}">View details <i class="bi bi-arrow-right"></i></a></div></article></div>`}
function reveal(){const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}}),{threshold:.1});document.querySelectorAll('.reveal:not(.show)').forEach(el=>io.observe(el))}
function layout(active){
const L=[['index.html','Home'],['skills.html','Browse Skills'],['categories.html','Categories'],['add.html','Add Your Skill'],['about.html','About & FAQ'],['messages.html','Messages']];
document.body.insertAdjacentHTML('afterbegin',`<header><nav class="navbar navbar-expand-lg fixed-top" aria-label="Main"><div class="container"><a class="brand grad-text" href="index.html">SkillSetu</a>
<button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Menu"><i class="bi bi-list text-white fs-2"></i></button>
<div class="collapse navbar-collapse" id="nv"><ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">${L.map(([h,t])=>`<li class="nav-item"><a class="nav-link ${h===active?'active':''}" href="${h}">${t}</a></li>`).join('')}
<li class="nav-item"><a class="btn btn-grad btn-sm ms-lg-2" href="skills.html?fav=1"><i class="bi bi-heart-fill"></i> Saved</a></li></ul></div></div></nav></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="container"><div class="row g-4"><div class="col-md-5"><div class="brand grad-text mb-2">SkillSetu</div><p class="meta">Bridging neighbours with local talent — tutors, tailors, fixers and creators, all in one place.</p></div>
<div class="col-6 col-md-3"><h6>Explore</h6><ul class="list-unstyled meta">${L.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
<div class="col-6 col-md-4"><h6>Contact</h6><p class="meta mb-1"><i class="bi bi-envelope"></i> hello@skillsetu.in</p><p class="meta mb-1"><i class="bi bi-telephone"></i> <a href="tel:+919876543210">+91 98765 43210</a></p><p class="meta"><i class="bi bi-geo-alt"></i> Chennai, Tamil Nadu</p><div class="fs-4 d-flex gap-3"><a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="#" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a><a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a></div></div></div>
<hr class="border-secondary"><p class="meta text-center mb-0">© 2026 SkillSetu · Built with Bootstrap, Axios &amp; json-server</p></div></footer>
<div class="toast-wrap" aria-live="polite"></div><button id="topBtn" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`);
const tb=document.getElementById('topBtn');addEventListener('scroll',()=>tb.style.display=scrollY>400?'block':'none');tb.onclick=()=>scrollTo({top:0,behavior:'smooth'});reveal()}
document.addEventListener('click',e=>{const f=e.target.closest('[data-fav]');if(f){const on=toggleFav(+f.dataset.fav);f.classList.toggle('on',on);f.innerHTML=`<i class="bi bi-heart${on?'-fill':''}"></i>`;toast(on?'Saved to favourites ❤️':'Removed from favourites')}});
function countUp(el){const t=+el.dataset.to;let n=0;const st=Math.max(1,Math.ceil(t/60));const i=setInterval(()=>{n=Math.min(t,n+st);el.textContent=n.toLocaleString()+(el.dataset.s||'');if(n>=t)clearInterval(i)},25)}
