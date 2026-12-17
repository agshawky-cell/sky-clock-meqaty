// ساعة السماء activation gate (injected in <head>)
(function(){
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function androidId(){
  try{if(window.MeqatyDevice&&MeqatyDevice.getAndroidId){var id=MeqatyDevice.getAndroidId();if(id)return id}}catch(e){}
  var f=ls('meqFallbackId');
  if(!f){f='fb-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2)+'-'+Date.now().toString(36);ls('meqFallbackId',f)}
  return f;
}
var deviceCode=MEQ.deviceCodeFromId(androidId());
var expected=MEQ.activationCode(deviceCode);
function unlocked(){var c=ls('meqActivation');return c&&c.replace(/[^0-9]/g,'')===expected.replace(/[^0-9]/g,'')}
if(!unlocked())document.documentElement.classList.add('meq-locked');
var T={
 ar:{title:'ساعة السماء',sub:'مرصد نوت، تقويم الميقاتي',head:'تفعيل النسخة',
     p:'النسخة دي خاصة بصاحبها. ابعت رقم جهازك للميقاتي، وهيبعت لك كود التفعيل الخاص بجهازك.',
     note:'خلي بالك: رقم الجهاز والتفعيل بيتحفظوا على المتصفح/الأيقونة دي بس. لو مسحت بيانات Safari أو حذفت الأيقونة وثبّت من جديد، ممكن يظهر رقم جهاز جديد وتحتاج كود تفعيل جديد من الميقاتي.',installH:'إزاي تفتح البرنامج؟ خطوة بخطوة',installInApp:'الأفضل تثبّت الأول وبعدين تفعّل من الأيقونة: انسخ لينك الصفحة دي، وافتحه في Safari، وبعدين دوس زر المشاركة واختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة». قبل ما تدوس «إضافة» اتأكد إن الاسم اللي ظاهر «ساعة السماء» والأيقونة نجمة دهبي على خلفية كحلي؛ لو ظهر اسم أو أيقونة تانية امسح الأيقونة الغلط من شاشتك وجرّب الإضافة من جديد. بعدين افتح أيقونة «ساعة السماء» من شاشتك وفعّل من هناك، عشان التفعيل يتحفظ على الأيقونة نفسها. جوه واتساب وفيسبوك مش هتلاقي خيار الإضافة للشاشة الرئيسية.',installSafari:'الأفضل تثبّت الأول وبعدين تفعّل من الأيقونة: دوس زر المشاركة في Safari واختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة». قبل ما تدوس «إضافة» اتأكد إن الاسم اللي ظاهر «ساعة السماء» والأيقونة نجمة دهبي على خلفية كحلي؛ لو ظهر اسم أو أيقونة تانية امسح الأيقونة الغلط من شاشتك وجرّب الإضافة من جديد. وافتح أيقونة «ساعة السماء» من شاشتك وفعّل من هناك، عشان التفعيل يتحفظ على الأيقونة نفسها. ولو هتستخدم البرنامج من Safari على طول، فعّل هنا عادي.',installOther:'١) على الآيفون: انسخ لينك الصفحة دي وافتحه في Safari، وبعدين دوس زر المشاركة واختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة» — واتأكد قبلها إن الاسم «ساعة السماء» والأيقونة نجمة دهبي، ولو نزلت أيقونة غلط امسحها وكرر الإضافة — وافتح أيقونة «ساعة السماء» من شاشتك. ٢) ابعت رقم جهازك اللي تحت للميقاتي، وهيبعت لك كود التفعيل. ٣) اكتب الكود هنا ودوس «تفعيل»، والبرنامج هيفتح على طول. على أندرويد أو كمبيوتر: افتح اللينك في المتصفح وفعّل هنا عادي.',nostore:'المتصفح ده مش بيحفظ البيانات (ممكن تكون في وضع التصفح الخاص)، فالتفعيل مش هيتحفظ. افتح اللينك في Safari العادي أو من الأيقونة بعد التثبيت.',dev:'رقم جهازك',copy:'نسخ الرقم',copied:'اتنسخ ✓',code:'كود التفعيل',ph:'0000-0000-0000',
     btn:'تفعيل',wrong:'الكود مش صحيح، راجع الأرقام وحاول تاني.',wait:'محاولات كتير، استنى شوية وحاول تاني.',
     ok:'تم التفعيل ✓',lang:'English',dir:'rtl'},
 en:{title:'Sky Clock',sub:'Nut Observatory, Meqaty Calendar',head:'Activate your copy',
     p:'This copy is personal. Send your device code to Al-Meqaty and you will receive the activation code for your device.',
     note:'Please note: your device code and activation are saved in this browser/icon only. If you clear Safari website data, or delete the icon and install again, a new device code may appear and you will need a new activation code from Al-Meqaty.',installH:'How to open the app, step by step',installInApp:'Best to install first, then activate from the icon: copy this page link, open it in Safari, tap the Share button and choose Add to Home Screen, then Add. Before tapping Add, check the name shown is Sky Clock with a gold-star icon on a dark-blue background; if another name or icon appears, delete that wrong icon and add again. Then open the Sky Clock icon on your Home Screen and activate there, so the activation is saved on the icon itself. Inside WhatsApp or Facebook there is no Add to Home Screen option.',installSafari:'Best to install first, then activate from the icon: tap the Share button in Safari, choose Add to Home Screen, then Add. Before tapping Add, check the name shown is Sky Clock with a gold-star icon on a dark-blue background; if another name or icon appears, delete that wrong icon and add again. Then open the Sky Clock icon on your Home Screen to activate there, so the activation is saved on the icon itself. If you will use it in Safari directly, you can activate here.',installOther:'1) On iPhone: copy this page link, open it in Safari, tap Share, choose Add to Home Screen, then Add (check first that the name is Sky Clock with a gold-star icon; if a wrong icon was added, delete it and repeat), and open the Sky Clock icon on your Home Screen. 2) Send your device code below to Al-Meqaty to receive your activation code. 3) Enter the code here and tap Activate; the app opens right away. On Android or a computer, just open the link in your browser and activate here.',nostore:'This browser is not saving data (you may be in Private Browsing), so activation will not be kept. Open the link in regular Safari, or from the icon after installing.',dev:'Your device code',copy:'Copy code',copied:'Copied ✓',code:'Activation code',ph:'0000-0000-0000',
     btn:'Activate',wrong:'That code is not correct. Check the digits and try again.',wait:'Too many attempts. Wait a little and try again.',
     ok:'Activated ✓',lang:'عربي',dir:'ltr'}
};
function build(){
  if(unlocked())return;
  var lang=(ls('skyClockLang')==='en')?'en':'ar', t=T[lang];
  var ua=navigator.userAgent||'';
  var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var standalone=navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);
  var inApp=/WhatsApp|FBAN|FBAV|FB_IAB|Instagram|Messenger|Telegram|Twitter|Snapchat|MicroMessenger|Line\/|GSA|CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(ua);
  var safari=/Safari/.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA/.test(ua);
  var installHtml=!standalone?'<div class="meq-install"><h3>'+t.installH+'</h3><p>'+(ios?((inApp||!safari)?t.installInApp:t.installSafari):t.installOther)+'</p></div>':'';
  var storeOk=false;try{localStorage.setItem('__meqTest','1');localStorage.removeItem('__meqTest');storeOk=true}catch(e){}
  var warnHtml=storeOk?'':'<p class="meq-note meq-warn">'+t.nostore+'</p>';
  var g=document.createElement('div');g.id='meqGate';g.dir=t.dir;
  g.innerHTML='<div class="meq-card">'
    +'<button id="meqLang" type="button">'+t.lang+'</button>'
    +'<div class="meq-star">✦</div><h1>'+t.title+'</h1><p class="meq-sub">'+t.sub+'</p>'
    +'<h2>'+t.head+'</h2><p>'+t.p+'</p>'+installHtml+'<p class="meq-note">'+t.note+'</p>'+warnHtml
    +'<label>'+t.dev+'</label><div class="meq-dev" dir="ltr">'+deviceCode+'</div>'
    +'<button id="meqCopy" type="button">'+t.copy+'</button>'
    +'<label>'+t.code+'</label>'
    +'<input id="meqCode" dir="ltr" inputmode="numeric" autocomplete="off" placeholder="'+t.ph+'">'
    +'<button id="meqBtn" type="button" class="meq-main">'+t.btn+'</button>'
    +'<p id="meqMsg" role="alert"></p></div>';
  document.body.appendChild(g);
  document.getElementById('meqLang').onclick=function(){
    ls('skyClockLang',lang==='en'?'ar':'en');location.reload();
  };
  document.getElementById('meqCopy').onclick=function(){
    var b=this;
    try{if(window.MeqatyDevice&&MeqatyDevice.copy){MeqatyDevice.copy(deviceCode);b.textContent=t.copied;return}}catch(e){}
    function fallback(){var ta=document.createElement('input');ta.value=deviceCode;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.focus();ta.select();ta.setSelectionRange(0,deviceCode.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(ta);if(ok)b.textContent=t.copied}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(deviceCode).then(function(){b.textContent=t.copied},fallback);else fallback();
  };
  var input=document.getElementById('meqCode'), msg=document.getElementById('meqMsg');
  input.addEventListener('input',function(){var d=input.value.replace(/[^0-9]/g,'').slice(0,12);input.value=d.replace(/(\d{4})(?=\d)/g,'$1-')});
  function attempt(){
    var now=Date.now(), st={n:0,until:0};
    try{st=JSON.parse(ls('meqAttempts')||'{"n":0,"until":0}')}catch(e){}
    if(st.until>now){msg.textContent=t.wait;return}
    var v=input.value.replace(/[^0-9]/g,'');
    if(v===expected.replace(/[^0-9]/g,'')){
      ls('meqActivation',expected);ls('meqAttempts','{"n":0,"until":0}');
      msg.textContent=t.ok;msg.style.color='#9fe8b1';
      setTimeout(function(){location.reload()},600);
    }else{
      st.n=(st.n||0)+1;
      if(st.n>=5){st.until=now+Math.min(30,Math.pow(2,st.n-5))*60000}
      ls('meqAttempts',JSON.stringify(st));
      msg.textContent=(st.until>now)?t.wait:t.wrong;
    }
  }
  document.getElementById('meqBtn').onclick=attempt;
  input.addEventListener('keydown',function(e){if(e.key==='Enter')attempt()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
// copy/print deterrents
document.addEventListener('contextmenu',function(e){e.preventDefault()});
document.addEventListener('copy',function(e){var el=e.target;if(!el||(el.tagName!=='INPUT'&&el.tagName!=='TEXTAREA'&&!(el.classList&&el.classList.contains('meq-dev'))))e.preventDefault()});
})();
