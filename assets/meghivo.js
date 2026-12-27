// Baráti meghívó: a kód a link # utáni részében van, ezt a böngésző nem küldi el sehová. Az oldal nem tárolja és nem továbbítja.
(function(){
  var $=function(id){return document.getElementById(id)};
  function start(){
    var m=/^#([A-HJ-NP-Z2-9]{10})$/i.exec(location.hash),code=m?m[1].toUpperCase():null;
    $('jo').hidden=!code;$('hibas').hidden=!!code;
    if(!code)return;
    $('kod').textContent=code;$('megnyit').href='fitneszapp://meghivo/'+code;
  }
  $('masol').addEventListener('click',function(){
    var b=this,done=function(t){b.textContent=t;setTimeout(function(){b.textContent='Kód másolása'},2000)};
    if(!navigator.clipboard)return done('Jelöld ki kézzel');
    navigator.clipboard.writeText($('kod').textContent).then(function(){done('Másolva')},function(){done('Jelöld ki kézzel')});
  });
  addEventListener('hashchange',start);start();
})();
