
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function sqftToSqm(sqft){return Math.round(sqft*0.092903*10)/10;}
function m(v,min,max){return v.toLocaleString('en-US',{minimumFractionDigits:min,maximumFractionDigits:max});}
function showArea(){
  var sqft=parseFloat(document.getElementById('sqft').value);
  if(isNaN(sqft)){alert('Enter an area in square feet.');return;}
  document.getElementById('out').innerHTML='<h3>AREA</h3><p style="font-size:24px">'+m(sqft,0,0)+' sq ft = <b>'+m(sqftToSqm(sqft),1,1)+' sq m</b>.</p>';
  document.getElementById('out').style.display='block';
}
