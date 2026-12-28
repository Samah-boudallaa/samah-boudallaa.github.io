// Run with Node 18+ from any folder. The published site has no runtime dependencies.
import {writeFileSync} from 'node:fs';
import {cases,more} from './projects.mjs';
import {person as me,studies,jobs,credentials,activities,languages,skills} from './profile.mjs';
import {icon as i} from './icons.mjs';
import {evidence} from './figures.mjs';
import {diagram} from './draw.mjs';
const write=(file,html)=>writeFileSync(new URL('../'+file,import.meta.url),html);
const pages=[];
const other=' target="_blank" rel="noopener noreferrer"';
const attr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
for(const lang of ['fr','en']){
const fr=lang==='fr', t=(a,b)=>b!==undefined?(fr?a:b):Array.isArray(a)?a[fr?0:1]:a;
const page=(id='',f=fr)=>(id||'index')+(f?'':'-en')+'.html';
const home=page(),cv='assets/Samah-Boudallaa-'+lang.toUpperCase()+'.pdf';
const nav=[['home',t('Accueil','Home')],['projects',t('Projets','Projects')],['journey',t('Parcours','Journey')],['skills',t('Compétences','Skills')],['contact','Contact']];
const filters={all:t('Tous','All'),engineering:'Data Engineering',ml:'Machine Learning',apps:'Applications',lab:t('Expérimentations','Experiments')};
const titleBlock=(n,label)=>`<div class="title-block"><span class="number">${n}</span><h2>${label}</h2></div>`;
const button=(id,label,svg)=>`<button type="button" class="ctl" id="${id}" aria-label="${label}" title="${label}">${svg}</button>`;
const extern=(link,txt,cls='')=>`<a href="${link}" class="${cls}"${other}>${txt}${i("out")}</a>`;
const social=`<a href="${me.github}" aria-label="GitHub" title="GitHub"${other}>${i('gh')}</a><a href="${me.linkedin}" aria-label="LinkedIn" title="LinkedIn"${other}>${i('in')}</a>`;
const download=`<a class="btn outline" aria-label="${t('Mon CV, télécharger le PDF','My CV, download PDF')}" href="${cv}" download>${i('dl')}${t('Mon CV','My CV')}</a>`;
function layout(body,p){
 const id=p?.id||'',detail=!!id,path=page(id),switchTo=page(id,!fr),link=detail?home:'';
 const title=attr((detail?p.name:'Samah Boudallaa')+' — '+(detail?me.name:t(me.role)));
 const desc=attr(detail?t(p.desc):t(me.meta));
 const url=me.origin+(path==='index.html'?'':path);
 pages.push(url);
 const jump=nav.map(([k,v])=>`<a href="${link}#${k}" data-key="${k}" ${(detail?k==='projects':k==='home')?'aria-current="location"':''}>${v}</a>`).join('');
 return `<!doctype html>
<html lang="${lang}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#fafaf8">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="fr" href="${me.origin+page(id,true)}">
<link rel="alternate" hreflang="en" href="${me.origin+page(id,false)}">
<meta property="og:type" content="${detail?'article':'website'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${me.origin}assets/cover-${lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Samah Boudallaa · ${t(me.role)}">
<meta property="og:locale" content="${t('fr_FR','en_GB')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/mark.svg" type="image/svg+xml">


<script>
try{
 const root=document.documentElement;
 const preview=location.protocol==='file:'?new URLSearchParams(location.search):null;
 const th=preview?.get('theme')||localStorage.getItem('t');
 if(preview?.has('lang'))localStorage.setItem('l',root.lang);
 if(preview?.has('theme')&&['dark','light'].includes(th))localStorage.setItem('t',th);
 root.dataset.theme=th==='dark'||th==='light'?th:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 ${fr&&!detail?`if(localStorage.getItem('l')==='en'&&!location.search.includes('lang=fr'))location.replace('index-en.html'+location.hash);`:''}
}catch{}
document.documentElement.classList.add('js');
</script>
<link rel="stylesheet" href="assets/style.css">
<script defer src="assets/main.js"></script>
${detail?'':'<script defer src="assets/flow.js"></script>'}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':detail?'CreativeWork':'ProfilePage',name:detail?p.name:me.name,url,inLanguage:lang,[detail?'author':'mainEntity']:{'@type':'Person',name:me.name,sameAs:[me.github,me.linkedin],url:me.origin,jobTitle:t(me.role),affiliation:{'@type':'CollegeOrUniversity',name:t('Université Cadi Ayyad','Cadi Ayyad University')}}})}</script>
</head>
<body class="${detail?'detail':'landing'}">
<a class="skip" href="#main">${t('Aller au contenu','Skip to content')}</a>
<header><div class="wrap bar">
<a href="${link}#home" class="brand" aria-label="Samah Boudallaa"><img width="44" height="34" src="assets/mark.svg" alt=""><span>${me.name}</span></a>
<nav id="navigation" aria-label="${t('Navigation principale','Main navigation')}">${jump}</nav>
<div class="actions">
${button('search',t('Recherche rapide','Quick search')+' (Ctrl / ⌘ K)',i('search'))}
<div class="lang"><a href="${page(id,true)}" lang="fr" aria-label="FR – Français" ${fr?'aria-current="true"':''}>FR</a><span>/</span><a href="${page(id,false)}" lang="en" aria-label="EN – English" ${fr?'':'aria-current="true"'}>EN</a></div>
${button('theme',t('Changer de thème','Switch theme'),i('moon')+i('sun'))}
<button type="button" class="ctl" id="menu" aria-expanded="false" aria-controls="navigation" aria-label="Menu">${i('menu')+i('close')}</button>
</div></div><div id="progress"></div></header>
<main id="main">${body}</main>
<footer><div class="wrap bottom"><small>© ${new Date().getFullYear()} ${me.name}</small><div class="social">${social}</div><a href="${detail?'#main':'#home'}">${t('Haut de page','Back to top')} ${i('up')}</a></div></footer>
<dialog id="quick" aria-label="${t('Recherche rapide','Quick search')}">
<div class="q-head">${i('search')}<input type="search" id="query" autocomplete="off" placeholder="${t('Rechercher un projet, une rubrique…','Find a project or section…')}" aria-label="${t('Rechercher','Search')}">${button('dismiss',t('Fermer','Close'),i('close'))}</div>
<div class="q-list">
${[...nav.map(([k,v])=>[link+'#'+k,v]),...cases.map(x=>[page(x.id),x.name,x.tools]),[cv,t('Télécharger le CV','Download CV')],['mailto:'+me.email,'Email'],[me.github,'GitHub'],[me.linkedin,'LinkedIn'],['theme',t('Changer de thème','Change theme')],['language',t('Passer en anglais','Switch to French')]].map(([url,text,hint])=>`<a href="${url==='language'?switchTo:url==='theme'?'#theme':url}" data-command="${url}" ${url===cv?'download':''} data-keywords="${hint||''}">${text}${i('arrow')}</a>`).join('')}
<p hidden>${t('Aucun résultat.','No results.')}</p></div>
</dialog>
${detail?`<dialog id="viewer" aria-label="${t('Capture agrandie','Full screenshot')}">${button('dismiss-image',t('Fermer','Close'),i('close'))}<div></div></dialog>`:''}
</body></html>`
}
function hero(){
 return `<section id="home" class="hero"><div class="wrap hero-grid">
<div class="bio"><div class="overline"><span class="signal"></span>${t(me.role)}</div>
<h1>Samah<br>Boudallaa<span>.</span></h1>
<p>${t(me.intro)}</p>
<div class="buttons"><a class="btn" href="#projects">${t('Voir mes projets','View projects')}${i('down')}</a>${download}<div class="social">${social}</div></div>
</div>
<figure class="flow" aria-label="${t('Du flux brut au modèle','From raw data to model')}">
<div class="field"><canvas id="wave" aria-hidden="true"></canvas>
<svg class="pins" aria-hidden="true" viewBox="0 0 660 460">
<g class="callouts"><path d="M116 223V121l24-24h31M312 292v71l27 27h25M530 148v-50l23-23h26"/></g>
${[[116,223],[312,292],[530,148]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle class="halo" r="11"/><circle class="spot" r="5.5"/></g>`).join('')}
</svg>
<span class="label l1">${t('Collecte','Ingestion')}</span><span class="label l2">${t('Traitement','Processing')}</span><span class="label l3">${t('Modélisation','Modelling')}</span>
</div>
<figcaption><span>Fig. 01</span> ${t('Flux de données','Data flow')} ${button('motion',t('Suspendre l’animation','Pause animation'),i('pause')+i('play'))}</figcaption>
</figure></div></section>`
}
function projects(){
 return `<section class="section work" id="projects"><div class="wrap">
