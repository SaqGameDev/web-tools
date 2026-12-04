
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildVows(){
  var partner=document.getElementById('partner').value.trim()||'my love';
  var years=document.getElementById('years').value.trim();
  var vows=[1,2,3].map(function(i){return document.getElementById('v'+i).value.trim();}).filter(function(x){return x;});
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">WEDDING VOWS — for '+partner+'</h3>'
    +'<p>'+partner+', '+(years?'after '+years+' together, ':'')+'today I promise you:</p>'
    +vows.map(function(v){return '<p>• '+v+'.</p>';}).join('')
    +'<p>Today, tomorrow, and always.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
