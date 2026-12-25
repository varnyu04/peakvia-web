// Főoldal: képernyőváltó, megjelenés-választó, béta-jelentkezés.
// A jelentkezés NEM kerül szerverre: a látogató saját leveleként megy a support@peakvia.hu címre.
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
  var form=$('#jelentkezes'),done=$('#kesz'),email=$('#gmail'),TO='support@peakvia.hu',SUBJ='Jelentkezés a PEAKVIA zárt bétára';
  function err(id,msg){var e=document.getElementById(id);e.textContent=msg;e.hidden=!msg;return !msg}
  function letter(own){
    var phone=form.elements.telefon.value;
    return ['Szia!','','Szeretnék részt venni a PEAKVIA zárt bétájában.','',
      own?'Gmail-címem: '+email.value.trim():'A meghívót arra a Gmail-címre kérem, amelyikről ezt a levelet küldöm.',
      'Telefonom: '+phone,'Edzőként is részt vennék: '+(form.elements.edzo.checked?'igen':'nem'),'Elmúltam 18 éves.'].join('\n');
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var okMail=/^[a-z0-9][a-z0-9.+_-]*@(gmail|googlemail)\.com$/i.test(email.value.trim()),okPhone=!!form.elements.telefon.value,okAge=form.elements.kor.checked;
    err('e-gmail',okMail?'':'Gmail-címet adj meg, például nev@gmail.com.');email.setAttribute('aria-invalid',!okMail);
    err('e-telefon',okPhone?'':'Válaszd ki, milyen telefonod van.');
    err('e-kor',okAge?'':'A bétában csak 18 éves kortól lehet részt venni.');
    if(!okMail)return email.focus();
    if(!okPhone)return form.elements.telefon[0].focus();
    if(!okAge)return form.elements.kor.focus();
    var text=letter(true),q=encodeURIComponent;
    $('#cimed').textContent=email.value.trim();$('#level').textContent=text;
    $('#m-app').href='mailto:'+TO+'?subject='+q(SUBJ)+'&body='+q(text.replace(/\n/g,'\r\n'));
    // A webes Gmail-hivatkozásba nem kerül bele a cím: a feladó úgyis az.
    $('#m-web').href='https://mail.google.com/mail/?view=cm&fs=1&to='+q(TO)+'&su='+q(SUBJ)+'&body='+q(letter(false));
    var touch=matchMedia('(pointer:coarse)').matches;
    $('#m-app').classList.toggle('primary',touch);$('#m-web').classList.toggle('primary',!touch);var w=$('#m-web'),k=$('#m-app');w.parentNode.insertBefore(touch?k:w,touch?w:k);
    form.hidden=true;done.hidden=false;$('#kesz-cim').focus();
  });
  $('#vissza').addEventListener('click',function(){done.hidden=true;form.hidden=false;email.focus()});
  $('#masol').addEventListener('click',function(){
    var b=this,t='Címzett: '+TO+'\nTárgy: '+SUBJ+'\n\n'+letter(true);
    function msg(s){b.textContent=s;setTimeout(function(){b.textContent='Szöveg másolása'},2500)}
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){msg('Másolva')},function(){msg('Nem sikerült, jelöld ki kézzel')});
    else msg('Nem sikerült, jelöld ki kézzel');
  });
})();
