
(() => {
'use strict';
const MONTHS={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
const HOUR=3600000,DAY=86400000;
const DEADLINE=/Late\s+submissions\s+will\s+not\s+be\s+accepted\s+after\s+(?:(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),?\s+)?(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),?\s+(20\d{2})\s+at\s+(\d{1,2}):(\d{2})\s*(am|pm)/i;
const dates=new Map(),jobs=new Map(),buttons=new Map();
const queue=[];let running=0;
function parse(text){
  const m=(text||'').match(DEADLINE);
  if(!m)return null;
  const month=MONTHS[m[1].slice(0,3).toLowerCase()];
  const hour=Number(m[4])%12+(m[6].toLowerCase()==='pm'?12:0);
  const d=new Date(Number(m[3]),month,Number(m[2]),hour,Number(m[5]));
  return d.getMonth()===month&&d.getDate()===Number(m[2])?d:null;
}
function assignmentId(row){
  const a=row.querySelector('a[href*="/assignments/"]')||row.closest('a[href*="/assignments/"]');
  const m=a?.href.match(/\/assignments\/(\d+)(?:[/?#]|$)/);
  return m?{id:m[1],url:a.href}:null;
}
function rows(){
  const els=[...document.querySelectorAll('tr.assignment-item-view, .assignment-item-view, [class*="assignment-card"], [class*="assignment-item"]')];
  return els.filter(el=>assignmentId(el)&&!els.some(other=>other!==el&&el.contains(other)&&assignmentId(other)));
}
function readText(doc){
  const targeted=[...doc.querySelectorAll('body,main,[class*="assignment"],[class*="late"]')];
  for(const el of targeted){const d=parse(el.textContent);if(d)return d;}
  return null;
}
async function fetchHtml(url){
  try{
    const res=await fetch(url,{credentials:'include',redirect:'follow'});
    if(!res.ok)return null;
    const html=await res.text();
    const doc=new DOMParser().parseFromString(html,'text/html');
    return readText(doc);
  }catch{return null;}
}
function viaIframe(url){
  return new Promise(resolve=>{
    const frame=document.createElement('iframe');
    frame.setAttribute('aria-hidden','true');
    frame.tabIndex=-1;
    frame.style.cssText='position:fixed!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;left:-9999px!important;top:-9999px!important;border:0!important;';
    let finished=false,interval,timeout,observer;
    function finish(date){
      if(finished)return;
      finished=true;clearInterval(interval);clearTimeout(timeout);observer?.disconnect();frame.remove();resolve(date);
    }
    function check(){
      try{
        const doc=frame.contentDocument;
        if(!doc)return;
        const d=readText(doc);
        if(d)finish(d);
      }catch{finish(null);}
    }
    frame.onload=()=>{
      check();
      try{
        if(frame.contentDocument?.documentElement){
          observer=new MutationObserver(check);
          observer.observe(frame.contentDocument.documentElement,{childList:true,subtree:true,characterData:true});
        }
      }catch{}
    };
    timeout=setTimeout(()=>finish(null),13000);
    interval=setInterval(check,300);
    frame.src=url;
    document.body.appendChild(frame);
  });
}
async function load(id,url){
  // A fetched SPA shell may not contain assignment text. Let the page render
  // in a same-origin, invisible iframe before reading its actual DOM.
  const immediate=await fetchHtml(url);
  return immediate||await viaIframe(url);
}
function pump(){
  while(running<2&&queue.length){
    const {id,url}=queue.shift();running++;
    load(id,url).then(date=>{dates.set(id,date);}).catch(()=>dates.set(id,null))
      .finally(()=>{running--;pump();refresh();});
  }
}
function ensure(id,url){
  if(jobs.has(id))return;
  jobs.set(id,true);queue.push({id,url});pump();
}
function draw(button,id){
  const date=dates.get(id);
  if(date===undefined){
    button.dataset.level='loading';button.textContent='⏳ Checking closing time…';return;
  }
  if(!date){
    button.dataset.level='unavailable';button.textContent='Closing time unavailable';
    button.title='The exact closing time could not be read from this assignment page. Open the assignment to check.';
    return;
  }
  const ms=date.getTime()-Date.now();
  const level=ms<=0?'closed':ms<=2*DAY?'two':ms<=4*DAY?'four':ms<=7*DAY?'week':'normal';
  button.dataset.level=level;
  if(ms<=0){button.textContent='Closed';return;}
  const hours=Math.floor(ms/HOUR),minutes=Math.floor(ms%HOUR/60000);
  const seconds=Math.floor(ms%60000/1000);
  button.textContent=(level==='two'?'❗ ':'')+`${hours}h ${String(minutes).padStart(2,'0')}m`+(ms<HOUR?` ${String(seconds).padStart(2,'0')}s`:'');
  button.title='Closing deadline: '+date.toLocaleString();
}
function refresh(){
  if(!document.body)return;
  // On the assignment detail page, read its rendered closing time too.
  const current=location.pathname.match(/\/assignments\/(\d+)/);
  if(current){
    const d=readText(document);
    if(d)dates.set(current[1],d);
  }
  for(const row of rows()){
    const item=assignmentId(row);if(!item)continue;
    let btn=row.querySelector('.forum-countdown');
    if(!btn){
      btn=document.createElement('span');btn.className='forum-countdown';
      btn.setAttribute('role','status');btn.setAttribute('aria-live','off');
      const cell=row.querySelector('td:last-child')||row;
      cell.appendChild(btn);
    }
    buttons.set(btn,item.id);
    ensure(item.id,item.url);
    draw(btn,item.id);
  }
  for(const [btn,id] of buttons){
    if(!btn.isConnected){buttons.delete(btn);continue;}
    draw(btn,id);
  }
}
let scheduled=false;
const observer=new MutationObserver(()=>{
  if(scheduled)return;
  scheduled=true;setTimeout(()=>{scheduled=false;refresh();},350);
});
observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
refresh();
setInterval(refresh,1000);
})();
