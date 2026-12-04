
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ringConvert(us){
  var mm=Math.round((us*2.54+36.6)*10)/10;
  return {us: us, eu: Math.round(mm), mm: mm};
}
function showRingSize(){
  var us=parseFloat(document.getElementById('size').value);
  if(isNaN(us)){alert('Enter a US size.');return;}
  var c=ringConvert(us);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RING SIZE</h3><p>US <b>'+c.us+'</b> = EU <b>'+c.eu+'</b> = <b>'+c.mm+' mm</b> around.</p>';
  document.getElementById('out').style.display='block';
}
