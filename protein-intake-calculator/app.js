
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcProtein(){
  var kg=+document.getElementById('kg').value||0, rate=+document.getElementById('act').value||0;
  if(kg<=0){alert('Enter your bodyweight.');return;}
  var grams=kg*rate;
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Aim for about '+m(grams,0,0)+'g of protein per day</p>('+rate+'g per kg of bodyweight).<br><span class="muted">Spread it across meals — roughly '+m(grams/3,0,0)+'g per meal over three meals.</span>';
  document.getElementById('out').style.display='block';
}
