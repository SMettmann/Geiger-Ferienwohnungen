// Always start at the top after reload/navigation restoration
if('scrollRestoration' in history){
  history.scrollRestoration='manual';
}

const forcePageTop=()=>{
  window.scrollTo(0,0);
};

window.addEventListener('pageshow',()=>{
  forcePageTop();
  requestAnimationFrame(forcePageTop);
  setTimeout(forcePageTop,60);
});

window.addEventListener('load',()=>{
  forcePageTop();
  setTimeout(forcePageTop,120);
});

const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

// Brand scroll-to-top without leaving #top in the URL
document.querySelectorAll('.brand[href="#top"]').forEach(brand=>{
  brand.addEventListener('click',event=>{
    event.preventDefault();
    window.scrollTo({top:0,behavior:'smooth'});
    if(location.hash==='#top'){
      history.replaceState(null,'',location.pathname+location.search);
    }
    brand.blur();
  });
});

// If a previous logo click left #top in the address, clean it on reload as well.
if(location.hash==='#top'){
  history.replaceState(null,'',location.pathname+location.search);
  window.scrollTo(0,0);
}

const galleries={
  kilchberg:[
    ['https://a0.muscache.com/im/pictures/hosting/Hosting-1640774749513849269/original/aaef4c64-34a1-4601-b5ea-7457669fb338.jpeg?im_w=1200','Wohnbereich'],
    ['https://a0.muscache.com/im/pictures/hosting/Hosting-1640774749513849269/original/45ea1953-9627-4e41-840e-2433be61feb4.jpeg?im_w=1200','Essbereich'],
    ['https://a0.muscache.com/im/pictures/hosting/Hosting-1640774749513849269/original/2455e184-3d05-4c2d-9c07-9c8064c618d5.jpeg?im_w=1200','Küche'],
    ['https://a0.muscache.com/im/pictures/hosting/Hosting-1640774749513849269/original/41b3c36f-6c76-4afd-8bdb-e488a646fff0.png?im_w=1440','Schlafzimmer mit Seeblick'],
    ['https://a0.muscache.com/im/pictures/hosting/Hosting-1640774749513849269/original/4b0a0c6d-473b-46a3-9b7b-62c8b3e9e60a.jpeg?im_w=1200','Weiteres Schlafzimmer']
  ],
  zurich:[
    ['assets/zurich-studio-main.webp','Studio Gesamtansicht'],
    ['assets/zurich-studio-tv.webp','Studio mit TV und Arbeitsfläche'],
    ['assets/zurich-studio-bed.webp','Schlafbereich'],
    ['assets/zurich-kitchen.webp','Küchenzeile'],
    ['assets/zurich-bath.webp','Duschbad']
  ],
  dietlikon:[
    ['assets/dietlikon-living.webp','Wohn- und Essbereich'],
    ['assets/dietlikon-bedroom-1.webp','Schlafzimmer 1'],
    ['assets/dietlikon-bedroom-2.webp','Schlafzimmer 2'],
    ['assets/dietlikon-kitchen.webp','Küche'],
    ['assets/dietlikon-bath.webp','Badezimmer'],
    ['assets/dietlikon-balcony.webp','Balkon'],
    ['assets/dietlikon-dining.webp','Essbereich']
  ],
  churwalden:[
    ['assets/churwalden-living.webp','Wohnbereich'],
    ['assets/churwalden-bedroom.webp','Familien-Schlafzimmer'],
    ['assets/churwalden-kitchen.webp','Küche und Essbereich'],
    ['assets/churwalden-bath.webp','Badezimmer'],
    ['assets/churwalden-balcony.webp','Balkon']
  ],
  wetzikon:[
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1823034490829994992/original/25bfed4e-b7e5-45ab-9374-44f185d270b8.png?im_w=1200","Doppelbett und Schlafsofa im Studio Wetzikon","Double bed and sofa bed in Wetzikon studio"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1823034490829994992/original/5b168a10-9441-4144-b1d8-fa4f68cd09e6.png?im_w=1200","Gesamtansicht mit Bett, Sofa, TV und Esstisch","Studio overview with bed, sofa, TV and dining table"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1823034490829994992/original/8ead2891-5aa0-45d5-9417-a05908a75ee5.png?im_w=1200","Voll ausgestattete Küche mit Esstisch","Fully equipped kitchen with dining table"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1823034490829994992/original/4431725e-e624-4004-acc9-04828735d679.jpeg?im_w=1200","Sitzplatz im Innenhof","Courtyard seating"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1823034490829994992/original/a15ec4c4-4da2-4642-91a8-86cd55cfe19a.png?im_w=1200","Badezimmer mit Dusche, Waschmaschine und Trockner","Bathroom with shower, washer and dryer"]
  ],
  wetzikonBahnhof:[
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1844378783782800231/original/638506e4-f72a-4a84-a27e-4cd1e0faade2.png?im_w=1200","Zimmer 1 mit Doppelbett","Room 1 with a double bed"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1844378783782800231/original/c6e29425-e74a-4c5c-acaa-5985b0b2d924.png?im_w=1200","Tisch mit zwei Stühlen am Fenster","Table with two chairs by the window"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1844378783782800231/original/b8270c5e-8481-439b-a7a4-3f9f22670d4d.png?im_w=1200","Küche mit Kochfeld, Kaffeemaschine und Wasserkocher","Kitchen with hob, coffee machine and kettle"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1844378783782800231/original/9452d03c-217f-43b9-811e-f56bebe61fb3.png?im_w=1200","Zimmer 2 mit Doppelbett und Kleiderschrank","Room 2 with double bed and wardrobe"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1844378783782800231/original/e6eda23c-ccf4-4859-a8ac-ccfd68edb304.png?im_w=1200","Badezimmer mit Dusche und WC","Bathroom with shower and toilet"]
  ],
  rueschlikon:[
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1805219511642885667/original/de2db77d-a4d5-4618-a18f-c861243b5637.jpeg?im_w=1200","Wohnzimmer mit Blick auf den Zürichsee","Living room overlooking Lake Zurich"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1805219511642885667/original/26ffb82b-2624-4479-840f-377d21578b9f.jpeg?im_w=1200","Grosser Esstisch für gemeinsame Mahlzeiten","Large dining table for shared meals"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1805219511642885667/original/f00d682b-c8ee-4154-9901-42d087dd336c.png?im_w=1200","Helles Schlafzimmer mit Blick ins Badezimmer","Bright bedroom with a view into the bathroom"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1805219511642885667/original/8e57a073-e262-4014-b1da-91a6abea6d7d.jpeg?im_w=1200","Schlafzimmer mit offenem Fenster und Seeblick","Bedroom with an open window and lake view"],
    ["https://a0.muscache.com/im/pictures/hosting/Hosting-1805219511642885667/original/e5c71d32-d2d8-4aa3-92cc-dac1cd744ae6.jpeg?im_w=1200","Spielecke für Kinder","Children's play corner"]
  ]
};
const dialog=document.getElementById('lightbox');
const dialogImage=document.getElementById('lightbox-image');
const counter=document.getElementById('lightbox-counter');
let active=0;
let activeGallery='kilchberg';
function showImage(index){
  const gallery=galleries[activeGallery];
  active=(index+gallery.length)%gallery.length;
  dialogImage.src=gallery[active][0];
  dialogImage.alt=['wetzikon','wetzikonBahnhof','rueschlikon'].includes(activeGallery) && document.documentElement.lang==='en'?gallery[active][2]:gallery[active][1];
  counter.textContent=(active+1)+' / '+gallery.length;
}
document.querySelectorAll('[data-gallery]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    activeGallery='kilchberg';
    showImage(Number(btn.dataset.gallery));
    dialog.showModal();
  });
});
document.querySelectorAll('[data-zurich-gallery]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    activeGallery='zurich';
    showImage(Number(btn.dataset.zurichGallery));
    dialog.showModal();
  });
});
document.querySelectorAll('[data-dietlikon-gallery]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    activeGallery='dietlikon';
    showImage(Number(btn.dataset.dietlikonGallery));
    dialog.showModal();
  });
});
document.querySelectorAll('[data-churwalden-gallery]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    activeGallery='churwalden';
    showImage(Number(btn.dataset.churwaldenGallery));
    dialog.showModal();
  });
});
document.querySelectorAll('[data-wetzikon-gallery]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    activeGallery='wetzikon';
    showImage(Number(btn.dataset.wetzikonGallery));
    dialog.showModal();
  });
});
document.querySelectorAll('[data-wetzikon-bahnhof-gallery]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    activeGallery='wetzikonBahnhof';
    showImage(Number(btn.dataset.wetzikonBahnhofGallery));
    dialog.showModal();
  });
});
document.querySelectorAll('[data-rueschlikon-gallery]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    activeGallery='rueschlikon';
    showImage(Number(btn.dataset.rueschlikonGallery));
    dialog.showModal();
  });
});
document.querySelector('.lightbox-close')?.addEventListener('click',()=>dialog.close());
document.querySelector('.lightbox-prev')?.addEventListener('click',()=>showImage(active-1));
document.querySelector('.lightbox-next')?.addEventListener('click',()=>showImage(active+1));
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
document.addEventListener('keydown',e=>{
  if(!dialog?.open)return;
  if(e.key==='ArrowLeft')showImage(active-1);
  if(e.key==='ArrowRight')showImage(active+1);
});







