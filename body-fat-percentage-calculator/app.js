
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcBF(){
  var g=document.getElementById('gender').value;
  var cm=+document.getElementById('cm').value||0, neck=+document.getElementById('neck').value||0;
  var waist=+document.getElementById('waist').value||0, hips=+document.getElementById('hips').value||0;
  if(cm<=0||neck<=0||waist<=0){alert('Enter height, neck and waist.');return;}
  var log10=function(x){return Math.log(x)/Math.log(10);};
  var bf;
  if(g==='male'){bf=495/(1.0324-0.19077*log10(waist-neck)+0.15456*log10(cm))-450;}
  else {if(hips<=0){alert('Enter hip measurement for women.');return;}
    bf=495/(1.29579-0.35004*log10(waist+hips-neck)+0.22100*log10(cm))-450;}
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">Estimated body fat: '+bf.toFixed(1)+'%</p><span class="muted">Healthy ranges are roughly 10–20% for men and 18–28% for women. This is an estimate — a DEXA scan is the accurate measure.</span>';
  document.getElementById('out').style.display='block';
}
