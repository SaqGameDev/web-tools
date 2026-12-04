
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcCal(){
  var g=document.getElementById('gender').value, age=+document.getElementById('age').value||0;
  var kg=+document.getElementById('kg').value||0, cm=+document.getElementById('cm').value||0;
  var act=+document.getElementById('act').value||1.2;
  if(age<=0||kg<=0||cm<=0){alert('Enter age, weight and height.');return;}
  var bmr=g==='male'?10*kg+6.25*cm-5*age+5:10*kg+6.25*cm-5*age-161;
  var tdee=bmr*act;
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='BMR (at rest): <b>'+m(bmr,0,0)+' calories/day</b><br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">Daily needs (TDEE): '+m(tdee,0,0)+' calories/day</p>To lose weight: about <b>'+m(tdee-500,0,0)+' cal/day</b><br>To gain weight: about <b>'+m(tdee+500,0,0)+' cal/day</b>';
  document.getElementById('out').style.display='block';
}
