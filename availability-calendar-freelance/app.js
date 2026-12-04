
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadAvailability(){try{return JSON.parse(localStorage.getItem('wt_availability')||'[]');}catch(e){return [];}}
function countAvailability(){return loadAvailability().length;}
function addAvailability(){
  var date=document.getElementById('date').value;
  var note=document.getElementById('note').value.trim();
  if(!date){alert('Fill in the date.');return;}
  var list=loadAvailability(); list.push({date:date, note:note});
  localStorage.setItem('wt_availability', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>AVAILABILITY</h3><p style="font-size:24px">'+list.length+' available date(s) listed.</p><p>Latest: '+date+' — '+note+'.</p>';
  document.getElementById('out').style.display='block';
}
