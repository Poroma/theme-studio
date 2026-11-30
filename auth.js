/* Theme Studio — simple password gate.
   This is NOT real security: the site is static and the source is public.
   It only keeps casual visitors who get the link out.

   To change the password: open login.html?setup, type the new password,
   copy the generated hash and paste it into PASS_HASH below. */
window.TS_AUTH = (function(){
  var PASS_HASH = '511f38861a7fd7baddf100bd5bf77a0e07d0c760d66b4f41f36caad6d44fd617';
  var KEY = 'themeStudio.auth', SALT = 'theme-studio:', DAYS = 30;

  function read(){
    try{
      var raw = sessionStorage.getItem(KEY) || localStorage.getItem(KEY); if(!raw) return null;
      var t = JSON.parse(raw); if(!t || t.h !== PASS_HASH || (t.exp && Date.now() > t.exp)) return null; return t;
    }catch(e){ return null; }
  }
  function sha256(text){
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function(buf){
      return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,'0'); }).join('');
    });
  }
  return {
    hash: function(pw){ return sha256(SALT + pw); },
    ok: function(){ return !!read(); },
    login: function(pw, remember){
      return sha256(SALT + pw).then(function(h){
        if(h !== PASS_HASH) return false;
        var t = JSON.stringify({h:h, exp: remember ? Date.now() + DAYS*864e5 : 0});
        try{ (remember ? localStorage : sessionStorage).setItem(KEY, t); }catch(e){}
        return true;
      });
    },
    logout: function(){
      try{ sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); }catch(e){}
      location.replace('login.html');
    },
    guard: function(){
      if(read()) return;
      document.documentElement.style.visibility = 'hidden';
      var next = location.pathname.split('/').pop() + location.search + location.hash;
      location.replace('login.html?next=' + encodeURIComponent(next || 'theme-studio.html'));
    }
  };
})();
