(() => {
  'use strict';
  const prefix = 'forumStudioImage:';
  const marker = 'data-forum-background-studio';
  const cssId = 'forum-background-studio-style';
  const style = document.createElement('style'); style.id = cssId;
  let items = [], mode = 'timer', seconds = 10, index = -1;
  let position = 50, zoom = 115, frameHeight = 0, timer = null, scheduled = false;
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  function active() { return items[index]?.data || null; }
  function chooseNext() {
    if (!items.length) { index = -1; return; }
    if (items.length === 1) { index = 0; return; }
    index = (index + 1) % items.length;
  }
  function updateTimer() {
    clearInterval(timer); timer = null;
    if (mode === 'timer' && items.length > 1) timer = setInterval(() => {chooseNext(); schedule();}, seconds * 1000);
  }
  function apply() {
    scheduled = false;
    if (!document.documentElement) return;
    if (!style.isConnected) document.documentElement.appendChild(style);
    const data = active();
    const css = data ? `.imagery[${marker}="yes"] {background-image:var(--forum-background-studio-image)!important;background-size:var(--forum-background-studio-zoom) auto!important;background-position:center var(--forum-background-studio-position)!important;background-repeat:no-repeat!important;${frameHeight ? 'height:var(--forum-background-studio-frame-height)!important;min-height:var(--forum-background-studio-frame-height)!important;' : ''}}` : '';
    if (style.textContent !== css) style.textContent = css;
    for (const el of document.querySelectorAll('.imagery')) {
      if (!(/lms_texture_|\/images\/lms\//i.test(el.getAttribute('style') || '') || el.hasAttribute(marker))) continue;
      if (!data) {
        el.removeAttribute(marker);
        for (const key of ['--forum-background-studio-image','--forum-background-studio-position','--forum-background-studio-zoom','--forum-background-studio-frame-height']) el.style.removeProperty(key);
      } else {
        if (!el.hasAttribute(marker)) el.setAttribute(marker,'yes');
        const vars = {'--forum-background-studio-image':`url("${data}")`,'--forum-background-studio-position':`${position}%`,'--forum-background-studio-zoom':`${zoom}%`,'--forum-background-studio-frame-height':`${frameHeight}px`};
        for (const [key,value] of Object.entries(vars)) if (el.style.getPropertyValue(key)!==value) el.style.setProperty(key,value);
      }
    }
  }
  function schedule() {if (!scheduled) {scheduled=true;requestAnimationFrame(apply);}}
  async function reloadLibrary(resetIndex=false) {
    const data = await chrome.storage.local.get(null);
    let ids = Array.isArray(data.forumStudioOrder) ? data.forumStudioOrder : [];
    items = ids.filter(id => typeof data[prefix+id] === 'string' && data[prefix+id].startsWith('data:image/')).map(id => ({id,data:data[prefix+id]}));
    // Migration: support v1.2's single image without deleting the old setting.
    if (!items.length && typeof data.forumBackground === 'string' && data.forumBackground.startsWith('data:image/')) items = [{id:'legacy',data:data.forumBackground}];
    mode = data.forumStudioMode === 'reload' ? 'reload' : 'timer';
    seconds = clamp(Number(data.forumStudioSeconds)||10,1,3600);
    position = clamp(Number(data.forumBackgroundPosition ?? 50),0,100);
    zoom = clamp(Number(data.forumBackgroundZoom ?? 115),100,200);
    frameHeight = clamp(Number(data.forumBackgroundFrameHeight ?? 0),0,1200);
    if (resetIndex || index >= items.length || index < 0) {
      // Every full page load begins with a different image when possible.
      if (mode === 'reload' && items.length > 1) {
        let last = -1;
        try {last=Number(sessionStorage.getItem('forumStudioLastIndex') ?? -1);} catch {}
        index = (last + 1) % items.length;
        try {sessionStorage.setItem('forumStudioLastIndex',String(index));} catch {}
      } else index = items.length ? 0 : -1;
    }
    updateTimer(); schedule();
  }
  chrome.storage.onChanged.addListener((changes,area) => {
    if (area !== 'local') return;
    const keys = Object.keys(changes);
    const reset = keys.some(k => k === 'forumStudioOrder' || k === 'forumStudioMode' || k === 'forumBackground');
    if (keys.some(k => k.startsWith(prefix) || ['forumStudioOrder','forumStudioMode','forumStudioSeconds','forumBackground','forumBackgroundPosition','forumBackgroundZoom','forumBackgroundFrameHeight'].includes(k))) reloadLibrary(reset);
  });
  const observer = new MutationObserver(schedule);
  function start() {if (!document.documentElement) return;observer.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});schedule();}
  if (document.documentElement) start(); else document.addEventListener('DOMContentLoaded',start,{once:true});

  // On-site launcher and isolated settings panel (extension iframe).
  const panelId = 'forum-background-studio-panel';
  const launcherId = 'forum-background-studio-launcher';
  function mountControls() {
    if (!document.body || document.getElementById(launcherId)) return;
    const button = document.createElement('button');
    button.id = launcherId;
    button.type = 'button';
    button.textContent = '🎨 Backgrounds';
    button.title = 'Customize your Forum background';
    button.setAttribute('aria-label', 'Customize Forum background');
    Object.assign(button.style, {position:'fixed',right:'20px',bottom:'20px',zIndex:'2147483646',background:'#1e40af',color:'#fff',border:'0',borderRadius:'999px',padding:'12px 17px',font:'600 13px system-ui,sans-serif',boxShadow:'0 5px 20px #0004',cursor:'pointer'});
    const panel = document.createElement('div');
    panel.id = panelId;
    Object.assign(panel.style, {position:'fixed',right:'20px',bottom:'76px',width:'min(390px, calc(100vw - 30px))',height:'min(680px, calc(100vh - 95px))',zIndex:'2147483647',background:'#f8fafc',borderRadius:'16px',boxShadow:'0 12px 50px #0005',overflow:'hidden',display:'none'});
    const iframe = document.createElement('iframe');
    iframe.title = 'Forum Background Studio settings';
    iframe.src = chrome.runtime.getURL('studio.html');
    Object.assign(iframe.style, {width:'100%',height:'100%',border:'0'});
    panel.appendChild(iframe);
    button.addEventListener('click',()=>{const opened=panel.style.display!=='none';panel.style.display=opened?'none':'block';button.setAttribute('aria-expanded',String(!opened));});
    button.setAttribute('aria-expanded','false');
    document.body.append(button,panel);
    window.addEventListener('message',event=>{if(event.source===iframe.contentWindow && event.origin===new URL(chrome.runtime.getURL('/')).origin && event.data?.type==='forumStudioClose'){panel.style.display='none';button.setAttribute('aria-expanded','false');}});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mountControls,{once:true}); else mountControls();

  reloadLibrary(true);
})();