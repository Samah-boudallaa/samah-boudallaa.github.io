// Isometric components are built from the same top plane and side faces.
export function diagram(id,fr) {
 const smart=id==='smart-data-pipeline';
 const words=smart?['IoT','Kafka','Python','Grafana']:['SQL Server','DuckDB','FastAPI','Streamlit'];
 const ys=[209,137,209,137], xs=[73,224,376,527];
 function platform(x,y,i){
  return `<g transform="translate(${x} ${y})">
   <path d="M-61 0v10l61 31 61-31V0" fill="url(#side)" stroke="#4798ff"/>
   <path d="M-61 0 0-31 61 0 0 31Z" fill="url(#plate)" stroke="#b8ecff" stroke-width="1.3"/>
   <path d="m-61 18 61 31 61-31" fill="none" stroke="#72c9ff" opacity=".75"/>
   <path d="M0 49v19" stroke="#9ed7ff" stroke-dasharray="2 3"/>
   <text y="86" font-size="15" text-anchor="middle" fill="white" font-family="monospace">${words[i]}</text></g>`
 }
 function group(x,y,body){return `<g transform="translate(${x} ${y})" stroke="#d6f5ff" stroke-width="1.3" fill="none" stroke-linejoin="round">${body}</g>`}
 const db=[0,-15,-30].map(y=>`<g transform="translate(0 ${y})"><path d="M-29-18v15a29 12 0 0 0 58 0v-15" fill="url(#side)"/><ellipse cy="-18" rx="29" ry="12" fill="url(#plate)"/><circle cx="18" cy="-3" r="1.7" fill="#fff"/></g>`).join('');
 const radio=`<circle cy="-5" r="7" fill="white"/><path d="M0-5v-30M-12-23a17 17 0 1 1 24 0M-20-16a27 27 0 1 1 40 0M-28-9a37 37 0 1 1 56 0" stroke-width="3"/><circle cy="-35" r="6" fill="#adf6ff"/>`;
 const queue=Array.from({length:5},(_,i)=>`<g transform="translate(${i*11-23} ${-i*5+11})"><path d="M-15-8V-50L15-35V7Z" fill="url(#plate)"/><path d="m-9-39 17 8m-17 0 13 6m-13 2 17 8" stroke-width="2"/></g>`).join('');
 const compute=[3,-12,-27].map((y,i)=>`<g transform="translate(0 ${y})"><path d="M-39-12V0L0 20 39 0v-12" fill="url(#side)"/><path d="M-39-12 0-32 39-12 0 8Z" fill="url(#plate)"/><path d="m10 8 20-10" stroke-width="2"/>${i===2?'<path d="m-16-12 16-8 16 8-16 8Z" fill="#d5f7ff"/>':''}</g>`).join('');
 const screen=`<path d="M-33 7v-61l66-31v61Z" fill="url(#plate)"/><path d="M-26-11v-31l52-25M-24-18l10-17 9 5L9-52l6 8 11-20" stroke-width="2"/><path d="m-11 6 25-12M2-1v-9" stroke-width="3"/>`;
 return `<svg class="blueprint" viewBox="0 0 600 330" role="img" aria-label="${words.join(' → ')}">
  <defs><linearGradient id="plate" x2=".85" y2=".6"><stop stop-color="#86e5ff"/><stop offset=".64" stop-color="#2c85ff"/><stop offset="1" stop-color="#1941d4"/></linearGradient>
  <linearGradient id="side"><stop stop-color="#1037ae"/><stop offset=".5" stop-color="#0d226d"/><stop offset=".51" stop-color="#1953db"/><stop offset="1" stop-color="#388bff"/></linearGradient>
  <pattern id="grid" width="68" height="34" patternUnits="userSpaceOnUse"><path d="M0 0 68 34M0 34 68 0" stroke="#75bdff" opacity=".18" stroke-width=".8"/></pattern></defs>
  <rect width="600" height="330" fill="url(#grid)"/>
  <g stroke="#99eaff" fill="none"><path d="M-25 160 73 209 224 137 376 209 527 137 630 189" stroke-width="2"/>
  <path d="M-25 169 73 218 224 146 376 218 527 146 630 198" stroke-dasharray="3 4"/>
  <path d="m148 163 10 5-10 12m145-16 12 11-12 4m150-14 11 3-10 12" stroke-width="2"/></g>
  ${xs.map((x,i)=>platform(x,ys[i],i)+group(x,ys[i]-7,(smart?[radio,queue,compute,screen]:[db,db,compute,screen])[i])).join('')}
 </svg>`
}
