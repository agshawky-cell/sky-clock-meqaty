// Home-screen identity fix: when this page is shown inside a wrapper shell on
// iPhone/iPad Safari, "Add to Home Screen" reads the OUTER page's title/icon,
// which is how the wrapper's own icon ended up on the Home Screen instead of
// Sky Clock's. Point the outer page's title + touch icon at this app (same-origin
// only; silently does nothing if the wrapper blocks access).
(function(){
  function abs(path){var a=document.createElement('a');a.href=path;return a.href;}
  function patch(){
    try{
      var ua=navigator.userAgent||'';
      var isiOS=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
      if(!isiOS)return;
      document.title='ساعة السماء';
      if(window.top===window.self)return;
      var d=window.top.document;
      if(!d||!d.head)return;
      d.title='ساعة السماء';
      var links=d.head.getElementsByTagName('link'),i,rel;
      for(i=links.length-1;i>=0;i--){
        rel=(links[i].getAttribute('rel')||'').toLowerCase();
        if(rel.indexOf('icon')!==-1||rel==='manifest')links[i].parentNode.removeChild(links[i]);
      }
      function addLink(r,href,sizes){
        var l=d.createElement('link');l.setAttribute('rel',r);l.setAttribute('href',href);
        if(sizes)l.setAttribute('sizes',sizes);
        l.setAttribute('type',r==='manifest'?'application/manifest+json':'image/png');
        d.head.appendChild(l);
      }
      addLink('apple-touch-icon',abs('apple-touch-icon.png'),'180x180');
      addLink('apple-touch-icon-precomposed',abs('apple-touch-icon.png'),'180x180');
      addLink('apple-touch-icon',abs('apple-touch-icon.png'),'167x167');
      addLink('apple-touch-icon',abs('apple-touch-icon.png'),'152x152');
      addLink('apple-touch-icon',abs('apple-touch-icon.png'),'120x120');
      addLink('icon',abs('icon-192.png'),'192x192');
      addLink('manifest',abs('manifest.webmanifest'),'');
      function setMeta(name,content){
        var metas=d.head.getElementsByTagName('meta'),found=null;
        for(var j=0;j<metas.length;j++){
          if((metas[j].getAttribute('name')||'')===name){found=metas[j];break;}
        }
        if(!found){found=d.createElement('meta');found.setAttribute('name',name);d.head.appendChild(found);}
        found.setAttribute('content',content);
      }
      setMeta('apple-mobile-web-app-title','ساعة السماء');
      setMeta('application-name','ساعة السماء');
      setMeta('apple-mobile-web-app-capable','yes');
      setMeta('mobile-web-app-capable','yes');
      setMeta('apple-mobile-web-app-status-bar-style','black-translucent');
      setMeta('theme-color','#070a1d');
    }catch(e){}
  }
  patch();
  setTimeout(patch,600);
  setTimeout(patch,1800);
  if(document.addEventListener)document.addEventListener('DOMContentLoaded',patch,false);
})();
