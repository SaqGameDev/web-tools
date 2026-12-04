
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var AD_SIZES={Feed:'1080 x 1080', Story:'1080 x 1920', Reels:'1080 x 1920', 'Right column':'1200 x 628'};
function adSize(placement){return AD_SIZES[placement]||'1080 x 1080';}
function showAdSize(){
  var placement=document.getElementById('placement').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FACEBOOK AD SIZE — '+placement+'</h3><p>Make your image <b>'+adSize(placement)+'</b> pixels.</p>';
  document.getElementById('out').style.display='block';
}
