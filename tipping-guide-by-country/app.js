
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var TIPS={USA:'15–20% in restaurants; $1–2 per bag for porters.', UK:'10–15% in restaurants if no service charge; rounding up taxis.', UAE:'10–15% in restaurants; small tips for drivers and porters.', Japan:'Tipping is not expected and can offend — do not tip.', France:'Service is usually included; round up or leave 5–10%.', Turkey:'10–15% in restaurants; round up taxis.'};
function tipFor(country){return TIPS[country];}
function showTip(){
  var country=document.getElementById('country').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TIPPING — '+country+'</h3><p>'+tipFor(country)+'</p>';
  document.getElementById('out').style.display='block';
}
