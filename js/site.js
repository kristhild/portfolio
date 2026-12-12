// ---- Edit these ----
const CONTACT={email:'kristinahildebrandt3@gmail.com',linkedin:'https://www.linkedin.com/in/kristina-hildebrandt-451124378/',location:'St. Paul, MN'};
const FIELDS='Software engineering / AI / Data / Consulting';
// --------------------
const CH=[['index.html','Home','00'],['about.html','About Me','01'],['projects.html','Projects','02'],['experience.html','Experience','03'],['skills.html','Skills','04'],['aspirations.html','Career Aspirations','05','Coming soon'],['resume.html','Resume','06']];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);
const load=async f=>{try{const r=await fetch('data/'+f);if(!r.ok)throw 0;return await r.json()}catch{const m=$('#content');if(m)m.innerHTML='<p class="note">Could not load '+f+'. Open the site through a local server (run <code>python -m http.server</code> in this folder) instead of double-clicking the file.</p>';return null}};
const links=l=>Object.entries(l||{}).filter(([,v])=>v).map(([k,v])=>`<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k[0].toUpperCase()+k.slice(1))}</a>`).join('');

const dlg=document.createElement('dialog');
dlg.setAttribute('aria-label','Library menu');
dlg.innerHTML=`<div class="dr"><button class="x" type="button" aria-label="Close menu">✕</button><small>A personal library</small><h2>Find your chapter.</h2><ol>${CH.map(c=>`<li class="${c[3]?'dim':''}"><a href="${c[0]}"><span>${c[2]}</span>${c[1]}${c[3]?`<em>${c[3]}</em>`:''}</a></li>`).join('')}</ol><p>The next chapters are still being written.</p><small>Kristina Hildebrandt</small></div>`;
document.body.append(dlg);
dlg.querySelector('.x').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
document.addEventListener('click',e=>{if(e.target.closest('[data-menu]'))dlg.showModal()});
const gh=$('[data-gh]'),li=$('[data-li]');if(gh)gh.href=CONTACT.github;if(li)li.href=CONTACT.linkedin;

const hint=$('#hint');
if(hint){const d=hint.textContent;document.querySelectorAll('.book').forEach(b=>{const on=()=>hint.textContent=b.dataset.hint,off=()=>hint.textContent=d;b.addEventListener('mouseenter',on);b.addEventListener('focus',on);b.addEventListener('mouseleave',off);b.addEventListener('blur',off)})}

// ---- project media: an archival photo plate with corner mounts ----
const CORNERS='<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';
const mediaHTML=p=>{
  const m=p.media;if(!m||!m.type)return '';
  if(m.type==='image'&&m.src){
    const win=`<div class="win"><img src="${esc(m.src)}" alt="${esc(p.title)}" loading="lazy"></div>`;
    return m.url
      ? `<figure class="plate">${CORNERS}<a class="plate-link" href="${esc(m.url)}" target="_blank" rel="noopener" aria-label="Visit ${esc(p.title)}">${win}<figcaption class="cap">Visit the live site →</figcaption></a></figure>`
      : `<figure class="plate">${CORNERS}${win}</figure>`;
  }
  if(m.type==='slideshow'&&m.images?.length){
    return `<figure class="plate gallery" tabindex="0" aria-label="${esc(p.title)} photo gallery">${CORNERS}<div class="win">${m.images.map((s,i)=>`<img src="${esc(s)}" alt="${esc(p.title)}, photo ${i+1}" loading="lazy" class="${i?'':'on'}">`).join('')}</div><figcaption class="gbar"><button type="button" class="gp" aria-label="Previous photo">‹</button><span class="gc">1 / ${m.images.length}</span><button type="button" class="gn" aria-label="Next photo">›</button></figcaption></figure>`;
  }
  return '';
};
const bindGalleries=root=>root.querySelectorAll('.gallery').forEach(g=>{
  const imgs=[...g.querySelectorAll('img')];let i=0;
  const show=n=>{i=(n+imgs.length)%imgs.length;imgs.forEach((im,k)=>im.classList.toggle('on',k===i));g.querySelector('.gc').textContent=`${i+1} / ${imgs.length}`};
  g.querySelector('.gp').onclick=()=>show(i-1);
  g.querySelector('.gn').onclick=()=>show(i+1);
  g.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
});

const page=document.body.dataset.page;
if(page==='projects')(async()=>{
  const d=await load('projects.json');if(!d)return;
  const P=[...d.projects].sort((a,b)=>(b.featured|0)-(a.featured|0)||b.year-a.year);
  const cats=['All',...new Set(P.map(p=>p.category))];
  const el=$('#content');let cur='All';
  const draw=()=>{
    el.innerHTML=`<div role="group" aria-label="Filter projects">${cats.map(c=>`<button class="chip" aria-pressed="${c===cur}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div><div style="margin-top:1.5rem">${P.filter(p=>cur==='All'||p.category===cur).map(p=>`<article class="card">${mediaHTML(p)}<h3>${esc(p.title)}</h3><div class="meta">${esc(p.category)} · ${esc(p.year)} · ${esc(p.status)}</div><p>${esc(p.summary)}</p><div>${(p.tags||[]).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div><div class="links">${links(p.links)}</div></article>`).join('')||'<p class="note">No projects in this category yet.</p>'}</div>`;
    el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cur=b.dataset.c;draw();el.querySelector(`[data-c="${cur}"]`).focus()});
    bindGalleries(el);
  };
  draw()})();

if(page==='experience')(async()=>{
  const d=await load('experience.json');if(!d)return;
  const item=x=>`<div class="entry"><h3>${esc(x.title)}</h3><div class="meta">${esc(x.org)} · ${esc(x.place)} · ${esc(x.dates)}</div>${x.detail?`<p class="meta">${esc(x.detail)}</p>`:''}<ul>${(x.points||[]).map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`;
  $('#content').innerHTML=`<h2>Work &amp; research</h2>${d.experience.map(item).join('')}<h2>Education</h2>${d.education.map(item).join('')}`})();

if(page==='skills')(async()=>{
  const d=await load('skills.json');if(!d)return;
  $('#content').innerHTML=d.groups.map(g=>`<h2>${esc(g.name)}</h2><div>${g.items.map(i=>`<span class="chip">${esc(i)}</span>`).join('')}</div>`).join('')})();