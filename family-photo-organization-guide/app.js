
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function photoPlanDays(photos, minutesPerDay){return Math.ceil(photos/100*10/minutesPerDay);}
function calcPhotoPlan(){
  var photos=parseInt(document.getElementById('photos').value,10);
  var minutes=parseFloat(document.getElementById('minutes').value);
  if(isNaN(photos)||isNaN(minutes)||minutes<=0){alert('Enter photos and minutes per day.');return;}
  var days=photoPlanDays(photos, minutes);
  document.getElementById('out').innerHTML='<h3>PHOTO ORGANIZATION — '+m(photos,0)+' photos</h3><p style="font-size:24px">At 100 photos per 10 minutes, sorting takes about <b>'+days+' day(s)</b> at '+minutes+' minutes a day.</p><p>Folders: one per year, then one per event.</p>';
  document.getElementById('out').style.display='block';
}