<div class="section-top">${titleBlock('01',t('Projets sélectionnés','Selected projects'))}
<div class="filters" role="group" aria-label="${t('Filtrer les projets','Filter projects')}">
${Object.entries(filters).map(([k,v])=>`<button type="button" data-filter="${k}" aria-pressed="${k==='all'}">${v}</button>`).join('')}</div></div>
<div id="count" class="sr" role="status"></div>
<div class="featured">${cases.filter(x=>x.featured).map((p,j)=>`<article class="feature ${p.id}" data-type="${p.type}">
<div class="art">${!p.images?diagram(p.id,fr):`<img src="assets/images/${p.images[0][0]}.webp" width="1480" height="890" alt="${t(p.images[0][1])}" loading="lazy"><small class="simulated">${t("Données simulées","Simulated data")}</small>`}</div>
<div class="feature-copy"><div class="eyeline">${t(p.context)} <span>/&nbsp;${p.year}</span></div>
<h3><a href="${page(p.id)}">${p.name}</a></h3>
<p>${t(p.desc)}</p><div class="stack">${p.tools}</div><span class="more-link">${t('Lire l’étude de cas','View case study')} ${i('arrow')}</span></div></article>`).join('')}</div>
<div class="compact">${cases.filter(x=>!x.featured).map((p,j)=>`<article class="entry" data-type="${p.type}">
<div class="entry-icon">${i(['nodes','chart','code'][j%3])}</div><div class="entry-name"><div class="eyeline">${filters[p.type]}</div><h3><a href="${page(p.id)}">${p.name}</a></h3></div><div><p>${t(p.desc)}</p><div class="stack">${p.tools}</div></div>${i('arrow')}</article>`).join('')}</div>
<details class="others"><summary>${t('Autres travaux sur GitHub','Other work on GitHub')}<span>+</span></summary>
${more.map(([name,repo,type,d])=>`<a class="small-entry" data-type="${type}" href="${me.github}/${repo}"${other}><strong>${name}</strong><span>${t(d)}</span>${i('out')}</a>`).join('')}</details>
</div></section>`
}
function experience(){
 const column=(heading,items)=>`<div><h3>${heading}</h3><ol class="timeline">${items.map(n=>`<li class="${n.current?'current':''}"><div class="eyeline">${t(n.date)} ${n.current?t('· En cours','· In progress'):''}</div><h4>${t(n.title)}</h4><strong>${t(n.place)}</strong><p>${t(n.text)}</p></li>`).join('')}</ol></div>`;
 return `<section id="journey" class="section tint"><div class="wrap">${titleBlock('02',t('Parcours','Journey'))}<div class="columns">${column(t('Formation','Education'),studies)}${column(t('Stages','Internships'),jobs)}</div></div></section>`
}
function abilities(){
 const list=(title,arr)=>`<div><h3>${title}</h3>${arr.map(r=>`<div class="cert"><strong>${t(r.title)}</strong><p>${t(r.place)}${r.date?'<br>'+t(r.date):''}</p></div>`).join('')}</div>`;
 return `<section class="section" id="skills"><div class="wrap">${titleBlock('03',t('Compétences','Skills'))}
