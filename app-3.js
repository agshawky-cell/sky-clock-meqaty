
(function(){
 var booted=false,firstError='';
 window.__skyBoot=function(){booted=true;var h=document.getElementById('skyBootHelp');if(h&&h.parentNode)h.parentNode.removeChild(h)};
 window.addEventListener('error',function(e){if(!firstError&&e&&e.message)firstError=String(e.message)},true);
 setTimeout(function(){
  if(booted||document.getElementById('skyBootHelp'))return;
  var box=document.createElement('div');box.id='skyBootHelp';box.setAttribute('role','alert');
  box.innerHTML='<p><strong>ساعة السماء لسه بتحمّل…</strong> لو فضلت الشاشة كده أكتر من نص دقيقة: اتأكد إن النت شغال، وحدّث الصفحة. ولو فاتح اللينك من جوه واتساب أو فيسبوك، انسخ اللينك وافتحه في متصفح <b>Safari</b> على الآيفون، لأن التثبيت على الشاشة الرئيسية بيتم من سفاري بس.'
   +(firstError?'<br><small dir="ltr">'+firstError.replace(/[<>&]/g,'')+'</small>':'')+'</p>';
  var main=document.querySelector('main');
  if(main)main.insertBefore(box,main.firstChild);else if(document.body)document.body.appendChild(box);
 },15000);
})();
