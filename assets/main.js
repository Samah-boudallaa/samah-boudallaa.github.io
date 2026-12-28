(()=>{
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, fr=root.lang==='fr', tr=(f,e)=>fr?f:e;
const keep=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const old={'#/home':'home','#/projets':'projects','#/parcours':'journey','#/formation':'education','#/contact':'contact'};
function legacy(){const key=old[location.hash]; if(key)location.replace('#'+key)}
legacy();addEventListener('hashchange',legacy);
const menu=$('#menu'),nav=$('#navigation');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>{
 const open=!nav.classList.contains('open');
 toggle(open);
 if(open)nav.querySelector('a').focus({preventScroll:true})
};
document.addEventListener('click',ev=>{if(!menu.contains(ev.target))toggle(false)});
document.addEventListener('focusin',ev=>{if(!$('header').contains(ev.target))toggle(false)});
function themeLabel(){
 let dark=root.dataset.theme==='dark';
 const label=dark?tr('Activer le thème clair','Use light theme'):tr('Activer le thème sombre','Use dark theme');
 $('#theme').setAttribute('aria-label',label);$('#theme').title=label;
 $('meta[name="theme-color"]').content=dark?'#080f20':'#fbfbf9';
}
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';keep('t',root.dataset.theme);themeLabel()};
themeLabel();
if(location.protocol==='file:'){
 const themeLinks=()=>{
  for(const a of all('a[href*=".html"]')){
   const u=new URL(a.href);if(u.protocol!=='file:')continue;
   u.searchParams.set('theme',root.dataset.theme);
   if(!a.closest('.lang')&&a.dataset.command!=='language')u.searchParams.set('lang',root.lang);
   a.href=u.href
  }
 };
 new MutationObserver(themeLinks).observe(root,{attributes:true,attributeFilter:['data-theme']});
 themeLinks();
}
const form=$('#message');
function switchLanguage(e){
 const dest=$('.lang a:not([aria-current])');
 keep('l',dest.lang);
 if(location.protocol==='file:'){
  const u=new URL(dest.href);u.searchParams.set('lang',dest.lang);u.searchParams.set('theme',root.dataset.theme);
  dest.href=u.href;e.currentTarget.href=u.href;
 }
 if(form){
  let u=new URL(dest.href); u.hash=location.hash;
  if(window.scrollY>160)u.hash=$('nav [aria-current]')?.dataset.key||'home';
  const active=$('[data-filter][aria-pressed=true]')?.dataset.filter;
  if(active&&active!=='all')u.searchParams.set('filter',active);
  e.currentTarget.href=u.href;
 }
}
$('.lang a:not([aria-current])').addEventListener('click',switchLanguage);
$('.lang [aria-current]').onclick=e=>e.preventDefault();
const palette=$('#quick'),q=$('#query'),items=all('.q-list a');
let selected=-1,links=[];
function mark(idx){
 selected=idx;
 for(const item of links)item.classList.toggle('selected',item===links[idx]);
 links[idx]?.scrollIntoView({block:'nearest'})
}
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function narrow(){
 for(const item of items){
  item.classList.remove('selected');
  item.hidden=!normal(item.textContent+' '+item.dataset.keywords).includes(normal(q.value.trim()))
 }
 links=items.filter(a=>!a.hidden);$('.q-list p').hidden=links.length>0;
 mark(q.value&&links.length?0:-1);
}
function openQuick(){toggle(false);palette.showModal();q.value='';q.focus();narrow();$('.q-list').scrollTop=0}
$('#search').onclick=openQuick;$('#dismiss').onclick=()=>palette.close();q.oninput=narrow;
for(const a of items)a.addEventListener('click',event=>{
 palette.close();if(a.dataset.command==='theme'){event.preventDefault();$('#theme').click()}
 if(a.dataset.command==='language')switchLanguage(event)
});
for(const d of all('dialog'))d.onclick=e=>{if(e.target===d)d.close()};
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault();if(palette.open)palette.close();else if(!$('dialog[open]'))openQuick()
 }else if(palette.open&&links.length){
  if(['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();q.focus();
   mark((selected+(e.key==='ArrowDown'?1:selected===-1?0:-1)+links.length)%links.length)
  }else if(e.key==='Enter'&&e.target===q){e.preventDefault();links[Math.max(0,selected)].click()}
 }else if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
});
const sections=all('main>section[id]'), navLinks=all('#navigation a');
function scrollUI(){
 const range=root.scrollHeight-innerHeight;
 $('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(range||1)))+')';
 if(!sections.length)return;
 let active=sections.filter(s=>s.getBoundingClientRect().top<=Math.max(112,innerHeight*.25)).at(-1)||sections[0];
 if(range-scrollY<3)active=sections.at(-1);
 for(const a of navLinks){
  if(a.dataset.key===active.id){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location');}
  else a.removeAttribute('aria-current')
 }
}
scrollUI();addEventListener('scroll',scrollUI,{passive:true});addEventListener('resize',scrollUI);
const filters=all('[data-filter]');
function filter(key){
 let count=0;
 for(const a of filters)a.setAttribute('aria-pressed',String(a.dataset.filter===key));
 for(const item of all('[data-type]')){
  item.hidden=key!=='all'&&item.dataset.type!==key;if(!item.hidden)count++;
 }
 $('.others').open=key!=='all';$('.others').hidden=!$('.small-entry:not([hidden])');
 $('#count').textContent=count+tr(' projets',' projects');
 scrollUI()
}
for(const a of filters)a.onclick=()=>filter(a.dataset.filter);
const initial=new URLSearchParams(location.search).get('filter');
if(initial&&filters.some(a=>a.dataset.filter===initial))filter(initial);
const steps=all('.stage button');
function step(b){
 for(const a of steps){
  a.setAttribute('aria-expanded',String(a===b));
  document.getElementById(a.getAttribute('aria-controls')).hidden=a!==b;
 }
}
if(steps.length){
 step(steps[0]);steps.forEach((b,j)=>{
 b.onclick=()=>step(b);
 b.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   const k=(j+(e.key==='ArrowRight'?1:-1)+steps.length)%steps.length;
   e.preventDefault();steps[k].focus();step(steps[k])
  }
 }
 });
 const viewer=$('#viewer');
 $('#dismiss-image').onclick=()=>viewer.close();
 all('.open-image').forEach(a=>a.onclick=e=>{
  if(!viewer.showModal||e.ctrlKey||e.metaKey)return;
  e.preventDefault();viewer.querySelector('div').replaceChildren(a.querySelector('img').cloneNode());
  viewer.showModal()
 })
}
const values=all('.cells span').map(e=>Number(e.textContent)).filter(Number.isFinite);
if(values.length){
 const sum=values.reduce((s,n)=>s+n,0);
 const operations={SUM:sum,AVG:sum/values.length,COUNT:values.length,MIN:Math.min(...values),MAX:Math.max(...values)};
 all('[data-agg]').forEach(b=>b.onclick=()=>{
  all('[data-agg]').forEach(x=>x.setAttribute('aria-pressed',String(b===x)));
  $('#calc').value=operations[b.dataset.agg].toFixed(b.dataset.agg==='COUNT'?0:2)
 })
}
if(!form)return;
const email=$('.address a').textContent, feedback=$('#status'), submit=form.querySelector('button');
let copyClock;
$('#copy').onclick=async()=>{
 let msg=$('#copied');clearTimeout(copyClock);
 try{await navigator.clipboard.writeText(email);msg.textContent=tr('Adresse copiée.','Email address copied.')}
 catch{let r=document.createRange();r.selectNodeContents($('.address a'));getSelection().removeAllRanges();getSelection().addRange(r);
 msg.textContent=tr('Copiez l’adresse sélectionnée.','Copy the selected address.')}
 copyClock=setTimeout(()=>msg.textContent='',4500)
};
form.oninput=e=>{e.target.setCustomValidity('');feedback.replaceChildren()};
$('.draft').onclick=()=>{
 if(!form.reportValidity())return;
 const d=new FormData(form);
 if(!d.get('message').trim()){form.elements.message.setCustomValidity(tr('Veuillez remplir ce champ.','Please complete this field.'));form.reportValidity();return}
 const body=d.get('message')+'\n\n'+d.get('name')+' ('+d.get('email')+')';
 location.href='mailto:'+email+'?subject='+encodeURIComponent(d.get('_subject'))+'&body='+encodeURIComponent(body)
};
form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled)return;
 const fields=Object.fromEntries(new FormData(form));
 if(fields._honey)return;
 for(const name of ['name','email','_subject','message']){
  fields[name]=fields[name].trim();
  if(!fields[name]){
   form.elements[name].setCustomValidity(tr('Veuillez remplir ce champ.','Please complete this field.'));
   form.reportValidity();return
  }
 }
 const original=submit.innerHTML;submit.disabled=true;submit.textContent=tr('Envoi en cours…','Sending…');
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),20000);
 feedback.replaceChildren();
 try{
  const r=await fetch(form.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{
   method:'POST',signal:ctl.signal,headers:{Accept:'application/json','Content-Type':'application/json'},
   body:JSON.stringify({...fields,_replyto:fields.email,_captcha:'false',_template:'table'})
  });
  if(!r.ok)throw Error();
  const j=await r.json();
  if(![true,'true'].includes(j.success)||/activat|confirm your email/i.test(j.message||''))throw Error();
  feedback.textContent=tr('Merci ! Le service a accepté votre message.','Thank you! The service accepted your message.');
  if(['name','email','_subject','message'].every(k=>form.elements[k].value.trim()===fields[k]))form.reset()
 }catch{
  feedback.textContent=tr('Envoi non confirmé. Votre texte est conservé. Essayez avec ','Sending could not be confirmed. Your text is still here. Try ');
  const body=encodeURIComponent(fields.message+'\n\n'+fields.name+' ('+fields.email+')'),sub=encodeURIComponent(fields._subject);
  for(const [title,href] of [['Gmail','https://mail.google.com/mail/?view=cm&fs=1&to='+email+'&su='+sub+'&body='+body],[tr('votre messagerie','your email app'),'mailto:'+email+'?subject='+sub+'&body='+body]]){
    const a=document.createElement('a');a.href=href;a.textContent=title;a.target='_blank';a.rel='noopener noreferrer';
    if(feedback.children.length)feedback.append(tr(' ou ',' or '));feedback.append(a)
  }
 }finally{clearTimeout(timer);submit.disabled=false;submit.innerHTML=original}
};
})();