<div class="skill-rows">${skills.map(r=>`<div><strong>${t(r.title)}</strong><span>${t(r.tools)}</span>${r.project?`<a href="${page(r.project)}">${cases.find(c=>c.id===r.project).name}${i('arrow')}</a>`:`<small>${t(r.note)}</small>`}</div>`).join('')}</div>
<div id="education" class="credentials">${list('Certifications',credentials)}${list(t('Engagement','Community'),activities)}<div><h3>${t('Langues','Languages')}</h3>${languages.map(l=>`<p>${t(l)}</p>`).join('')}</div></div></div></section>`
}
function contact(){
 return `<section class="section tint" id="contact"><div class="wrap">${titleBlock('04','Contact')}
<div class="contact-grid"><div><div class="overline"><span class="signal"></span>${t(me.availability)}</div>
<h3>${t('Parlons de votre projet.','Let’s talk about your project.')}</h3>
<div class="address"><a href="mailto:${me.email}">${me.email}</a>${button('copy',t('Copier l’adresse','Copy address'),i('copy'))}</div>
<div role="status" id="copied"></div>
<div class="contact-links">${extern(me.github,'GitHub')+extern(me.linkedin,'LinkedIn')}</div>
</div>
<form method="post" action="https://formsubmit.co/${me.email}" id="message">
<div class="pair"><label>${t('Nom','Name')}<input autocomplete="name" name="name" required maxlength="100" pattern=".*\\S.*"></label>
<label>${t('Adresse e-mail','Email address')}<input autocomplete="email" name="email" type="email" required maxlength="180"></label></div>
<label>${t('Objet','Subject')}<input name="_subject" maxlength="160" required pattern=".*\\S.*"></label>
<label>Message<textarea name="message" rows="4" maxlength="3500" required></textarea></label>
<input type="hidden" name="_honey" value="">
<div class="send-row"><button class="btn" type="submit">${t('Envoyer le message','Send message')}${i('arrow')}</button><button class="draft" type="button">${t('Ouvrir dans ma messagerie','Open in my email app')}</button></div>
<small>${t("L’envoi direct passe par FormSubmit.","Direct submissions use FormSubmit.")}</small><div role="status" id="status"></div></form></div></div></section>`
}
function study(p,idx){
 const repo=me.github+'/'+p.repo, next=cases[(idx+1)%cases.length];
 const piece=(title,text)=>`<section class="piece"><h2>${title}</h2><p>${t(text)}</p></section>`;
 const shots=p.images?`<div class="shots">${p.images.map(([key,c])=>`<figure><a class="open-image" href="assets/images/${key}.webp"><img loading="lazy" src="assets/images/${key}.webp" alt="${t(c)}">${i('zoom')}</a><figcaption>${t(c)}</figcaption></figure>`).join('')}</div>`:'';
 return `<div class="wrap case"><a class="return" href="${home}#projects">${i('back')} ${t('Tous les projets','All projects')}</a>
