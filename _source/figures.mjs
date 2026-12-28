import {readings} from './sample.mjs';
export function evidence(p,t){
 if(p.id==='smart-data-pipeline'){
  const x=j=>45+j*7.25, y=temp=>241-6.75*(temp-15);
  const marks=readings.map(([temp,a],j)=>`<circle cx="${x(j)}" cy="${y(temp)}" class="${a?'flagged':'reading'}" r="${a?6:2.7}"><title>${101+j} · ${temp} °C</title></circle>`).join('');
  const points=readings.map(([temp],j)=>x(j)+','+y(temp)).join(' ');
  const title=t("100 messages du simulateur","100 messages from the simulator");
  return `<figure class="sample"><h3>${title}</h3>
  <div class="legend"><span>${t('Température','Temperature')} (°C)</span><span>${t('Alerte du modèle','Model alert')}</span></div>
  <svg viewBox="0 0 795 286" role="img" aria-label="${t("Quatre alertes sur les messages 123, 151, 164 et 185.","Four alerts at messages 123, 151, 164 and 185.")}">
  <rect x="45" y="${y(30)}" width="718" height="${y(18)-y(30)}" fill="var(--wash)"/>
  ${[15,25,35,45].map(n=>`<path d="M45 ${y(n)}h718" stroke="var(--rule)"/><text x="4" y="${y(n)+6}">${n}</text>`).join('')}
  ${[101,125,150,175,200].map(n=>`<text x="${x(n-101)}" text-anchor="middle" y="273">${n}</text>`).join('')}
  <polyline points="${points}" stroke="var(--blue)" stroke-width="1.5" fill="none"/>${marks}
  </svg>
  <figcaption>${t("Messages 101 à 200 du fichier history.json. Deux des quatre alertes se situent dans la plage habituelle du simulateur (18 à 30 °C, zone bleutée). Le modèle a aussi signalé les deux pics au-dessus de 35 °C.","Messages 101 to 200 in history.json. Two of four alerts fall inside the simulator’s usual range (18–30 °C, shaded). The model also flagged both spikes above 35 °C.")}</figcaption></figure>`
 }
 if(p.id==='streamforge'){
  const data=['120.50','80.00','200.25','NULL','45.75','310.00'];
  return `<figure class="sample"><h3>sales.csv · amount</h3><div class="cells">${data.map(n=>`<span>${n}</span>`).join('')}</div><div class="calcs">${['SUM','AVG','COUNT','MIN','MAX'].map((a,k)=>`<button type="button" aria-pressed="${k===0}" data-agg="${a}">${a}</button>`).join('')}<output id="calc">756.50</output></div><figcaption>${t("Essayez les cinq opérations sur les mêmes données. La quatrième cellule est vide, la moyenne porte donc sur cinq montants.","Try the five operations on the same data. The fourth cell is empty, so the average uses five amounts.")}</figcaption></figure>`
 }
 return ''
}
