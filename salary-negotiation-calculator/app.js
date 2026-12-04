
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function counterOffer(offer, market){return Math.max(offer, market);}
function makeCounter(){
  var current=parseFloat(document.getElementById('current').value);
  var offer=parseFloat(document.getElementById('offer').value);
  var market=parseFloat(document.getElementById('market').value);
  if(isNaN(current)||isNaN(offer)||isNaN(market)){alert('Fill in current salary, offer and market rate.');return;}
  document.getElementById('out').innerHTML='<h3>COUNTER-OFFER</h3><p style="font-size:24px">Offer: '+m(offer,2)+'. Market rate: '+m(market,2)+'. Ask for <b>'+m(counterOffer(offer, market),2)+'</b> — the market rate, if it is higher than the offer.</p>';
  document.getElementById('out').style.display='block';
}
