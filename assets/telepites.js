// Telepítési útmutató: iPhone / Android váltó. Alapból a látogató telefonja szerint; #iphone és #android közvetlenül is nyitható.
(function(){
  var r=[].slice.call(document.querySelectorAll('input[name=rendszer]'));
  function show(v){r.forEach(function(x){x.checked=x.value===v;document.getElementById(x.value).hidden=x.value!==v})}
  function start(){var h=location.hash.slice(1);show(h==='iphone'||h==='android'?h:/android/i.test(navigator.userAgent)?'android':'iphone')}
  document.getElementById('valto').hidden=false;
  r.forEach(function(x){x.addEventListener('change',function(){show(x.value);history.replaceState(null,'','#'+x.value)})});
  addEventListener('hashchange',start);start();
})();
