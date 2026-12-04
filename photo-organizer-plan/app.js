
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d});}
function photoPlan(count, years){
  var perYear=Math.round(count/years);
  return 'Sort '+m(count,0)+' photos into '+years+' year folders — about '+m(perYear,0)+' per year — then by month inside each year.';
}
function makePhotoPlan(){
  var count=parseInt(document.getElementById('count').value,10);
  var years=parseInt(document.getElementById('years').value,10);
  if(isNaN(count)||isNaN(years)||count<1||years<1){alert('Fill in photo count and years.');return;}
  document.getElementById('out').innerHTML='<h3>PHOTO PLAN</h3><p style="font-size:24px">'+photoPlan(count, years)+'</p>';
  document.getElementById('out').style.display='block';
}
