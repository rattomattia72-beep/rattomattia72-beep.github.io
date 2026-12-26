
const projectData={
partika:{title:'PARTIKA',status:['In development','In sviluppo'],visual:'partika',desc:['A 3D assembly game that explores everyday objects one component at a time. Learn how things fit together through hands-on puzzles, from simple items to more intricate mechanisms. The project is currently in development; the artwork is an illustrative concept.','Un gioco di assemblaggio 3D che esplora gli oggetti quotidiani, un componente alla volta. Scopri come si incastrano attraverso rompicapi, dagli oggetti semplici ai meccanismi più complessi. Il progetto è in sviluppo; l’immagine è un concept illustrativo.']},
life:{title:'LIFE 72',status:['Concept','Concept'],visual:'life',desc:['An app concept for organizing recurring expenses, income and everyday financial commitments in one clear view. This is an exploratory concept, not an available product.','Un concept di app per organizzare spese ricorrenti, entrate e impegni finanziari quotidiani in una visione chiara. È un progetto esplorativo, non ancora disponibile.']}
};
const dialog=document.getElementById('projectDialog'), mount=document.getElementById('detailMount'), menu=document.getElementById('menu'), nav=document.getElementById('nav');
let lang='en',activeProject=null,lastTrigger=null;
try{const saved=localStorage.getItem('mr72_language');if(saved==='it'||saved==='en')lang=saved;}catch(_){}
function tr(a){return a[lang==='it'?1:0]}
function setLanguage(next){lang=next;document.documentElement.lang=lang;document.querySelectorAll('[data-en][data-it]').forEach(el=>{el.textContent=el.dataset[lang]});document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));menu.setAttribute('aria-label',lang==='it'?'Apri menu':'Open menu');nav.setAttribute('aria-label',lang==='it'?'Navigazione principale':'Main navigation');dialog?.querySelector('.close')?.setAttribute('aria-label',lang==='it'?'Chiudi':'Close');try{localStorage.setItem('mr72_language',lang)}catch(_){}if(activeProject)renderProject(activeProject)}
function toggleMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';menu.setAttribute('aria-label',open?(lang==='it'?'Chiudi menu':'Close menu'):(lang==='it'?'Apri menu':'Open menu'))}
function renderProject(key){
 const p=projectData[key];if(!p||!mount)return;mount.replaceChildren();
 if(p.visual){const visual=document.createElement('div');visual.className='detail-visual '+p.visual+'-detail';const art=document.createElement('div');art.className='detail-atlas';art.setAttribute('aria-hidden','true');visual.append(art);mount.append(visual)}
 const body=document.createElement('div');body.className='detail-body';
 const status=document.createElement('div');status.className='status';status.textContent=tr(p.status);
 const h=document.createElement('h2');h.id='detailTitle';h.textContent=p.title;
 const desc=document.createElement('p');desc.textContent=tr(p.desc);body.append(status,h,desc);mount.append(body)
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}});
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{lastTrigger=b;activeProject=b.dataset.project;renderProject(activeProject);dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.close').focus()}));
dialog?.querySelector('.close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()});
dialog?.addEventListener('close',()=>{document.body.style.overflow='';activeProject=null;lastTrigger?.focus()});
setLanguage(lang);
