// Főoldal: képernyőváltó, megjelenés-választó, béta-jelentkezés.
// A jelentkezés a PEAKVIA EU-s Supabase-listájába kerül. Az oldal csak beírni tud; a listát nem olvashatja. A kulcs nyilvános azonosító.
(function(){
  var root=document.documentElement,$=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  root.classList.add('js');

  // A többi oldal menüje a #booking és #levelek pontra mutat: ezek itt lenyíló sorok.
  function openHash(){var d=/^#[a-z]+$/.test(location.hash)&&$(location.hash);if(d&&d.tagName==='DETAILS')d.open=true}
  addEventListener('hashchange',openHash);openHash();

  // --- Alkalmazás: csempék ---
  var tabs=all('.tile'),shot=$('#shot');
  function look(){return 'assets/kepek/home-'+(root.dataset.mode||'dark')+'-'+(root.dataset.accent||'blue')+'.webp'}
  function select(t,focus){
    tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
    shot.src=t.dataset.shot||look();shot.alt=t.dataset.alt;if(focus)t.focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(t)});
    t.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();select(tabs[(i+d+tabs.length)%tabs.length],true)}});
  });
  select(tabs[0]);

  // --- Megjelenés: az app hat változata az oldalon is ---
  all('input[name=mode],input[name=accent]').forEach(function(r){r.addEventListener('change',function(){
    root.dataset[r.name]=r.value;$('#hero-shot').src=look();select($('#t-look'));
  })});

  // --- Jelentkezés ---
  var API='https://nivkzxnatsmwythhhmgm.supabase.co/rest/v1/rpc/beta_apply',KEY='sb_publishable_sPYa1ZOADLqC4NOYsRxxvw_7l0HLnHb';
  var form=$('#jelentkezes'),done=$('#kesz'),email=$('#gmail'),btn=$('#kuld'),busy=false;
  function err(id,msg){var e=document.getElementById(id);e.textContent=msg;e.hidden=!msg}
  function send(body){
    var stop=new AbortController(),t=setTimeout(function(){stop.abort()},15000);
    return fetch(API,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body),signal:stop.signal,credentials:'omit',referrerPolicy:'no-referrer'})
      .then(function(r){if(!r.ok)throw new Error('http');return r.json()}).then(function(j){return j&&j.status}).finally(function(){clearTimeout(t)});
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();if(busy)return;
    var cim=email.value.trim().toLowerCase(),okMail=cim.length<=254&&/^[a-z0-9][a-z0-9.+_-]*@(gmail|googlemail)\.com$/.test(cim),phone=form.elements.telefon.value,okAge=form.elements.kor.checked;
    err('e-gmail',okMail?'':'Gmail-címet adj meg, például nev@gmail.com.');email.setAttribute('aria-invalid',!okMail);
    err('e-telefon',phone?'':'Válaszd ki, milyen telefonod van.');
    err('e-kor',okAge?'':'A bétában csak 18 éves kortól lehet részt venni.');err('e-kuld','');
    if(!okMail)return email.focus();
    if(!phone)return form.elements.telefon[0].focus();
    if(!okAge)return form.elements.kor.focus();
    busy=true;btn.disabled=true;btn.textContent='Küldés…';
    send({p_email:cim,p_platform:phone.toLowerCase(),p_adult:true,p_coach:form.elements.edzo.checked}).then(function(status){
      if(status==='ok'){$('#cimed').textContent=cim;form.hidden=true;done.hidden=false;$('#kesz-cim').focus();return}
      err('e-kuld',status==='busy'?'Most sokan jelentkeznek. Várj egy percet, és próbáld újra.':'Ezt a címet nem tudtuk elfogadni. Nézd át, amit beírtál.');
    }).catch(function(){
      err('e-kuld','Nem sikerült elküldeni. Nézd meg az internetkapcsolatodat, és próbáld újra. Ha így sem megy, írj a support@peakvia.hu címre.');
    }).then(function(){busy=false;btn.disabled=false;btn.textContent='Jelentkezem';if(!form.hidden)btn.focus()});
  });
  $('#vissza').addEventListener('click',function(){done.hidden=true;form.hidden=false;email.focus();email.select()});
})();
