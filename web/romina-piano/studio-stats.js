document.addEventListener('click',function(e){
 const a=e.target.closest('a[data-book],a[href^="https://wa.me/"]');
 if(!a || !navigator.sendBeacon)return;
 const source=a.id==='whatsappBookingLink'?'form':location.pathname.includes('first-online')?'guide':location.pathname==='/'?'home':'lessons';
 const event=a.hasAttribute('data-book')?'form_open':'whatsapp_click';
 const lang=document.documentElement.lang.startsWith('fa')?'fa':'en';
 navigator.sendBeacon('/api/contact-event',new Blob([JSON.stringify({event,lang,source})],{type:'application/json'}));
},true);