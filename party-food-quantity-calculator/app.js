
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function partyFood(guests, gramsPerGuest){return Math.round(guests*gramsPerGuest/1000*100)/100;}
function calcPartyFood(){
  var guests=parseInt(document.getElementById('guests').value,10);
  var perGuest=parseFloat(document.getElementById('perGuest').value);
  if(isNaN(guests)||isNaN(perGuest)){alert('Enter guests and food per guest.');return;}
  var kg=partyFood(guests, perGuest);
  document.getElementById('out').innerHTML='<h3>PARTY FOOD</h3><p style="font-size:24px">'+m(guests,0,0)+' guests at '+m(perGuest,0,0)+' g each = <b>'+m(kg,2,2)+' kg</b> of food.</p>';
  document.getElementById('out').style.display='block';
}