// Keep each Smoobu booking fully isolated in its own local document.
(function(){
  const frames=[...document.querySelectorAll('.smoobu-host-frame')];

  window.addEventListener('message',event=>{
    if(event.origin!==location.origin)return;
    if(event.data?.type!=='smoobu-height')return;

    const frame=frames.find(item=>
      item.dataset.smoobuProperty===String(event.data.property) &&
      item.contentWindow===event.source
    );
    if(!frame)return;

    const measured=Math.max(220,Number(event.data.height)||220);

    // On mobile the final Smoobu booking form can be taller than 1800px.
    // Do not clamp it there, otherwise the last fields / booking button get cut off.
    const next=window.matchMedia('(max-width:760px)').matches
      ? measured
      : Math.min(measured,1800);

    frame.style.height=next+'px';
  });

  // If the visitor clicks outside a booking area, reset only the visual calendar expansion.
  document.addEventListener('pointerdown',event=>{
    if(event.target.closest('.direct-booking-native'))return;

    frames.forEach(frame=>{
      frame.contentWindow?.postMessage({type:'smoobu-reset'},location.origin);
    });
  });
})();


// Contact modal
(function(){
  const dialog=document.getElementById('kontakt');
  const form=document.getElementById('contact-form');
  const status=document.getElementById('contact-form-status');

  document.querySelectorAll('[data-contact-open]').forEach(link=>{
    link.addEventListener('click',event=>{
      event.preventDefault();
      nav?.classList.remove('open');
      menuButton?.setAttribute('aria-expanded','false');
      const property=link.dataset.contactProperty;
      const propertySelect=form?.querySelector('select[name="property"]');
      if(property && propertySelect && [...propertySelect.options].some(option=>option.value===property)){
        propertySelect.value=property;
      }
      if(status && !form?.querySelector('.contact-submit')?.disabled)status.textContent='';
      if(dialog && !dialog.open)dialog.showModal();
    });
  });

  dialog?.querySelector('.contact-dialog-close')?.addEventListener('click',()=>{
    dialog.close();
  });

  dialog?.addEventListener('click',event=>{
    const box=dialog.getBoundingClientRect();
    const outside=
      event.clientX<box.left ||
      event.clientX>box.right ||
      event.clientY<box.top ||
      event.clientY>box.bottom;

    if(outside) dialog.close();
  });

  form?.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!form.reportValidity())return;

    const submit=form.querySelector('.contact-submit');
    const lang=window.getHomepageLanguage?.()==='en'?'en':'de';
    if(submit)submit.disabled=true;
    if(status)status.textContent=lang==='en'?'Sending…':'Wird gesendet…';

    try{
      const data=new FormData(form);
      data.append('_subject','Neue Anfrage über Stay With Us Homes');
      data.append('_template','table');
      data.append('_captcha','false');

      const response=await fetch('https://formsubmit.co/ajax/info@geigerimmobilien.ch',{
        method:'POST',
        headers:{'Accept':'application/json'},
        body:data
      });

      const result=await response.json().catch(()=>({}));
      if(!response.ok || result.success===false)throw new Error('FormSubmit error');

      if(result.success===true || result.success==='true')window.dispatchEvent(new CustomEvent('swh:contact-sent'));
      form.reset();
      if(status){
        status.textContent=lang==='en'
          ? 'Thank you! Your message has been sent.'
          : 'Vielen Dank! Deine Nachricht wurde gesendet.';
      }
    }catch(error){
      if(status){
        status.textContent=lang==='en'
          ? 'Sending failed. Please try again.'
          : 'Das Senden hat nicht geklappt. Bitte versuche es noch einmal.';
      }
    }finally{
      if(submit)submit.disabled=false;
    }
  });
})();


