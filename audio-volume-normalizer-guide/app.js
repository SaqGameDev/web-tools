
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gainNeeded(peak, target){return Math.round((target-peak)*100)/100;}
function checkLevels(){
  var peak=parseFloat(document.getElementById('peak').value);
  var target=parseFloat(document.getElementById('target').value);
  if(isNaN(peak)||isNaN(target)){alert('Enter a peak and a target.');return;}
  var gain=gainNeeded(peak, target);
  var verdict=peak>0?'Clipping! Your peak is above 0 dB — re-record quieter.':peak<-30?'Too quiet — raise the gain and re-check.':gain===0?'Perfect — already at target.':(gain>0?'Raise the gain by ':'Lower the gain by ')+Math.abs(gain)+' dB.';
  document.getElementById('out').innerHTML='<h3>LEVELS</h3><p>Peak: '+peak+' dB. Target: '+target+' dB.</p><p style="font-size:24px">Gain needed: '+gain+' dB.</p><p>'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
