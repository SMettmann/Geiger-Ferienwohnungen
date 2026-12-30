(function(){
  'use strict';
  if(window.__swhMarketingLoaded||!window.SWH_MARKETING)return;
  window.__swhMarketingLoaded=true;
  if(navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  const ref=new URL(location.href).searchParams.get('ref');
  const source=ref===null||ref.trim()===''?'direct':/^[a-z0-9][a-z0-9_-]{0,39}$/i.test(ref)?ref.toLowerCase():'other';
  const endpoint=window.SWH_MARKETING.url+'/functions/v1/swh-marketing';
  const allowed=new Set(['visit','contact_open','contact_sent','book_kilchberg','book_zurich','book_dietlikon','book_churwalden','book_wetzikon','book_rueschlikon']);
  const send=event=>{
    if(!allowed.has(event))return;
    // Send only a predefined event and campaign code, never form fields or full URLs.
    fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action:'track',source,event}),keepalive:true,referrerPolicy:'no-referrer',credentials:'omit'}).catch(()=>{});
  };
  // Count each actual page load once; fragments and restored back/forward pages do not add a visit.
  if(document.visibilityState==='prerender')document.addEventListener('visibilitychange',()=>send('visit'),{once:true});else send('visit');
  document.addEventListener('click',event=>{
    if(!event.isTrusted||!(event.target instanceof Element))return;
    const contact=event.target.closest('[data-contact-open]');
    if(contact){send('contact_open');return;}
    const link=event.target.closest('a[href]');
    if(!link)return;
    const match=link.getAttribute('href')?.match(/^#(kilchberg|zurich|dietlikon|churwalden|wetzikon(?:-bahnhof)?|rueschlikon)-buchen$/);
    if(match)send('book_'+(match[1]==='wetzikon-bahnhof'?'wetzikon':match[1]));
  },true);
  window.addEventListener('swh:contact-sent',()=>send('contact_sent'));
})();
