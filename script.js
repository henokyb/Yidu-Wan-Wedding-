'use strict';
const data=window.WEDDING;
const menu=document.getElementById('menuBtn'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const venues=document.getElementById('venueCards');
data.venues.forEach((v,i)=>{const card=document.createElement('article');card.className='venue';const icon=i===2?'♧':'⌂';const itinerary=(v.itinerary||[]).map(item=>`<li><time>${escapeHtml(item.time||'')}</time>${escapeHtml(item.activity||'')}</li>`).join('');card.innerHTML=`<div class="icon" aria-hidden="true">${icon}</div><h3>${escapeHtml(v.name)}</h3><ul class="itinerary">${itinerary}</ul>`;if(/^https:\/\/(www\.)?(google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(v.mapsUrl||'')){const link=document.createElement('a');link.className='map-link';link.href=v.mapsUrl;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Google Maps directions ↗';card.appendChild(link)}else{const label=document.createElement('span');label.className='map-link disabled';label.textContent='Directions coming soon';card.appendChild(label)}venues.appendChild(card)});
document.getElementById('storyText').textContent=data.story;
if(data.storyPhoto){const img=document.createElement('img');img.src=data.storyPhoto;img.alt='Yididiya and Wanofi';document.getElementById('storyFrame').replaceChildren(img)}
const gallery=document.getElementById('galleryGrid');(data.gallery||[]).forEach((path,i)=>{const cell=document.createElement('div');cell.className='gallery-item';if(path){const img=document.createElement('img');img.src=path;img.alt=`Wedding gallery photograph ${i+1}`;img.loading='lazy';cell.appendChild(img)}else{cell.textContent='♡';cell.setAttribute('aria-label','Photo placeholder')}gallery.appendChild(cell)});
// Gallery swipe, keyboard and arrow navigation. Native horizontal scrolling works on touch screens.
const track=document.getElementById('galleryGrid');
const items=Array.from(track.querySelectorAll('.gallery-item'));
const pos=document.getElementById('galleryPosition');
function currentGalleryIndex(){if(!items.length)return 0;const midpoint=track.scrollLeft+track.clientWidth/2;let closest=0,dist=Infinity;items.forEach((item,i)=>{const center=item.offsetLeft-track.offsetLeft+item.offsetWidth/2;const d=Math.abs(center-midpoint);if(d<dist){dist=d;closest=i}});return closest}
function updateGalleryPosition(){pos.textContent=items.length?`${currentGalleryIndex()+1} / ${items.length}`:'0 / 0'}
function moveGallery(delta){if(!items.length)return;const i=Math.max(0,Math.min(items.length-1,currentGalleryIndex()+delta));items[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});pos.textContent=`${i+1} / ${items.length}`}
document.getElementById('galleryPrev').addEventListener('click',()=>moveGallery(-1));
document.getElementById('galleryNext').addEventListener('click',()=>moveGallery(1));
track.addEventListener('scroll',()=>requestAnimationFrame(updateGalleryPosition),{passive:true});
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();moveGallery(1)}if(e.key==='ArrowLeft'){e.preventDefault();moveGallery(-1)}});
updateGalleryPosition();
const grid=document.getElementById('calendarGrid');['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(day=>{const el=document.createElement('div');el.className='cal-cell head';el.textContent=day;grid.appendChild(el)});for(let i=0;i<2;i++){const el=document.createElement('div');el.className='cal-cell';grid.appendChild(el)}for(let d=1;d<=31;d++){const el=document.createElement('div');el.className='cal-cell'+(d===26?' wedding':'');el.textContent=d;if(d===26)el.setAttribute('aria-label','Saturday December 26, wedding day');grid.appendChild(el)}
const target=new Date(data.date).getTime();function updateCountdown(){const remaining=Math.max(0,Math.floor((target-Date.now())/1000));const values=[Math.floor(remaining/86400),Math.floor(remaining%86400/3600),Math.floor(remaining%3600/60),remaining%60];['days','hours','minutes','seconds'].forEach((id,i)=>document.getElementById(id).textContent=String(values[i]).padStart(2,'0'));document.getElementById('countdownNote').textContent=remaining===0?'The wedding date has arrived!':''}updateCountdown();setInterval(updateCountdown,1000);
// All-day calendar event. This avoids assuming a ceremony start time.
const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Yididiya and Wanofi//Wedding Invitation//EN','BEGIN:VEVENT','UID:yididiya-wanofi-20261226-wedding','DTSTAMP:20261201T000000Z','DTSTART;VALUE=DATE:20261226','DTEND;VALUE=DATE:20261227','SUMMARY:Yididiya and Wanofi Wedding','DESCRIPTION:Wedding celebration - see invitation for venue and itinerary details.','END:VEVENT','END:VCALENDAR'].join('\r\n');document.getElementById('calendarLink').href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