<article><div class="case-intro"><div class="eyeline">${t(p.context)} / ${p.year}</div><h1>${p.name}<span>.</span></h1><p>${t(p.tagline)}</p>
<div class="resources">${extern(repo,i('gh')+t('Code source','Source code'))}${extern(repo+'#readme','README')}${extern(repo+'/blob/main/'+p.evidence,t('Implémentation','Implementation'))}${p.demo?extern(repo+'/blob/main/'+p.demo,t('Soutenance','Presentation')):''}</div></div>
<div class="reading">
${piece(t('Problème et objectif','Problem and goal'),p.overview)}
${piece(t('Ma contribution','My contribution'),p.role)}
<section class="architecture"><h2>${t('Architecture','Architecture')}</h2>
<div class="steps">${p.flow.map(([title,sub,txt],j)=>`<div class="stage"><button type="button" aria-expanded="true" aria-controls="step-${j}"><span>0${j+1} / ${t(title)}</span>${t(sub)}</button>${j<3?i('arrow'):''}</div>`).join('')}</div>
<div class="step-text" aria-live="polite">${p.flow.map(([title,sub,txt],j)=>`<p id="step-${j}"><b>${t(sub)}. </b>${t(txt)}</p>`).join('')}</div>
${p.branch?`<p class="branch">${i('nodes')}${t(p.branch)}</p>`:''}</section>
${piece(t('Choix technique','Engineering decision'),p.choice)}
${evidence(p,t)}
${shots}
<section class="results"><h2>${t('Résultats et évaluation','Results and evaluation')}</h2>
<div class="metrics">${p.metrics.map(([n,label])=>`<div><strong>${attr(t(n))}</strong>${t(label)}</div>`).join('')}</div>

${p.id==='diabetes-dashboard'?'<div class="class-split" aria-hidden="true"></div>':''}
<p>${t(p.result)}</p></section>
${piece(t('Limites et suite','Limitations and next steps'),p.next)}
</div></article>
<a class="next" href="${page(next.id)}"><span class="eyeline">${t('Projet suivant','Next study')}</span>${next.name} ${i('arrow')}</a></div>`
}
write(home,layout(hero()+projects()+experience()+abilities()+contact()));
cases.forEach((p,j)=>write(page(p.id),layout(study(p,j),p)));
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'</urlset>');
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+me.origin+'sitemap.xml\n');