// Homepage language switcher (Smoobu iframe content intentionally excluded)
(function(){
  const deToEn = new Map(Object.entries({
    "Wetzikon Studio":"Wetzikon Studio",
    "Wetzikon Bahnhof":"Wetzikon Station",
    "Wohnung Wetzikon":"Wetzikon Apartment",
    "Bahnhof":"Station",
    "BAHNHOF":"STATION",
    "Wohnung Wetzikon Bahnhof":"Wetzikon Station Apartment",
    "Zentrale 2-Zimmer-Wohnung für bis zu 5 Gäste":"Central two-room apartment for up to 5 guests",
    "ZENTRAL · FAMILIE · BUSINESS":"CENTRAL · FAMILY · BUSINESS",
    "Ankommen, Tür auf, zuhause sein. Unsere Wohnung an der Bahnhofstrasse liegt nur wenige Schritte vom Bahnhof Wetzikon. Ideal für Familien, Freunde und alle, die beruflich in der Region sind.":"Arrive, open the door and feel at home. Our apartment on Bahnhofstrasse is just a few steps from Wetzikon station. Ideal for families, friends and anyone working in the area.",
    "Bis 5 Gäste":"Up to 5 guests",
    "2 Doppelbetten (160 × 200 cm) · Schlafsofa":"2 double beds (160 × 200 cm) · sofa bed",
    "2 separate Zimmer":"2 separate rooms",
    "Zweites Zimmer separat abschliessbar":"Second room separately lockable",
    "Küche beim Hauptzimmer":"Kitchen next to the main room",
    "Parkplatz beim Haus":"Parking at the house",
    "Self Check-in · Nähe Bahnhof":"Self check-in · near the station",
    "Ankommen. Tür auf. Zuhause sein.":"Arrive. Open the door. Feel at home.",
    "Im Hauptzimmer findest du ein Doppelbett, das Schlafsofa und einen Fernseher. Hier sind auch die kleine, gut ausgestattete Küche und das Bad. Das zweite Zimmer hat ein eigenes Doppelbett und ist separat abschliessbar. So haben alle ihren Rückzugsort.":"The main room has a double bed, a sofa bed and a TV. The small, well-equipped kitchen and bathroom are here too. The second room has its own double bed and can be locked separately, giving everyone their own space.",
    "Mit dem Zug bist du in etwa 20 Minuten in Zürich, und der Pfäffikersee liegt ganz in der Nähe. Du checkst bequem selbst ein, dein Schlüssel wartet im Schlüsselsafe.":"Zurich is about 20 minutes away by train, and Lake Pfäffikon is nearby. Self check-in is easy: your key will be waiting in the key safe.",
    "Gut zu wissen":"Good to know",
    "Die beiden Zimmer liegen im Erdgeschoss links und rechts vom Hausflur, den auch die anderen Hausbewohner benutzen. Küche und Bad sind beim Hauptzimmer.":"The two rooms are on the ground floor, on opposite sides of a hallway shared with other residents. The kitchen and bathroom are next to the main room.",
    "Das zweite Zimmer ist bei Buchungen ab 3 Personen inbegriffen.":"The second room is included in bookings for three or more guests.",
    "Vor dem Hauseingang hat es ein paar Stufen.":"There are a few steps in front of the building entrance.",
    "Check-in ab 16:00 Uhr, Check-out bis 11:00 Uhr.":"Check-in from 4 pm, check-out by 11 am.",
    "2 Doppelbetten":"2 double beds",
    "Kühlschrank":"Fridge",
    "Mikrowelle":"Microwave",
    "Wasserkocher":"Kettle",
    "Verdunklungsvorhänge":"Blackout curtains",
    "Bettwäsche und Badetücher":"Bed linen and bath towels",
    "Parkplatz":"Parking space",
    "Hunde willkommen (gegen Aufpreis)":"Dogs welcome (additional charge)",
    "DIREKT BUCHEN · WETZIKON BAHNHOF":"BOOK DIRECT · WETZIKON STATION",
    "Wetzikon Studio buchen":"Book Wetzikon Studio",
    "Wetzikon Bahnhof buchen":"Book Wetzikon Station",
    "Du interessierst dich bereits für diese Unterkunft? Schreib uns gerne eine Nachricht. Wir freuen uns auf deine Anfrage und helfen dir persönlich weiter.":"Already interested in this property? Send us a message. We look forward to your enquiry and will be happy to help you personally.",
    "Online-Buchung · Coming soon":"Online booking · Coming soon",
    "Jetzt unverbindlich anfragen":"Enquire now",
    "Schreib uns kurz, worum es geht. Bei einer Anfrage zu einem Aufenthalt nenne uns gerne deinen gewünschten Reisezeitraum und die Anzahl der Gäste. Wo die Direktbuchung bereits verfügbar ist, findest du Verfügbarkeit und Preise auch im Kalender der Unterkunft.":"Tell us briefly what you need. If you are enquiring about a stay, please include your preferred travel dates and number of guests. Where direct booking is already available, you can also check availability and prices in the property's calendar.",
    "RÜSCHLIKON · ZÜRICHSEE":"RÜSCHLIKON · LAKE ZURICH",
    "Haus am See":"Lakeside house",
    "Haus am See Rüschlikon":"Lakeside house Rüschlikon",
    "Ganzes Haus direkt am Zürichsee, für bis zu 10 Gäste":"Entire house right on Lake Zurich, for up to 10 guests",
    "SEEBLICK · FAMILIE · GEMEINSAM ZEIT VERBRINGEN":"LAKE VIEWS · FAMILY · TIME TOGETHER",
    "Ankommen, durchatmen und den Blick über den Zürichsee geniessen. Unser Haus in Rüschlikon liegt direkt am Wasser, mit einem grossen Garten und drei Balkonen, und Zürich ist nur wenige Minuten entfernt. Fünf Schlafzimmer bieten Platz für bis zu 10 Gäste.":"Arrive, breathe and enjoy the view across Lake Zurich. Our house in Rüschlikon sits right on the water, with a large garden and three balconies, just minutes from Zurich. Five bedrooms sleep up to 10 guests.",
    "In der Küche kocht ihr gemeinsam, am grossen Esstisch und im Wohnzimmer verbringt ihr gemütliche Abende. Waschküche, Garage und zwei Parkplätze sind dabei, Hunde sind willkommen. Ideal für Familien, Freundesgruppen und Firmen.":"Cook together in the kitchen and spend cosy evenings at the big dining table and in the living room. Laundry room, garage and two parking spaces are included, and dogs are welcome. Perfect for families, groups of friends and companies.",
    "Bis 10 Gäste":"Up to 10 guests",
    "5 Schlafzimmer":"5 bedrooms",
    "3 Badezimmer":"3 bathrooms",
    "Eigene Waschküche":"Private laundry room",
    "Grosser Garten":"Large garden",
    "3 Balkone · Hunde willkommen":"3 balconies · dogs welcome",
    "Garage und 2 Parkplätze":"Garage and 2 parking spaces",
    "Ganzes Haus am Zürichsee":"Entire house on Lake Zurich",
    "WOHNEN IN RÜSCHLIKON":"STAYING IN RÜSCHLIKON",
    "Gemeinsam ankommen. Am See bleiben.":"Arrive together. Stay by the lake.",
    "3 Kingsize-Doppelbetten":"3 king-size double beds",
    "2 Einzelbetten":"2 single beds",
    "1 Schlafsofa":"1 sofa bed",
    "1 aufblasbares Bett":"1 inflatable bed",
    "Babybett":"Cot",
    "Grosser Esstisch":"Large dining table",
    "Wohnzimmer":"Living room",
    "Waschküche":"Laundry room",
    "3 Balkone":"3 balconies",
    "Garage":"Garage",
    "Hunde willkommen":"Dogs welcome",
    "BUCHEN · RÜSCHLIKON":"BOOK · RÜSCHLIKON",
    "Aufenthalte ab 18. Dezember 2026. Die Online-Direktbuchung wird in Kürze freigeschaltet.":"Stays from 18 December 2026. Online direct booking will be available soon.",
    "SEE · NATUR · STADT":"LAKE · NATURE · CITY",
    "Am See ankommen.":"Arrive by the lake.",
    "Die Region entdecken.":"Explore the region.",
    "Rund um Rüschlikon treffen entspannte Stunden am Zürichsee auf Naturerlebnisse und die Vielfalt der Stadt Zürich. Entdecke die Region zu Fuss, auf dem Wasser oder bei einem Familienausflug.":"Around Rüschlikon, relaxing moments by Lake Zurich meet nature experiences and the variety of Zurich city. Explore the region on foot, on the water or on a family day out.",
    "Rüschlikon buchen":"Book Rüschlikon","DIREKT BUCHEN · RÜSCHLIKON":"BOOK DIRECT · RÜSCHLIKON",
    "ZÜRICH · KILCHBERG · DIETLIKON · CHURWALDEN · WETZIKON · RÜSCHLIKON":"ZURICH · KILCHBERG · DIETLIKON · CHURWALDEN · WETZIKON · RÜSCHLIKON",
    "Kilchberg verbindet Familienkomfort mit See-Nähe, Zürich ist die kompakte City-Base, Dietlikon bietet viel Platz, Churwalden bringt die Bündner Bergwelt direkt vor die Tür, Wetzikon ist ideal für Aufenthalte im Zürcher Oberland und Rüschlikon bietet ein ganzes Haus am Zürichsee.":"Kilchberg combines family comfort with proximity to the lake, Zurich is a compact city base, Dietlikon offers plenty of space, Churwalden puts the Graubünden mountains on your doorstep, Wetzikon is ideal for stays in the Zurich Oberland and Rüschlikon offers an entire house on Lake Zurich.",
    "Park im Grüene":"Park im Grüene",
    "Weite Grünflächen, Spielmöglichkeiten und schöne Ausblicke über den Zürichsee.":"Open green spaces, play areas and beautiful views across Lake Zurich.",
    "Seebad Tracht":"Tracht lakeside bathing area",
    "In der warmen Jahreszeit baden und entspannte Stunden am Seeufer geniessen.":"Swim and enjoy relaxing hours by the lake during the warmer months.",
    "Lindt Home of Chocolate":"Lindt Home of Chocolate",
    "Die Welt der Schokolade im Museum in Kilchberg entdecken.":"Discover the world of chocolate at the museum in Kilchberg.",
    "Zürichsee-Schifffahrt":"Lake Zurich boat trips",
    "Die Region aus einer anderen Perspektive erleben – bei einer Fahrt auf dem See.":"Discover the region from a different perspective on a lake cruise.",
    "Wildnispark Zürich Langenberg":"Wildnispark Zurich Langenberg",
    "Ein Ausflug in die Tierwelt und Natur für Gross und Klein.":"Discover wildlife and nature on a day out for all ages.",
    "Zürcher Altstadt":"Zurich Old Town",
    "Historische Gassen, Cafés und Kultur in der Stadt Zürich.":"Historic streets, cafés and culture in the city of Zurich.",
    "NATUR · KULTUR · ZÜRCHER OBERLAND":"NATURE · CULTURE · ZURICH OBERLAND",
    "Zentral wohnen.":"Stay central.",
    "Vielfalt erleben.":"Discover more.",
    "Von Wetzikon aus lassen sich Natur, Kultur und abwechslungsreiche Ausflüge wunderbar verbinden. Seen, Wanderwege und besondere Erlebnisse warten im Zürcher Oberland.":"From Wetzikon, it is easy to combine nature, culture and varied day trips. Lakes, hiking trails and distinctive experiences await in the Zurich Oberland.",
    "Pfäffikersee":"Pfäffikersee",
    "Spaziergänge am Wasser, naturnahe Ufer und entspannte Stunden im Grünen.":"Lakeside walks, natural shores and relaxing moments surrounded by greenery.",
    "Juckerhof Seegräben":"Juckerhof Seegräben",
    "Erlebnishof mit Hofladen, Restaurant und Blick über den Pfäffikersee.":"An adventure farm with a farm shop, restaurant and views over Lake Pfäffikon.",
    "Sauriermuseum Aathal":"Aathal Dinosaur Museum",
    "Fossilien und beeindruckende Dinosaurierskelette für kleine und grosse Entdecker.":"Fossils and impressive dinosaur skeletons for explorers of all ages.",
    "Bachtel":"Bachtel",
    "Wanderwege und weite Ausblicke vom Aussichtsturm ins Zürcher Oberland.":"Hiking trails and sweeping views across the Zurich Oberland from the lookout tower.",
    "Atzmännig":"Atzmännig",
    "Wintertage auf der Piste und abwechslungsreiche Freizeitangebote im Sommer.":"Winter days on the slopes and varied outdoor activities in summer.",
    "Schloss Kyburg":"Kyburg Castle",
    "Historische Burganlage und ein Ausflug in die Geschichte der Region.":"A historic castle and a journey into the region’s past.",
    "WETZIKON · ZÜRCHER OBERLAND":"WETZIKON · ZURICH OBERLAND",
    "Studio Wetzikon":"Wetzikon Studio",
    "Zentrum":"Centre",
    "Studio Wetzikon Zentrum":"Wetzikon Centre Studio",
    "Praktisches Studio mitten in Wetzikon, 2 Minuten vom Bahnhof":"Practical studio in the heart of Wetzikon, 2 minutes from the station",
    "ZÜRCHER OBERLAND":"ZURICH OBERLAND",
    "ZENTRUM":"CENTRE",
    "ZENTRAL · BUSINESS · AUSFLÜGE":"CENTRAL · BUSINESS · DAY TRIPS",
    "Gemütliches Studio mitten in Wetzikon, nur 2 Minuten zu Fuss vom Bahnhof. Hier ist alles da, was du für ein paar Tage oder Wochen brauchst: eine voll ausgestattete Küche mit Backofen und Geschirrspüler, ein eigener Waschturm und ein kleiner Sitzplatz im Innenhof für den Kaffee am Morgen.":"Cosy studio in the heart of Wetzikon, just a 2 minute walk from the train station. Everything you need for a few days or weeks is here: a fully equipped kitchen with oven and dishwasher, your own washer and dryer, and a small seating area in the courtyard for your morning coffee.",
    "Zürich erreichst du in 20 Minuten mit dem Zug, den Flughafen in 20 Minuten mit dem Auto. Im Winter stehst du in einer halben Stunde auf der Piste im Atzmännig. Ideal für Arbeitsaufenthalte, Besuche und Ausflüge ins Zürcher Oberland.":"Zurich is 20 minutes away by train and the airport 20 minutes by car. In winter, the Atzmännig ski slopes are just half an hour away. Perfect for work stays, visits and trips to the Zurich Oberland.",
    "Bis 3 Gäste":"Up to 3 guests",
    "1 Doppelbett · 1 Schlafsofa":"1 double bed · 1 sofa bed",
    "1 Badezimmer":"1 bathroom",
    "Eigener Waschturm":"Private washer and dryer",
    "Voll ausgestattete Küche":"Fully equipped kitchen",
    "Backofen · Geschirrspüler":"Oven · dishwasher",
    "2 Minuten zum Bahnhof":"2 minutes to the station",
    "Haustiere erlaubt":"Pets allowed",
    "WOHNEN IN WETZIKON":"STAYING IN WETZIKON",
    "Kurze Wege ins Zürcher Oberland.":"The Zurich Oberland on your doorstep.",
    "Schlafsofa":"Sofa bed",
    "Backofen":"Oven",
    "Geschirrspüler":"Dishwasher",
    "Sitzplatz im Innenhof":"Courtyard seating",
    "BUCHEN · WETZIKON":"BOOK · WETZIKON",
    "Buchungsinformationen":"Booking information",
    "Buchung in Kürze verfügbar.":"Booking coming soon.",
    "Die Online-Direktbuchung für dieses Studio wird in Kürze freigeschaltet.":"Online direct booking for this studio will be available soon.",
    "Wetzikon buchen":"Book Wetzikon","DIREKT BUCHEN · WETZIKON":"BOOK DIRECT · WETZIKON",
    "ZÜRICH · KILCHBERG · DIETLIKON · CHURWALDEN · WETZIKON":"ZURICH · KILCHBERG · DIETLIKON · CHURWALDEN · WETZIKON",
    "Kilchberg verbindet Familienkomfort mit See-Nähe, Zürich ist die kompakte City-Base, Dietlikon bietet viel Platz, Churwalden bringt die Bündner Bergwelt direkt vor die Tür und Wetzikon ist ideal für Aufenthalte im Zürcher Oberland.":"Kilchberg combines family comfort with proximity to the lake, Zurich is a compact city base, Dietlikon offers plenty of space, Churwalden puts the Graubünden mountains on your doorstep and Wetzikon is ideal for stays in the Zurich Oberland.",
    "Menü":"Menu","Unterkünfte":"Stays","Über uns":"About us","Kontakt":"Contact",
    "Ankommen.":"Arrive.","Wohlfühlen.":"Feel at home.","Bleiben.":"Stay.",
    "Besondere Unterkünfte für Tage, die sich nicht nach Hotel anfühlen sollen.":"Distinctive stays for days that should feel nothing like a hotel.",
    "Unterkünfte entdecken":"Explore our stays","Kilchberg ansehen":"View Kilchberg","Aktuell im Fokus":"Currently featured","Kilchberg am Zürichsee":"Kilchberg on Lake Zurich",
    "Ein Zuhause auf Zeit.":"A home away from home.","Mit Charakter statt Standard.":"Character instead of standard.",
    "Unsere Unterkünfte verbinden eine unkomplizierte Anreise mit einem persönlichen Wohngefühl. Ob Stadttage in Zürich, Ruhe am See oder Auszeit in den Bergen – jede Wohnung hat ihren eigenen Charakter.":"Our stays combine an easy arrival with the feeling of a personal home. Whether you are spending time in Zurich, relaxing by the lake or escaping to the mountains, every property has its own character.",
    "Praktisch, gemütlich und mit allem, was man für einen entspannten Aufenthalt wirklich braucht.":"Practical, comfortable and equipped with everything you really need for a relaxed stay.",
    "UNSERE UNTERKÜNFTE":"OUR STAYS","Für jeden Aufenthalt.":"For every kind of stay.","Das passende Zuhause.":"The right place to call home.",
    "Von Zürich bis Graubünden – passend für Citytrip, Familie, Business-Aufenthalt oder ein paar ruhige Tage zwischendurch.":"From Zurich to Graubünden – ideal for a city break, family trip, business stay or simply a few quiet days away.",
    "Charmantes Zuhause":"Charming home","nahe Zürich":"near Zurich","See-Blick, Familienkomfort und eigener Außenbereich.":"Lake views, family comfort and private outdoor space.","Unterkunft entdecken":"Explore this stay",
    "Kompakt wohnen.":"Compact living.","Zürich erleben.":"Experience Zurich.","Durchdacht, privat und ideal als eigene Base für Tage in der Stadt.":"Thoughtfully designed, private and ideal as your own base for days in the city.","Studio entdecken":"Explore the studio",
    "Mehr Platz.":"More space.","Kurze Wege.":"Everything close by.","Geräumig wohnen zwischen Zürich, Flughafen und Messe.":"Spacious living between Zurich, the airport and the exhibition centre.",
    "Bergluft.":"Mountain air.","Weitblick. Auszeit.":"Open views. Time out.","Familienfreundlich wohnen zwischen Churwalden und Lenzerheide.":"Family-friendly living between Churwalden and Lenzerheide.",
    "SEEBLICK · ERHOLUNG · FAMILIE":"LAKE VIEW · RELAXATION · FAMILY","Charmantes Haus":"Charming home","mit Blick Richtung See.":"with views towards the lake.",
    "Helle Räume, warme Holzelemente und ein Wohngefühl, das bewusst nicht nach klassischem Apartment aussieht. Dazu kommen ein eigener Außenbereich, eine voll ausgestattete Küche und viel Platz zum gemeinsamen Ankommen.":"Bright rooms, warm wooden details and a homely atmosphere that feels deliberately different from a conventional apartment. Add a private outdoor area, a fully equipped kitchen and plenty of space to settle in together.",
    "Verfügbarkeit prüfen":"Check availability","Bis 8 Gäste":"Up to 8 guests","2 Schlafzimmer · 5 Betten":"2 bedrooms · 5 beds","2 Badezimmer":"2 bathrooms","plus Wasch- & Trockenmöglichkeit":"plus washer & dryer",
    "Familie & Hund":"Family & dog","Haustiere willkommen · Kinder-Ausstattung":"Pets welcome · child-friendly equipment","2 Parkplätze":"2 parking spaces","Self Check-in · Arbeitsplatz · WLAN":"Self check-in · workspace · Wi-Fi",
    "WOHNEN IN KILCHBERG":"STAYING IN KILCHBERG","Altbau-Charme trifft unkomplizierten Komfort.":"Period charm meets effortless comfort.",
    "Der offene Wohn- und Essbereich mit sichtbaren Holzbalken bildet das Herz der Unterkunft. Unterschiedliche Rückzugsorte machen das Haus flexibel – für gemeinsame Abende genauso wie für ruhige Momente.":"The open-plan living and dining area with exposed wooden beams forms the heart of the home. Different spaces to retreat make it flexible – for evenings together as well as quiet moments.",
    "Die Küche ist für längere Aufenthalte ausgelegt. Im Haus stehen außerdem Waschmaschine und Trockner zur Verfügung. Draußen wartet ein geschützter Sitzbereich mit Grillmöglichkeit.":"The kitchen is designed for longer stays, and a washing machine and dryer are also available. Outside, a sheltered seating area with barbecue facilities awaits.",
    "Was dich erwartet":"What to expect","WLAN":"Wi-Fi","Küche":"Kitchen","Kaffeemaschine":"Coffee machine","Waschmaschine":"Washing machine","Trockner":"Dryer","Außenbereich":"Outdoor area","Grill":"Barbecue","Familienbereich":"Family-friendly space","See-Blick":"Lake view","Essbereich":"Dining area","Langzeit-tauglich":"Suitable for longer stays",
    "Die vollständige, jeweils aktuelle Ausstattung wird vor Buchung im Buchungskanal angezeigt.":"The complete and current list of amenities is shown in the booking channel before you book.",
    "Die vollständige und jeweils aktuelle Ausstattung wird vor Buchung im Buchungskanal angezeigt.":"The complete and current list of amenities is shown in the booking channel before you book.",
    "DIREKT BUCHEN · KILCHBERG":"BOOK DIRECT · KILCHBERG","DIREKT BUCHEN · ZÜRICH":"BOOK DIRECT · ZURICH","DIREKT BUCHEN · DIETLIKON":"BOOK DIRECT · DIETLIKON","DIREKT BUCHEN · CHURWALDEN":"BOOK DIRECT · CHURWALDEN","Verfügbarkeit & Preis prüfen.":"Check availability & price.",
    "RUND UM DEINEN AUFENTHALT":"AROUND YOUR STAY","Zürich vor der Tür.":"Zurich on your doorstep.","See und Natur gleich mit.":"With the lake and nature close by.",
    "Kilchberg ist ein ruhiger Ausgangspunkt für Stadt, See und Ausflüge. Die folgenden Highlights geben einen Eindruck davon, was sich rund um den Aufenthalt entdecken lässt.":"Kilchberg is a peaceful base for the city, the lake and day trips. These highlights give you a taste of what there is to discover nearby.",
    "Zürichsee":"Lake Zurich","Spaziergänge am Wasser, Schifffahrt und Alpenblick.":"Waterside walks, boat trips and Alpine views.","Das bekannte Schokoladen-Erlebnis liegt direkt in Kilchberg.":"The famous chocolate experience is located right in Kilchberg.",
    "Zürcher Altstadt":"Zurich Old Town","Cafés, Boutiquen, Restaurants und historische Gassen.":"Cafés, boutiques, restaurants and historic lanes.","Ein schöner Ort für Spaziergänge und Velotouren am See.":"A beautiful spot for walks and bike rides by the lake.","Aussicht, Wanderwege und Natur oberhalb von Zürich.":"Views, hiking trails and nature above Zurich.","Zürich & Umgebung":"Zurich & surroundings","Stadtleben, Bewegung und Aussicht lassen sich einfach verbinden.":"City life, outdoor activity and beautiful views are easy to combine.",
    "STADT · KURZE WEGE · PRIVAT":"CITY · CLOSE BY · PRIVATE","Kompakt. Durchdacht.":"Compact. Thoughtful.","Mitten im Zürich-Gefühl.":"Right in the Zurich experience.",
    "Dieses Studio ist bewusst kompakt geschnitten – und genau darauf ist es eingerichtet. Auf kleinem Raum findest du einen gemütlichen Schlafbereich, eine eigene Küchenzeile, ein privates Duschbad, TV sowie einen kleinen Platz zum Essen oder Arbeiten.":"This studio is intentionally compact – and designed precisely for that. Within a small space you will find a cosy sleeping area, your own kitchenette, a private shower room, TV and a small place to eat or work.",
    "Ideal für Gäste, die tagsüber Zürich entdecken und abends einen unkomplizierten, eigenen Rückzugsort möchten.":"Ideal for guests who want to explore Zurich during the day and return to a simple, private retreat in the evening.",
    "City-Studio":"City studio","kompakt & sinnvoll genutzt":"compact & cleverly designed","Eigene Küchenzeile":"Private kitchenette","Kochfeld, Geschirr & Kaffee":"hob, tableware & coffee","Privates Duschbad":"Private shower room","alles direkt im Studio":"everything inside the studio","Gute Anbindung":"Well connected","Stadt, Tram & Bus schnell erreichbar":"city, tram & bus within easy reach",
    "DEINE BASE IN ZÜRICH":"YOUR BASE IN ZURICH","Weniger Fläche.":"Less space.","Mehr Stadt vor der Tür.":"More city on your doorstep.",
    "Hier soll niemand glauben, er buche ein weitläufiges Apartment. Das Studio ist klein – dafür sauber organisiert und mit den Dingen ausgestattet, die für einen Citytrip oder einen kurzen Business-Aufenthalt zählen.":"This is not a sprawling apartment. The studio is small, but carefully organised and equipped with the things that matter for a city break or short business stay.",
    "Die Küchenzeile ermöglicht kleine Mahlzeiten, die Kaffeeecke sorgt für den schnellen Start in den Tag und der eigene Bereich bleibt komplett privat.":"The kitchenette is ideal for simple meals, the coffee corner gets your day started quickly and the entire space remains completely private.",
    "Alles Wichtige dabei":"Everything you need","Küchenzeile":"Kitchenette","Kochfeld":"Hob","Kochgeschirr":"Cookware","Eigenes Bad":"Private bathroom","Dusche":"Shower","Ess-/Arbeitsplatz":"Dining/work space","Handtücher":"Towels","City-Lage":"City location",
    "ZÜRICH ERLEBEN":"EXPERIENCE ZURICH","Die Wohnung ist kompakt.":"The studio is compact.","Dein Radius ist es nicht.":"Your possibilities are not.","Die Stärke dieses Studios liegt draußen: kurze Wege, gute Anbindung und viele Möglichkeiten für Stadt, See und Ausflüge.":"The strength of this studio lies outside: short distances, excellent connections and plenty of options for the city, lake and day trips.",
    "Eine zentrale Verkehrsdrehscheibe macht viele Ziele in Zürich schnell und unkompliziert erreichbar.":"A central transport hub makes many destinations in Zurich quick and easy to reach.","Historische Gassen, Cafés, Boutiquen und Restaurants für entspannte Stunden in der Stadt.":"Historic lanes, cafés, boutiques and restaurants for relaxed hours in the city.",
    "Innenstadt, Bahnhofstrasse, Restaurants und Cafés gehören zu den klassischen Zürich-Tagen dazu.":"The city centre, Bahnhofstrasse, restaurants and cafés are all part of a classic day in Zurich.","Spaziergänge am Wasser, Badeplätze und Abende mit Blick über den See.":"Waterside walks, swimming spots and evenings overlooking the lake.","Natur & Panorama":"Nature & panorama","Auch Bewegung und Aussicht liegen nah: Spaziergänge, Velotouren und grüne Wege rund um Zürich.":"Nature and views are close too: walks, bike rides and green routes around Zurich.","Rheinfall & Ausflüge":"Rhine Falls & day trips","Für einen Tagesausflug bietet die Region bekannte Ziele wie den Rheinfall und weitere Orte rund um Zürich.":"For a day trip, the region offers famous destinations such as the Rhine Falls and many other places around Zurich.",
    "FLUGHAFEN · BUSINESS · FAMILIE":"AIRPORT · BUSINESS · FAMILY","Eine geräumige Wohnung für Familien, Gruppen und Business-Aufenthalte – ruhig gelegen und gleichzeitig nah an Zürich, Flughafen und Messe.":"A spacious apartment for families, groups and business stays – peacefully located yet close to Zurich, the airport and the exhibition centre.",
    "Zwei Schlafzimmer, ein großzügiger Wohn- und Essbereich, eine voll ausgestattete Küche und ein eigener Balkon machen Dietlikon besonders angenehm, wenn man nicht nur übernachten, sondern wirklich wohnen möchte.":"Two bedrooms, a generous living and dining area, a fully equipped kitchen and a private balcony make Dietlikon especially comfortable when you want more than just a place to sleep.",
    "Bis 6 Gäste":"Up to 6 guests","2 Schlafzimmer · 3 Betten":"2 bedrooms · 3 beds","Bad & separates WC":"Bathroom & separate WC","praktisch für mehrere Gäste":"practical for several guests","10 Min. zum Flughafen":"10 min to the airport","inklusive Tiefgaragenplatz":"underground parking included","Rund 20 Min. nach Zürich":"Around 20 min to Zurich",
    "WOHNEN IN DIETLIKON":"STAYING IN DIETLIKON","Platz für Alltag, Reise und gemeinsame Zeit.":"Space for everyday life, travel and time together.",
    "Die Wohnung ist bewusst auf längere und flexible Aufenthalte ausgelegt. Zwei Schlafzimmer mit großen Betten, ein Schlafsofa im Wohnbereich und Kinderbetten schaffen unterschiedliche Schlafmöglichkeiten.":"The apartment is designed for longer and flexible stays. Two bedrooms with large beds, a sofa bed in the living area and children's beds provide a range of sleeping options.",
    "Die Küche ist komplett ausgestattet, schnelles WLAN und ein Arbeitsplatz passen auch zu Business-Aufenthalten. Dazu kommen ein kostenloser Tiefgaragenplatz, Self Check-in per Smartlock und eine ruhige Wohnlage.":"The kitchen is fully equipped, while fast Wi-Fi and a workspace also suit business stays. A free underground parking space, self check-in via smart lock and a quiet residential location complete the setup.",
    "Voll ausgestattete Küche":"Fully equipped kitchen","Arbeitsplatz":"Workspace","Tiefgaragenplatz":"Underground parking","Balkon":"Balcony","Haustiere erlaubt":"Pets allowed","2 Schlafzimmer":"2 bedrooms","Schlafsofa":"Sofa bed","Kinderbetten":"Children's beds","Ruhige Wohnlage":"Quiet residential area",
    "RUND UM DIETLIKON":"AROUND DIETLIKON","Zwischen Flughafen und Zürich.":"Between the airport and Zurich.","Und trotzdem ruhig.":"And still peaceful.","Dietlikon ist ein praktischer Ausgangspunkt für Stadt, Arbeit und Anreise – mit kurzen Wegen und einer ruhigen Basis für den Abend.":"Dietlikon is a practical base for the city, work and travel – with short distances and a peaceful place to return to in the evening.",
    "Der Flughafen Zürich ist in rund zehn Minuten erreichbar.":"Zurich Airport is around ten minutes away.","Mit dem öffentlichen Verkehr ist das Zürcher Zentrum in etwa 20 Minuten erreichbar.":"Zurich city centre is around 20 minutes away by public transport.","Messe & Business":"Exhibition & business","Die Nähe zum Messegelände macht die Wohnung auch für berufliche Aufenthalte interessant.":"The proximity to the exhibition centre also makes the apartment attractive for business stays.","Alles in der Nähe":"Everything nearby","Einkaufsmöglichkeiten und Restaurants befinden sich in gut erreichbarer Umgebung.":"Shops and restaurants are within easy reach.","Öffentliche Verkehrsmittel sorgen für flexible Wege Richtung Zürich und Umgebung.":"Public transport provides flexible connections to Zurich and the surrounding area.","Ruhig ankommen":"Come home to calm","Die Wohnung liegt in einem Wohnquartier und bietet nach einem vollen Tag einen entspannten Rückzugsort.":"The apartment is located in a residential neighbourhood and offers a relaxed retreat after a busy day.",
    "BERGE · FAMILIE · AUSZEIT":"MOUNTAINS · FAMILY · TIME OUT","Bergnah wohnen.":"Stay close to the mountains.","Gemütlich ankommen.":"Settle in comfortably.","Eine familienfreundliche Wohnung inmitten der Bündner Bergwelt – mit hellem Wohnbereich, eigener Küche, großem Essplatz und Balkon.":"A family-friendly apartment in the heart of the Graubünden mountains – with a bright living area, private kitchen, large dining space and balcony.","Drinnen sorgen Holz, der markante Kaminbereich und viel Platz zum Zusammensitzen für ein wohnliches Gefühl. Draußen warten Bergluft, Garten und die Natur rund um Churwalden und Lenzerheide.":"Inside, wood, the distinctive fireplace area and plenty of space to sit together create a homely feel. Outside, mountain air, a garden and the nature around Churwalden and Lenzerheide await.",
    "2 Schlafzimmer · familienfreundlich":"2 bedrooms · family-friendly","Eigene Küche":"Private kitchen","großer Essbereich · Kaffee & Kochen":"large dining area · coffee & cooking","Bad & Balkon":"Bathroom & balcony","modernes Bad · Bergluft inklusive":"modern bathroom · mountain air included","Drinnen & draußen":"Inside & outside","Wohnbereich · Garten · Grillplatz":"living area · garden · barbecue area",
    "WOHNEN IN CHURWALDEN":"STAYING IN CHURWALDEN","Gemütliche Basis für Tage in den Bergen.":"A cosy base for days in the mountains.","Der Wohnbereich verbindet Sofa, TV und den charakteristischen Kaminbereich zu einem unkomplizierten Treffpunkt nach einem Tag draußen. Die hellen Räume und Holzelemente passen zur ruhigen Berglage.":"The living area brings together the sofa, TV and distinctive fireplace to create an easy meeting place after a day outdoors. Bright rooms and wooden details suit the peaceful mountain setting.","Die Küche ist offen an den Essplatz angebunden. Balkon, Garten und Grillplatz erweitern die Wohnung an sonnigen Tagen nach draußen – passend für Familien und gemeinsame Auszeiten.":"The kitchen opens onto the dining area. On sunny days, the balcony, garden and barbecue area extend the apartment outdoors – ideal for families and time away together.",
    "Garten":"Garden","Grillplatz":"Barbecue area","Modernes Bad":"Modern bathroom","Doppelbett":"Double bed","Etagenbett":"Bunk bed","Familienfreundlich":"Family-friendly","Berglage":"Mountain setting","Stauraum":"Storage",
    "BERGE · NATUR · GRAUBÜNDEN":"MOUNTAINS · NATURE · GRAUBÜNDEN","Vom ersten Schwung":"From the first ski run","bis zum Bergsee.":"to the mountain lake.","Rund um Churwalden wechseln sich aktive Tage und ruhige Momente ab. Einige Ziele liegen direkt in der Region, andere eignen sich als Ausflug durch Graubünden.":"Around Churwalden, active days alternate with quiet moments. Some destinations are right in the region, while others are perfect for a day trip through Graubünden.","Skigebiet, Bergbahnen und Wintertage mitten in der Ferienregion Arosa Lenzerheide.":"Ski slopes, mountain lifts and winter days in the heart of the Arosa Lenzerheide holiday region.","Langlauf & Winterwald":"Cross-country skiing & winter forest","Loipen und verschneite Wege für sportliche oder ruhige Wintertage.":"Cross-country trails and snow-covered paths for active or peaceful winter days.","Bündner Bergdörfer":"Graubünden mountain villages","Kleine Orte, weite Hänge und echtes Graubünden-Gefühl rund um die Unterkunft.":"Small villages, wide slopes and an authentic Graubünden atmosphere around the property.","Bergseen":"Mountain lakes","Wandern, Aussicht und klare Berglandschaften für Ausflüge in der Region.":"Hiking, views and pristine mountain landscapes for trips around the region.","Arosa Bärenland":"Arosa Bear Sanctuary","Ein besonderes Ausflugsziel für Familien und Tierfreunde.":"A special destination for families and animal lovers.","Rhätische Bahn":"Rhaetian Railway","Graubünden lässt sich auch entspannt auf Schienen entdecken.":"Graubünden can also be explored comfortably by rail.",
    "PERSÖNLICH BETREUT · FAMILIÄR GEDACHT":"PERSONALLY CARED FOR · FAMILY MINDED","Hinter Stay with us Homes":"Behind Stay with us Homes","steht eine Familie.":"is a family.","Unsere Unterkünfte sind kein anonymes Portfolio. Hinter ihnen stehen Menschen, die selbst vermieten, verwalten, instand halten und wissen, worauf es bei einem gut betreuten Aufenthalt ankommt.":"Our stays are not an anonymous portfolio. Behind them are people who rent, manage and maintain properties themselves and know what makes a well-cared-for stay.",
    "WER WIR SIND":"WHO WE ARE","Aus eigener Erfahrung entstanden.":"Built from our own experience.","Geiger Immobilien ist kein klassisches Immobilienunternehmen, sondern ein Familienprojekt. Mehrere Generationen bringen ihre Perspektive ein: ein eigenes Architekturbüro in Zürich, langjährige Erfahrung als Immobilieneigentümer und die operative Betreuung von Vermietung und Verwaltung.":"Geiger Immobilien is not a conventional property company, but a family project. Several generations contribute their perspective: an architecture practice in Zurich, many years of experience as property owners and hands-on management of rentals and properties.","Vor rund fünf Jahren kam eine weitere Firma im Immobilienbereich dazu. Seither gehören langfristige Mietverhältnisse, möblierte Kurzzeitvermietungen und die Verwaltung eigener Liegenschaften zum Alltag – und damit auch die kleinen Details, die für Gäste, Eigentümer und Nachbarn den Unterschied machen.":"Around five years ago, another company in the property sector joined the family business. Since then, long-term tenancies, furnished short stays and managing our own properties have become part of everyday life – along with the small details that make a difference to guests, owners and neighbours.",
    "DEINE ANSPRECHPERSON":"YOUR CONTACT","Als Mutter von drei Kindern und nach mehr als zehn Jahren Selbstständigkeit in der Textilbranche kümmert sich Kim heute um die operative Betreuung. Kurz- und Langzeitvermietungen, Ferienwohnungen und eigene Liegenschaften laufen bei ihr zusammen.":"As a mother of three and after more than ten years of self-employment in the textile industry, Kim now handles day-to-day operations. Short- and long-term rentals, holiday homes and our own properties all come together with her.","Ihr Anspruch: erreichbar sein, Verantwortung übernehmen und Anliegen direkt und unkompliziert klären. Wohnungen werden regelmäßig kontrolliert, kleinere Unterhaltsarbeiten selbst erledigt und größere Themen zuverlässig mit Verwaltung oder Handwerkern koordiniert.":"Her approach is simple: be available, take responsibility and resolve matters directly and without fuss. Apartments are checked regularly, minor maintenance is handled personally and larger issues are reliably coordinated with property managers or tradespeople.",
    "EIN NETZWERK, DAS DIREKT GREIFT":"A NETWORK THAT WORKS DIRECTLY","Architektur, Eigentümer-Erfahrung":"Architecture, owner experience","und Handwerk in der Familie.":"and skilled trades in the family.","Auch bei baulichen Fragen und Reparaturen bleiben die Wege kurz: In unserer Familie kommen Erfahrung aus Architektur, Immobilieneigentum und Handwerk zusammen. So können wir viele Themen direkt einschätzen und Anpassungen oder Reparaturen unkompliziert koordinieren.":"When it comes to building matters and repairs, communication stays direct too: our family combines experience in architecture, property ownership and skilled trades. This allows us to assess many issues quickly and coordinate adjustments or repairs without unnecessary detours.","Das Ziel ist einfach: Immobilien sorgfältig pflegen, Eigentümer entlasten und Gästen eine ruhige, gut betreute Nutzung ermöglichen.":"The goal is simple: care for properties properly, support owners and give guests a calm, well-managed stay.",
    "DEIN AUFENTHALT":"YOUR STAY","Welche Unterkunft passt zu deiner Reise?":"Which stay suits your trip?","Kilchberg verbindet Familienkomfort mit See-Nähe, Zürich ist die kompakte City-Base, Dietlikon bietet viel Platz und Churwalden bringt die Bündner Bergwelt direkt vor die Tür.":"Kilchberg combines family comfort with proximity to the lake, Zurich is the compact city base, Dietlikon offers plenty of space and Churwalden puts the Graubünden mountains right on your doorstep.","Kilchberg buchen":"Book Kilchberg","Zürich buchen":"Book Zurich","Dietlikon buchen":"Book Dietlikon","Churwalden buchen":"Book Churwalden",
    "Ferienwohnungen & Apartments in der Schweiz.":"Holiday homes & apartments in Switzerland.","Impressum":"Legal notice","AGB & Hausregeln":"Terms & House Rules","Datenschutz":"Privacy","Nach oben ↑":"Back to top ↑",
    "KONTAKT":"CONTACT","Wie können wir helfen?":"How can we help?","Schreib uns kurz, worum es geht. Für Verfügbarkeit und Preise nutzt du am besten direkt den Kalender der jeweiligen Unterkunft.":"Tell us briefly what you need. For availability and prices, please use the calendar for the relevant property.","E-Mail":"Email","Telefon":"Phone","optional":"optional","Unterkunft":"Property","Bitte auswählen":"Please select","Allgemeine Anfrage":"General enquiry","Nachricht":"Message","Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden.":"I agree that my details may be used to process my enquiry.","Datenschutzerklärung":"Privacy policy","Nachricht senden":"Send message"
  }));

  const enToDe=new Map([...deToEn].map(([de,en])=>[en,de]));
  const textNodes=[];
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode;
    if(node.parentElement?.closest('.smoobu-host-frame')) continue;
    if(node.nodeValue.trim()) textNodes.push(node);
  }

  // Preserve the original German text so switching is always lossless.
  textNodes.forEach(node=>{ node.__deText=node.nodeValue; });

  const translatableAttrs=['placeholder','title','aria-label'];
  document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{
    translatableAttrs.forEach(attr=>{
      if(el.hasAttribute(attr)) el.dataset['de'+attr.replace('-','')]=el.getAttribute(attr);
    });
  });

  function translateTextValue(value,map){
    const lead=value.match(/^\s*/)?.[0]||'';
    const trail=value.match(/\s*$/)?.[0]||'';
    const core=value.trim();
    return lead+(map.get(core)||core)+trail;
  }

  function setLanguage(lang){
    const english=lang==='en';
    const map=english?deToEn:enToDe;

    textNodes.forEach(node=>{
      if(english){
        node.nodeValue=translateTextValue(node.__deText,deToEn);
      }else{
        node.nodeValue=node.__deText;
      }
    });

    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{
      translatableAttrs.forEach(attr=>{
        const key='de'+attr.replace('-','');
        const original=el.dataset[key];
        if(!original)return;
        if(!english){el.setAttribute(attr,original);return;}
        const attrMap={
          'Erlebnisse rund um Rüschlikon':'Experiences around Rüschlikon',
          'Haus am See Rüschlikon: Bild 1 vergrössern':'Lakeside house Rüschlikon: enlarge photo 1',
          'Haus am See Rüschlikon: Bild 2 vergrössern':'Lakeside house Rüschlikon: enlarge photo 2',
          'Haus am See Rüschlikon: Bild 3 vergrössern':'Lakeside house Rüschlikon: enlarge photo 3',
          'Haus am See Rüschlikon: Bild 4 vergrössern':'Lakeside house Rüschlikon: enlarge photo 4',
          'Haus am See Rüschlikon: Bild 5 vergrössern':'Lakeside house Rüschlikon: enlarge photo 5',
          'Wohnung Wetzikon Bahnhof: Bild 1 vergrössern':'Wetzikon Station apartment: enlarge photo 1',
          'Wohnung Wetzikon Bahnhof: Bild 2 vergrössern':'Wetzikon Station apartment: enlarge photo 2',
          'Wohnung Wetzikon Bahnhof: Bild 3 vergrössern':'Wetzikon Station apartment: enlarge photo 3',
          'Wohnung Wetzikon Bahnhof: Bild 4 vergrössern':'Wetzikon Station apartment: enlarge photo 4',
          'Wohnung Wetzikon Bahnhof: Bild 5 vergrössern':'Wetzikon Station apartment: enlarge photo 5',
          'Wohnung Wetzikon Bahnhof Direktbuchung':'Wetzikon Station apartment direct booking',
          'Erlebnisse rund um Wetzikon':'Experiences around Wetzikon',
          'Wie können wir dir helfen?':'How can we help you?',
          'Hauptnavigation':'Main navigation',
          'Sprache wählen':'Choose language',
          'Kontaktformular schließen':'Close contact form',
          'Galerie schließen':'Close gallery',
          'Vorheriges Bild':'Previous image',
          'Nächstes Bild':'Next image',
          'Stay With Us Homes Startseite':'Stay With Us Homes home',
          'Studio Wetzikon: Bild 1 vergrössern':'Wetzikon studio: enlarge photo 1',
          'Studio Wetzikon: Bild 2 vergrössern':'Wetzikon studio: enlarge photo 2',
          'Studio Wetzikon: Bild 3 vergrössern':'Wetzikon studio: enlarge photo 3',
          'Studio Wetzikon: Bild 4 vergrössern':'Wetzikon studio: enlarge photo 4',
          'Studio Wetzikon: Bild 5 vergrössern':'Wetzikon studio: enlarge photo 5'
        };
        el.setAttribute(attr,attrMap[original]||original);
      });
    });

    document.querySelectorAll('img[data-alt-en]').forEach(img=>{
      if(!img.dataset.altDe) img.dataset.altDe=img.alt;
      img.alt=english?img.dataset.altEn:img.dataset.altDe;
    });
    document.documentElement.lang=lang;
    document.querySelectorAll('.language-option').forEach(btn=>{
      const active=btn.dataset.lang===lang;
      btn.classList.toggle('is-active',active);
      btn.setAttribute('aria-pressed',String(active));
    });

    const legalTargets={
      impressum:english?'impressum-en.html':'impressum.html',
      agb:english?'agb-en.html':'agb.html',
      datenschutz:english?'datenschutz-en.html':'datenschutz.html'
    };
    document.querySelectorAll('[data-legal]').forEach(link=>{
      const key=link.dataset.legal;
      if(legalTargets[key]) link.setAttribute('href',legalTargets[key]);
    });

    localStorage.setItem('staywithus-language',lang);
  }

  document.querySelectorAll('.language-option').forEach(btn=>{
    btn.addEventListener('click',()=>setLanguage(btn.dataset.lang));
  });

  const saved=localStorage.getItem('staywithus-language');
  setLanguage(saved==='en'?'en':'de');

  // Make the dynamic contact-form notice follow the selected homepage language.
  window.getHomepageLanguage=()=>document.documentElement.lang;
})();
