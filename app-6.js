
(function(){
 var ua=navigator.userAgent||'';
 var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(!ios)return;
 var standalone=navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);
 if(standalone)return;
 /* متصفحات جوه التطبيقات ومتصفحات غير سفاري: مفيهاش «إضافة إلى الشاشة الرئيسية» */
 var inApp=/WhatsApp|FBAN|FBAV|FB_IAB|Instagram|Messenger|Telegram|Twitter|Snapchat|MicroMessenger|Line\/|GSA|CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(ua);
 var safari=/Safari/.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA/.test(ua);
 var share='<svg class="shareGlyph" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v13"/><path d="M7 8l5-5 5 5"/><path d="M5 13v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/></svg>';
 var body;
 if(inApp||!safari){
  body='<p><strong>عشان تثبّت «ساعة السماء» على الآيفون، افتح اللينك في Safari الأول:</strong></p>'
   +'<ol><li>انسخ لينك الصفحة دي: دوس مطوّلًا على اللينك في المحادثة واختر «نسخ»، أو دوس زر المشاركة فوق واختر نسخ الرابط.</li>'
   +'<li>افتح تطبيق <b>Safari</b> والصق اللينك في شريط العنوان ودوس «ذهاب».</li>'
   +'<li>بعد ما الصفحة تفتح في سفاري، دوس زر المشاركة '+share+' واختر «إضافة إلى الشاشة الرئيسية»، وبعدين «إضافة».</li></ol>'
   +'<p class="hintNote">جوه واتساب وفيسبوك مش هتلاقي خيار الإضافة للشاشة الرئيسية، فخطوة التثبيت لازم تتم من سفاري. والبرنامج شغال هنا عادي للتجربة لحد ما تثبّته.</p>';
 }else{
  body='<p><strong>ثبّت «ساعة السماء» على شاشتك الرئيسية:</strong></p>'
   +'<ol><li>دوس زر المشاركة '+share+' تحت في سفاري (وفي الآيباد فوق).</li>'
   +'<li>انزل لتحت في القائمة واختر «إضافة إلى الشاشة الرئيسية».</li>'
   +'<li>دوس «إضافة» فوق، وهتلاقي أيقونة «ساعة السماء» على شاشتك وتفتح زي التطبيق بالظبط.</li></ol>'
   +'<p class="hintNote">مش لازم تثبّت عشان تستخدم البرنامج؛ هو شغال هنا في سفاري على طول، والتثبيت بس بيخليه أيقونة على شاشتك.</p>';
 }
 var hint=document.createElement('div');
 hint.id='iosInstallHint';
 hint.setAttribute('role','note');
 hint.innerHTML='<img src="apple-touch-icon.png" alt=""><div>'+body+'</div>'
  +'<button type="button" aria-label="إخفاء تنبيه التثبيت">✕</button>';
 hint.querySelector('button').addEventListener('click',function(){hint.remove()});
 var header=document.querySelector('header');
 if(header&&header.parentNode)header.parentNode.insertBefore(hint,header.nextSibling);
})();
