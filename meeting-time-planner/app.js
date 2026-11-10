
// ---- Shared paywall: 3 free uses, then one-time Paddle payment unlocks full access ----
(function(){
  var cfg = window.WT_PADDLE || {};
  var slug = cfg.toolSlug || 'tool';
  var usesKey = 'wt_uses_' + slug, unlockKey = 'wt_unlock_' + slug;
  var FREE_USES = 3;
  function uses(){ return parseInt(localStorage.getItem(usesKey) || '0', 10); }
  function unlocked(){ return localStorage.getItem(unlockKey) === 'yes'; }
  function showUses(){
    var el = document.getElementById('usesLeft');
    if (el) el.textContent = unlocked() ? 'Full access unlocked — thank you!'
      : (FREE_USES - uses()) + ' free uses left. One-time payment unlocks unlimited use.';
  }
  window.WT = {
    guard: function(fn){
      if (unlocked()) { fn(); showUses(); return; }
      if (uses() < FREE_USES) {
        localStorage.setItem(usesKey, String(uses() + 1)); fn(); showUses();
        if (uses() >= FREE_USES) setTimeout(showPaywall, 400);
        return;
      }
      showPaywall();
    },
    isUnlocked: unlocked
  };
  function showPaywall(){
    var w = document.getElementById('paywall'); if (w) w.style.display = 'flex';
  }
  window.WT_closePaywall = function(){
    var w = document.getElementById('paywall'); if (w) w.style.display = 'none';
  };
  window.WT_buy = function(){
    var note = document.getElementById('payNote');
    if (!cfg.clientToken || !window.Paddle) {
      if (note) note.textContent = 'Secure checkout is being connected for this tool. Please check back shortly — you will not be charged until checkout is live.';
      return;
    }
    window.Paddle.Checkout.open({ items: [{ priceId: cfg.priceId, quantity: 1 }] });
  };
  window.WT_restore = function(){
    var v = (document.getElementById('txnId') || {}).value || '';
    if (/^txn_[A-Za-z0-9]+$/.test(v.trim())) {
      localStorage.setItem(unlockKey, 'yes'); WT_closePaywall(); showUses();
      alert('Access restored on this device.');
    } else { alert('Enter a valid Paddle transaction ID (starts with txn_).'); }
  };
  document.addEventListener('DOMContentLoaded', function(){
    showUses();
    if (cfg.clientToken) {
      var s = document.createElement('script');
      s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      s.onload = function(){
        window.Paddle.Initialize({ token: cfg.clientToken,
          eventCallback: function(e){ if (e && e.name === 'checkout.completed') {
            localStorage.setItem(unlockKey, 'yes'); WT_closePaywall(); showUses(); } } });
      };
      document.head.appendChild(s);
    }
  });
})();


var ZONES={'PKT (Pakistan, UTC+5)':5,'IST (India, UTC+5:30)':5.5,'GST (UAE, UTC+4)':4,'GMT (UK, UTC+0)':0,'CET (Europe, UTC+1)':1,'EST (US East, UTC-5)':-5,'CST (US Central, UTC-6)':-6,'PST (US West, UTC-8)':-8,'JST (Japan, UTC+9)':9,'AEDT (Sydney, UTC+11)':11};
(function(){var mz=document.getElementById('myzone');
  mz.innerHTML=Object.keys(ZONES).map(function(z){return '<option'+(z.indexOf('PKT')===0?' selected':'')+'>'+z+'</option>';}).join('');
  document.getElementById('guests').innerHTML=Object.keys(ZONES).map(function(z){
    return '<label style="display:inline-block;margin-right:14px"><input type="checkbox" class="gz" value="'+z+'" style="width:auto"'+(z.indexOf('GMT')===0||z.indexOf('EST')===0?' checked':'')+'> '+z+'</label>';}).join('');
  var d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset());
  document.getElementById('mtime').value=d.toISOString().slice(0,16);})();
function fmt(date){return date.toLocaleString([], {weekday:'short', hour:'2-digit', minute:'2-digit'});}
function planMeeting(){
  var local=document.getElementById('mtime').value; if(!local){alert('Pick a time first.');return;}
  var base=new Date(local); var myOff=ZONES[document.getElementById('myzone').value];
  var utc=base.getTime()-myOff*3600000;
  var rows='<tr><th>Person</th><th>Their local time</th></tr><tr><td><b>You</b></td><td>'+fmt(base)+'</td></tr>';
  document.querySelectorAll('.gz:checked').forEach(function(c){
    var t=new Date(utc+ZONES[c.value]*3600000);
    rows+='<tr><td>'+c.value+'</td><td>'+fmt(t)+'</td></tr>';});
  document.getElementById('out').innerHTML='<table>'+rows+'</table><p class="muted">Tip: if a guest time falls outside 9am–6pm their time, try another slot.</p>';
  document.getElementById('out').style.display='block';
}
