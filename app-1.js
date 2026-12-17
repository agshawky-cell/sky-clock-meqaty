// Meqaty activation crypto (pure JS SHA-256 / HMAC, no WebCrypto dependency)
var MEQ=(function(){
var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function rr(x,n){return (x>>>n)|(x<<(32-n))}
function sha256(bytes){
  var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var l=bytes.length, bitLen=l*8;
  var withOne=l+1, padLen=(withOne%64<=56)?(56-withOne%64):(120-withOne%64);
  var total=withOne+padLen+8, m=new Uint8Array(total);
  m.set(bytes); m[l]=0x80;
  var dv=new DataView(m.buffer);
  dv.setUint32(total-4, bitLen>>>0); dv.setUint32(total-8, Math.floor(bitLen/4294967296));
  var w=new Uint32Array(64);
  for(var off=0;off<total;off+=64){
    for(var i=0;i<16;i++)w[i]=dv.getUint32(off+i*4);
    for(i=16;i<64;i++){var s0=rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3);var s1=rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
    var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for(i=0;i<64;i++){
      var S1=rr(e,6)^rr(e,11)^rr(e,25), ch=(e&f)^(~e&g);
      var t1=(h+S1+ch+K[i]+w[i])|0;
      var S0=rr(a,2)^rr(a,13)^rr(a,22), maj=(a&b)^(a&c)^(b&c);
      var t2=(S0+maj)|0;
      h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
    }
    H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+c)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0;
  }
  var out=new Uint8Array(32), odv=new DataView(out.buffer);
  for(var j=0;j<8;j++)odv.setUint32(j*4,H[j]>>>0);
  return out;
}
function utf8(s){if(typeof TextEncoder!=='undefined')return new TextEncoder().encode(s);var u=unescape(encodeURIComponent(s)),o=new Uint8Array(u.length);for(var i=0;i<u.length;i++)o[i]=u.charCodeAt(i);return o}
function hex(bytes){var s='';for(var i=0;i<bytes.length;i++)s+=('0'+bytes[i].toString(16)).slice(-2);return s}
function hmac(keyBytes,msgBytes){
  var key=keyBytes.length>64?sha256(keyBytes):keyBytes;
  var ipad=new Uint8Array(64), opad=new Uint8Array(64);
  for(var i=0;i<64;i++){var kb=i<key.length?key[i]:0;ipad[i]=kb^0x36;opad[i]=kb^0x5c}
  var inner=new Uint8Array(64+msgBytes.length);inner.set(ipad);inner.set(msgBytes,64);
  var ih=sha256(inner);
  var outer=new Uint8Array(64+32);outer.set(opad);outer.set(ih,64);
  return sha256(outer);
}
// secret, split + XOR-obfuscated (offline check; see limits note)
var _a=[230, 123, 186, 105, 28, 17, 113, 47, 147, 188, 29, 151, 141, 14, 4, 17], _b=[124, 47, 101, 177, 91, 39, 117, 117, 231, 184, 167, 105, 134, 166, 231, 160], _k=[90, 195, 23, 158, 66, 241, 8, 109, 180, 47, 136, 208];
function secret(){
  var out=new Uint8Array(_a.length+_b.length);
  for(var i=0;i<_a.length;i++)out[i]=_a[i]^_k[i%_k.length];
  for(var j=0;j<_b.length;j++)out[_a.length+j]=_b[j]^_k[(j+7)%_k.length];
  return out;
}
var B32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function deviceCodeFromId(androidId){
  var h=sha256(utf8('MEQDEV1:'+String(androidId||'')));
  var s='';
  for(var i=0;i<8;i++)s+=B32[h[i]%32];
  return 'MEQ-'+s.slice(0,4)+'-'+s.slice(4,8);
}
function normalizeDevice(s){
  s=String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(s.indexOf('MEQ')===0)s=s.slice(3);
  if(s.length!==8)return null;
  for(var i=0;i<8;i++)if(B32.indexOf(s[i])<0)return null;
  return 'MEQ-'+s.slice(0,4)+'-'+s.slice(4,8);
}
function activationCode(deviceCode){
  var dc=normalizeDevice(deviceCode); if(!dc)return null;
  var h=hmac(secret(),utf8('MEQACT1:'+dc));
  var digits='';
  for(var i=0;i<12;i++)digits+=String(h[i]%10);
  return digits.slice(0,4)+'-'+digits.slice(4,8)+'-'+digits.slice(8,12);
}
function hashText(s){return hex(sha256(utf8(s)))}
return {sha256:sha256,hmac:hmac,utf8:utf8,hex:hex,deviceCodeFromId:deviceCodeFromId,
        normalizeDevice:normalizeDevice,activationCode:activationCode,hashText:hashText};
})();
