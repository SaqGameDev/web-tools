
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function clothingConvert(us){
  return {us: us, uk: us+4, eu: us+32};
}
function showClothingSize(){
  var us=parseInt(document.getElementById('size').value,10);
  if(isNaN(us)){alert('Enter a US size.');return;}
  var c=clothingConvert(us);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CLOTHING SIZE</h3><p>US <b>'+c.us+'</b> = UK <b>'+c.uk+'</b> = EU <b>'+c.eu+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
