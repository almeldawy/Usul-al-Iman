(function(){
function show(t){[].forEach.call(document.querySelectorAll('.offstate'),function(e){e.textContent=t})}
var buttons=[].slice.call(document.querySelectorAll('[data-sync]'));
function noButtons(){buttons.forEach(function(b){b.hidden=true})}
var APP=!!window.Capacitor||/; wv\)/.test(navigator.userAgent);
if(APP){noButtons();show('✓ Version application : tous les fichiers sont intégrés, aucune connexion nécessaire.');
 if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(function(l){l.forEach(function(r){r.unregister()})}).catch(function(){})}
else if(location.protocol==='file:'){noButtons();show('Version ouverte depuis un fichier de l’appareil : la lecture ne demande pas Internet.')}
else if(!('serviceWorker' in navigator)){noButtons();show(window.isSecureContext?'⚠ Ce navigateur ne permet pas la lecture hors connexion. Ouvrez l’adresse dans Chrome ou Safari, hors navigation privée.':'⚠ Hors connexion impossible : l’adresse doit commencer par https://')}
else{
 var asked=false;
 show('Préparation de la lecture hors connexion…');
 navigator.serviceWorker.addEventListener('message',function(e){var m=e.data;if(!m||m.type!=='offline')return;
  if(!m.end)show('Enregistrement sur l’appareil : '+m.done+' / '+m.total+' fichiers. Restez connecté.');
  else if(!m.missing.length)show('✓ Disponible hors connexion ('+m.done+' / '+m.total+' fichiers)');
  else show('⚠ Hors connexion incomplet : '+m.missing.length+' fichier(s) non enregistré(s), dont « '+m.missing.slice(0,3).join(' », « ')+' ».')});
 if(navigator.serviceWorker.startMessages)navigator.serviceWorker.startMessages();
 function sync(){if(!navigator.onLine&&asked)show('Vous êtes hors connexion : reconnectez-vous pour vérifier.');asked=true;
  navigator.serviceWorker.ready.then(function(r){r.active.postMessage('sync')})}
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(){sync()}).catch(function(){
  navigator.serviceWorker.getRegistration().then(function(r){if(r&&r.active)sync();else show('⚠ La lecture hors connexion n’a pas pu s’activer. Vérifiez que le fichier sw.js est en ligne et que la navigation n’est pas privée.')})});
 buttons.forEach(function(b){b.onclick=sync});
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
}
var ev=null,btn=document.getElementById('install'),help=document.getElementById('ioshelp');
addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;if(btn)btn.hidden=false});
if(btn)btn.onclick=function(){if(!ev)return;ev.prompt();ev=null;btn.hidden=true};
addEventListener('appinstalled',function(){if(btn)btn.hidden=true});
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(help&&ios&&!alone)help.hidden=false;
})();
if(document.fonts){['400','700'].forEach(function(w){document.fonts.load(w+' 24px Amiri','الله ﷺ').catch(function(){})})}
