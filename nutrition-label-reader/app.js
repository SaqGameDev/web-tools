
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function verdict(sugar, salt, fat){var flags=[]; if(sugar>22.5)flags.push('high sugar'); else if(sugar>5)flags.push('medium sugar'); if(salt>1.5)flags.push('high salt'); else if(salt>0.3)flags.push('medium salt'); if(fat>17.5)flags.push('high fat'); else if(fat>3)flags.push('medium fat'); return flags.length?flags.join(', '):'low in sugar, salt and fat';}
function readLabel(){
  var sugar=parseFloat(document.getElementById('sugar').value)||0;
  var salt=parseFloat(document.getElementById('salt').value)||0;
  var fat=parseFloat(document.getElementById('fat').value)||0;
  document.getElementById('out').innerHTML='<h3>NUTRITION — per 100 g</h3><p>Sugar '+sugar+' g, salt '+salt+' g, fat '+fat+' g.</p><p style="font-size:24px">Verdict: <b>'+verdict(sugar, salt, fat)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
