
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function litresToGallons(l){return Math.round(l*0.264172*100)/100;}
function showVolume(){
  var l=parseFloat(document.getElementById('litres').value);
  if(isNaN(l)){alert('Enter a volume in litres.');return;}
  document.getElementById('out').innerHTML='<h3>VOLUME</h3><p style="font-size:24px">'+l+' litres = <b>'+litresToGallons(l)+' US gallons</b>.</p>';
  document.getElementById('out').style.display='block';
}
