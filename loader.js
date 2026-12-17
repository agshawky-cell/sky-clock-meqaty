
(function(){
  function fail(msg){var d=document.createElement('div');d.setAttribute('dir','rtl');d.style.cssText='position:fixed;inset:auto 12px 12px 12px;z-index:99999;background:#1b1035;color:#fff;border:1px solid #c9a227;border-radius:12px;padding:14px;font-family:sans-serif;text-align:center';d.textContent=msg;document.body.appendChild(d);}
  function b64bytes(b64){var bin=atob(b64),arr=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);return arr;}
  function gunzip(b64){
    if(!window.DecompressionStream)return Promise.reject(new Error('old'));
    var stream=new Blob([b64bytes(b64)]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).text();
  }
  function run(code){var s=document.createElement('script');s.textContent=code;document.body.appendChild(s);}
  var parts=window.__parts||{},keys=Object.keys(parts).sort(function(a,b){return a-b;}),joined='';
  for(var i=0;i<keys.length;i++)joined+=parts[keys[i]];
  Promise.all([gunzip(joined),gunzip(window.__appBundle||'')]).then(function(res){
    var el=document.createElement('script');el.id='dataset';el.type='application/json';el.textContent=res[0];document.body.appendChild(el);
    var b=JSON.parse(res[1]);
    window.__artRa=URL.createObjectURL(new Blob([b.artRa],{type:'image/svg+xml'}));
    window.__artNut=URL.createObjectURL(new Blob([b.artNut],{type:'image/svg+xml'}));
    run(b.app5);run(b.i18n);
    if(window.__skyBoot)window.__skyBoot();
  }).catch(function(e){
    fail('البرنامج محتاج تحديث نظام الآيفون أو متصفح أحدث عشان يشتغل. حدّث iOS وحاول تاني.');
  });
})();
