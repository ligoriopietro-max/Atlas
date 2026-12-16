/* Shared local demo storage; deliberately not an authentication or payment system. */
(function(root){
'use strict';
const M=root.AtlasWorkspace, D=root.AtlasStoryData;
const K='atlas-stories-drafts-v1', A='atlas-stories-assigned-v1', W='atlas-workspace-fiction-v1';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const list=k=>{const x=read(k,[]);return Array.isArray(x)?x:[]};
const put=(k,x)=>{try{localStorage.setItem(k,JSON.stringify(x));return true}catch{return false}};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>root.crypto?.randomUUID?.()||'story-'+Date.now()+'-'+Math.random().toString(36).slice(2);
const clip=(x,n)=>typeof x==='string'?x.slice(0,n):'';
const picture=x=>typeof x==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x)&&x.length<700000?x:'';
function clean(x){
 if(!x||!Array.isArray(x.pages)||!x.pages.length)return null;
 return {id:clip(x.id,100)||uid(),title:clip(x.title,110),category:clip(x.category,40)||'Personalizzato',age:clip(x.age,50)||'Tutte le età',goal:clip(x.goal,180),pages:x.pages.slice(0,16).map(p=>({text:clip(p?.text,400),image:Object.hasOwn(D.symbols,p?.image)?p.image:'',photo:picture(p?.photo)})),updated:clip(x.updated,40)};
}
const valid=x=>x&&x.title.trim()&&x.pages.length&&x.pages.every(p=>p.text.trim());
const state=()=>M?.normalize(read(W,M.fresh()));
const permitted=(p,a,w=false)=>!!M&&(w?M.canWrite(state(),p,a):M.canRead(state(),p,a));
const profiles=(p,a)=>M?.people.some(x=>x.id===p)&&M?.pros.some(x=>x.id===a);
const drafts=role=>list(K).filter(x=>x?.role===role).map(x=>clean(x.story)).filter(Boolean);
function saveDraft(role,story){const s=clean(story);if(!valid(s))return false;s.updated=new Date().toISOString();return put(K,[...list(K).filter(x=>!(x?.role===role&&x.story?.id===s.id)),{role,story:s}])}
const removeDraft=(role,id)=>put(K,list(K).filter(x=>!(x?.role===role&&x.story?.id===id)));
const notes=['Non ancora letto','Letto insieme','Da adattare','Formato utile','Vorremmo confrontarci'];
const all=()=>list(A).filter(x=>x&&typeof x.id==='string'&&profiles(x.p,x.a)&&valid(clean(x.story))).map(x=>({...x,story:clean(x.story),goal:clip(x.goal,180),observation:notes.includes(x.observation)?x.observation:notes[0]}));
const visible=(role,p,a)=>all().filter(x=>x.p===p&&permitted(x.p,x.a)&&(role==='family'||x.a===a));
function assign(p,a,story,goal){const s=clean(story);if(!valid(s)||!permitted(p,a,true))return false;
 return put(A,[...all(),{id:uid(),p,a,story:s,goal:clip(goal,180),observation:notes[0],created:new Date().toISOString()}]);}
function withdraw(p,a,id){if(!permitted(p,a,true)||!visible('pro',p,a).some(x=>x.id===id))return false;return put(A,all().filter(x=>!(x.p===p&&x.a===a&&x.id===id)))}
function observe(p,id,value){if(!notes.includes(value)||!visible('family',p).some(x=>x.id===id))return false;return put(A,all().map(x=>x.p===p&&x.id===id?{...x,observation:value}:x))}
function url(role,p,a,id){const params=new URLSearchParams({mode:role==='pro'?'lab':'family',tab:'assigned'});if(p)params.set('p',p);if(a&&role==='pro')params.set('a',a);if(id)params.set('assignment',id);return 'strumenti/racconti/index.html?'+params}
function panel(p,a,role){
 if(!['pro','family'].includes(role)||role==='pro'&&!permitted(p,a))return '';
 const items=visible(role,p,a);
 return '<article class="aw-card"><h2>Racconti sociali</h2><p>'+ (role==='pro'?'Crea racconti e condividi copie con questa persona, se autorizzato.':'Leggi gratuitamente i racconti condivisi dai professionisti autorizzati.')+'</p><a class="btn" href="'+esc(url(role,p,a))+'">'+(role==='pro'?'Apri Racconti sociali · Atlas Lab':'Apri i miei racconti')+'</a>'+ (items.length?'<ul class="aw-list">'+items.map(x=>'<li><a href="'+esc(url(role,p,a,x.id))+'">'+esc(x.story.title)+'</a> · '+esc(x.observation)+'</li>').join('')+'</ul>':'<p class="aw-muted">Nessun racconto condiviso attivo.</p>')+'<p class="aw-muted">Demo locale: soltanto dati inventati.</p></article>';
}
root.AtlasStories={K,A,W,uid,clean,valid,drafts,saveDraft,removeDraft,visible,assign,withdraw,observe,notes,panel,permitted,esc};
})(window);
