
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function flooringNeeded(area, wastePct){return Math.round(area*(1+wastePct/100)*100)/100;}
function calcFlooring(){
  var area=parseFloat(document.getElementById('area').value);
  var waste=parseFloat(document.getElementById('waste').value);
  if(isNaN(area)||isNaN(waste)){alert('Enter an area and a waste allowance.');return;}
  var needed=flooringNeeded(area, waste);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FLOORING QUANTITY</h3><p>'+area+' m² plus '+waste+'% waste = <b>'+needed+' m²</b> of flooring.</p>';
  document.getElementById('out').style.display='block';
}
